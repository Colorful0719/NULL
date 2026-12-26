import {outcome} from '../ch3/Flight.js';
export class DialogueManager {
  constructor({ data, view, choiceManager, saveManager, onStart, onComplete, onFinish }) {
    this.data = data; this.view = view; this.choiceManager = choiceManager;
    this.saveManager = saveManager; this.onStart=onStart;this.onComplete = onComplete;this.onFinish=onFinish;
    this.dialogue = null; this.lines=[];this.lineIndex = -1; this.complete = false;this.context={};this.selectedChoice=null;
  }
  start(dialogueId, sceneName, context={}) {
    this.dialogue = this.data.dialogues.find((item) => item.id === dialogueId);
    if (!this.dialogue) throw new Error(`找不到對話：${dialogueId}`);
    const prelude=(this.dialogue.conditionalPreludes??[]).find((item)=>this.choiceManager.gameState.get(`flags.${item.flag}`)===item.equals)?.lines??[];
    this.lines=[...prelude,...this.dialogue.lines];
    if(dialogueId==='ch1_album_pre_battle'){
      const gain=this.choiceManager.gameState.get('flags.albumRestGain');
      this.lines.unshift({speakerId:'player',expression:'thinking',text:(gain?'稍微休息了一下，恢復 '+gain+' 點生命。':'')+'先觀察 ALBUM 在意什麼，再試著溝通，能降低牠的抗拒度。'});
    }
    if(dialogueId==='ch3_intro'){
      const f=this.choiceManager.gameState.get('flags');
      const memory=f.postDeleted?'昨天我刪掉了合照。':f.consentConflictUnresolved?'昨天我保留了合照，RIN 還有點在意。':f.groupPhotoRepairChoice==='change_audience'?'昨天我改過合照的分享範圍。':'昨天我和大家談過誰能看合照。';
      this.lines[1]={...this.lines[1],text:memory+'如果今天一張照片都沒發呢？'};
    }
    if(dialogueId==='ch3_end'){
      const result=outcome(this.choiceManager.gameState.get('activeFlow.ch3'));
      this.lines.splice(1,1,...[result.notice,result.port+result.league].map(text=>({...this.dialogue.lines[1],text})));
    }
    if(dialogueId==='ch3_rin'){
      const c=this.choiceManager.gameState.get('activeFlow.ch3');
      this.lines[0]={...this.lines[0],text:'你飛了 '+c.steps+' 步，重飛 '+c.retries+' 次。這些數字是你自己填上去的嗎？'};
    }
    if(dialogueId==='ch2_landmark_public_screen'){
      const f=this.choiceManager.gameState.get('flags');
      if(f.ch2GroupPhotoPostCompleted){
        if(f.groupPhotoExposed&&!f.postDeleted)this.dialogue={...this.dialogue,environmentImage:'assets/images/ch2/echo/ch2_group_photo_01.png',environmentAlt:'活動公共螢幕正在展示公開的團體照'};
        const text=f.groupPhotoExposed&&!f.postDeleted?'公共螢幕正在播放我們的合照。經過的人都看得到。':f.originalGroupAudience==='PUBLIC'?'合照已經從公共螢幕撤下。先前有人存下來嗎？':'公共螢幕只有活動公告，沒有我們的合照。';
        this.lines=[{speakerId:'player',expression:'thinking',text}];
      }
    }
    if(dialogueId.startsWith('ch2_act3_')){
      const flags=this.choiceManager.gameState.get('flags');
      const names={PUBLIC:'公開',PRIVATE:'僅自己',FRIENDS:'朋友',SELECTED:'指定對象'};
      const now=names[flags.groupPhotoAudience?.toUpperCase()]??'未指定';
      const before=names[flags.groupPreviousAudience]??now;
      const asked=flags.consentAsked||flags.groupAskedAgain;
      const messages={
        ch2_act3_no_conflict:'合照只分享給「'+now+'」。活動螢幕沒有這張照片。到資料世界看看，背景還透露了什麼？',
        ch2_act3_consent_conflict_public:'我在活動螢幕上看見公開的合照了。',
        ch2_act3_consent_conflict_no_ask:now==='公開'?'活動螢幕上正在播我們的合照！':'就算選「'+now+'」，上傳前也要先問。拍照和上傳是兩件事。',
        ch2_act3_consent_conflict:before+' → '+now+'。仍待處理。'+(!asked?'還沒問過大家是否同意上傳。':'RIN 不同意公開，請縮小範圍或刪除。'),
        ch2_act3_repair_changed:before+' → '+now+'。現在的分享範圍符合約定。'
      };
      if(messages[dialogueId])this.lines.unshift({speakerId:'player',expression:'thinking',text:messages[dialogueId],audience:dialogueId==='ch2_act3_repair_changed'?[before,now]:null});
    }
    this.lineIndex = -1; this.complete = false;this.context=context;this.selectedChoice=null;
    this.onStart?.(context,this.dialogue);
    this.view.open(sceneName,{overlay:Boolean(context.overlay),label:this.dialogue.label??'事件對話',environment:Boolean(context.environment)});
    this.view.renderParticipants(this.dialogue.participants, this.data.characters);
    this.view.renderEnvironment?.(context.environment?this.dialogue:{});
    this.next();
  }
  next() {
    if (!this.dialogue || this.complete) return;
    if (this.view.isTyping()) { this.view.revealLine(); return; }
    this.lineIndex += 1;
    if (this.lineIndex < this.lines.length) {
      const line = this.lines[this.lineIndex];
      this.view.renderLine(line, this.data.characters[line.speakerId]);
      return;
    }
    const choices = (this.dialogue.choices??[]).map((id) => this.data.choices.find((choice) => choice.id === id)).filter(Boolean);
    if(!choices.length){this.complete=true;this.saveManager.save();this.view.showResult(this.dialogue.endText??'對話結束。');this.onComplete?.(null,this.context);return;}
    this.view.showChoices(choices, (choice) => this.select(choice));
  }
  reveal() { this.view.revealLine(); }
  select(choice) {
    const result = this.choiceManager.apply(choice);
    this.selectedChoice=choice;
    this.saveManager.save();
    this.complete = true;
    this.view.showResult(result);
    this.onComplete?.(choice);
  }
  finish() { if (!this.complete||!this.dialogue) return false;const context=this.context;const dialogue=this.dialogue;const selectedChoice=this.selectedChoice;this.view.close();this.dialogue=null;this.lines=[];this.context={};this.complete=false;this.selectedChoice=null;this.onFinish?.(context,dialogue,selectedChoice);return true; }
}
