export class PuzzleManager {
  constructor({puzzles,gameState,view,saveManager,onStart,onComplete,onExit}){this.puzzles=puzzles;this.gameState=gameState;this.view=view;this.saveManager=saveManager;this.onStart=onStart;this.onComplete=onComplete;this.onExit=onExit;this.puzzle=null;this.context={};this.selected=new Set();this.attempts=0;this.photoIndex=0;this.photoAnswers={};this.photoRevealed=false;}
  start(id,context={}){this.puzzle=this.puzzles.find((item)=>item.id===id);if(!this.puzzle)throw new Error(`找不到解謎：${id}`);this.context={...context,puzzleId:id};const saved=this.gameState.get(`puzzleProgress.${id}`);this.selected=new Set(saved?.selected??[]);this.attempts=saved?.attempts??0;this.photoIndex=Math.min(saved?.photoIndex??0,Math.max(0,(this.puzzle.photos?.length??1)-1));this.photoAnswers=saved?.photoAnswers??{};this.picks=[...new Set(saved?.evidence??[])].filter(i=>Number.isInteger(i)&&this.puzzle.photos?.[i]).slice(0,3);this.claim=saved?.claim??null;this.compare=false;this.solved=Boolean(saved?.completed);this.onStart?.(this.context,this.puzzle);this.view.reset();if(this.isPhotoInspection())this.renderPhotoInspection();else{this.view.open(this.puzzle,this.selected,(spot)=>this.toggle(spot));if(saved?.completed)this.view.showSuccess(this.puzzle.battleModifiers);}}
  isPhotoInspection(){return this.puzzle?.presentation==='rin_photo_inspection';}
  renderPhotoInspection(feedback=''){
    const photos=this.puzzle.photos;
    const claims=[['people','可能認出照片裡的人'],['school','可能看出是哪間學校'],['time','可能推測活動時間'],['daily','可能看出生活習慣']];
    const options=this.compare?claims.map(([id,label])=>({id,label})):photos.map((p,i)=>({id:p.id,label:(this.picks.includes(i)?'✓ ':'')+(this.photoIndex===i?'▸ ':'')+'照片 '+(i+1)}));
    const title=this.compare?'哪個推論有三張照片支持？':'挑三張有共同線索的照片';
    this.view.openPhotoInspection({...this.puzzle,displayName:title,instructions:this.compare?'比對三張照片，再選一項推論。':'點編號看照片，再按「加入證據」。可以換掉已選的照片。',options},this.photoIndex,new Set(this.compare?[this.claim]:[photos[this.photoIndex].id]),id=>this.toggle(id),feedback|| (this.compare?'三張都能支持嗎？注意背景的文字、建築與時間。':'RIN：有些線索藏在主角身後。'));
    this.view.evidenceStatus?.(this.picks,this.photoIndex,this.compare,i=>{
      this.photoIndex=i;this.renderPhotoInspection();
    });
    if(this.solved)this.view.showPhotoComplete();
  }
  toggle(id){if(this.isPhotoInspection()){
    if(this.solved)return;
    if(this.compare)this.claim=id;
    else this.photoIndex=this.puzzle.photos.findIndex(p=>p.id===id);
    this.save(false);this.renderPhotoInspection();return;
  }if(this.selected.has(id))this.selected.delete(id);else this.selected.add(id);this.view.renderHotspots(this.puzzle,this.selected,(spot)=>this.toggle(spot));this.save(false);}
  submit(){if(this.isPhotoInspection())return this.submitPhotoInspection();this.attempts+=1;const missing=this.puzzle.required.filter((id)=>!this.selected.has(id));if(missing.length){this.save(false);this.view.showFailure(missing.length);return false;}this.save(true);this.view.showSuccess(this.puzzle.battleModifiers);this.onComplete?.(this.puzzle,this.context);return true;}
  submitPhotoInspection(){
    if(this.solved)return false;
    if(!this.compare){
      if(this.picks.includes(this.photoIndex))this.picks=this.picks.filter(i=>i!==this.photoIndex);
      else if(this.picks.length<3)this.picks.push(this.photoIndex);
      else return this.view.showPhotoPrompt('已選滿三張。先移除一張，或按「提出推論」。');
      this.save(false);this.renderPhotoInspection(this.picks.length===3?'三張集齊了。按「提出推論」試試看。':'');return true;
    }
    if(!this.claim){this.view.showPhotoPrompt('想想三張照片的共同點，再選一項推論。');return false}
    this.attempts++;
    const weak=this.picks.find(i=>!this.puzzle.photos[i].answers.includes(this.claim));
    if(weak!=null){
      this.photoIndex=weak;this.save(false);
      this.renderPhotoInspection('再看照片 '+(weak+1)+'。哪個細節能支持你的說法？換個推論，或回相簿換照片。');return false;
    }
    this.solved=true;this.save(true);
    const proof=this.picks.map(i=>this.puzzle.photos[i].title).join('、');
    const finding=({people:'人物可能被認出',school:'校園或制服可能透露學校',time:'時鐘或活動安排可能透露時間',daily:'周遭物品和活動可能透露日常習慣'})[this.claim];
    this.view.showPhotoComplete(proof+'：'+finding+'。線索能支持推測，不能證明。');
    this.onComplete?.(this.puzzle,this.context);return true;
  }
  retry(){if(this.isPhotoInspection()){if(this.solved)return;
    if(this.picks.length!==3)return this.view.showPhotoPrompt('還差 '+(3-this.picks.length)+' 張證據。');
    this.compare=!this.compare;this.renderPhotoInspection();return;}this.selected.clear();this.view.reset();this.view.renderHotspots(this.puzzle,this.selected,(spot)=>this.toggle(spot));this.view.showFailure(this.puzzle.required.length);this.save(false);}
  save(completed){const progress={completed,selected:[...this.selected],attempts:this.attempts,battleModifiers:completed?(this.puzzle.battleModifiers??[]):[]};if(this.isPhotoInspection()){progress.evidence=[...this.picks];progress.claim=this.claim;progress.photoIndex=this.photoIndex;progress.photoAnswers=this.photoAnswers;progress.reviewedCount=this.picks.length;}this.gameState.set(`puzzleProgress.${this.puzzle.id}`,progress);this.saveManager.save();}
  exit(){const puzzle=this.puzzle;const context=this.context;const completed=Boolean(puzzle&&this.gameState.get(`puzzleProgress.${puzzle.id}`)?.completed);this.view.close();this.puzzle=null;this.context={};this.onExit?.(puzzle,context,completed);}
}
