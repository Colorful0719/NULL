"use strict";const modules={},db={"act3_dialogues.json":{"act3Dialogues":[{"id":"ch1_gallery_keeper_wait","label":"第三幕 · 回憶畫廊","sceneId":"memory_gallery","participants":[{"characterId":"photo_keeper","position":"left","expression":"thinking"},{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"photo_keeper","expression":"thinking","text":"這裡保存的不是照片。"},{"speakerId":"player","expression":"thinking","text":"……那是什麼？"},{"speakerId":"photo_keeper","expression":"thinking","text":"是照片留下來的資訊。"},{"speakerId":"photo_keeper","expression":"thinking","text":"有些照片看起來什麼都沒有。"},{"speakerId":"photo_keeper","expression":"thinking","text":"但如果有人把它們放在一起呢？"},{"speakerId":"photo_keeper","expression":"determined","text":"去看看那三段回憶吧。"}],"choices":[],"endText":"先調查畫廊中的三組回憶展示，再回來與 PHOTO KEEPER 交談。"},{"id":"ch1_gallery_keeper_ready","label":"第三幕 · 回憶畫廊","sceneId":"memory_gallery","participants":[{"characterId":"photo_keeper","position":"left","expression":"determined"},{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"photo_keeper","expression":"thinking","text":"看完了？"},{"speakerId":"player","expression":"thinking","text":"只是三張普通的照片。"},{"speakerId":"photo_keeper","expression":"thinking","text":"真的只是三張嗎？"},{"speakerId":"photo_keeper","expression":"determined","text":"第一張，讓人知道你生活在哪種地方。"},{"speakerId":"photo_keeper","expression":"determined","text":"第二張，留下了你去過哪裡。"},{"speakerId":"photo_keeper","expression":"determined","text":"第三張，留下了你和誰在一起。"},{"speakerId":"photo_keeper","expression":"thinking","text":"一張照片可能什麼都說不清楚。"},{"speakerId":"photo_keeper","expression":"determined","text":"但很多碎片放在一起——"},{"speakerId":"photo_keeper","expression":"determined","text":"就會慢慢變成一個人。"},{"speakerId":"player","expression":"thinking","text":"……"},{"speakerId":"photo_keeper","expression":"determined","text":"這就是資料。"}],"choices":[],"endText":"PHOTO KEEPER 開啟了通往相簿房間的許可。"},{"id":"ch1_album_phase1_complete","label":"第三幕 · 回憶屏障","sceneId":"album_room","participants":[{"characterId":"album","position":"left","expression":"memory"},{"characterId":"player","position":"right","expression":"determined"}],"lines":[{"speakerId":"album","expression":"memory","text":"你沒有否定回憶，卻讓我看見回憶裡也需要保留他人的聲音。"},{"speakerId":"player","expression":"determined","text":"照片可以被珍藏，但珍藏不能取代詢問與同意。"},{"speakerId":"album","expression":"memory","text":"第一層回憶屏障已經鬆開。這段記憶會留在這裡，等待下一次面對。"}],"choices":[],"endText":"ALBUM 第一階段「回憶」已完成。"},{"id":"ch1_album_phase2_complete","label":"第三幕 · 曝光屏障","sceneId":"album_room","participants":[{"characterId":"album","position":"left","expression":"exposure"},{"characterId":"player","position":"right","expression":"determined"}],"lines":[{"speakerId":"album","expression":"exposure","text":"你看見了公開之後的擴散，也沒有把轉傳當成理所當然。"},{"speakerId":"player","expression":"determined","text":"每次分享都要確認對象、範圍與照片中每個人的意願。"},{"speakerId":"album","expression":"exposure","text":"第二層曝光屏障已經收起。更深處仍保持安靜。"}],"choices":[],"endText":"ALBUM 第二階段「曝光」已完成。"},{"id":"ch1_album_phase3_complete","label":"第三幕 · 資料拼圖屏障","sceneId":"album_room","participants":[{"characterId":"album","position":"left","expression":"profile"},{"characterId":"player","position":"right","expression":"determined"}],"lines":[{"speakerId":"album","expression":"profile","text":"你拆開了那些被我組合的片段，也看見每個片段之間的關聯。"},{"speakerId":"player","expression":"determined","text":"保護隱私不能只檢查單一照片，也要留意多次分享累積出的完整輪廓。"},{"speakerId":"album","expression":"profile","text":"第三層資料拼圖屏障已經停止。我的三層防線都已平靜下來。"}],"choices":[],"endText":"ALBUM 第三階段「資料拼圖」已完成。回到探索後，請回家找 PARENT。"},{"id":"ch1_album_parent_post_battle","label":"第一章 · ALBUM 戰後","sceneId":"home_map","participants":[{"characterId":"parent","position":"left","expression":"thinking"},{"characterId":"player","position":"right","expression":"neutral"}],"conditionalPreludes":[{"flag":"photo_choice_ask_first","equals":true,"lines":[{"speakerId":"player","expression":"thinking","text":"一開始，我就希望分享之前先問過我。走到這裡，我更明白那個回答對我的意義。"}]},{"flag":"photo_choice_family_only","equals":true,"lines":[{"speakerId":"player","expression":"thinking","text":"一開始，我只想把照片留在家人之間。現在我覺得，即使分享範圍很小，也應該先問照片裡的人。"}]},{"flag":"photo_choice_post_now","equals":true,"lines":[{"speakerId":"player","expression":"thinking","text":"一開始，我覺得直接分享也沒關係。經過這些事，我發現自己的想法已經不一樣了。"}]}],"lines":[{"speakerId":"parent","expression":"thinking","text":"我以前只想把值得紀念的時刻留下，卻沒有先問你願不願意被拍、被分享。"},{"speakerId":"player","expression":"determined","text":"我也明白照片不只是一個瞬間。分享的範圍和累積的線索，都可能影響照片裡的人。"},{"speakerId":"parent","expression":"sad","text":"以後拍照與發布之前，我會先說明用途、詢問你的意願，也尊重你改變決定。"},{"speakerId":"player","expression":"happy","text":"那我們還是可以保存回憶，只是一起決定怎麼保存。"},{"speakerId":"parent","expression":"happy","text":"好。回憶屬於我們，不該由其中一個人替所有人決定。"}],"choices":[],"endText":"你與 PARENT 約定：拍攝與分享之前，先詢問照片中每個人的意願。接下來完成戰後反思，再回顧第一章的旅程。","next":{"type":"reflection","id":"album_reflection"}}]},"bosses.json":{"bosses":[{"id":"album","displayName":"ALBUM","maxResistance":100,"emotion":"AWARENESS","visuals":{"phase_1_memory":"assets/bosses/album/phase_1_memory_cutout.png","phase_2_exposure":"assets/bosses/album/phase_2_exposure_cutout.png","phase_3_profile":"assets/bosses/album/phase_3_profile_cutout.png","hurt":"assets/bosses/album/hurt.webp","resolve":"assets/bosses/album/resolve.webp"},"clues":["照片中的人物沒有被詢問","制服透露了學校資訊","日期與背景能推測生活規律","多張照片能拼出完整個人資料"],"phases":[{"id":"phase_1_memory","displayName":"回憶","minResistance":67,"intent":"整理家庭回憶","actionName":"回憶保存","attack":10,"inflictedStatus":"REFLECTING"},{"id":"phase_2_exposure","displayName":"曝光","minResistance":34,"intent":"複製並擴散照片","actionName":"公開分享","attack":13,"inflictedStatus":"EXPOSED"},{"id":"phase_3_profile","displayName":"資料拼圖","minResistance":0,"intent":"組合人物資料","actionName":"資料組合","attack":16,"inflictedStatus":"DEFINED"}]}]},"boss_dialogues.json":{"bossDialogues":[{"id":"ch1_album_pre_battle","label":"第一章 · 相簿房間","sceneId":"album_room","participants":[{"characterId":"album","position":"left","expression":"memory"},{"characterId":"player","position":"right","expression":"determined"}],"lines":[{"speakerId":"album","expression":"memory","text":"我保存每一張照片，因為回憶不應該消失。"},{"speakerId":"player","expression":"thinking","text":"回憶值得珍惜，但照片中的人也應該參與保存的決定。"},{"speakerId":"album","expression":"memory","text":"如果先詢問，珍藏的瞬間還能保持原本的溫度嗎？"},{"speakerId":"player","expression":"determined","text":"真正被珍惜的回憶，不需要忽略任何人的感受。"}],"choices":[],"endText":"ALBUM 的第一層「回憶」屏障開始回應。","next":{"type":"battle","id":"album","isBoss":true,"phaseLimit":"phase_1_memory","afterDialogueId":"ch1_album_phase1_complete"}},{"id":"ch1_album_phase2_pre_battle","label":"第一章 · 相簿房間","sceneId":"album_room","participants":[{"characterId":"album","position":"left","expression":"exposure"},{"characterId":"player","position":"right","expression":"determined"}],"lines":[{"speakerId":"album","expression":"exposure","text":"回憶一旦被公開，就會被複製、轉傳，離開原本的範圍。"},{"speakerId":"player","expression":"thinking","text":"分享不只是按下一個按鈕，也會改變照片中的人能否控制自己的影像。"},{"speakerId":"album","expression":"exposure","text":"那就面對第二層「曝光」，看看你能不能守住分享的界線。"}],"choices":[],"endText":"ALBUM 的第二層「曝光」屏障開始擴散。","next":{"type":"battle","id":"album","isBoss":true,"phaseLimit":"phase_2_exposure","afterDialogueId":"ch1_album_phase2_complete"}},{"id":"ch1_album_phase3_pre_battle","label":"第一章 · 相簿房間","sceneId":"album_room","participants":[{"characterId":"album","position":"left","expression":"profile"},{"characterId":"player","position":"right","expression":"determined"}],"lines":[{"speakerId":"album","expression":"profile","text":"一張照片也許只是片段，但多個片段可以拼出身分、地點與生活規律。"},{"speakerId":"player","expression":"thinking","text":"分開看似普通的資訊，被組合後也可能指向同一個人。"},{"speakerId":"album","expression":"profile","text":"那就面對最後一層「資料拼圖」，辨認照片共同留下的輪廓。"}],"choices":[],"endText":"ALBUM 的第三層「資料拼圖」屏障開始組合。","next":{"type":"battle","id":"album","isBoss":true,"phaseLimit":"phase_3_profile","afterDialogueId":"ch1_album_phase3_complete"}},{"id":"ch1_album_post_battle","label":"第一章 · ALBUM 戰後","sceneId":"album_town","participants":[{"characterId":"album","position":"left","expression":"resolve"},{"characterId":"player","position":"right","expression":"happy"}],"lines":[{"speakerId":"album","expression":"resolve","text":"回憶不必消失，但保存與分享之前，可以先詢問照片中的人。"},{"speakerId":"player","expression":"happy","text":"我們可以留下珍惜的事，也能尊重每個人的界線。"}],"choices":[],"endText":"ALBUM 收起資料屏障，邀請你回想這一路做過的決定。","next":{"type":"reflection","id":"album_reflection"}}]},"chapters.json":{"releaseStatus":"CH3 PLAYTEST","featureFreeze":true,"chapters":[{"id":"ch1_album","displayName":"第一章 · 相簿","acts":[{"id":"act_1","displayName":"第一幕 · 家中的照片","sceneIds":["home_intro","home_map"]},{"id":"act_2","displayName":"第二幕 · 資料世界與相簿城鎮","sceneIds":["data_world","album_town"]},{"id":"act_3","displayName":"第三幕 · 回憶畫廊與相簿房間","sceneIds":["memory_gallery","album_room"],"status":"complete","phaseScope":["phase_1_memory","phase_2_exposure","phase_3_profile"]}]},{"id":"ch2_share","displayName":"第二章 · SHARE","status":"foundation","acts":[],"sceneIds":["ch2_community_event"]},{"id":"ch3_data","displayName":"第三章 · 資料蒐集與使用","sceneIds":["ch3_school"],"acts":[{"id":"ch3_play","displayName":"星港快遞"},{"id":"ch3_trace","displayName":"誰記下了我的航線？"},{"id":"ch3_control","displayName":"留下什麼，由我決定"}]},{"id":"ch4_signal","displayName":"第四章 · 不能轉傳的那句話｜通訊隱私與控制","sceneIds":["ch4_school"],"acts":[{"id":"ch4_act0","displayName":"私人訊息"},{"id":"ch4_act1","displayName":"收件人之外"},{"id":"ch4_act2","displayName":"訊息接力與大隊接力"}]}]},"characters.json":{"characters":{"player":{"displayName":"PLAYER","fullBody":"assets/characters/player/full.webp","defaultPortrait":"neutral","portraits":{"neutral":"assets/characters/player/portraits/neutral.png","happy":"assets/characters/player/portraits/happy.png","sad":"assets/characters/player/portraits/sad.png","nervous":"assets/characters/player/portraits/nervous.png","surprised":"assets/characters/player/portraits/surprised.png","angry":"assets/characters/player/portraits/angry.png","thinking":"assets/characters/player/portraits/thinking.png","determined":"assets/characters/player/portraits/determined.png"}},"photo_kid":{"displayName":"PHOTO KID","fullBody":"assets/characters/photo_kid/full.webp","defaultPortrait":"neutral","portraits":{"neutral":"assets/characters/photo_kid/portraits/neutral.webp","happy":"assets/characters/photo_kid/portraits/happy.webp","sad":"assets/characters/photo_kid/portraits/sad.webp","nervous":"assets/characters/photo_kid/portraits/nervous.webp","surprised":"assets/characters/photo_kid/portraits/surprised.webp","angry":"assets/characters/photo_kid/portraits/angry.webp","thinking":"assets/characters/photo_kid/portraits/thinking.webp","determined":"assets/characters/photo_kid/portraits/determined.webp"}},"mio":{"displayName":"MIO","fullBody":"assets/characters/mio/full.webp","defaultPortrait":"neutral","portraits":{"neutral":"assets/characters/mio/portraits/neutral.png","happy":"assets/characters/mio/portraits/happy.png","sad":"assets/characters/mio/portraits/sad.png","nervous":"assets/characters/mio/portraits/nervous.png","surprised":"assets/characters/mio/portraits/surprised.png","angry":"assets/characters/mio/portraits/angry.png","thinking":"assets/characters/mio/portraits/thinking.png","determined":"assets/characters/mio/portraits/determined.png"}},"kai":{"displayName":"KAI","fullBody":"assets/characters/kai/full.webp","defaultPortrait":"neutral","portraits":{"neutral":"assets/characters/kai/portraits/neutral.png","happy":"assets/characters/kai/portraits/happy.png","sad":"assets/characters/kai/portraits/sad.png","nervous":"assets/characters/kai/portraits/nervous.png","surprised":"assets/characters/kai/portraits/surprised.png","angry":"assets/characters/kai/portraits/angry.png","thinking":"assets/characters/kai/portraits/thinking.png","determined":"assets/characters/kai/portraits/determined.png"}},"rin":{"displayName":"RIN","fullBody":"assets/characters/rin/full.webp","defaultPortrait":"neutral","portraits":{"neutral":"assets/characters/rin/portraits/neutral.png","happy":"assets/characters/rin/portraits/happy.png","sad":"assets/characters/rin/portraits/sad.png","nervous":"assets/characters/rin/portraits/nervous.png","surprised":"assets/characters/rin/portraits/surprised.png","angry":"assets/characters/rin/portraits/angry.png","thinking":"assets/characters/rin/portraits/thinking.png","determined":"assets/characters/rin/portraits/determined.png"}},"parent":{"displayName":"PARENT","fullBody":"assets/characters/parent/full.webp","defaultPortrait":"neutral","portraits":{"neutral":"assets/characters/parent/portraits/neutral.png","happy":"assets/characters/parent/portraits/happy.png","sad":"assets/characters/parent/portraits/sad.png","nervous":"assets/characters/parent/portraits/nervous.png","surprised":"assets/characters/parent/portraits/surprised.png","angry":"assets/characters/parent/portraits/angry.png","thinking":"assets/characters/parent/portraits/thinking.png","determined":"assets/characters/parent/portraits/determined.png"}},"photo_keeper":{"displayName":"PHOTO KEEPER","fullBody":"assets/characters/photo_keeper/full.webp","defaultPortrait":"neutral","portraits":{"neutral":"assets/characters/photo_keeper/portraits/neutral.png","happy":"assets/characters/photo_keeper/portraits/happy.png","sad":"assets/characters/photo_keeper/portraits/sad.png","nervous":"assets/characters/photo_keeper/portraits/nervous.png","surprised":"assets/characters/photo_keeper/portraits/surprised.png","angry":"assets/characters/photo_keeper/portraits/angry.png","thinking":"assets/characters/photo_keeper/portraits/thinking.png","determined":"assets/characters/photo_keeper/portraits/determined.png"}},"album":{"displayName":"ALBUM","fullBody":"assets/bosses/album/phase_1_memory_cutout.png","defaultPortrait":"memory","portraits":{"memory":"assets/bosses/album/phase_1_memory_cutout.png","exposure":"assets/bosses/album/phase_2_exposure_cutout.png","profile":"assets/bosses/album/phase_3_profile_cutout.png","hurt":"assets/bosses/album/hurt.webp","resolve":"assets/bosses/album/resolve.webp"}},"event_visitor":{"displayName":"活動參加者","defaultPortrait":"neutral","portraits":{"neutral":"assets/characters/ch2/npc_male_01/portraits/neutral.png"}},"ch2_npc_female_01":{"displayName":"活動參加者","defaultPortrait":"neutral","portraits":{"neutral":"assets/characters/ch2/npc_female_01/portraits/neutral.png"}}}},"choices.json":{"choices":[{"id":"ch2_consent_reask","label":"道歉並再問一次","resultText":"你先停下來，聽聽大家的想法。"},{"id":"rin_photo_inspection_accept","label":"可以啊。","set":{"sideQuests.rinPhotoInspection.accepted":true,"sideQuests.rinPhotoInspection.available":true},"resultText":"RIN 把整理好的照片交給你。","next":{"type":"puzzle","id":"rin_photo_inspection","afterDialogueId":"ch1_rin_photo_check_result"}},{"id":"rin_photo_inspection_later","label":"我晚點再來。","set":{"sideQuests.rinPhotoInspection.available":true},"resultText":"RIN 點點頭，把照片先收了起來。"},{"id":"photo_choice_ask_first","label":"先問過我，再決定是否分享","effects":{"stats.privacyAwareness":15,"stats.parentTrust":10,"stats.communication":15,"stats.agency":10,"trace.consentAsked":1,"trace.safeChoices":1},"resultText":"你們約定：分享照片前，會先取得照片中每個人的同意。"},{"id":"photo_choice_family_only","label":"只傳給信任的家人","effects":{"stats.privacyAwareness":10,"stats.parentTrust":5,"stats.communication":10,"trace.photosShared":1,"trace.safeChoices":1},"resultText":"你們一起縮小分享範圍，也討論了轉傳前要再次確認。"},{"id":"photo_choice_post_now","label":"沒關係，直接公開分享","effects":{"stats.digitalFootprint":15,"stats.parentTrust":5,"trace.photosShared":1,"trace.riskyChoices":1},"resultText":"照片被公開分享了。你隱約感覺到，有些痕跡不會立刻消失。"},{"id":"ch2_survey_reward_coins","label":"遊戲點數","set":{"flags.surveyRewardType":"coins"},"resultText":"你選擇了遊戲點數。","next":{"type":"dialogue","id":"ch2_optional_survey_intro"}},{"id":"ch2_survey_reward_equipment","label":"稀有裝備","set":{"flags.surveyRewardType":"equipment"},"resultText":"你選擇了稀有裝備。","next":{"type":"dialogue","id":"ch2_optional_survey_intro"}},{"id":"ch2_survey_reward_skin","label":"限定造型","set":{"flags.surveyRewardType":"skin"},"resultText":"你選擇了限定造型。","next":{"type":"dialogue","id":"ch2_optional_survey_intro"}},{"id":"ch2_survey_begin","label":"填寫問卷","set":{"flags.surveyStarted":true},"resultText":"問卷先詢問遊戲偏好、遊玩頻率、年齡區間與使用平台。","next":{"type":"dialogue","id":"ch2_optional_survey_name"}},{"id":"ch2_survey_cancel","label":"取消","set":{"flags.surveyCancelled":true},"resultText":"你離開問卷，之後仍可再回來。"},{"id":"ch2_survey_name_share","label":"提供姓名","set":{"flags.surveyShareName":true},"resultText":"已填入姓名。","next":{"type":"dialogue","id":"ch2_optional_survey_email"}},{"id":"ch2_survey_name_skip","label":"略過","set":{"flags.surveySkipName":true},"resultText":"你略過了姓名欄位。","next":{"type":"dialogue","id":"ch2_optional_survey_email"}},{"id":"ch2_survey_email_share","label":"提供聯絡信箱","set":{"flags.surveyShareEmail":true},"resultText":"已填入聯絡信箱。","next":{"type":"dialogue","id":"ch2_optional_survey_phone"}},{"id":"ch2_survey_email_skip","label":"略過","set":{"flags.surveySkipEmail":true},"resultText":"你略過了信箱欄位。","next":{"type":"dialogue","id":"ch2_optional_survey_phone"}},{"id":"ch2_survey_phone_share","label":"提供聯絡電話","set":{"flags.surveySharePhone":true},"resultText":"已填入聯絡電話。","next":{"type":"dialogue","id":"ch2_optional_survey_birthday"}},{"id":"ch2_survey_phone_skip","label":"略過","set":{"flags.surveySkipPhone":true},"resultText":"你略過了電話欄位。","next":{"type":"dialogue","id":"ch2_optional_survey_birthday"}},{"id":"ch2_survey_birthday_share","label":"提供生日","set":{"flags.surveyShareBirthday":true},"resultText":"已填入生日。","next":{"type":"dialogue","id":"ch2_optional_survey_school"}},{"id":"ch2_survey_birthday_skip","label":"略過","set":{"flags.surveySkipBirthday":true},"resultText":"你略過了生日欄位。","next":{"type":"dialogue","id":"ch2_optional_survey_school"}},{"id":"ch2_survey_school_share","label":"提供學校資料","set":{"flags.surveyShareSchool":true},"resultText":"已填入學校資料。","next":{"type":"dialogue","id":"ch2_optional_survey_account"}},{"id":"ch2_survey_school_skip","label":"略過","set":{"flags.surveySkipSchool":true},"resultText":"你略過了學校欄位。","next":{"type":"dialogue","id":"ch2_optional_survey_account"}},{"id":"ch2_survey_account_share","label":"提供遊戲帳號","set":{"flags.surveyShareAccount":true},"resultText":"已填入遊戲帳號。","next":{"type":"dialogue","id":"ch2_optional_survey_complete"}},{"id":"ch2_survey_account_skip","label":"略過","set":{"flags.surveySkipAccount":true},"resultText":"你略過了帳號欄位。","next":{"type":"dialogue","id":"ch2_optional_survey_complete"}},{"id":"ch2_follower_exact","label":"告知精確位置","set":{"flags.mioLocationResponse":"exact","flags.mioLocationShared":true,"flags.mioConsentAsked":false,"flags.ch2MioExactConsequencePending":true},"resultText":"你告訴對方 MIO 所在的精確位置。"},{"id":"ch2_follower_general","label":"只提供大概區域","set":{"flags.mioLocationResponse":"general","flags.mioLocationShared":true,"flags.mioConsentAsked":false},"resultText":"你只說 MIO 在活動會場裡，沒有提供更精確的位置。"},{"id":"ch2_follower_ask_first","label":"先詢問 MIO","set":{"flags.mioLocationResponse":"ask_first","flags.mioLocationShared":false,"flags.mioConsentAsked":true},"resultText":"你先聯絡 MIO。","next":{"type":"dialogue","id":"ch2_optional_follower_ask_mio"}},{"id":"ch2_follower_refuse","label":"不提供","set":{"flags.mioLocationResponse":"refuse","flags.mioLocationShared":false,"flags.mioConsentAsked":false},"resultText":"你沒有提供 MIO 的位置。"},{"id":"ch2_looking_mio_there","label":"她就在那邊。","set":{"flags.ch2LookingForMioResponse":"there"},"resultText":"你指了指會場裡的方向。","next":{"type":"dialogue","id":"ch2_looking_for_mio_after_response"}},{"id":"ch2_looking_mio_unsure","label":"我不太清楚。","set":{"flags.ch2LookingForMioResponse":"unsure"},"resultText":"你沒有提供 MIO 的位置。","next":{"type":"dialogue","id":"ch2_looking_for_mio_after_response"}},{"id":"ch2_looking_mio_why","label":"你找她有什麼事？","set":{"flags.ch2LookingForMioResponse":"ask_why"},"resultText":"你先問對方為什麼要找 MIO。","next":{"type":"dialogue","id":"ch2_looking_for_mio_after_response"}},{"id":"ch2_consent_ask_first","label":"先問一下大家","set":{"flags.consentAsked":true},"resultText":"你決定先問問照片裡的人。"},{"id":"ch2_consent_continue","label":"直接開 ECHO","set":{"flags.consentAsked":false},"resultText":"你直接打開了 ECHO。"},{"id":"ch2_consent_change_audience","label":"修改分享對象","set":{"flags.groupPhotoRepairChoice":"change_audience"},"resultText":"你重新打開分享對象設定。"},{"id":"ch2_consent_delete_post","label":"刪除貼文","set":{"flags.groupPhotoRepairChoice":"delete_post"},"resultText":"你選擇刪除貼文。"},{"id":"ch2_consent_keep_post","label":"保持原樣","set":{"flags.groupPhotoRepairChoice":"keep"},"resultText":"你決定保留目前的貼文。"}]},"dialogues.json":{"dialogues":[{"id":"ch2_reask_result","label":"再確認分享範圍","sceneId":"ch2_community_event","participants":[{"characterId":"rin","position":"left","expression":"thinking"},{"characterId":"mio","position":"right","expression":"happy"}],"lines":[{"speakerId":"player","expression":"neutral","text":"對不起，我想重新確認。這張可以傳給朋友嗎？"},{"speakerId":"mio","expression":"happy","text":"我可以。"},{"speakerId":"rin","expression":"thinking","text":"可以給朋友看，但請不要公開。記得把貼文改好。"}],"choices":[]},{"id":"prologue_parent_photo_01","label":"序章 · 照片","sceneId":"home_intro","backgroundId":"home_evening","participants":[{"characterId":"parent","position":"left","expression":"happy"},{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"parent","expression":"happy","text":"這張照片好可愛，我想分享給大家。"},{"speakerId":"player","expression":"nervous","text":"可以先問問我的想法嗎？照片分享出去後，可能會被更多人看到。"},{"speakerId":"parent","expression":"nervous","text":"我只是想留下回憶……你希望我怎麼做？"}],"choices":["photo_choice_ask_first","photo_choice_family_only","photo_choice_post_now"]},{"id":"home_parent_checkin","label":"家中 · 對話","sceneId":"home_map","backgroundId":"home_evening","participants":[{"characterId":"parent","position":"left","expression":"thinking"},{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"parent","expression":"thinking","text":"剛才的事讓我想到，留下回憶和尊重你的想法可以同時做到。"},{"speakerId":"player","expression":"happy","text":"只要分享前先說一聲，我們就能一起決定。"}],"choices":[],"endText":"你們約定之後分享照片前，都先詢問彼此。"},{"id":"ch2_home_parent_event_first","label":"第二章 · 出門前","sceneId":"home_map","participants":[{"characterId":"parent","position":"left","expression":"neutral"},{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"player","expression":"neutral","text":"我等等要出去一下。"},{"speakerId":"parent","expression":"neutral","text":"要去哪裡？"},{"speakerId":"player","expression":"happy","text":"附近有活動，MIO 他們也會去。"},{"speakerId":"parent","expression":"happy","text":"好，別太晚回來。"},{"speakerId":"player","expression":"happy","text":"知道了。"}],"choices":[],"endText":"你和 PARENT 說好之後會注意時間。"},{"id":"ch2_home_parent_event_repeat","label":"第二章 · 出門前","sceneId":"home_map","participants":[{"characterId":"parent","position":"left","expression":"happy"},{"characterId":"player","position":"right","expression":"happy"}],"lines":[{"speakerId":"parent","expression":"happy","text":"出去玩注意安全。"},{"speakerId":"player","expression":"happy","text":"好。"}],"choices":[],"endText":"簡短地聊過後，你準備出門。"},{"id":"ch1_photo_keeper_intro","label":"第一章 · 資料世界","sceneId":"data_world","participants":[{"characterId":"photo_keeper","position":"left","expression":"neutral"},{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"photo_keeper","expression":"thinking","text":"每一張照片都帶著看得見與看不見的線索。"},{"speakerId":"player","expression":"thinking","text":"只看照片內容還不夠，也要留意它可能附帶的資料。"}],"choices":[],"endText":"PHOTO KEEPER 請你前往相簿城鎮前，先調查資料碎片。"},{"id":"ch1_photo_kid_intro","label":"第一章 · 資料世界","sceneId":"data_world","participants":[{"characterId":"photo_kid","position":"left","expression":"nervous"},{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"photo_kid","expression":"nervous","text":"照片被轉傳以後，我不知道最後會被誰看見。"},{"speakerId":"player","expression":"determined","text":"照片裡的人也應該知道分享範圍，並且有拒絕的權利。"}],"choices":[],"endText":"你記住了：照片中的人也有感受與選擇。"},{"id":"ch1_kai_intro","label":"第一章 · 相簿城鎮","sceneId":"album_town","participants":[{"characterId":"kai","position":"left","expression":"happy"},{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"kai","expression":"nervous","text":"我只是發了一張照片。"},{"speakerId":"kai","expression":"happy","text":"看到有趣的照片，我常常第一時間就想分享。"},{"speakerId":"player","expression":"thinking","text":"分享很快，但被拍到的人可能還沒準備好。"},{"speakerId":"kai","expression":"nervous","text":"那我至少先停一下，確認大家都同意。"}],"choices":[],"endText":"KAI 開始思考衝動分享可能造成的影響。"},{"id":"ch1_rin_photo_check","label":"第一章 · 相簿城鎮","sceneId":"album_town","participants":[{"characterId":"rin","position":"left","expression":"thinking"},{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"rin","expression":"happy","text":"欸，你來得正好。"},{"speakerId":"rin","expression":"thinking","text":"我剛剛整理了一堆照片，本來想挑幾張發出去。"},{"speakerId":"rin","expression":"nervous","text":"可是看久了之後，我突然覺得有幾張怪怪的。"},{"speakerId":"rin","expression":"thinking","text":"你可以幫我看一下嗎？"}],"choices":["rin_photo_inspection_accept","rin_photo_inspection_later"],"endText":"選擇是否現在協助 RIN。"},{"id":"ch1_rin_photo_check_result","label":"第一章 · 照片檢查結果","sceneId":"album_town","participants":[{"characterId":"rin","position":"left","expression":"happy"},{"characterId":"player","position":"right","expression":"determined"}],"lines":[{"speakerId":"rin","expression":"thinking","text":"原來照片裡能看到的東西，比我想的還多。"},{"speakerId":"rin","expression":"surprised","text":"有些甚至不是我原本想拍的。"},{"speakerId":"rin","expression":"happy","text":"下次發照片之前，我應該會多看一眼了。"}],"choices":[],"endText":"RIN 收起照片，準備在分享前再仔細看一次。"},{"id":"ch1_rin_photo_check_repeat","label":"第一章 · RIN 的照片檢查","sceneId":"school_interior","participants":[{"characterId":"rin","position":"left","expression":"happy"},{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"rin","expression":"happy","text":"謝謝你陪我把那些照片看完。我現在分享前，真的會多看一眼。"}],"choices":[],"endText":"RIN 已完成照片整理。"},{"id":"ch1_mio_intro","label":"第一章 · 相簿城鎮","sceneId":"album_town","participants":[{"characterId":"mio","position":"left","expression":"neutral"},{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"mio","expression":"thinking","text":"保護隱私不只是把所有照片藏起來，也包括好好說明與詢問。"},{"speakerId":"player","expression":"happy","text":"先溝通分享目的和範圍，大家才能一起做決定。"}],"choices":[],"endText":"MIO 提醒你：溝通也是保護隱私的方式。"},{"id":"ch2_act1_mio_photo_plan","label":"第二章 · 活動會場","sceneId":"ch2_community_event","participants":[{"characterId":"mio","position":"left","expression":"happy"},{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"mio","expression":"happy","text":"你來啦！"},{"speakerId":"player","expression":"neutral","text":"嗯，這裡比我想像中還多人。"},{"speakerId":"mio","expression":"happy","text":"對啊，我剛剛也逛了一下。"},{"speakerId":"player","expression":"thinking","text":"RIN 他們呢？"},{"speakerId":"mio","expression":"thinking","text":"RIN 剛剛好像往另一邊去了。"},{"speakerId":"mio","expression":"neutral","text":"等等應該會遇到她。"},{"speakerId":"mio","expression":"happy","text":"對了，我剛剛看到這裡有拍照區。"},{"speakerId":"player","expression":"neutral","text":"拍照區？"},{"speakerId":"mio","expression":"thinking","text":"嗯，入口附近有一個拍照的小標誌，滿好認的。"},{"speakerId":"mio","expression":"happy","text":"都來了，幫我拍一張吧。"},{"speakerId":"player","expression":"happy","text":"好啊。"}],"choices":[],"endText":"沿入口左側的步道，就能看見拍照區入口。"},{"id":"ch2_photo_spot_mio_request","label":"第二章 · 拍照區","sceneId":"ch2_photo_spot","participants":[{"characterId":"mio","position":"left","expression":"happy"},{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"mio","expression":"happy","text":"就是這裡。"},{"speakerId":"mio","expression":"happy","text":"等一下，幫我拍好看一點喔。"},{"speakerId":"player","expression":"thinking","text":"要求很多耶。"},{"speakerId":"mio","expression":"happy","text":"哪有。"},{"speakerId":"player","expression":"happy","text":"好啦，站好。"}],"choices":[],"endText":"MIO 走到花牆前站好。"},{"id":"ch2_photo_spot_photo_event","label":"拍照","sceneId":"ch2_photo_spot","environmentImage":"assets/images/ch2/photo_spot/photo_spot_event.png","environmentAlt":"社區活動拍照區的花牆與拍照舞台","participants":[{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"player","expression":"neutral","text":"相機對準了花牆中央。"}],"choices":[],"endText":"按下快門。"},{"id":"ch2_photo_spot_photo_preview","label":"照片預覽","sceneId":"ch2_photo_spot","environmentImage":"assets/images/ch2/echo/ch2_mio_photo_01.png","environmentAlt":"MIO 在社區活動拍照區拍下的正式照片","participants":[{"characterId":"mio","position":"left","expression":"happy"}],"lines":[{"speakerId":"mio","expression":"happy","text":"這張不錯耶。"},{"speakerId":"mio","expression":"thinking","text":"我想發一下。"}],"choices":[],"endText":"開啟 ECHO 限時動態設定。"},{"id":"ch2_photo01_post_dialogue","label":"第二章 · 拍照之後","sceneId":"ch2_community_event","participants":[{"characterId":"mio","position":"left","expression":"happy"},{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"mio","expression":"happy","text":"這張拍得不錯耶。"},{"speakerId":"player","expression":"thinking","text":"妳剛剛不是還叫我拍好看一點。"},{"speakerId":"mio","expression":"happy","text":"所以有拍好看啊。"},{"speakerId":"player","expression":"neutral","text":"好啦。"},{"speakerId":"mio","expression":"happy","text":"走吧，再去看看其他地方。"}],"choices":[],"endText":"往右到獎勵攤位附近看看，留意 ECHO 通知。"},{"id":"ch2_landmark_event_board","label":"活動公布欄","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"player","expression":"neutral","text":"公布欄列著今天的活動時間、舞台節目和各區開放時段。"},{"speakerId":"player","expression":"thinking","text":"左側是一般拍照區，右上是活動拍照區，左上是團體照區。"}],"choices":[],"endText":"你記下了活動資訊。"},{"id":"ch2_landmark_event_map","label":"會場地圖","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"player","expression":"neutral","text":"地圖標出了一般拍照區、活動拍照區、團體照區和集合點。"},{"speakerId":"player","expression":"thinking","text":"集合點就在入口前方的中央步道。"}],"choices":[],"endText":"你記住了集合點的位置。"},{"id":"ch2_landmark_meeting_point","label":"集合點","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"player","expression":"neutral","text":"指標寫著「集合點」。從入口沿中央步道就能抵達。"}],"choices":[],"endText":"這裡是會場合流最方便的位置。"},{"id":"ch2_landmark_public_screen","label":"公共螢幕","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"player","expression":"neutral","text":"螢幕輪播著公開活動公告、舞台時間和官方會場資訊。"}],"choices":[],"endText":"公開資訊仍持續更新。"},{"id":"ch2_act1_consequence_current_now","label":"ECHO · 即時反應","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"player","expression":"thinking","text":"ECHO 上有人回覆：「這是不是今天那個活動？」"},{"speakerId":"player","expression":"surprised","text":"照片才剛分享，對方已經認出活動，還在問我們是不是仍在現場。"}],"choices":[],"endText":"關閉 ECHO，繼續探索會場。"},{"id":"ch2_act1_consequence_general_now","label":"ECHO · 即時反應","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"player","expression":"thinking","text":"ECHO 上有人回覆：「這活動是不是在附近？」"},{"speakerId":"player","expression":"neutral","text":"對方認出了大致情境，但還在猜是哪一個活動。"}],"choices":[],"endText":"關閉 ECHO，繼續探索會場。"},{"id":"ch2_act1_consequence_none_now","label":"ECHO · 即時反應","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"player","expression":"thinking","text":"ECHO 上有人回覆：「這是不是今天的活動？」"},{"speakerId":"player","expression":"neutral","text":"貼文沒有新增位置；對方看起來是從照片背景猜到活動情境。"}],"choices":[],"endText":"關閉 ECHO，繼續探索會場。"},{"id":"ch2_act1_consequence_later","label":"ECHO · 稍後發布","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"player","expression":"thinking","text":"ECHO 提醒：照片仍保留在草稿裡，尚未發布。"},{"speakerId":"player","expression":"neutral","text":"沒有其他人看見這則草稿，也沒有即時的現場反應。"}],"choices":[],"endText":"關閉 ECHO，繼續探索會場。"},{"id":"ch2_act1_kai_meet","label":"第二章 · 集合地點","sceneId":"ch2_community_event","participants":[{"characterId":"kai","position":"left","expression":"happy"},{"characterId":"mio","position":"right","expression":"neutral"}],"lines":[{"speakerId":"kai","expression":"happy","text":"終於找到你們了。"},{"speakerId":"mio","expression":"happy","text":"你到底繞去哪裡了？"},{"speakerId":"kai","expression":"nervous","text":"……不要問。"},{"speakerId":"player","expression":"happy","text":"至少找到了。"}],"choices":[],"endText":"三人在集合點會合。"},{"id":"ch2_act1_mio_repeat","label":"活動會場","sceneId":"ch2_community_event","participants":[{"characterId":"mio","position":"left","expression":"happy"}],"lines":[{"speakerId":"mio","expression":"happy","text":"活動會場還有很多地方可以逛，我先在這裡看看。"}],"choices":[],"endText":"你回到活動會場。"},{"id":"ch2_optional_survey_promo","label":"限定遊戲獎勵","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"player","expression":"thinking","text":"《星域遠征 Online》限定獎勵：完成簡短問卷，就能選擇一項獎勵。"},{"speakerId":"player","expression":"neutral","text":"遊戲點數、稀有裝備，或限定造型。"}],"choices":["ch2_survey_reward_coins","ch2_survey_reward_equipment","ch2_survey_reward_skin"]},{"id":"ch2_optional_survey_intro","label":"遊戲獎勵問卷","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"player","expression":"thinking","text":"完成這份活動問卷，就可以選一項限定獎勵。"},{"speakerId":"player","expression":"neutral","text":"前面是遊戲偏好、遊玩頻率、年齡區間和使用平台；後面還有幾個附加欄位。"}],"choices":["ch2_survey_begin","ch2_survey_cancel"]},{"id":"ch2_optional_survey_name","label":"問卷 · 附加欄位","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"player","expression":"thinking","text":"是否提供姓名？"}],"choices":["ch2_survey_name_share","ch2_survey_name_skip"]},{"id":"ch2_optional_survey_email","label":"問卷 · 附加欄位","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"player","expression":"thinking","text":"是否提供聯絡信箱？"}],"choices":["ch2_survey_email_share","ch2_survey_email_skip"]},{"id":"ch2_optional_survey_phone","label":"問卷 · 附加欄位","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"player","expression":"thinking","text":"是否提供聯絡電話？"}],"choices":["ch2_survey_phone_share","ch2_survey_phone_skip"]},{"id":"ch2_optional_survey_birthday","label":"問卷 · 附加欄位","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"player","expression":"thinking","text":"是否提供生日？"}],"choices":["ch2_survey_birthday_share","ch2_survey_birthday_skip"]},{"id":"ch2_optional_survey_school","label":"問卷 · 附加欄位","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"player","expression":"thinking","text":"是否提供學校資料？"}],"choices":["ch2_survey_school_share","ch2_survey_school_skip"]},{"id":"ch2_optional_survey_account","label":"問卷 · 附加欄位","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"player","expression":"thinking","text":"是否提供遊戲帳號 ID？"}],"choices":["ch2_survey_account_share","ch2_survey_account_skip"]},{"id":"ch2_optional_survey_complete","label":"問卷完成","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"happy"}],"lines":[{"speakerId":"player","expression":"happy","text":"問卷已送出，選擇的限定獎勵也已加入。"}],"choices":[],"endText":"獎勵已領取。"},{"id":"ch2_optional_survey_done","label":"限定遊戲獎勵","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"player","expression":"neutral","text":"這份問卷已完成，獎勵也已經領取。"}],"choices":[],"endText":"你離開攤位。"},{"id":"ch2_optional_survey_contact_school","label":"新訊息","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"surprised"}],"lines":[{"speakerId":"player","expression":"surprised","text":"收到一則「學生限定活動」訊息，內容提到了問卷中提供的學校資料。"}],"choices":[],"endText":"第三方訊息已記錄。"},{"id":"ch2_optional_survey_contact_email","label":"新訊息","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"surprised"}],"lines":[{"speakerId":"player","expression":"surprised","text":"收到一則寄到問卷聯絡信箱的特別優惠。"}],"choices":[],"endText":"第三方訊息已記錄。"},{"id":"ch2_optional_survey_contact_phone","label":"新訊息","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"surprised"}],"lines":[{"speakerId":"player","expression":"surprised","text":"手機收到一則和活動獎勵有關的推廣訊息。"}],"choices":[],"endText":"第三方訊息已記錄。"},{"id":"ch2_optional_survey_contact_account","label":"新訊息","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"surprised"}],"lines":[{"speakerId":"player","expression":"surprised","text":"遊戲帳號收到一則依照遊玩偏好整理的推薦訊息。"}],"choices":[],"endText":"第三方訊息已記錄。"},{"id":"ch2_optional_survey_contact_generic","label":"新訊息","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"player","expression":"thinking","text":"問卷攤位送來一般獎勵目錄更新，沒有提到你略過的附加資料。"}],"choices":[],"endText":"第三方訊息已記錄。"},{"id":"ch2_npc_female_smalltalk","label":"活動參加者","sceneId":"ch2_community_event","participants":[{"characterId":"ch2_npc_female_01","position":"left","expression":"neutral"},{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"ch2_npc_female_01","expression":"neutral","text":"活動會場比想像中還大，我正在慢慢逛。"}],"choices":[],"endText":"對話結束。"},{"id":"ch2_optional_follower_current_now","label":"活動參加者","sceneId":"ch2_community_event","participants":[{"characterId":"event_visitor","position":"left","expression":"neutral"},{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"event_visitor","expression":"neutral","text":"不好意思，可以問一下嗎？"},{"speakerId":"player","expression":"neutral","text":"嗯？"},{"speakerId":"event_visitor","expression":"neutral","text":"你是不是跟 MIO 一起來的？"},{"speakerId":"player","expression":"thinking","text":"對啊……怎麼了？"},{"speakerId":"event_visitor","expression":"neutral","text":"我剛剛看到她的貼文。"},{"speakerId":"event_visitor","expression":"neutral","text":"想說看起來像這邊的活動，就過來看看。"},{"speakerId":"player","expression":"thinking","text":"你認識她？"},{"speakerId":"event_visitor","expression":"neutral","text":"沒有啊，我有看過她的 ECHO 而已。"},{"speakerId":"player","expression":"surprised","text":"喔……"},{"speakerId":"event_visitor","expression":"neutral","text":"她現在也在這附近嗎？"}],"choices":["ch2_looking_mio_there","ch2_looking_mio_unsure","ch2_looking_mio_why"],"endText":"你想了想該怎麼回答。"},{"id":"ch2_looking_for_mio_after_response","label":"活動參加者","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"player","expression":"thinking","text":"他根本不認識 MIO……"},{"speakerId":"player","expression":"thinking","text":"只是看到貼文，就找到這裡來了。"},{"speakerId":"player","expression":"determined","text":"還是跟 MIO 說一下好了。"}],"choices":[],"endText":"主線任務已更新：回去找 MIO。"},{"id":"ch2_male_recognition_approach","label":"活動參加者","sceneId":"ch2_community_event","participants":[{"characterId":"event_visitor","position":"left","expression":"neutral"},{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"event_visitor","expression":"neutral","text":"不好意思，你是不是跟 MIO 一起的？"},{"speakerId":"player","expression":"thinking","text":"……你認識她？"},{"speakerId":"event_visitor","expression":"neutral","text":"不認識啦，我剛剛在 ECHO 上看到照片。"},{"speakerId":"event_visitor","expression":"neutral","text":"看背景覺得活動好像就在這附近，就過來看看。"},{"speakerId":"player","expression":"surprised","text":"你是看到照片找到這裡的？"},{"speakerId":"event_visitor","expression":"neutral","text":"嗯，照片裡其實滿好認的。"},{"speakerId":"event_visitor","expression":"neutral","text":"我只是想看看活動而已。"},{"speakerId":"player","expression":"thinking","text":"……"}],"choices":[],"endText":"主線任務已更新：回去找 MIO。"},{"id":"ch2_optional_follower_general_now","label":"活動參加者","sceneId":"ch2_community_event","participants":[{"characterId":"event_visitor","position":"left","expression":"neutral"},{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"event_visitor","expression":"neutral","text":"不好意思。你是不是跟 MIO 一起來的？"},{"speakerId":"player","expression":"thinking","text":"怎麼了？"},{"speakerId":"event_visitor","expression":"neutral","text":"我剛剛看到她發的照片。照片看起來就在這附近，所以想說過來看看。"},{"speakerId":"player","expression":"thinking","text":"……你認識她嗎？"},{"speakerId":"event_visitor","expression":"neutral","text":"沒有，我只是有看她的貼文。"},{"speakerId":"player","expression":"thinking","text":"……我知道了。這件事還是跟 MIO 說一下比較好。"}],"choices":[],"endText":"主線任務已更新：回去告訴 MIO 剛才發生的事。"},{"id":"ch2_optional_follower_none_now","label":"活動參加者","sceneId":"ch2_community_event","participants":[{"characterId":"event_visitor","position":"left","expression":"neutral"},{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"event_visitor","expression":"neutral","text":"不好意思。你是不是跟 MIO 一起來的？"},{"speakerId":"event_visitor","expression":"neutral","text":"我剛剛看到她發的照片。雖然沒有地址，背景的帳棚和旗幟很像這個會場。"},{"speakerId":"player","expression":"thinking","text":"……你認識她嗎？"},{"speakerId":"event_visitor","expression":"neutral","text":"沒有，我只是有看她的貼文，所以想說過來看看。"},{"speakerId":"player","expression":"thinking","text":"……我知道了。這件事還是跟 MIO 說一下比較好。"}],"choices":[],"endText":"主線任務已更新：回去告訴 MIO 剛才發生的事。"},{"id":"ch2_optional_follower_later","label":"活動參加者","sceneId":"ch2_community_event","participants":[{"characterId":"event_visitor","position":"left","expression":"neutral"},{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"event_visitor","expression":"neutral","text":"不好意思。你是不是跟 MIO 一起來的？"},{"speakerId":"event_visitor","expression":"neutral","text":"我剛看到她之前存下來的照片。照片看得出是在活動會場，所以想說過來看看。"},{"speakerId":"player","expression":"thinking","text":"……你認識她嗎？"},{"speakerId":"event_visitor","expression":"neutral","text":"沒有，我只是有看她的貼文。"},{"speakerId":"player","expression":"thinking","text":"……我知道了。這件事還是跟 MIO 說一下比較好。"}],"choices":[],"endText":"主線任務已更新：回去告訴 MIO 剛才發生的事。"},{"id":"ch2_optional_follower_ask_mio","label":"先詢問 MIO","sceneId":"ch2_community_event","participants":[{"characterId":"mio","position":"left","expression":"thinking"},{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"player","expression":"neutral","text":"有人看見你的貼文，問我你在哪裡。你認識他嗎？"},{"speakerId":"mio","expression":"surprised","text":"誰？我不認識。先不要告訴他我的位置。"},{"speakerId":"player","expression":"neutral","text":"好，我會跟他說。"},{"speakerId":"event_visitor","expression":"neutral","text":"了解，那我不打擾了。"}],"choices":[],"endText":"活動參加者接受回覆後離開。"},{"id":"ch2_optional_follower_done","label":"活動參加者","sceneId":"ch2_community_event","participants":[{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"event_visitor","expression":"neutral","text":"謝謝，剛才的事情我知道了。"}],"choices":[],"endText":"對話結束。"},{"id":"ch2_report_to_mio","label":"回去找 MIO","sceneId":"ch2_community_event","participants":[{"characterId":"mio","position":"left","expression":"surprised"},{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"player","expression":"thinking","text":"MIO，剛剛有個人來問我妳在哪。"},{"speakerId":"mio","expression":"surprised","text":"蛤？誰？"},{"speakerId":"player","expression":"thinking","text":"我也不認識。"},{"speakerId":"mio","expression":"surprised","text":"你不認識？"},{"speakerId":"player","expression":"thinking","text":"嗯。他說他有看過妳的 ECHO。"},{"speakerId":"player","expression":"thinking","text":"看到剛剛那張照片，覺得應該是這附近的活動，就跑來了。"},{"speakerId":"mio","expression":"surprised","text":"真的假的……"},{"speakerId":"mio","expression":"thinking","text":"可是我又沒有把地址打上去。"},{"speakerId":"player","expression":"thinking","text":"可能也不一定要有地址吧。"},{"speakerId":"mio","expression":"thinking","text":"……"},{"speakerId":"player","expression":"neutral","text":"照片裡就有活動的東西，而且又是今天拍的。"},{"speakerId":"mio","expression":"surprised","text":"這樣就找得到喔……"},{"speakerId":"player","expression":"neutral","text":"至少他真的找來了。"},{"speakerId":"mio","expression":"thinking","text":"好吧……我下次真的要多看一下再發。"}],"choices":[],"endText":"照片分享後的反應已處理。"},{"id":"ch2_act1_lower_mio","label":"和 MIO 聊聊","sceneId":"ch2_community_event","participants":[{"characterId":"mio","position":"left","expression":"thinking"},{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"mio","expression":"thinking","text":"欸，剛剛那張有人回了。"},{"speakerId":"player","expression":"neutral","text":"我有看到。"},{"speakerId":"mio","expression":"surprised","text":"有人一下就認出是今天的活動耶。"},{"speakerId":"player","expression":"thinking","text":"可能背景滿明顯的吧。"},{"speakerId":"mio","expression":"neutral","text":"也是。"},{"speakerId":"mio","expression":"thinking","text":"下次拍照可能也要看看後面拍到什麼。"}],"choices":[],"endText":"照片分享後的反應已處理。"},{"id":"ch2_act1_lower_mio_draft","label":"和 MIO 聊聊","sceneId":"ch2_community_event","participants":[{"characterId":"mio","position":"left","expression":"neutral"},{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"mio","expression":"neutral","text":"照片還留在草稿裡對吧？"},{"speakerId":"player","expression":"neutral","text":"嗯，還沒有發布。"},{"speakerId":"mio","expression":"thinking","text":"我剛剛再看一次，背景的活動標誌其實滿明顯的。"},{"speakerId":"player","expression":"thinking","text":"之後要發的話，再一起確認一下。"},{"speakerId":"mio","expression":"happy","text":"好啊。"}],"choices":[],"endText":"照片分享後的反應已處理。"},{"id":"ch2_kai_reward_booth","label":"活動會場","sceneId":"ch2_community_event","participants":[{"characterId":"kai","position":"left","expression":"happy"},{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"kai","expression":"happy","text":"欸，你也逛到這邊啦。"},{"speakerId":"player","expression":"neutral","text":"你在看什麼？"},{"speakerId":"kai","expression":"happy","text":"那邊好像有個遊戲活動，會送點數跟造型。"},{"speakerId":"player","expression":"thinking","text":"你有去？"},{"speakerId":"kai","expression":"happy","text":"有啊，剛剛玩了一下。"},{"speakerId":"kai","expression":"neutral","text":"你有興趣可以自己去看看。"},{"speakerId":"player","expression":"happy","text":"好啊。"}],"choices":[],"endText":"KAI 繼續在攤位附近逛著。"},{"id":"ch2_optional_mio_exact_consequence","label":"MIO","sceneId":"ch2_community_event","participants":[{"characterId":"mio","position":"left","expression":"surprised"},{"characterId":"player","position":"right","expression":"nervous"}],"lines":[{"speakerId":"mio","expression":"surprised","text":"剛剛有人突然跑來找我。是你告訴他我在這裡嗎？"},{"speakerId":"player","expression":"nervous","text":"嗯，他說看過你的貼文。"},{"speakerId":"mio","expression":"thinking","text":"下次先跟我說一下。我不一定希望沒見過的人知道我的精確位置。"}],"choices":[],"endText":"MIO 說明了自己的想法。"},{"id":"ch2_act2_bridge","label":"會場廣播","sceneId":"ch2_community_event","participants":[{"characterId":"mio","position":"left","expression":"happy"},{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"mio","expression":"neutral","text":"（會場廣播）下一場活動即將開始，有興趣的參加者可以往活動區移動。"},{"speakerId":"mio","expression":"surprised","text":"欸，好像要開始了。"},{"speakerId":"player","expression":"neutral","text":"要去看看嗎？"},{"speakerId":"mio","expression":"happy","text":"走啊。"}],"choices":[],"endText":"主線任務已更新：前往活動區。"},{"id":"ch2_rin_activity_wait","label":"RIN","sceneId":"ch2_community_event","participants":[{"characterId":"rin","position":"left","expression":"happy"}],"lines":[{"speakerId":"rin","expression":"happy","text":"活動好像快開始了，我在這邊等你們。"}],"choices":[],"endText":"RIN 留在活動區附近。"},{"id":"ch2_act2_activity_arrival","label":"活動區","sceneId":"ch2_community_event","participants":[{"characterId":"rin","position":"left","expression":"happy"},{"characterId":"mio","position":"right","expression":"happy"},{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"rin","expression":"happy","text":"你們終於逛過來啦。"},{"speakerId":"mio","expression":"surprised","text":"妳一直在這喔？"},{"speakerId":"rin","expression":"neutral","text":"差不多啊，剛剛去前面晃了一下。"},{"speakerId":"mio","expression":"happy","text":"欸欸，這邊拍起來應該不錯。"},{"speakerId":"player","expression":"thinking","text":"妳今天到底要拍幾張。"},{"speakerId":"mio","expression":"happy","text":"出來玩就是要拍啊。"},{"speakerId":"rin","expression":"happy","text":"她今天不拍夠不會回家的啦。"},{"speakerId":"mio","expression":"surprised","text":"哪有！"},{"speakerId":"player","expression":"happy","text":"好啦，站好。"}],"choices":[],"endText":"你替 MIO 拍下第二張照片。"},{"id":"ch2_act2_photo_preview","label":"照片預覽","sceneId":"ch2_community_event","environmentImage":"assets/images/ch2/echo/ch2_mio_photo_02.png","environmentAlt":"MIO 在社區活動中拍下的第二張正式照片","participants":[{"characterId":"mio","position":"left","expression":"happy"}],"lines":[{"speakerId":"mio","expression":"happy","text":"這張也不錯耶。"},{"speakerId":"player","expression":"thinking","text":"那就看看要分享給誰。"}],"choices":[],"endText":"開啟 ECHO 新貼文。"},{"id":"ch2_act2_post_photo","label":"看照片","sceneId":"ch2_community_event","participants":[{"characterId":"mio","position":"left","expression":"happy"},{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"mio","expression":"happy","text":"給我看一下。"},{"speakerId":"player","expression":"neutral","text":"妳不是剛剛看過了。"},{"speakerId":"mio","expression":"happy","text":"我要看你選哪張啊。"},{"speakerId":"player","expression":"neutral","text":"就這張。"},{"speakerId":"mio","expression":"happy","text":"嗯，可以。"}],"choices":[],"endText":"RIN 也走近看了看照片。"},{"id":"ch2_act2_rin_public","label":"RIN","sceneId":"ch2_community_event","participants":[{"characterId":"rin","position":"left","expression":"thinking"},{"characterId":"mio","position":"right","expression":"happy"}],"lines":[{"speakerId":"rin","expression":"surprised","text":"欸，我看到你們剛剛那張了。"},{"speakerId":"mio","expression":"happy","text":"很快吧。"},{"speakerId":"rin","expression":"surprised","text":"超快。"},{"speakerId":"rin","expression":"thinking","text":"而且已經有人在回了。"},{"speakerId":"player","expression":"surprised","text":"真的？"},{"speakerId":"rin","expression":"neutral","text":"嗯。"},{"speakerId":"rin","expression":"surprised","text":"等一下。"},{"speakerId":"player","expression":"thinking","text":"怎麼了？"},{"speakerId":"rin","expression":"thinking","text":"後面是不是也拍到其他人？"},{"speakerId":"mio","expression":"surprised","text":"好像有。"},{"speakerId":"player","expression":"thinking","text":"剛剛沒注意到。"}],"choices":[],"endText":"大家重新看了一次照片背景。"},{"id":"ch2_act2_rin_friends","label":"RIN","sceneId":"ch2_community_event","participants":[{"characterId":"rin","position":"left","expression":"thinking"},{"characterId":"mio","position":"right","expression":"happy"}],"lines":[{"speakerId":"rin","expression":"happy","text":"欸，我剛剛滑到你們那張照片了。"},{"speakerId":"mio","expression":"happy","text":"怎樣，拍得不錯吧。"},{"speakerId":"rin","expression":"thinking","text":"妳只在意這個喔。"},{"speakerId":"mio","expression":"neutral","text":"不然咧？"},{"speakerId":"rin","expression":"thinking","text":"我是看到後面好像也拍到其他人。"},{"speakerId":"player","expression":"surprised","text":"哪裡？"},{"speakerId":"rin","expression":"neutral","text":"這邊啊。"},{"speakerId":"player","expression":"thinking","text":"喔……真的耶。"}],"choices":[],"endText":"大家重新看了一次照片背景。"},{"id":"ch2_act2_rin_selected_visible","label":"RIN","sceneId":"ch2_community_event","participants":[{"characterId":"rin","position":"left","expression":"thinking"},{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"rin","expression":"happy","text":"我看到你剛剛傳的那張了。"},{"speakerId":"player","expression":"neutral","text":"喔，因為我有選妳。"},{"speakerId":"rin","expression":"neutral","text":"嗯。"},{"speakerId":"rin","expression":"thinking","text":"可是你看後面。"},{"speakerId":"player","expression":"thinking","text":"後面？"},{"speakerId":"rin","expression":"thinking","text":"是不是也有拍到其他人？"},{"speakerId":"player","expression":"surprised","text":"真的耶。"}],"choices":[],"endText":"大家重新看了一次照片背景。"},{"id":"ch2_act2_rin_selected_hidden","label":"RIN","sceneId":"ch2_community_event","participants":[{"characterId":"rin","position":"left","expression":"thinking"},{"characterId":"mio","position":"right","expression":"happy"}],"lines":[{"speakerId":"rin","expression":"neutral","text":"剛剛那張拍得怎樣？"},{"speakerId":"mio","expression":"happy","text":"我覺得不錯啊。"},{"speakerId":"rin","expression":"neutral","text":"給我看一下。"},{"speakerId":"mio","expression":"happy","text":"妳自己看。"},{"speakerId":"rin","expression":"thinking","text":"欸，後面是不是也拍到其他人？"},{"speakerId":"player","expression":"surprised","text":"真的耶。"}],"choices":[],"endText":"RIN 是在現場看見照片內容。"},{"id":"ch2_act2_rin_private","label":"RIN","sceneId":"ch2_community_event","participants":[{"characterId":"rin","position":"left","expression":"thinking"},{"characterId":"mio","position":"right","expression":"happy"}],"lines":[{"speakerId":"rin","expression":"neutral","text":"拍完啦？"},{"speakerId":"mio","expression":"happy","text":"拍完了。"},{"speakerId":"rin","expression":"neutral","text":"我看看。"},{"speakerId":"mio","expression":"happy","text":"喏。"},{"speakerId":"rin","expression":"surprised","text":"欸，等一下。"},{"speakerId":"player","expression":"thinking","text":"怎麼了？"},{"speakerId":"rin","expression":"thinking","text":"後面是不是也有人？"},{"speakerId":"mio","expression":"surprised","text":"真的耶。"},{"speakerId":"player","expression":"thinking","text":"剛剛完全沒注意到。"}],"choices":[],"endText":"RIN 是在現場看見照片內容。"},{"id":"ch2_act2_rin_reflection","label":"活動區","sceneId":"ch2_community_event","participants":[{"characterId":"rin","position":"left","expression":"thinking"},{"characterId":"mio","position":"right","expression":"neutral"},{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"rin","expression":"thinking","text":"我是覺得，如果那個是我的話……"},{"speakerId":"rin","expression":"thinking","text":"我可能會想先知道這張照片會被放去哪裡。"},{"speakerId":"mio","expression":"neutral","text":"可是他們只是剛好在後面耶。"},{"speakerId":"rin","expression":"neutral","text":"我知道啊。"},{"speakerId":"rin","expression":"thinking","text":"所以我才說，如果是我的話。"},{"speakerId":"player","expression":"thinking","text":"嗯……"}],"choices":[],"endText":"大家暫時沒有再多說，繼續逛活動會場。"},{"id":"ch2_act2_photo_intro","label":"活動照片攤位","sceneId":"ch2_community_event","participants":[{"characterId":"mio","position":"left","expression":"happy"},{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"mio","expression":"happy","text":"這張也拍得不錯。我想把它發成一般貼文。"},{"speakerId":"player","expression":"thinking","text":"那要讓哪些人看到？"}],"choices":[],"endText":"開啟 ECHO 貼文設定。"},{"id":"ch2_act2_consequence_public","label":"貼文反應","sceneId":"ch2_community_event","participants":[{"characterId":"mio","position":"left","expression":"surprised"}],"lines":[{"speakerId":"event_visitor","expression":"neutral","text":"剛才在公開動態看到這張照片。活動真的很熱鬧。"},{"speakerId":"mio","expression":"surprised","text":"原來不認識的人也會看到。公開貼文確實適合宣傳，但這張原本只是想分享近況。"}],"choices":[],"endText":"公開範圍讓更多活動參加者看見貼文。"},{"id":"ch2_act2_consequence_friends","label":"貼文反應","sceneId":"ch2_community_event","participants":[{"characterId":"mio","position":"left","expression":"thinking"}],"lines":[{"speakerId":"event_visitor","expression":"neutral","text":"我是之前活動加到的聯絡人。剛剛在朋友動態看到照片。"},{"speakerId":"mio","expression":"thinking","text":"平台上的朋友裡，也有很久沒聯絡或只見過一次的人。"}],"choices":[],"endText":"不同關係類型的朋友都可能看到貼文。"},{"id":"ch2_act2_consequence_selected","label":"貼文反應","sceneId":"ch2_community_event","participants":[{"characterId":"mio","position":"left","expression":"happy"}],"lines":[{"speakerId":"mio","expression":"happy","text":"只有你選的那些人回覆，大家談的也都是今天的活動。"}],"choices":[],"endText":"反應集中在選定的觀看對象。"},{"id":"ch2_act2_consequence_private","label":"貼文反應","sceneId":"ch2_community_event","participants":[{"characterId":"mio","position":"left","expression":"thinking"}],"lines":[{"speakerId":"mio","expression":"thinking","text":"你把照片留成只有自己能看嗎？我本來是想傳給大家看，不過先保存也可以。"}],"choices":[],"endText":"照片被保留，但原本的分享目的也跟著改變。"},{"id":"ch2_consent_foreshadow","label":"會場一角","sceneId":"ch2_community_event","participants":[],"lines":[{"speakerId":"event_visitor","expression":"neutral","text":"剛剛那張可以不要公開嗎？"},{"speakerId":"event_visitor","expression":"neutral","text":"為什麼？拍得很好看啊。"},{"speakerId":"event_visitor","expression":"neutral","text":"我就不想放公開。"},{"speakerId":"event_visitor","expression":"neutral","text":"喔，好。"}],"choices":[],"endText":"兩位參加者繼續整理照片。"},{"id":"ch2_rin_ambient_intro","label":"RIN","sceneId":"ch2_community_event","participants":[{"characterId":"rin","position":"left","expression":"happy"},{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"rin","expression":"happy","text":"你也來啦。"},{"speakerId":"player","expression":"neutral","text":"嗯，MIO 傳訊息叫我過來。"},{"speakerId":"rin","expression":"happy","text":"我也是。"},{"speakerId":"rin","expression":"thinking","text":"這邊比我想像中還多人。"},{"speakerId":"player","expression":"neutral","text":"妳逛過了？"},{"speakerId":"rin","expression":"neutral","text":"還沒，我才剛走到這邊。"},{"speakerId":"rin","expression":"happy","text":"我先去看看，等等再聊。"}],"choices":[],"endText":"RIN 繼續逛會場。"},{"id":"ch2_rin_wait","label":"RIN","sceneId":"ch2_community_event","participants":[{"characterId":"rin","position":"left","expression":"happy"}],"lines":[{"speakerId":"rin","expression":"happy","text":"我先去逛一下，等等再聊。"}],"choices":[],"endText":"RIN 繼續逛會場。"},{"id":"ch2_kai_ambient_intro","label":"KAI","sceneId":"ch2_community_event","participants":[{"characterId":"kai","position":"left","expression":"happy"},{"characterId":"player","position":"right","expression":"neutral"}],"lines":[{"speakerId":"kai","expression":"happy","text":"欸，你也來了。"},{"speakerId":"player","expression":"neutral","text":"你什麼時候到的？"},{"speakerId":"kai","expression":"neutral","text":"剛到沒多久。"},{"speakerId":"kai","expression":"happy","text":"我先隨便逛逛。"},{"speakerId":"player","expression":"happy","text":"好啊，等等再找你。"}],"choices":[],"endText":"KAI 繼續逛會場。"},{"id":"ch2_kai_ambient_repeat","label":"KAI","sceneId":"ch2_community_event","participants":[{"characterId":"kai","position":"left","expression":"happy"}],"lines":[{"speakerId":"kai","expression":"happy","text":"這邊活動還滿多的。"}],"choices":[],"endText":"KAI 繼續逛會場。"},{"id":"ch2_act2_meet_rin","label":"活動會場","sceneId":"ch2_community_event","participants":[{"characterId":"rin","position":"left","expression":"happy"},{"characterId":"mio","position":"right","expression":"happy"}],"lines":[{"speakerId":"rin","expression":"happy","text":"你們都在這裡！花架那邊好像可以拍團體照。"},{"speakerId":"mio","expression":"happy","text":"好啊，大家一起去。"}],"choices":[],"endText":"大家準備前往團體拍照區。"},{"id":"ch2_act3_announcement","label":"活動會場","sceneId":"ch2_community_event","participants":[{"characterId":"mio","position":"left","expression":"happy"},{"characterId":"rin","position":"right","expression":"happy"}],"lines":[{"speakerId":"mio","expression":"neutral","text":"（會場廣播）等等這邊要拍合照喔！"},{"speakerId":"rin","expression":"happy","text":"欸，他們要拍合照了。"},{"speakerId":"mio","expression":"happy","text":"走啊。"},{"speakerId":"player","expression":"thinking","text":"妳還要拍喔？"},{"speakerId":"mio","expression":"happy","text":"這次又不是只有我。"},{"speakerId":"rin","expression":"happy","text":"走啦。"}],"choices":[]},{"id":"ch2_act3_group_photo_staging","label":"團體拍照區","sceneId":"ch2_community_event","participants":[{"characterId":"mio","position":"left","expression":"happy"},{"characterId":"rin","position":"right","expression":"happy"}],"lines":[{"speakerId":"mio","expression":"happy","text":"RIN，妳站過來一點啦。"},{"speakerId":"rin","expression":"neutral","text":"我有啊。"},{"speakerId":"mio","expression":"happy","text":"再過來一點。"},{"speakerId":"rin","expression":"thinking","text":"這樣？"},{"speakerId":"mio","expression":"happy","text":"對。"},{"speakerId":"player","expression":"neutral","text":"好了喔。"},{"speakerId":"mio","expression":"surprised","text":"等一下等一下。"},{"speakerId":"player","expression":"thinking","text":"又怎樣？"},{"speakerId":"mio","expression":"happy","text":"……好了。"},{"speakerId":"rin","expression":"happy","text":"快拍啦。"}],"choices":[]},{"id":"ch2_act3_group_photo_preview","label":"合照預覽","sceneId":"ch2_community_event","participants":[],"environment":true,"visual":{"type":"photo","asset":"assets/images/ch2/echo/ch2_group_photo_01.png","alt":"大家在活動會場拍下的團體照","fit":"contain","position":"center"},"lines":[{"speakerId":"player","expression":"neutral","text":"照片拍好了。"}],"choices":[]},{"id":"ch2_act3_group_photo_choice","label":"團體拍照區","sceneId":"ch2_community_event","participants":[],"lines":[{"speakerId":"player","expression":"thinking","text":"要直接發嗎？"}],"choices":["ch2_consent_ask_first","ch2_consent_continue"]},{"id":"ch2_act3_consent_preferences","label":"拍照區","sceneId":"ch2_community_event","participants":[{"characterId":"mio","position":"left","expression":"happy"},{"characterId":"rin","position":"right","expression":"thinking"}],"lines":[{"speakerId":"player","expression":"neutral","text":"欸，這張我等等可能會發 ECHO，你們可以嗎？"},{"speakerId":"mio","expression":"happy","text":"可以啊。"},{"speakerId":"rin","expression":"neutral","text":"可以。"},{"speakerId":"rin","expression":"thinking","text":"不過不要公開就好。"},{"speakerId":"player","expression":"neutral","text":"好。"}],"choices":[]},{"id":"ch2_act3_consent_conflict_public","label":"團體照反應","sceneId":"ch2_community_event","participants":[{"characterId":"rin","position":"left","expression":"surprised"}],"lines":[{"speakerId":"rin","expression":"surprised","text":"你不是說會先問嗎？"},{"speakerId":"player","expression":"neutral","text":"有啊。"},{"speakerId":"rin","expression":"thinking","text":"可是我剛剛說不想公開。"},{"speakerId":"player","expression":"thinking","text":"……"}],"choices":["ch2_consent_reask","ch2_consent_change_audience","ch2_consent_delete_post","ch2_consent_keep_post"]},{"id":"ch2_act3_consent_conflict_no_ask","label":"團體照反應","sceneId":"ch2_community_event","participants":[{"characterId":"rin","position":"left","expression":"surprised"}],"lines":[{"speakerId":"rin","expression":"surprised","text":"等一下，你已經發了？"},{"speakerId":"player","expression":"neutral","text":"嗯。"},{"speakerId":"rin","expression":"thinking","text":"你剛剛沒有問我耶。"},{"speakerId":"player","expression":"thinking","text":"……"}],"choices":["ch2_consent_reask","ch2_consent_change_audience","ch2_consent_delete_post","ch2_consent_keep_post"]},{"id":"ch2_act3_continue_to_post","label":"開啟 ECHO","sceneId":"ch2_community_event","participants":[],"lines":[{"speakerId":"player","expression":"neutral","text":"打開 ECHO 看看。"}],"choices":[]},{"id":"ch2_act3_consent_conflict","label":"團體照反應","sceneId":"ch2_community_event","participants":[{"characterId":"rin","position":"left","expression":"thinking"}],"lines":[{"speakerId":"rin","expression":"thinking","text":"範圍存好了，但還有事情要處理。"}],"choices":["ch2_consent_reask","ch2_consent_change_audience","ch2_consent_delete_post","ch2_consent_keep_post"]},{"id":"ch2_act3_no_conflict","label":"團體照反應","sceneId":"ch2_community_event","participants":[{"characterId":"rin","position":"left","expression":"happy"}],"lines":[{"speakerId":"rin","expression":"happy","text":"嗯，這樣可以。"}],"choices":[]},{"id":"ch2_act3_repair_changed","label":"修改分享對象","sceneId":"ch2_community_event","participants":[{"characterId":"rin","position":"left","expression":"neutral"}],"lines":[{"speakerId":"rin","expression":"neutral","text":"謝謝你照約定調整。之前看過的人可能還留有副本。"}],"choices":[]},{"id":"ch2_act3_repair_deleted","label":"刪除貼文","sceneId":"ch2_community_event","participants":[{"characterId":"rin","position":"left","expression":"neutral"}],"lines":[{"speakerId":"rin","expression":"neutral","text":"貼文已刪除，現在看不到了。但別人可能已經存過照片。"}],"choices":[]},{"id":"ch2_act3_repair_kept","label":"保持原樣","sceneId":"ch2_community_event","participants":[{"characterId":"rin","position":"left","expression":"thinking"}],"lines":[{"speakerId":"rin","expression":"thinking","text":"你保留了貼文，我的疑慮還沒有解決。"}],"choices":[]},{"id":"ch2_final_photo_keeper_intro","label":"陌生空間","sceneId":"ch2_final_data_world","participants":[{"characterId":"photo_keeper","position":"left","expression":"thinking"},{"characterId":"player","position":"right","expression":"surprised"}],"lines":[{"speakerId":"photo_keeper","expression":"neutral","text":"你還是走到這裡了。"},{"speakerId":"player","expression":"surprised","text":"這裡和之前的資料世界不一樣。"},{"speakerId":"photo_keeper","expression":"thinking","text":"這裡留下的，是一路累積下來的資訊與痕跡。"},{"speakerId":"photo_keeper","expression":"neutral","text":"先看看周圍，再沿著前方繼續走吧。"}],"choices":[],"endText":"PHOTO KEEPER 留在入口附近。"},{"id":"ch2_final_photo_keeper_repeat","label":"陌生空間","sceneId":"ch2_final_data_world","participants":[{"characterId":"photo_keeper","position":"left","expression":"neutral"}],"lines":[{"speakerId":"photo_keeper","expression":"neutral","text":"別急。先看看這個空間，再沿著前方走。"}],"choices":[],"endText":"你重新望向陌生空間的深處。"},{"id":"ch3_intro","label":"第三章 · 資料蒐集與使用","sceneId":"ch3_school","participants":[{"characterId":"photo_keeper","position":"left","expression":"neutral"},{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"photo_keeper","text":"你之後還會留下新的東西。","expression":"thinking"},{"speakerId":"player","text":"等一下！如果我今天一張照片都沒發呢？","expression":"neutral"},{"speakerId":"photo_keeper","text":"那就看看，今天你按了什麼。","expression":"neutral"},{"speakerId":"player","text":"……一回神，我已經站在學校走廊。右上方傳來 MIO 的聲音。","expression":"neutral"}],"choices":[],"endText":"隔天早上 · 校園走廊"},{"id":"ch3_mio","label":"下課前的三趟快遞","sceneId":"ch3_school","participants":[{"characterId":"mio","position":"left","expression":"neutral"},{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"mio","text":"最後一顆！欸，怎麼又滑過頭了？","expression":"surprised"},{"speakerId":"player","text":"你在玩什麼？","expression":"neutral"},{"speakerId":"mio","text":"《星港快遞》。飛船一出發，要撞到牆才停得下來。","expression":"happy"},{"speakerId":"mio","text":"我想拿金色飛船。它說填個代號就送。你要不要也試試？","expression":"neutral"},{"speakerId":"player","text":"這次沒發照片。我倒想看看，它會記住什麼。","expression":"thinking"}],"choices":[],"endText":"開啟《星港快遞》"},{"id":"ch3_kai","label":"KAI 的航行筆記","sceneId":"ch3_school","participants":[{"characterId":"kai","position":"left","expression":"neutral"},{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"kai","text":"先想你要在哪裡停，再決定往哪邊飛。","expression":"neutral"},{"speakerId":"kai","text":"我沒開定位，自己選了港口。照樣飛得動。","expression":"neutral"},{"speakerId":"player","text":"原來它只是想幫我省下選港口那一步。","expression":"neutral"}],"choices":[],"endText":"繼續探索走廊。"},{"id":"ch3_board","label":"走廊公布欄","sceneId":"ch3_school","participants":[{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"player","text":"星港聯賽招募中。交出航行步數，星港就會把成績送到聯賽站。","expression":"neutral"},{"speakerId":"player","text":"小字還寫了……聯賽站有自己的成績表。我要是改變心意，得去哪裡撤下來？","expression":"thinking"}],"choices":[],"endText":"繼續探索走廊。"},{"id":"ch3_wait","label":"RIN 的疑問","sceneId":"ch3_school","participants":[{"characterId":"rin","position":"left","expression":"neutral"},{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"rin","text":"我的飛行紀錄裡，連我重飛幾次都有。我明明沒填過啊。","expression":"thinking"},{"speakerId":"rin","text":"去找旁邊的 MIO，飛完三趟再回來。我們比對看看。","expression":"neutral"}],"choices":[],"endText":"繼續探索走廊。"},{"id":"ch3_after","label":"金色飛船","sceneId":"ch3_school","participants":[{"characterId":"mio","position":"left","expression":"neutral"},{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"mio","text":"RIN 在我左邊。她發現遊戲裡有一本飛行紀錄，快去看看！","expression":"happy"}],"choices":[],"endText":"繼續探索走廊。"},{"id":"ch3_rin","label":"沒填過的數字","sceneId":"ch3_school","participants":[{"characterId":"rin","position":"left","expression":"neutral"},{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"rin","text":"這裡有你剛才的航行步數。是你自己打上去的嗎？","expression":"thinking"},{"speakerId":"player","text":"沒有。我只按了方向鍵。","expression":"neutral"},{"speakerId":"rin","text":"我本來以為，按下允許，跟送出一份資料是一樣的事。","expression":"neutral"},{"speakerId":"player","text":"我們來拆開看。哪些是我填的，哪些是我允許的，哪些是玩出來的？","expression":"neutral"}],"choices":[],"endText":"展開飛行紀錄"},{"id":"ch3_end","label":"下課鐘響了","sceneId":"ch3_school","participants":[{"characterId":"rin","position":"left","expression":"neutral"},{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"player","text":"原來我留下的不只有照片，連怎麼玩都能變成紀錄。","expression":"thinking"},{"speakerId":"rin","text":"通知設定和資料紀錄要分開確認。","expression":"neutral"},{"speakerId":"player","text":"下次我想先看看，它要拿資料做什麼。","expression":"neutral"},{"speakerId":"rin","text":"欸，MIO 傳了私人訊息來。她問能不能把我們剛才說的話貼到班群。","expression":"surprised"},{"speakerId":"player","text":"等一下，先問問訊息裡的人吧。","expression":"neutral"}],"choices":[],"endText":"寫下這趟航行的想法。"}]},"endings.json":{"endings":[]},"enemies.json":{"enemies":[{"id":"data_noise","displayName":"資料雜訊","maxHp":45,"attack":12,"defense":0,"emotion":"AWARENESS","weakness":"規律脈衝","intent":"釋放干擾訊號","actionName":"雜訊干擾","inflictedStatus":"CONFUSED","description":"由重複轉傳與破碎訊息形成的資料雜訊。"},{"id":"photo_fragment","displayName":"照片碎片","maxHp":52,"attack":11,"defense":5,"emotion":"AWARENESS","weakness":"照片邊緣的裁切痕跡","intent":"散出破碎影像","actionName":"碎片散射","inflictedStatus":"EXPOSED","description":"被裁切與轉傳後失去原意的照片碎片。"},{"id":"share_bug","displayName":"分享蟲","maxHp":44,"attack":15,"defense":0,"emotion":"IMPULSE","weakness":"分享範圍設定","intent":"快速複製照片","actionName":"連續轉傳","inflictedStatus":"OVERWHELMED","description":"把每一次點擊都變成更多副本的衝動分享程式。"},{"id":"tag_face","displayName":"人臉標記","maxHp":60,"attack":10,"defense":10,"emotion":"RESTRAINT","weakness":"錯誤的人臉標記","intent":"鎖定人物輪廓","actionName":"自動標記","inflictedStatus":"TRACKED","description":"將臉孔、名稱與照片強行連結的標記資料。"},{"id":"sharer","displayName":"SHARER","maxHp":58,"attack":14,"defense":4,"emotion":"IMPULSE","weakness":"分享範圍","intent":"把照片向外轉傳","actionName":"擴散分享","inflictedStatus":"OVERWHELMED","battleArt":"assets/enemies/sharer/battle.png","description":"在照片異常區反覆轉傳影像的普通敵人。"},{"id":"tracker","displayName":"TRACKER","maxHp":64,"attack":13,"defense":7,"emotion":"RESTRAINT","weakness":"零散位置資訊","intent":"拼接移動軌跡","actionName":"位置追蹤","inflictedStatus":"TRACKED","battleArt":"assets/enemies/tracker/battle.png","description":"收集照片背景與位置線索的普通敵人。"}]},"environment_dialogues.json":{"environmentDialogues":[{"id":"env_neighborhood_board_first","label":"社區公布欄","environmentImage":"assets/environment/boards/neighborhood_board.png","environmentAlt":"社區活動與居民合照公布欄","participants":[],"lines":[{"speakerId":"player","text":"上面貼著幾張活動海報。"},{"speakerId":"player","text":"旁邊還貼著幾張活動照片。"},{"speakerId":"player","text":"都是附近的活動。"}],"choices":[],"endText":"觀察結束。"},{"id":"env_neighborhood_board_repeat","label":"社區公布欄","environmentImage":"assets/environment/boards/neighborhood_board.png","environmentAlt":"社區活動與居民合照公布欄","participants":[],"lines":[{"speakerId":"player","text":"照片裡好像都是住在附近的人。"},{"speakerId":"player","text":"……連小朋友也拍進去了。"}],"choices":[],"endText":"觀察結束。"},{"id":"env_neighborhood_corner_board_first","label":"街角公布欄","environmentImage":"assets/environment/boards/neighborhood_board.png","environmentAlt":"街角活動時程與社區合照公布欄","participants":[],"lines":[{"speakerId":"player","text":"這裡貼著社區活動的時間表。"},{"speakerId":"player","text":"旁邊的合照裡，可以看見集合地點和參加的人。"},{"speakerId":"player","text":"原來是上週末的活動。"}],"choices":[],"endText":"觀察結束。"},{"id":"env_neighborhood_corner_board_repeat","label":"街角公布欄","environmentImage":"assets/environment/boards/neighborhood_board.png","environmentAlt":"街角活動時程與社區合照公布欄","participants":[],"lines":[{"speakerId":"player","text":"日期、地點，還有照片裡的人。"},{"speakerId":"player","text":"分開看都很普通，放在一起卻能知道不少事情。"}],"choices":[],"endText":"觀察結束。"},{"id":"env_school_front_board_first","label":"學校公布欄","environmentImage":"assets/environment/boards/school_front_board.png","environmentAlt":"學校活動、教師與班級照片公布欄","participants":[],"lines":[{"speakerId":"player","text":"上面貼著學校最近的活動海報。"},{"speakerId":"player","text":"運動會、社團活動、校外教學……"},{"speakerId":"player","text":"旁邊還有幾張老師們的照片。"},{"speakerId":"player","text":"老師的照片下面好像還寫了負責的活動。"}],"choices":[],"endText":"觀察結束。"},{"id":"env_school_front_board_repeat","label":"學校公布欄","environmentImage":"assets/environment/boards/school_front_board.png","environmentAlt":"學校活動、教師與班級照片公布欄","participants":[],"lines":[{"speakerId":"player","text":"如果只是要介紹活動……"},{"speakerId":"player","text":"需要放這麼多資料嗎？"}],"choices":[],"endText":"觀察結束。"},{"id":"env_school_activity_board_first","label":"走廊公布欄","environmentImage":"assets/environment/boards/school_interior_board.png","environmentAlt":"校舍走廊活動與作品照片牆","participants":[],"lines":[{"speakerId":"player","text":"上面貼滿了班級活動照片。"},{"speakerId":"player","text":"園遊會、運動會、校外教學……"},{"speakerId":"player","text":"好多照片。"}],"choices":[],"endText":"觀察結束。"},{"id":"env_school_activity_board_repeat","label":"走廊公布欄","environmentImage":"assets/environment/boards/school_interior_board.png","environmentAlt":"校舍走廊活動與作品照片牆","participants":[],"lines":[{"speakerId":"player","text":"有些人知道自己被貼在這裡嗎？"}],"choices":[],"endText":"觀察結束。"},{"id":"env_school_prank_photo_first","label":"公布欄","environmentImage":"assets/environment/boards/school_interior_board.png","environmentAlt":"活動照片旁被偷偷貼上的惡作劇照片","participants":[],"lines":[{"speakerId":"player","text":"正式的活動照片旁邊，不知道被誰偷偷貼了一張照片。"},{"speakerId":"player","text":"照片裡的學生剛好閉著眼睛，嘴裡還塞著食物。"},{"speakerId":"player","text":"下面有人用筆畫了一個很大的笑臉。"},{"speakerId":"player","text":"……誰貼的？"}],"choices":[],"endText":"觀察結束。"},{"id":"env_school_prank_photo_repeat","label":"公布欄","environmentImage":"assets/environment/boards/school_interior_board.png","environmentAlt":"活動照片旁被偷偷貼上的惡作劇照片","participants":[],"lines":[{"speakerId":"player","text":"旁邊有人寫：『超好笑。』"},{"speakerId":"player","text":"本人會覺得好笑嗎？"}],"choices":[],"endText":"觀察結束。"},{"id":"env_teacher_board_first","label":"教師介紹","environmentImage":"assets/environment/boards/school_front_board.png","environmentAlt":"教師、負責活動與班級照片介紹板","participants":[],"lines":[{"speakerId":"player","text":"上面排列著老師們的照片。"},{"speakerId":"player","text":"姓名、照片、負責班級……"},{"speakerId":"player","text":"旁邊還貼著活動分工表。"}],"choices":[],"endText":"觀察結束。"},{"id":"env_teacher_board_repeat","label":"教師介紹","environmentImage":"assets/environment/boards/school_front_board.png","environmentAlt":"教師、負責活動與班級照片介紹板","participants":[],"lines":[{"speakerId":"player","text":"原本分開看的時候，好像都很普通。"},{"speakerId":"player","text":"放在一起之後……"},{"speakerId":"player","text":"好像知道的事情突然變多了。"}],"choices":[],"endText":"觀察結束。"},{"id":"env_photo_street_board_first","label":"公布欄","environmentImage":"assets/environment/boards/photo_street_board.png","environmentAlt":"照片被複製、裁切與降低畫質的版本展示","participants":[],"lines":[{"speakerId":"player","text":"上面貼著幾張熟悉的照片。"},{"speakerId":"player","text":"……這不是剛才學校裡的照片嗎？"},{"speakerId":"player","text":"同一張照片又出現在另一張海報上。"},{"speakerId":"player","text":"再旁邊，還有一張。"},{"speakerId":"player","text":"為什麼到處都是？"}],"choices":[],"endText":"觀察結束。"},{"id":"env_photo_street_board_repeat","label":"公布欄","environmentImage":"assets/environment/boards/photo_street_board.png","environmentAlt":"照片被複製、裁切與降低畫質的版本展示","participants":[],"lines":[{"speakerId":"player","text":"有些照片甚至不是完整的。"},{"speakerId":"player","text":"制服。"},{"speakerId":"player","text":"書包。"},{"speakerId":"player","text":"教室。"},{"speakerId":"player","text":"活動時間。"},{"speakerId":"player","text":"不同照片裡的資訊，像是被放在了一起。"},{"speakerId":"player","text":"……"}],"choices":[],"endText":"觀察結束。"},{"id":"env_photo_street_copy_board_first","label":"照片展示板","environmentImage":"assets/environment/boards/photo_street_board.png","environmentAlt":"同一批照片在不同海報上重複出現","participants":[],"lines":[{"speakerId":"player","text":"這一排照片被貼在好幾張不同的海報上。"},{"speakerId":"player","text":"有的只留下人物，有的只裁到制服和背景。"},{"speakerId":"player","text":"明明是同一張照片，看起來卻像在說不同的事情。"}],"choices":[],"endText":"觀察結束。"},{"id":"env_photo_street_copy_board_repeat","label":"照片展示板","environmentImage":"assets/environment/boards/photo_street_board.png","environmentAlt":"同一批照片在不同海報上重複出現","participants":[],"lines":[{"speakerId":"player","text":"裁切沒有讓資訊消失。"},{"speakerId":"player","text":"制服、街道和活動時間，還是散落在不同版本裡。"}],"choices":[],"endText":"觀察結束。"},{"id":"env_memory_wall_first","label":"照片牆","participants":[],"lines":[{"speakerId":"player","text":"PLAYER 看見了很多熟悉的照片。"},{"speakerId":"player","text":"家庭照片。"},{"speakerId":"player","text":"學校活動。"},{"speakerId":"player","text":"街道。"},{"speakerId":"player","text":"朋友。"},{"speakerId":"player","text":"還有一些自己完全不記得被拍過的照片。"},{"speakerId":"player","text":"這些……都是我的？"}],"choices":[],"endText":"觀察結束。"},{"id":"env_memory_wall_repeat","label":"照片牆","participants":[],"lines":[{"speakerId":"player","text":"有些照片是 PLAYER 喜歡的。"},{"speakerId":"player","text":"有些照片卻讓 PLAYER 很想移開視線。"},{"speakerId":"player","text":"不是每一張照片……"},{"speakerId":"player","text":"我都希望別人看到。"}],"choices":[],"endText":"觀察結束。"},{"id":"env_memory_wall_right_first","label":"回憶照片牆","participants":[],"lines":[{"speakerId":"player","text":"另一面牆上，照片按照不同的時間排列。"},{"speakerId":"player","text":"家裡、學校、街道……同一個人出現在不同地方。"},{"speakerId":"player","text":"有些片段我記得，有些卻完全沒有印象。"}],"choices":[],"endText":"觀察結束。"},{"id":"env_memory_wall_right_repeat","label":"回憶照片牆","participants":[],"lines":[{"speakerId":"player","text":"從一張照片移到下一張，生活的軌跡好像慢慢連了起來。"},{"speakerId":"player","text":"但我不確定，自己是否希望別人也這樣看見。"}],"choices":[],"endText":"觀察結束。"},{"id":"ch1_kai_intro_after_prank","label":"第一章 · 相簿城鎮","participants":[{"characterId":"kai","position":"left","expression":"nervous"},{"characterId":"player","position":"right","expression":"thinking"}],"lines":[{"speakerId":"kai","expression":"nervous","text":"我只是發了一張照片。"},{"speakerId":"player","expression":"thinking","text":"……一張照片。"},{"speakerId":"kai","expression":"happy","text":"看到有趣的照片，我常常第一時間就想分享。"},{"speakerId":"player","expression":"thinking","text":"分享很快，但被拍到的人可能還沒準備好。"},{"speakerId":"kai","expression":"nervous","text":"那我至少先停一下，確認大家都同意。"}],"choices":[],"endText":"KAI 開始思考衝動分享可能造成的影響。"}]},"items.json":{"items":[]},"memories.json":{"memories":[{"id":"memory_01_home","completionFlag":"memory01Complete","legacyMemoryId":"family_consent","author":"PARENT","postText":"上學前拍一張 📷\n今天也要加油！","image":"assets/images/memories/ch1/memory_parent_home.png","alt":"PLAYER 站在住宅前拿著手機","questions":[{"prompt":"這張照片可能透露哪些資訊？","options":[{"id":"a","text":"PLAYER 喜歡什麼遊戲"},{"id":"b","text":"PLAYER 可能居住的環境或位置"},{"id":"c","text":"PLAYER 每天回家的確切時間"}],"correct":"b","correctFeedback":"住宅外觀、門牌附近環境、道路與周圍建築，都可能成為辨識生活範圍的線索。","incorrectFeedback":"再看看照片背景。照片透露的資訊不一定來自主角本人。"}]},{"id":"memory_02_park","completionFlag":"memory02Complete","legacyMemoryId":"school_identity","author":"PARENT","postText":"難得一起出門 ❤️\n今天在湖邊走了好久。","image":"assets/images/memories/ch1/memory_parent_park.png","alt":"PARENT 與 PLAYER 在湖邊公園自拍","questions":[{"prompt":"這張照片最直接透露了什麼？","options":[{"id":"a","text":"PLAYER 曾經出現在特定地點"},{"id":"b","text":"PLAYER 的遊戲紀錄"},{"id":"c","text":"PLAYER 每週都會在這裡上課"}],"correct":"a","correctFeedback":"照片中的文字、地標、背景，甚至貼文內容，都可能直接暴露所在地點。","incorrectFeedback":"再看看照片中的文字、地標與貼文內容。"},{"prompt":"除了地點，這張照片還透露了什麼？","options":[{"id":"a","text":"PLAYER 與 PARENT 的關係"},{"id":"b","text":"PLAYER 和 PARENT 每天都一起出門"},{"id":"c","text":"PLAYER 的瀏覽器紀錄"}],"correct":"a","correctFeedback":"照片不只記錄人物。人物之間的關係也可能被推測出來。","incorrectFeedback":"再看看照片中同框的人，以及貼文描述的相處情境。"}]},{"id":"memory_03_gym","completionFlag":"memory03Complete","legacyMemoryId":"sharing_scope","author":"PARENT","postText":"運動日！\n看到孩子和朋友玩得這麼開心，忍不住拍了一張。","image":"assets/images/memories/ch1/memory_parent_gym.png","alt":"PLAYER 與 KAI 在學校體育館合照","questions":[{"prompt":"從這張照片可能推測出什麼？","options":[{"id":"a","text":"PLAYER 與 KAI 可能認識"},{"id":"b","text":"PLAYER 和 KAI 一定同班"},{"id":"c","text":"PLAYER 和 KAI 每週都一起練球"}],"correct":"a","correctFeedback":"合照可能暴露社交關係。背景中的體育館、制服、活動與其他學生，也可能讓觀看者推測學校或固定活動。","incorrectFeedback":"再看看照片中的人物、體育館、活動與其他學生。"}]}]},"puzzles.json":{"puzzles":[{"id":"photo_check","displayName":"照片檢查","instructions":"找出照片中可能透露個人資訊的四個線索。","hotspots":[{"id":"face","label":"人物臉部","explanation":"清楚的臉可能讓陌生人辨識照片中的人。"},{"id":"uniform","label":"制服與校徽","explanation":"制服或校徽可能透露就讀學校。"},{"id":"date","label":"拍攝日期","explanation":"日期能與其他資訊組合，推測生活規律。"},{"id":"home","label":"家庭環境","explanation":"門牌、窗景或室內配置可能透露居住環境。"}],"required":["face","uniform","date","home"],"privacyClues":["face_identifier","school_identifier","time_pattern","home_environment"],"questUpdate":{"questId":"ch1_album_path","stageId":"complete_photo_check"},"battleModifiers":[{"targetId":"data_noise","type":"DEF_PERCENT","value":-15,"displayName":"防禦降低 15%"},{"targetId":"album","type":"DEF_PERCENT","value":-15,"displayName":"ALBUM 抗拒度削減提高 15%"},{"targetId":"album","type":"UNLOCK_ACTION","actionId":"ASK_FIRST","displayName":"可解鎖「先詢問」"}]},{"id":"rin_photo_inspection","displayName":"RIN 的照片檢查","instructions":"和 RIN 依序看看八張照片，選出你第一眼覺得需要留意的地方。","presentation":"rin_photo_inspection","optional":true,"optionalSideQuest":"rinPhotoInspection","options":[{"id":"people","label":"人物／他人"},{"id":"school","label":"學校"},{"id":"location","label":"位置"},{"id":"time","label":"時間"},{"id":"daily","label":"生活資訊"},{"id":"personal","label":"其他個人資訊"},{"id":"consent","label":"先問照片裡的人"},{"id":"none","label":"沒有明顯資訊"}],"photos":[{"id":"PHOTO-01","title":"寵物與日常","image":"assets/puzzles/rin_photo_inspection/photo_01_pet.png","objectPosition":"center","alt":"家中一隻坐在地板上的小狗","answers":["none"],"feedback":"嗯……這張好像真的沒有太多能認出我們的東西。"},{"id":"PHOTO-02","title":"RIN 與朋友合照","image":"assets/puzzles/rin_photo_inspection/photo_02_friends.png","objectPosition":"center","alt":"RIN 與兩位朋友在戶外的合照","answers":["people","consent"],"feedback":"對耶……我本來只注意到自己的臉，卻忘了照片裡還有朋友。"},{"id":"PHOTO-03","title":"校園自拍","image":"assets/puzzles/rin_photo_inspection/photo_03_school_selfie.png","objectPosition":"center","alt":"RIN 在校舍走廊拍攝的自拍照","answers":["people","school"],"feedback":"制服和後面的校舍也一起拍進去了。"},{"id":"PHOTO-04","title":"社團活動","image":"assets/puzzles/rin_photo_inspection/photo_04_club_activity.png","objectPosition":"center","alt":"學生在教室準備社團活動海報","answers":["people","school","time","daily"],"feedback":"活動內容再加上後面的行程表，能看出我們那天在做什麼。"},{"id":"PHOTO-05","title":"放學街景","image":"assets/puzzles/rin_photo_inspection/photo_05_after_school.png","objectPosition":"center","alt":"RIN 與朋友在公車站附近的放學合照","answers":["people","school","location","time"],"feedback":"站牌、制服和放學後常走的地方放在一起，位置就變得明顯了。"},{"id":"PHOTO-06","title":"房間照片","image":"assets/puzzles/rin_photo_inspection/photo_06_room_study.png","objectPosition":"center","alt":"RIN 在房間讀書，背景可見行程表與時鐘","answers":["time","daily","personal"],"feedback":"原來背景裡的時鐘和行程表，也可能說出平常的生活習慣。"},{"id":"PHOTO-07","title":"朋友的尷尬抓拍","image":"assets/puzzles/rin_photo_inspection/photo_07_prank.png","objectPosition":"center","alt":"朋友吃東西時剛好閉眼的尷尬抓拍","answers":["people","consent"],"feedback":"……也是。我覺得好笑，不代表她也會覺得好笑。"},{"id":"PHOTO-08","title":"公車站放學照","image":"assets/puzzles/rin_photo_inspection/photo_08_bus_stop.png","objectPosition":"center","alt":"RIN 穿著制服站在公車站旁的街景照片","answers":["people","school","location","time","daily"],"feedback":"制服、站牌、班次和放學時間放在一起，平常的移動路線也可能被看出來。"}],"battleModifiers":[]}]},"quests.json":{"quests":[{"id":"ch1_album_path","type":"MAIN","displayName":"前往相簿房間","description":"理解照片分享可能留下的線索，並聽取城鎮居民的觀點。","stages":[{"id":"meet_photo_keeper","displayName":"詢問照片守門人","objective":"與 PHOTO KEEPER 交談。"},{"id":"find_privacy_clue","displayName":"尋找隱私線索","objective":"調查資料世界中的照片碎片。"},{"id":"complete_photo_check","displayName":"完成照片檢查","objective":"找出照片中四項可能透露個人資訊的線索。"},{"id":"meet_album_allies","displayName":"聽取不同觀點","objective":"與 KAI、MIO 交談。"},{"id":"enter_memory_gallery","displayName":"進入回憶畫廊","objective":"從相簿城鎮前往回憶畫廊。"},{"id":"inspect_memory_gallery","displayName":"調查回憶展示","objective":"查看畫廊中的三組回憶展示。"},{"id":"meet_gallery_keeper","displayName":"再次詢問照片守門人","objective":"在回憶畫廊與 PHOTO KEEPER 交談。"},{"id":"unlock_album_room","displayName":"開啟相簿房間","objective":"完成回憶畫廊調查並取得進入許可。"},{"id":"complete_album_memory_phase","displayName":"面對回憶","objective":"完成 ALBUM 的第一階段「回憶」。"},{"id":"complete_album_exposure_phase","displayName":"控制曝光","objective":"完成 ALBUM 的第二階段「曝光」。"},{"id":"complete_album_profile_phase","displayName":"拆解資料拼圖","objective":"完成 ALBUM 的第三階段「資料拼圖」。"},{"id":"speak_parent_after_album","displayName":"與家長重新約定","objective":"在 ALBUM 戰後與 PARENT 討論拍照與分享的同意。"}]},{"id":"rin_photo_inspection","type":"SIDE","displayName":"RIN 的照片檢查","description":"RIN 正準備挑選一些照片分享出去。幫她看看照片中是否藏著容易被忽略的資訊。","stages":[{"id":"talk_to_rin","displayName":"和 RIN 談談","objective":"和 RIN 談談。"},{"id":"inspect_photos","displayName":"檢查照片","objective":"檢查 RIN 準備分享的照片。"},{"id":"return_to_rin","displayName":"回去找 RIN","objective":"回去和 RIN 談談。"},{"id":"completed","displayName":"照片檢查完成","objective":"已完成。"}]},{"id":"ch2_explore_event","type":"MAIN","displayName":"逛逛活動會場","description":"先熟悉社區活動區的環境。","stages":[{"id":"travel_to_event","displayName":"前往社區活動會場","objective":"前往社區活動會場。"},{"id":"find_mio","displayName":"找到 MIO","objective":"在活動會場找到 MIO。"},{"id":"explore_event_area","displayName":"逛逛活動會場","objective":"逛逛活動會場。"},{"id":"meet_mio","displayName":"遇見 MIO","objective":"在活動會場和 MIO 交談。"},{"id":"go_photo_spot","displayName":"前往一般拍照區","objective":"到左側一般拍照區找 MIO。"},{"id":"share_echo_story","displayName":"準備限時內容","objective":"決定照片的位置標示與發布時間。"},{"id":"post_photo_explore","displayName":"繼續探索","objective":"走近右側獎勵攤位，查看 ECHO 通知。"},{"id":"review_echo_reaction","displayName":"ECHO 新通知","objective":"有空時查看 ECHO 的新通知。"},{"id":"talk_mio_after_echo","displayName":"和 MIO 聊聊","objective":"回去和 MIO 聊聊剛才的 ECHO 反應。"},{"id":"observe_consequence","displayName":"留意會場反應","objective":"繼續在會場走走，看看發布後的變化。"},{"id":"report_mio_consequence","displayName":"回去找 MIO","objective":"回去找 MIO。"},{"id":"find_kai","displayName":"繼續探索","objective":"繼續逛逛活動會場。"},{"id":"meet_kai","displayName":"遇見朋友","objective":"在活動會場自由探索。"},{"id":"act1_complete","displayName":"照片分享後的反應","objective":"已看見照片發布後產生的反應。"},{"id":"act2_activity_area","displayName":"前往活動拍照區","objective":"到右上方的活動拍照區找 MIO。"},{"id":"act2_explore","displayName":"繼續逛活動會場","objective":"和 MIO、KAI 繼續逛活動會場。"},{"id":"act2_photo","displayName":"準備第二則貼文","objective":"到活動攤位看看 MIO 想分享的照片。"},{"id":"act2_consequence","displayName":"留意觀看者反應","objective":"繼續探索，看看不同分享對象帶來的反應。"},{"id":"act2_reflection_complete","displayName":"留意廣播","objective":"往左上方的團體照區走，留意舞台廣播。"},{"id":"meet_rin","displayName":"與 RIN 會合","objective":"在活動會場找到 RIN。"},{"id":"group_photo","displayName":"和大家去拍合照","objective":"和大家去拍合照。"},{"id":"act3_share","displayName":"決定團體照分享方式","objective":"決定是否先詢問，並選擇團體照的分享對象。"},{"id":"act3_repair","displayName":"回應分享範圍","objective":"回應大家對團體照分享範圍的想法。"},{"id":"prepare_to_leave","displayName":"準備離開","objective":"準備離開。"}]},{"id":"ch3_data","type":"MAIN","displayName":"星港快遞","stages":[{"id":"meet","displayName":"到走廊右上方找 MIO。","objective":"到走廊右上方找 MIO。"},{"id":"play","displayName":"完成三趟星港配送。","objective":"完成三趟星港配送。"},{"id":"trace","displayName":"找右上方的 RIN 核對航行紀錄。","objective":"找右上方的 RIN 核對航行紀錄。"},{"id":"audit","displayName":"分類資料、重建流程，再檢查設定。","objective":"分類資料、重建流程，再檢查設定。"},{"id":"reflect","displayName":"完成第三章反思。","objective":"完成第三章反思。"}]},{"id":"ch4_signal","type":"MAIN","displayName":"不能轉傳的那句話","stages":[{"id":"hall","displayName":"去走廊右上方找 RIN。","objective":"去走廊右上方找 RIN。"},{"id":"compose","displayName":"確認內容和收件人。","objective":"確認內容和收件人。"},{"id":"switch","displayName":"解除 SWITCH 的三層錯接。","objective":"解除 SWITCH 的三層錯接。"},{"id":"reflect","displayName":"完成通訊反思。","objective":"完成通訊反思。"}]}]},"reflections.json":{"reflections":[{"id":"album_reflection","chapter":"ALBUM","displayName":"照片、同意與界線","introduction":"這不是測驗，也沒有唯一標準答案。請回想剛才的選擇，想一想下次可以怎麼做。","questions":[{"id":"photo_decision","prompt":"小樹想把和阿晴的合照傳給球隊，背景有校名。換成你，會怎麼做？","options":[{"id":"together","label":"先問阿晴，遮住校名後只傳球隊，讓隊友留念"},{"id":"private_copy","label":"先留在自己手機，等阿晴決定誰能看"},{"id":"no_faces","label":"先問能否改拍球鞋，只在班上展示，避免露臉"}]},{"id":"privacy_check","prompt":"分享照片前，可以先檢查哪些事情？","options":[{"id":"scope_clues","label":"分享對象、範圍，以及照片透露的線索"},{"id":"likes","label":"照片可能得到多少讚"},{"id":"speed","label":"網路上傳速度是否夠快"}]},{"id":"repair","prompt":"如果照片已經分享出去，後來有人感到不舒服，可以怎麼做？","options":[{"id":"communicate_adjust","label":"先溝通，再調整權限或請求刪除"},{"id":"ignore","label":"假裝沒有看到對方的感受"},{"id":"reshare","label":"再分享一次，讓更多人評斷"}]}]},{"id":"ch2_data_profile_reflection","chapter":"CH2","displayName":"留下的線與看見的事","introduction":"這不是測驗，也沒有唯一答案。選一個最接近你剛才想法的回應，留下這次旅程的片段。","feedback":"選擇一個回應即可，不需要分數。","completeMessage":"這段反思已保存。接下來，安靜地走完第二章。","completeButtonLabel":"繼續第二章","questions":[{"id":"ch2_connection","prompt":"當分開的資訊被連在一起時，你先注意到什麼？","options":[{"id":"more_context","label":"它們讓我看見更多背景"},{"id":"more_questions","label":"它們也帶來更多問題"},{"id":"separate_first","label":"我會先確認它們是否真的應該連在一起"}]},{"id":"ch2_trace","prompt":"你會怎麼看待自己留下的資訊？","options":[{"id":"review_trace","label":"回頭看看哪些線索會被看見"},{"id":"share_carefully","label":"分享前先想想對象與範圍"},{"id":"keep_moving","label":"先記住這次感受，再慢慢調整"}]},{"id":"ch2_next","prompt":"走出資料世界前，你想帶走哪一個提醒？","options":[{"id":"notice","label":"注意自己留下了什麼"},{"id":"audience","label":"注意讓誰能看見"},{"id":"ask","label":"不確定時，先問一問"}]}]},{"id":"ch3_reflection","chapter":"CH3","displayName":"我留下的航線","introduction":"回想這次飛行，再想想下一個遊戲。選出最接近你想法的答案。","feedback":"三個問題都答完即可保存，不計分。","completeButtonLabel":"完成第三章","completeMessage":"已記下你的想法。","questions":[{"id":"ch3_trace","prompt":"哪一筆紀錄最讓你意外？","options":[{"id":"trace0","label":"沒有填過的航行步數"},{"id":"trace1","label":"重飛也會留下紀錄"},{"id":"trace2","label":"允許功能和交出資料有差別"}]},{"id":"ch3_why","prompt":"如果新遊戲要求聯絡人才能送造型，你會怎麼想？","options":[{"id":"why0","label":"先看造型和聯絡人有什麼關係"},{"id":"why1","label":"我想要造型，但會先問朋友的意願"},{"id":"why2","label":"我會跳過，因為用不到好友功能"}]},{"id":"ch3_control","prompt":"如果下次想收回已送出去的成績，你會先確認什麼？","options":[{"id":"control0","label":"哪個服務收到了成績"},{"id":"control1","label":"我能刪除哪一份紀錄"},{"id":"control2","label":"關閉權限會影響哪些功能"}]}]},{"id":"ch4_reflection","chapter":"CH4","displayName":"交棒之後，那句話呢？","introduction":"想一想自己和朋友可能有什麼不同的期待。","completeMessage":"反思已保存。看看這次的訊息去了哪裡。","completeButtonLabel":"完成第四章","questions":[{"id":"ch4_q0","prompt":"RIN 說「可以跟 KAI 說」，你想再確認什麼？","options":[{"id":"c4_0_0","label":"哪幾句可以分享"},{"id":"c4_0_1","label":"哪些人可以收到"},{"id":"c4_0_2","label":"可以留多久"}]},{"id":"ch4_q1","prompt":"班群在問早自習幾點練接力，截圖會帶到同學的心事。你會怎麼做？","options":[{"id":"c4_1_0","label":"請發訊息的人另寫公告"},{"id":"c4_1_1","label":"先問過，再只貼集合地點"},{"id":"c4_1_2","label":"先不傳，請體育股長提醒全班"}]},{"id":"ch4_q2","prompt":"如果掉棒的心事傳到班群，RIN 希望大家別再轉傳，你會先做什麼？","options":[{"id":"c4_2_0","label":"問他希望如何處理"},{"id":"c4_2_1","label":"收回貼文，再說明限制"},{"id":"c4_2_2","label":"聯絡收件人處理副本"}]}]}]},"scenes.json":{"scenes":[{"id":"home_intro","displayName":"家中客廳","background":"home_evening","dialogueId":"prologue_parent_photo_01"},{"id":"home_map","type":"map","bgmId":"DAILY_EXPLORATION","displayName":"家中","description":"熟悉的客廳裡，手機螢幕閃著不自然的微光。","theme":"home","mapArt":{"baseImage":"assets/maps/player_home/player_home_base.png","tilesetSource":"assets/maps/player_home/source/player_home_tileset.png","conceptSource":"assets/maps/player_home/source/player_home_map_concept.png","logicalSize":{"width":960,"height":720},"tileSize":48,"gridVisible":false,"playerSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frameSize":{"width":78,"height":126},"display":{"width":38,"height":61},"directions":{"down":[{"x":7,"y":110},{"x":87,"y":110},{"x":167,"y":110}],"left":[{"x":7,"y":245},{"x":87,"y":245},{"x":167,"y":245}],"right":[{"x":7,"y":374},{"x":87,"y":374},{"x":167,"y":374}],"up":[{"x":7,"y":500},{"x":87,"y":500},{"x":167,"y":500}]}}},"grid":{"width":20,"height":15},"spawn":{"x":3,"y":4},"spawnFacing":"down","collisions":[{"x":0,"y":0},{"x":1,"y":0},{"x":2,"y":0},{"x":3,"y":0},{"x":4,"y":0},{"x":5,"y":0},{"x":6,"y":0},{"x":7,"y":0},{"x":8,"y":0},{"x":9,"y":0},{"x":10,"y":0},{"x":11,"y":0},{"x":12,"y":0},{"x":13,"y":0},{"x":14,"y":0},{"x":15,"y":0},{"x":16,"y":0},{"x":17,"y":0},{"x":18,"y":0},{"x":19,"y":0},{"x":0,"y":1},{"x":1,"y":1},{"x":2,"y":1},{"x":8,"y":1},{"x":10,"y":1},{"x":11,"y":1},{"x":12,"y":1},{"x":13,"y":1},{"x":14,"y":1},{"x":15,"y":1},{"x":16,"y":1},{"x":17,"y":1},{"x":19,"y":1},{"x":0,"y":2},{"x":1,"y":2},{"x":2,"y":2},{"x":3,"y":2},{"x":6,"y":2},{"x":7,"y":2},{"x":8,"y":2},{"x":10,"y":2},{"x":11,"y":2},{"x":12,"y":2},{"x":13,"y":2},{"x":14,"y":2},{"x":15,"y":2},{"x":16,"y":2},{"x":17,"y":2},{"x":19,"y":2},{"x":0,"y":3},{"x":1,"y":3},{"x":2,"y":3},{"x":6,"y":3},{"x":7,"y":3},{"x":8,"y":3},{"x":10,"y":3},{"x":11,"y":3},{"x":12,"y":3},{"x":13,"y":3},{"x":14,"y":3},{"x":15,"y":3},{"x":16,"y":3},{"x":17,"y":3},{"x":19,"y":3},{"x":0,"y":4},{"x":8,"y":4},{"x":19,"y":4},{"x":0,"y":5},{"x":19,"y":5},{"x":0,"y":6},{"x":1,"y":6},{"x":2,"y":6},{"x":19,"y":6},{"x":0,"y":7},{"x":1,"y":7},{"x":2,"y":7},{"x":8,"y":7},{"x":10,"y":7},{"x":12,"y":7},{"x":13,"y":7},{"x":14,"y":7},{"x":15,"y":7},{"x":16,"y":7},{"x":17,"y":7},{"x":18,"y":7},{"x":19,"y":7},{"x":0,"y":8},{"x":1,"y":8},{"x":2,"y":8},{"x":3,"y":8},{"x":4,"y":8},{"x":6,"y":8},{"x":7,"y":8},{"x":19,"y":8},{"x":0,"y":9},{"x":1,"y":9},{"x":2,"y":9},{"x":3,"y":9},{"x":4,"y":9},{"x":5,"y":9},{"x":6,"y":9},{"x":7,"y":9},{"x":10,"y":9},{"x":11,"y":9},{"x":12,"y":9},{"x":13,"y":9},{"x":15,"y":9},{"x":19,"y":9},{"x":0,"y":10},{"x":1,"y":10},{"x":2,"y":10},{"x":3,"y":10},{"x":4,"y":10},{"x":5,"y":10},{"x":6,"y":10},{"x":7,"y":10},{"x":10,"y":10},{"x":11,"y":10},{"x":12,"y":10},{"x":13,"y":10},{"x":15,"y":10},{"x":19,"y":10},{"x":0,"y":11},{"x":1,"y":11},{"x":2,"y":11},{"x":3,"y":11},{"x":4,"y":11},{"x":5,"y":11},{"x":6,"y":11},{"x":7,"y":11},{"x":11,"y":11},{"x":12,"y":11},{"x":13,"y":11},{"x":19,"y":11},{"x":0,"y":12},{"x":1,"y":12},{"x":2,"y":12},{"x":3,"y":12},{"x":4,"y":12},{"x":5,"y":12},{"x":6,"y":12},{"x":7,"y":12},{"x":11,"y":12},{"x":12,"y":12},{"x":13,"y":12},{"x":17,"y":12},{"x":19,"y":12},{"x":0,"y":13},{"x":1,"y":13},{"x":2,"y":13},{"x":3,"y":13},{"x":4,"y":13},{"x":5,"y":13},{"x":6,"y":13},{"x":7,"y":13},{"x":10,"y":13},{"x":11,"y":13},{"x":12,"y":13},{"x":13,"y":13},{"x":14,"y":13},{"x":15,"y":13},{"x":16,"y":13},{"x":17,"y":13},{"x":18,"y":13},{"x":19,"y":13},{"x":0,"y":14},{"x":1,"y":14},{"x":2,"y":14},{"x":3,"y":14},{"x":4,"y":14},{"x":5,"y":14},{"x":6,"y":14},{"x":7,"y":14},{"x":10,"y":14},{"x":11,"y":14},{"x":12,"y":14},{"x":13,"y":14},{"x":14,"y":14},{"x":15,"y":14},{"x":16,"y":14},{"x":17,"y":14},{"x":18,"y":14},{"x":19,"y":14},{"x":3,"y":7},{"x":4,"y":7},{"x":6,"y":7},{"x":7,"y":7}],"entities":[{"id":"home_parent","type":"npc","characterId":"parent","position":{"x":17,"y":10},"spriteId":"parent_home_idle","mapSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frame":{"x":726,"y":784,"width":104,"height":200},"display":{"width":42,"height":81}},"interaction":{"kind":"talk","frontPosition":{"x":17,"y":11,"facing":"up"},"frontPositions":[{"x":17,"y":11,"facing":"up"},{"x":16,"y":10,"facing":"right"},{"x":18,"y":10,"facing":"left"}],"prompt":"按 E 交談","dialogueId":"prologue_parent_photo_01","dialogueWhenReadyId":"home_parent_checkin","conditionalFlag":"albumAwaitingParent","conditionalAnyFlags":["albumAwaitingParent","albumPhase3Complete","albumBattleComplete"],"dialogueWhenFlagId":"ch1_album_parent_post_battle","requiredAnyFlags":["photo_choice_ask_first","photo_choice_family_only","photo_choice_post_now"],"enabled":true}},{"id":"home_phone","type":"object","position":{"x":3,"y":2},"spriteId":"placeholder_phone","interaction":{"kind":"inspect","prompt":"按 E 調查手機","message":"手機螢幕散發著不自然的微光。"}},{"id":"home_desk","type":"object","position":{"x":6,"y":2},"spriteId":"home_desk","interaction":{"kind":"inspect","prompt":"按 E 調查書桌","message":"書桌上放著還沒整理完的筆記。"}},{"id":"home_computer","type":"object","position":{"x":7,"y":3},"spriteId":"home_computer","interaction":{"kind":"inspect","prompt":"按 E 使用電腦","message":"電腦停在待機畫面，桌面上還開著整理照片的資料夾。"}},{"id":"home_school_bag","type":"object","position":{"x":5,"y":3},"spriteId":"home_school_bag","interaction":{"kind":"inspect","prompt":"按 E 調查書包","message":"書包靠在桌邊，明天要用的東西都收在裡面。"}},{"id":"home_family_photo","type":"object","position":{"x":5,"y":2},"spriteId":"home_family_photo","interaction":{"kind":"inspect","prompt":"按 E 調查家庭照片","message":"相框裡是家人一起留下的日常。"}},{"id":"home_calendar_fridge","type":"object","position":{"x":11,"y":3},"spriteId":"home_calendar_fridge","interaction":{"kind":"inspect","prompt":"按 E 調查冰箱與行事曆","message":"冰箱旁的家庭行事曆記著大家的安排。"}}],"triggers":[{"id":"home_to_neighborhood","type":"exit","position":{"x":8,"y":14},"activation":"interact","prompt":"按 E 前往住宅街區","to":"neighborhood","targetPosition":{"x":12,"y":6},"targetDirection":"down","destinationWhen":{"flag":"ch2TravelToEventAvailable","equals":true,"prompt":"按 E 前往社區活動會場","to":"ch2_community_event","targetPosition":{"x":14,"y":20},"targetDirection":"up"},"requiredAnyFlags":["photo_choice_ask_first","photo_choice_family_only","photo_choice_post_now"],"lockedMessage":"先和 PARENT 說完照片分享的事，再離開家中。"}],"connections":[]},{"id":"neighborhood","type":"map","bgmId":"DAILY_EXPLORATION","displayName":"住宅街區","description":"住宅與街道沿著社區延伸，遠處散落著不尋常的照片碎片。","theme":"neighborhood","mapArt":{"baseImage":"assets/maps/neighborhood/neighborhood_base.png","tilesetSource":"assets/maps/neighborhood/source/neighborhood_tileset.png","logicalSize":{"width":1448,"height":1086},"tileSize":48,"gridVisible":false,"playerSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frameSize":{"width":78,"height":126},"display":{"width":38,"height":61},"directions":{"down":[{"x":7,"y":110},{"x":87,"y":110},{"x":167,"y":110}],"left":[{"x":7,"y":245},{"x":87,"y":245},{"x":167,"y":245}],"right":[{"x":7,"y":374},{"x":87,"y":374},{"x":167,"y":374}],"up":[{"x":7,"y":500},{"x":87,"y":500},{"x":167,"y":500}]}}},"grid":{"width":30,"height":23},"spawn":{"x":12,"y":6},"spawnFacing":"down","collisions":[{"x":18,"y":6},{"x":21,"y":10},{"x":22,"y":13},{"x":25,"y":15}],"collisionRects":[{"id":"neighborhood_canopy_0","x":7,"y":9,"width":4,"height":2},{"id":"neighborhood_canopy_1","x":9,"y":11,"width":2,"height":2},{"id":"neighborhood_canopy_2","x":16,"y":8,"width":2,"height":2},{"id":"neighborhood_canopy_3","x":17,"y":15,"width":4,"height":1},{"id":"northwest_houses","x":0,"y":0,"width":23,"height":6},{"id":"northeast_houses","x":26,"y":0,"width":4,"height":6},{"id":"southwest_houses","x":0,"y":16,"width":23,"height":7},{"id":"southeast_houses","x":26,"y":16,"width":4,"height":7},{"id":"east_house","x":26,"y":10,"width":4,"height":4},{"id":"park_west","x":7,"y":10,"width":2,"height":4},{"id":"park_center","x":13,"y":10,"width":8,"height":4},{"id":"bus_roof","x":18,"y":9,"width":4,"height":3},{"id":"corner_board","x":19,"y":5,"width":3,"height":1},{"id":"main_board","x":13,"y":9,"width":3,"height":2}],"entities":[{"id":"neighborhood_notice_board","type":"object","position":{"x":13,"y":9},"spriteId":"environment_notice_board","interaction":{"kind":"environment","noticeBoard":true,"frontPosition":{"x":13,"y":11,"facing":"up"},"frontPositions":[{"x":13,"y":11,"facing":"up"},{"x":14,"y":11,"facing":"up"}],"prompt":"按 E 查看社區公布欄","dialogueId":"env_neighborhood_board_first","repeatDialogueId":"env_neighborhood_board_repeat","observedFlag":"observedNeighborhoodBoard"}},{"id":"neighborhood_corner_notice_board","type":"object","position":{"x":20,"y":5},"spriteId":"environment_notice_board","interaction":{"kind":"environment","noticeBoard":true,"frontPosition":{"x":20,"y":6,"facing":"up"},"frontPositions":[{"x":19,"y":6,"facing":"up"},{"x":20,"y":6,"facing":"up"},{"x":21,"y":6,"facing":"up"}],"prompt":"按 E 查看街角公布欄","dialogueId":"env_neighborhood_corner_board_first","repeatDialogueId":"env_neighborhood_corner_board_repeat","observedFlag":"observedNeighborhoodCornerBoard"}}],"roamingEnemies":[{"id":"neighborhood_sharer_01","enemyType":"SHARER","mapId":"neighborhood","x":5,"y":12,"spawnX":5,"spawnY":12,"direction":"right","movementSpeed":380,"sprite":"assets/enemies/sharer/map_sheet.png","roamArea":{"x":1,"y":10,"width":6,"height":4},"detectionRadius":4,"chaseStepMs":260,"moveDuration":{"min":800,"max":2200},"idleDuration":{"min":600,"max":1800},"state":"IDLE","encounterId":"sharer","defeated":false,"respawnPolicy":"ONCE"},{"id":"neighborhood_tracker_01","enemyType":"TRACKER","mapId":"neighborhood","x":23,"y":12,"spawnX":23,"spawnY":12,"direction":"left","movementSpeed":400,"sprite":"assets/enemies/tracker/map_sheet.png","roamArea":{"x":21,"y":10,"width":5,"height":4},"detectionRadius":5,"chaseStepMs":250,"moveDuration":{"min":900,"max":2300},"idleDuration":{"min":700,"max":1900},"state":"IDLE","encounterId":"tracker","defeated":false,"respawnPolicy":"ONCE"}],"triggers":[{"id":"neighborhood_to_home","type":"exit","position":{"x":12,"y":5},"activation":"interact","prompt":"按 E 返回家中","to":"home_map","targetPosition":{"x":8,"y":13},"targetDirection":"up"},{"id":"neighborhood_to_photo_street","type":"exit","position":{"x":24,"y":0},"activation":"interact","prompt":"按 E 沿道路前往照片街道","to":"photo_street","targetPosition":{"x":3,"y":21},"targetDirection":"up"},{"id":"neighborhood_to_ch2_community_event","type":"exit","position":{"x":24,"y":22},"activation":"interact","prompt":"按 E 前往社區活動區","to":"ch2_community_event","targetPosition":{"x":14,"y":20},"targetDirection":"up","condition":{"flag":"ch2TravelToEventAvailable","equals":true},"lockedMessage":"先查看 MIO 的 PING 訊息，再決定是否前往活動會場。"}],"connections":[]},{"id":"photo_street","type":"map","bgmId":"PHOTO_STREET","displayName":"照片街道","description":"大量照片碎片與異常雜訊散落在街道與廣場之間。","theme":"photo_street","mapArt":{"baseImage":"assets/maps/photo_street/photo_street_base.png","tilesetSource":"assets/maps/photo_street/source/photo_street_tileset.png","logicalSize":{"width":1448,"height":1086},"tileSize":48,"gridVisible":false,"playerSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frameSize":{"width":78,"height":126},"display":{"width":38,"height":61},"directions":{"down":[{"x":7,"y":110},{"x":87,"y":110},{"x":167,"y":110}],"left":[{"x":7,"y":245},{"x":87,"y":245},{"x":167,"y":245}],"right":[{"x":7,"y":374},{"x":87,"y":374},{"x":167,"y":374}],"up":[{"x":7,"y":500},{"x":87,"y":500},{"x":167,"y":500}]}}},"grid":{"width":30,"height":23},"spawn":{"x":2,"y":13},"spawnFacing":"right","collisions":[{"x":1,"y":7},{"x":5,"y":7},{"x":7,"y":6},{"x":14,"y":15},{"x":24,"y":12},{"x":25,"y":7},{"x":28,"y":6}],"collisionRects":[{"id":"photo_street_canopy_0","x":8,"y":6,"width":2,"height":2},{"id":"photo_street_canopy_1","x":22,"y":9,"width":2,"height":1},{"id":"photo_street_canopy_2","x":6,"y":17,"width":2,"height":2},{"id":"northwest_houses","x":0,"y":0,"width":25,"height":5},{"id":"northeast_house","x":28,"y":0,"width":2,"height":6},{"id":"south_houses","x":5,"y":16,"width":20,"height":7},{"id":"southwest_block","x":0,"y":16,"width":2,"height":7},{"id":"southeast_block","x":28,"y":16,"width":2,"height":7},{"id":"plaza_notice_tree","x":7,"y":8,"width":7,"height":2},{"id":"plaza_north_benches","x":16,"y":8,"width":6,"height":2},{"id":"plaza_tree","x":8,"y":10,"width":2,"height":2},{"id":"plaza_east_benches","x":21,"y":10,"width":3,"height":3}],"entities":[{"id":"photo_street_board","type":"object","position":{"x":10,"y":8},"spriteId":"environment_notice_board","interaction":{"kind":"environment","noticeBoard":true,"frontPosition":{"x":10,"y":10,"facing":"up"},"prompt":"按 E 查看公布欄","dialogueId":"env_photo_street_board_first","repeatDialogueId":"env_photo_street_board_repeat","observedFlag":"observedPhotoStreetBoard"}},{"id":"photo_street_photo_board","type":"object","position":{"x":13,"y":8},"spriteId":"environment_photo_board","interaction":{"kind":"environment","noticeBoard":true,"frontPosition":{"x":13,"y":10,"facing":"up"},"prompt":"按 E 查看照片公布欄","dialogueId":"env_photo_street_copy_board_first","repeatDialogueId":"env_photo_street_copy_board_repeat","observedFlag":"observedPhotoStreetPhotoBoard"}}],"roamingEnemies":[{"id":"photo_street_sharer_01","enemyType":"SHARER","mapId":"photo_street","x":14,"y":12,"spawnX":14,"spawnY":12,"direction":"down","movementSpeed":380,"sprite":"assets/enemies/sharer/map_sheet.png","roamRadius":5,"roamArea":{"x":11,"y":10,"width":8,"height":5},"detectionRadius":4,"chaseStepMs":260,"moveDuration":{"min":800,"max":2200},"idleDuration":{"min":600,"max":1800},"state":"IDLE","encounterId":"sharer","defeated":false,"respawnPolicy":"ONCE"},{"id":"photo_street_tracker_01","enemyType":"TRACKER","mapId":"photo_street","x":26,"y":10,"spawnX":26,"spawnY":10,"direction":"left","movementSpeed":400,"sprite":"assets/enemies/tracker/map_sheet.png","roamArea":{"x":24,"y":8,"width":5,"height":6},"detectionRadius":5,"chaseStepMs":250,"moveDuration":{"min":900,"max":2300},"idleDuration":{"min":700,"max":1900},"state":"IDLE","encounterId":"tracker","defeated":false,"respawnPolicy":"ONCE"}],"triggers":[{"id":"photo_street_to_neighborhood","type":"exit","position":{"x":3,"y":22},"activation":"interact","prompt":"按 E 沿道路返回住宅街區","to":"neighborhood","targetPosition":{"x":24,"y":1},"targetDirection":"down"},{"id":"photo_street_to_school_front","type":"exit","position":{"x":27,"y":17},"activation":"interact","prompt":"按 E 沿道路前往校門前","to":"school_front","targetPosition":{"x":15,"y":20},"targetDirection":"up"}],"connections":[]},{"id":"school_front","type":"map","bgmId":"DAILY_EXPLORATION","displayName":"校門前","description":"校門敞開，中央庭院一路通往教學樓入口。","theme":"school_front","mapArt":{"baseImage":"assets/maps/school_front/school_front_base.png","tilesetSource":"assets/maps/school_front/source/school_front_tileset.png","logicalSize":{"width":1448,"height":1086},"tileSize":48,"gridVisible":false,"playerSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frameSize":{"width":78,"height":126},"display":{"width":38,"height":61},"directions":{"down":[{"x":7,"y":110},{"x":87,"y":110},{"x":167,"y":110}],"left":[{"x":7,"y":245},{"x":87,"y":245},{"x":167,"y":245}],"right":[{"x":7,"y":374},{"x":87,"y":374},{"x":167,"y":374}],"up":[{"x":7,"y":500},{"x":87,"y":500},{"x":167,"y":500}]}}},"grid":{"width":30,"height":23},"spawn":{"x":15,"y":20},"spawnFacing":"up","collisions":[{"x":1,"y":13},{"x":6,"y":8},{"x":7,"y":12},{"x":21,"y":12},{"x":24,"y":8},{"x":27,"y":13}],"collisionRects":[{"id":"school_front_canopy_0","x":0,"y":0,"width":3,"height":5},{"id":"school_front_canopy_1","x":6,"y":8,"width":2,"height":4},{"id":"school_front_canopy_2","x":29,"y":10,"width":1,"height":4},{"id":"school_front_canopy_3","x":0,"y":10,"width":1,"height":4},{"id":"school_building","x":3,"y":0,"width":27,"height":5},{"id":"northwest_wall","x":0,"y":5,"width":11,"height":2},{"id":"northeast_wall","x":19,"y":5,"width":11,"height":2},{"id":"bike_shelter","x":0,"y":7,"width":6,"height":3},{"id":"west_garden","x":1,"y":10,"width":6,"height":4},{"id":"east_facilities","x":21,"y":7,"width":9,"height":3},{"id":"east_garden","x":23,"y":10,"width":6,"height":4},{"id":"southwest_wall","x":0,"y":15,"width":12,"height":4},{"id":"southeast_wall","x":18,"y":15,"width":12,"height":4}],"entities":[{"id":"school_front_notice_board","type":"object","position":{"x":22,"y":9},"spriteId":"environment_notice_board","interaction":{"kind":"environment","noticeBoard":true,"frontPosition":{"x":22,"y":10,"facing":"up"},"prompt":"按 E 查看學校公布欄","dialogueId":"env_school_front_board_first","repeatDialogueId":"env_school_front_board_repeat","observedFlag":"observedSchoolFrontBoard"}}],"roamingEnemies":[{"id":"school_front_tracker_01","enemyType":"TRACKER","mapId":"school_front","x":15,"y":12,"spawnX":15,"spawnY":12,"direction":"up","movementSpeed":420,"sprite":"assets/enemies/tracker/map_sheet.png","roamRadius":5,"roamArea":{"x":12,"y":8,"width":7,"height":7},"detectionRadius":5,"chaseStepMs":250,"moveDuration":{"min":900,"max":2300},"idleDuration":{"min":700,"max":1900},"state":"IDLE","encounterId":"tracker","defeated":false,"respawnPolicy":"ONCE"},{"id":"school_front_sharer_01","enemyType":"SHARER","mapId":"school_front","x":9,"y":11,"spawnX":9,"spawnY":11,"direction":"right","movementSpeed":380,"sprite":"assets/enemies/sharer/map_sheet.png","roamArea":{"x":7,"y":9,"width":5,"height":5},"detectionRadius":4,"chaseStepMs":260,"moveDuration":{"min":800,"max":2200},"idleDuration":{"min":600,"max":1800},"state":"IDLE","encounterId":"sharer","defeated":false,"respawnPolicy":"ONCE"}],"triggers":[{"id":"school_front_to_photo_street","type":"exit","position":{"x":15,"y":22},"activation":"interact","prompt":"按 E 沿斑馬線返回照片街道","to":"photo_street","targetPosition":{"x":27,"y":18},"targetDirection":"up"},{"id":"school_front_to_school_interior","type":"exit","position":{"x":15,"y":4},"activation":"interact","prompt":"按 E 進入校舍","to":"school_interior","targetPosition":{"x":15,"y":20},"targetDirection":"up"}],"connections":[]},{"id":"school_interior","type":"map","bgmId":"DAILY_EXPLORATION","displayName":"校舍內部","description":"教室與走廊圍繞中央通道延伸，上方傳來不穩定的照片雜訊。","theme":"school_interior","mapArt":{"baseImage":"assets/maps/school_interior/school_interior_base.png","tilesetSource":"assets/maps/school_interior/source/school_interior_tileset.png","logicalSize":{"width":1448,"height":1086},"tileSize":48,"gridVisible":false,"playerSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frameSize":{"width":78,"height":126},"display":{"width":38,"height":61},"directions":{"down":[{"x":7,"y":110},{"x":87,"y":110},{"x":167,"y":110}],"left":[{"x":7,"y":245},{"x":87,"y":245},{"x":167,"y":245}],"right":[{"x":7,"y":374},{"x":87,"y":374},{"x":167,"y":374}],"up":[{"x":7,"y":500},{"x":87,"y":500},{"x":167,"y":500}]}}},"grid":{"width":30,"height":23},"spawn":{"x":15,"y":20},"spawnFacing":"up","collisions":[{"x":12,"y":8},{"x":17,"y":8},{"x":12,"y":14},{"x":17,"y":14},{"x":10,"y":17},{"x":19,"y":17}],"collisionRects":[{"id":"outside_northwest","x":0,"y":0,"width":12,"height":2},{"id":"outside_northeast","x":18,"y":0,"width":12,"height":2},{"id":"outside_southwest","x":0,"y":18,"width":12,"height":5},{"id":"outside_southeast","x":18,"y":18,"width":12,"height":5},{"id":"kai_room_divider","x":6,"y":4,"width":1,"height":3},{"id":"upper_center_divider","x":12,"y":4,"width":1,"height":3},{"id":"kai_room_south_wall_left","x":0,"y":8,"width":4,"height":1},{"id":"kai_room_south_wall_right","x":7,"y":8,"width":5,"height":1},{"id":"kai_seats_left","x":1,"y":5,"width":1,"height":2},{"id":"kai_seats_center","x":3,"y":5,"width":1,"height":2},{"id":"kai_seats_right","x":5,"y":5,"width":1,"height":2},{"id":"upper_photo_room","x":7,"y":4,"width":4,"height":1},{"id":"upper_library","x":18,"y":2,"width":5,"height":3},{"id":"upper_lockers","x":25,"y":3,"width":4,"height":3},{"id":"middle_washroom","x":0,"y":8,"width":5,"height":4},{"id":"middle_notice_area","x":7,"y":8,"width":5,"height":3},{"id":"middle_lockers","x":18,"y":8,"width":5,"height":3},{"id":"middle_classroom","x":24,"y":8,"width":6,"height":5},{"id":"lower_left_stairs","x":0,"y":14,"width":4,"height":4},{"id":"lower_left_cabinets","x":7,"y":14,"width":5,"height":2},{"id":"lower_right_facilities","x":18,"y":14,"width":5,"height":2},{"id":"lower_right_stairs","x":26,"y":14,"width":4,"height":4}],"entities":[{"id":"school_kai","type":"npc","characterId":"kai","position":{"x":4,"y":4},"direction":"down","spriteId":"kai_school_idle","mapSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frame":{"x":271,"y":110,"width":78,"height":126},"display":{"width":38,"height":61}},"interactionRadius":1,"interaction":{"kind":"talk","prompt":"按 E 與 KAI 交談","dialogueId":"ch1_kai_intro","conditionalFlag":"sawPrankPhoto","dialogueWhenFlagId":"ch1_kai_intro_after_prank","enabled":true}},{"id":"school_mio","type":"npc","characterId":"mio","position":{"x":24,"y":7},"direction":"left","spriteId":"mio_school_idle","mapSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frame":{"x":791,"y":110,"width":78,"height":126},"display":{"width":38,"height":61}},"interactionRadius":1,"interaction":{"kind":"talk","prompt":"按 E 與 MIO 交談","dialogueId":"ch1_mio_intro","enabled":true}},{"id":"school_rin","type":"npc","characterId":"rin","position":{"x":20,"y":6},"direction":"down","spriteId":"rin_school_idle","mapSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frame":{"x":531,"y":110,"width":78,"height":126},"display":{"width":38,"height":61}},"interactionRadius":1,"interaction":{"kind":"talk","prompt":"按 E 與 RIN 交談","dialogueId":"ch1_rin_photo_check","conditionalFlag":"sideQuests.rinPhotoInspection.completed","dialogueWhenFlagId":"ch1_rin_photo_check_repeat","enabled":true}},{"id":"school_activity_board","type":"object","position":{"x":8,"y":8},"spriteId":"environment_notice_board","interaction":{"kind":"environment","noticeBoard":true,"frontPosition":{"x":8,"y":11,"facing":"up"},"prompt":"按 E 查看走廊公布欄","dialogueId":"env_school_activity_board_first","repeatDialogueId":"env_school_activity_board_repeat","observedFlag":"observedSchoolActivityBoard"}},{"id":"school_prank_photo","type":"object","position":{"x":8,"y":4},"spriteId":"environment_prank_photo","interaction":{"kind":"environment","noticeBoard":true,"frontPosition":{"x":8,"y":5,"facing":"up"},"prompt":"按 E 查看角落的照片","dialogueId":"env_school_prank_photo_first","repeatDialogueId":"env_school_prank_photo_repeat","observedFlag":"observedSchoolPrankPhoto","setFlag":"sawPrankPhoto"}},{"id":"teacher_information_board","type":"object","position":{"x":19,"y":14},"spriteId":"environment_teacher_board","interaction":{"kind":"environment","noticeBoard":true,"frontPosition":{"x":19,"y":16,"facing":"up"},"prompt":"按 E 查看教師介紹","dialogueId":"env_teacher_board_first","repeatDialogueId":"env_teacher_board_repeat","observedFlag":"observedTeacherBoard"}}],"roamingEnemies":[{"id":"school_interior_sharer_01","enemyType":"SHARER","mapId":"school_interior","x":8,"y":12,"spawnX":8,"spawnY":12,"direction":"right","movementSpeed":380,"sprite":"assets/enemies/sharer/map_sheet.png","roamArea":{"x":5,"y":11,"width":7,"height":3},"detectionRadius":4,"chaseStepMs":260,"moveDuration":{"min":800,"max":2200},"idleDuration":{"min":600,"max":1800},"state":"IDLE","encounterId":"sharer","defeated":false,"respawnPolicy":"ONCE"},{"id":"school_interior_tracker_01","enemyType":"TRACKER","mapId":"school_interior","x":20,"y":12,"spawnX":20,"spawnY":12,"direction":"left","movementSpeed":400,"sprite":"assets/enemies/tracker/map_sheet.png","roamArea":{"x":18,"y":11,"width":6,"height":3},"detectionRadius":5,"chaseStepMs":250,"moveDuration":{"min":900,"max":2300},"idleDuration":{"min":700,"max":1900},"state":"IDLE","encounterId":"tracker","defeated":false,"respawnPolicy":"ONCE"}],"triggers":[{"id":"school_interior_to_school_front","type":"exit","position":{"x":15,"y":22},"activation":"interact","prompt":"按 E 離開校舍","to":"school_front","targetPosition":{"x":15,"y":5},"targetDirection":"down"},{"id":"school_interior_to_memory_gallery","type":"exit","position":{"x":14,"y":0},"activation":"interact","prompt":"按 E 進入照片異常區","to":"memory_gallery","condition":{"flag":"talkedTo.kai","equals":true},"lockedMessage":"先在校舍裡找到 KAI，和他談談。","targetPosition":{"x":15,"y":21},"targetDirection":"up"}],"connections":[]},{"id":"data_world","type":"map","bgmId":"PHOTO_STREET","displayName":"資料世界","description":"照片與訊息化成漂浮的資料碎片，遠方有一條通往城鎮的路。","theme":"data","grid":{"width":6,"height":4},"spawn":{"x":1,"y":3},"collisions":[{"x":2,"y":0},{"x":3,"y":0},{"x":0,"y":1},{"x":5,"y":1}],"entities":[{"id":"data_photo_keeper","type":"npc","characterId":"photo_keeper","position":{"x":3,"y":1},"direction":"down","spriteId":"photo_keeper_data_idle","mapSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frame":{"x":1280,"y":105,"width":88,"height":135},"display":{"width":44,"height":68}},"interactionRadius":1,"interaction":{"kind":"talk","prompt":"按 E 與 PHOTO KEEPER 交談","dialogueId":"ch1_photo_keeper_intro","enabled":true}},{"id":"data_photo_kid","type":"npc","characterId":"photo_kid","position":{"x":4,"y":2},"direction":"left","spriteId":"photo_kid_data_idle","mapSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frame":{"x":1051,"y":110,"width":78,"height":126},"display":{"width":38,"height":61}},"interactionRadius":1,"interaction":{"kind":"talk","prompt":"按 E 與 PHOTO KID 交談","dialogueId":"ch1_photo_kid_intro","enabled":true}},{"id":"data_privacy_fragment","type":"object","position":{"x":2,"y":2},"spriteId":"placeholder_privacy_clue","interaction":{"kind":"clue","prompt":"按 E 調查","clueId":"photo_metadata","successMessage":"發現隱私線索：照片也可能保留拍攝資訊。"}}],"roamingEnemies":[{"id":"data_world_sharer_01","enemyType":"SHARER","mapId":"data_world","x":1,"y":1,"spawnX":1,"spawnY":1,"direction":"down","movementSpeed":400,"sprite":"assets/enemies/sharer/map_sheet.png","roamArea":{"x":0,"y":0,"width":3,"height":3},"detectionRadius":3,"chaseStepMs":270,"moveDuration":{"min":800,"max":1800},"idleDuration":{"min":600,"max":1600},"state":"IDLE","encounterId":"sharer","defeated":false,"respawnPolicy":"ONCE"},{"id":"data_world_tracker_01","enemyType":"TRACKER","mapId":"data_world","x":4,"y":1,"spawnX":4,"spawnY":1,"direction":"down","movementSpeed":420,"sprite":"assets/enemies/tracker/map_sheet.png","roamArea":{"x":4,"y":0,"width":2,"height":3},"detectionRadius":3,"chaseStepMs":260,"moveDuration":{"min":900,"max":1900},"idleDuration":{"min":700,"max":1700},"state":"IDLE","encounterId":"tracker","defeated":false,"respawnPolicy":"ONCE"}],"triggers":[{"id":"data_to_home","type":"exit","position":{"x":0,"y":3},"activation":"interact","prompt":"按 E 返回家中","to":"home_map"},{"id":"data_to_album_town","type":"exit","position":{"x":5,"y":3},"activation":"interact","prompt":"按 E 前往相簿城鎮","to":"album_town"},{"id":"data_main_quest","type":"quest","position":{"x":3,"y":2},"activation":"enter","questId":"ch1_album_path","once":true,"message":"任務已更新：前往相簿城鎮。"}],"connections":[{"to":"home_map","label":"返回家中","direction":"返回家中"},{"to":"album_town","label":"沿著照片碎片前進","direction":"前往相簿城鎮"}]},{"id":"album_town","type":"map","bgmId":"PHOTO_STREET","displayName":"相簿城鎮","description":"照片碎片、分享程式與標記資料在街道間徘徊。","theme":"album","grid":{"width":6,"height":4},"spawn":{"x":1,"y":3},"collisions":[{"x":0,"y":0},{"x":5,"y":0},{"x":2,"y":1}],"entities":[{"id":"album_side_path","type":"object","position":{"x":0,"y":2},"spriteId":"placeholder_side_path","interaction":{"kind":"side_quest","prompt":"按 E 調查","message":"這條支路散落著尚未整理的照片碎片。"}}],"roamingEnemies":[{"id":"album_town_sharer_01","enemyType":"SHARER","mapId":"album_town","x":1,"y":1,"spawnX":1,"spawnY":1,"direction":"right","movementSpeed":400,"sprite":"assets/enemies/sharer/map_sheet.png","roamArea":{"x":0,"y":0,"width":3,"height":3},"detectionRadius":3,"chaseStepMs":270,"moveDuration":{"min":800,"max":1800},"idleDuration":{"min":600,"max":1600},"state":"IDLE","encounterId":"sharer","defeated":false,"respawnPolicy":"ONCE"},{"id":"album_town_tracker_01","enemyType":"TRACKER","mapId":"album_town","x":4,"y":1,"spawnX":4,"spawnY":1,"direction":"left","movementSpeed":420,"sprite":"assets/enemies/tracker/map_sheet.png","roamArea":{"x":3,"y":0,"width":3,"height":3},"detectionRadius":3,"chaseStepMs":260,"moveDuration":{"min":900,"max":1900},"idleDuration":{"min":700,"max":1700},"state":"IDLE","encounterId":"tracker","defeated":false,"respawnPolicy":"ONCE"}],"triggers":[{"id":"album_to_data_world","type":"exit","position":{"x":0,"y":3},"activation":"interact","prompt":"按 E 返回資料世界","to":"data_world"},{"id":"album_photo_check","type":"puzzle","position":{"x":2,"y":3},"activation":"interact","prompt":"按 E 進行照片檢查","puzzleId":"photo_check"},{"id":"album_photo_fragment","type":"battle","position":{"x":3,"y":3},"activation":"enter","enemyId":"photo_fragment","message":"照片碎片聚集成敵意資料。"},{"id":"album_share_bug","type":"battle","position":{"x":4,"y":3},"activation":"enter","enemyId":"share_bug","message":"分享程式發生異常。"},{"id":"album_tag_face","type":"battle","position":{"x":5,"y":2},"activation":"enter","enemyId":"tag_face","message":"人臉標記正在追蹤 PLAYER。"},{"id":"album_memory_gate","type":"exit","position":{"x":5,"y":3},"activation":"interact","prompt":"按 E 前往回憶畫廊","to":"memory_gallery"}],"puzzleId":"photo_check","encounters":[{"id":"photo_fragment","label":"遭遇照片碎片"},{"id":"share_bug","label":"遭遇分享蟲"},{"id":"tag_face","label":"遭遇人臉標記"},{"id":"album","label":"進入相簿房間"}],"connections":[{"to":"data_world","label":"回到資料入口","direction":"返回資料世界"},{"to":"memory_gallery","label":"沿著發光的舊照片前進","direction":"前往回憶畫廊"}]},{"id":"memory_gallery","type":"map","bgmId":"MEMORY_GALLERY","act":"act_3","displayName":"回憶畫廊","description":"褪色照片懸浮在寂靜長廊中，每一格畫面都保留著尚未說完的回憶。","theme":"memory","mapArt":{"baseImage":"assets/maps/memory_gallery/memory_gallery_base.png","tilesetSource":"assets/maps/memory_gallery/source/memory_gallery_tileset.png","logicalSize":{"width":1448,"height":1086},"tileSize":48,"gridVisible":false,"playerSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frameSize":{"width":78,"height":126},"display":{"width":38,"height":61},"directions":{"down":[{"x":7,"y":110},{"x":87,"y":110},{"x":167,"y":110}],"left":[{"x":7,"y":245},{"x":87,"y":245},{"x":167,"y":245}],"right":[{"x":7,"y":374},{"x":87,"y":374},{"x":167,"y":374}],"up":[{"x":7,"y":500},{"x":87,"y":500},{"x":167,"y":500}]}}},"grid":{"width":30,"height":23},"spawn":{"x":15,"y":21},"collisions":[{"x":12,"y":9},{"x":15,"y":8},{"x":18,"y":9},{"x":12,"y":12},{"x":15,"y":13},{"x":18,"y":12},{"x":15,"y":10}],"collisionRects":[{"id":"gallery_exterior_top_left","x":0,"y":0,"width":12,"height":3},{"id":"gallery_exterior_top_right","x":18,"y":0,"width":12,"height":3},{"id":"gallery_exterior_upper_left","x":0,"y":3,"width":6,"height":2},{"id":"gallery_exterior_upper_right","x":24,"y":3,"width":6,"height":2},{"id":"gallery_exterior_middle_left","x":0,"y":5,"width":1,"height":9},{"id":"gallery_exterior_middle_right","x":29,"y":5,"width":1,"height":9},{"id":"gallery_exterior_lower_left","x":0,"y":14,"width":2,"height":5},{"id":"gallery_exterior_lower_right","x":28,"y":14,"width":2,"height":5},{"id":"gallery_exterior_bottom_left","x":0,"y":19,"width":8,"height":4},{"id":"gallery_exterior_bottom_right","x":22,"y":19,"width":8,"height":4}],"entities":[{"id":"gallery_keeper","type":"npc","characterId":"photo_keeper","position":{"x":20,"y":5},"direction":"left","spriteId":"photo_keeper_gallery_idle","mapSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frame":{"x":1280,"y":105,"width":88,"height":135},"display":{"width":44,"height":68}},"interactionRadius":1,"interaction":{"kind":"talk","prompt":"按 E 交談","dialogueId":"ch1_gallery_keeper_wait","dialogueWhenReadyId":"ch1_gallery_keeper_ready","requiredFlag":"allMemoriesComplete","enabled":true}},{"id":"memory_family","type":"object","displayLabel":"①","position":{"x":12,"y":9},"spriteId":"placeholder_memory_frame","interaction":{"kind":"memory","memoryId":"memory_01_home","requiredFlag":"memoryInvestigationUnlocked","prompt":"按 E 調查回憶照片","message":"照片記下了家人相聚的時刻，也拍進了沒有被詢問的人。"}},{"id":"memory_school","type":"object","displayLabel":"②","position":{"x":18,"y":9},"spriteId":"placeholder_memory_frame","interaction":{"kind":"memory","memoryId":"memory_02_park","requiredFlag":"memoryInvestigationUnlocked","prompt":"按 E 調查回憶照片","message":"制服與背景讓這張日常照片留下了可以辨認身分的線索。"}},{"id":"memory_shared","type":"object","displayLabel":"③","position":{"x":15,"y":13},"spriteId":"placeholder_memory_frame","interaction":{"kind":"memory","memoryId":"memory_03_gym","requiredFlag":"memoryInvestigationUnlocked","prompt":"按 E 調查回憶照片","message":"同一張照片被反覆轉傳，原本的分享範圍已經變得模糊。"}},{"id":"memory_gallery_wall","type":"object","position":{"x":8,"y":17},"spriteId":"environment_memory_wall","interaction":{"kind":"environment","noticeBoard":true,"frontPosition":{"x":8,"y":18,"facing":"up"},"prompt":"按 E 查看照片牆","dialogueId":"env_memory_wall_first","repeatDialogueId":"env_memory_wall_repeat","observedFlag":"observedMemoryGalleryWall"}},{"id":"memory_gallery_wall_right","type":"object","position":{"x":21,"y":17},"spriteId":"environment_memory_wall","interaction":{"kind":"environment","noticeBoard":true,"frontPosition":{"x":21,"y":18,"facing":"up"},"prompt":"按 E 查看右側照片牆","dialogueId":"env_memory_wall_right_first","repeatDialogueId":"env_memory_wall_right_repeat","observedFlag":"observedMemoryGalleryWallRight"}}],"roamingEnemies":[{"id":"memory_gallery_sharer_01","enemyType":"SHARER","mapId":"memory_gallery","x":8,"y":10,"spawnX":8,"spawnY":10,"direction":"right","movementSpeed":380,"sprite":"assets/enemies/sharer/map_sheet.png","roamArea":{"x":3,"y":7,"width":8,"height":7},"detectionRadius":4,"chaseStepMs":260,"moveDuration":{"min":800,"max":2200},"idleDuration":{"min":600,"max":1800},"state":"IDLE","encounterId":"sharer","defeated":false,"respawnPolicy":"ONCE"},{"id":"memory_gallery_tracker_01","enemyType":"TRACKER","mapId":"memory_gallery","x":22,"y":10,"spawnX":22,"spawnY":10,"direction":"left","movementSpeed":400,"sprite":"assets/enemies/tracker/map_sheet.png","roamArea":{"x":19,"y":7,"width":8,"height":7},"detectionRadius":5,"chaseStepMs":250,"moveDuration":{"min":900,"max":2300},"idleDuration":{"min":700,"max":1900},"state":"IDLE","encounterId":"tracker","defeated":false,"respawnPolicy":"ONCE"}],"triggers":[{"id":"gallery_to_school_interior","type":"exit","position":{"x":15,"y":22},"activation":"interact","prompt":"按 E 返回校舍內部","to":"school_interior","targetPosition":{"x":14,"y":1},"targetDirection":"down"},{"id":"gallery_act3_entry","type":"quest","position":{"x":15,"y":20},"activation":"enter","questId":"ch1_album_path","stageId":"enter_memory_gallery","once":true,"message":"任務已更新：調查回憶畫廊中的照片。"},{"id":"gallery_to_album_room","type":"exit","position":{"x":15,"y":1},"activation":"interact","prompt":"按 E 進入相簿房間","to":"album_room","targetPosition":{"x":3,"y":4},"targetDirection":"up","condition":{"flag":"albumRoomUnlocked","equals":true},"lockedMessage":"入口沒有回應，需要先完成回憶調查並詢問 PHOTO KEEPER。"}],"connections":[{"to":"school_interior","label":"沿原路離開畫廊","direction":"返回校舍內部"}]},{"id":"album_room","type":"map","bgmId":"MEMORY_GALLERY","act":"act_3","displayName":"相簿房間","description":"封存的照片沿牆排列，ALBUM 的三層資料屏障在房間深處等待回應。","theme":"album_room","mapArt":{"baseImage":"assets/maps/album_room/album_room_base.png","logicalSize":{"width":1448,"height":1086},"tileSize":48,"gridVisible":false,"playerSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frameSize":{"width":78,"height":126},"display":{"width":38,"height":61},"directions":{"down":[{"x":7,"y":110},{"x":87,"y":110},{"x":167,"y":110}],"left":[{"x":7,"y":245},{"x":87,"y":245},{"x":167,"y":245}],"right":[{"x":7,"y":374},{"x":87,"y":374},{"x":167,"y":374}],"up":[{"x":7,"y":500},{"x":87,"y":500},{"x":167,"y":500}]}}},"grid":{"width":7,"height":5},"spawn":{"x":3,"y":4},"spawnFacing":"up","collisions":[{"x":0,"y":0},{"x":1,"y":0},{"x":2,"y":0},{"x":3,"y":0},{"x":4,"y":0},{"x":5,"y":0},{"x":6,"y":0},{"x":0,"y":1},{"x":6,"y":1},{"x":2,"y":2},{"x":4,"y":2}],"entities":[{"id":"album_memory_core","type":"object","position":{"x":5,"y":1},"spriteId":"placeholder_album_memory","interaction":{"kind":"inspect","prompt":"按 E 調查資料屏障","message":"屏障依序保留回憶、曝光與資料拼圖，等待你確認照片分享的界線。"}},{"id":"album_boss_map_entity","type":"npc","characterId":"album","position":{"x":3,"y":2},"direction":"down","spriteId":"album_map_idle","mapSprite":{"sheet":"assets/bosses/album/map/album_map_sheet.png","sheetSize":{"width":1536,"height":1024},"frame":{"x":0,"y":0,"width":768,"height":512},"display":{"width":150,"height":100}}}],"triggers":[{"id":"album_room_to_gallery","type":"exit","position":{"x":3,"y":4},"activation":"interact","prompt":"按 E 返回回憶畫廊","to":"memory_gallery","destinationWhen":{"flag":"albumAwaitingParent","equals":true,"prompt":"按 E 直接返回家中","to":"home_map","targetPosition":{"x":17,"y":11},"targetDirection":"up"}},{"id":"album_phase1_event","type":"boss","position":{"x":3,"y":2},"activation":"interact","prompt":"按 E 面對 ALBUM","bossId":"album","condition":{"flag":"albumRoomUnlocked","equals":true},"lockedMessage":"資料屏障尚未回應。"}],"connections":[{"to":"memory_gallery","label":"離開相簿房間","direction":"返回回憶畫廊"}]},{"id":"ch2_community_event","type":"map","chapterId":"ch2_share","bgmId":"DAILY_EXPLORATION","displayName":"社區活動區","description":"社區活動會場已經布置完成，人群尚未完全聚集。","theme":"community_event","mapArt":{"baseImage":"assets/maps/ch2_community_event/community_event_area.png","logicalSize":{"width":1422,"height":1106},"tileSize":48,"gridVisible":false,"playerSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frameSize":{"width":78,"height":126},"display":{"width":38,"height":61},"directions":{"down":[{"x":7,"y":110},{"x":87,"y":110},{"x":167,"y":110}],"left":[{"x":7,"y":245},{"x":87,"y":245},{"x":167,"y":245}],"right":[{"x":7,"y":374},{"x":87,"y":374},{"x":167,"y":374}],"up":[{"x":7,"y":500},{"x":87,"y":500},{"x":167,"y":500}]}}},"grid":{"width":30,"height":23},"spawn":{"x":14,"y":20},"spawnFacing":"up","collisions":[],"collisionRects":[{"id":"north_border","x":0,"y":0,"width":30,"height":1},{"id":"west_border","x":0,"y":1,"width":1,"height":22},{"id":"east_border","x":29,"y":1,"width":1,"height":22},{"id":"south_wall_left","x":1,"y":22,"width":13,"height":1},{"id":"south_wall_right","x":16,"y":22,"width":13,"height":1},{"id":"group_photo_garden_west_edge","x":1,"y":1,"width":1,"height":5},{"id":"group_photo_garden_north_edge","x":2,"y":1,"width":5,"height":1},{"id":"group_photo_garden_east_decor","x":6,"y":2,"width":1,"height":3},{"id":"stage_structure","x":11,"y":1,"width":7,"height":4},{"id":"cafe_area","x":21,"y":1,"width":8,"height":6},{"id":"west_upper_stalls","x":3,"y":7,"width":3,"height":4},{"id":"center_left_stalls","x":9,"y":6,"width":3,"height":4},{"id":"center_right_stalls","x":18,"y":6,"width":3,"height":4},{"id":"public_screen_structure","x":24,"y":7,"width":5,"height":4},{"id":"west_lower_garden","x":1,"y":12,"width":4,"height":5},{"id":"lower_left_stalls","x":8,"y":13,"width":3,"height":4},{"id":"lower_right_stalls","x":18,"y":13,"width":3,"height":4},{"id":"east_rest_area","x":24,"y":12,"width":5,"height":5}],"entities":[{"id":"ch2_kai","type":"npc","characterId":"kai","displayLabel":"KAI","position":{"x":11,"y":16},"spriteId":"kai_ch2_idle","mapSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frame":{"x":271,"y":110,"width":78,"height":126},"display":{"width":38,"height":61}},"interaction":{"kind":"talk","frontPosition":{"x":12,"y":16,"facing":"left"},"frontPositions":[{"x":12,"y":16,"facing":"left"},{"x":11,"y":17,"facing":"up"}],"prompt":"按 E 交談","enabled":true,"dialogueId":"ch2_kai_ambient_intro","ambientTalkedFlag":"ch2KaiAmbientTalked","ambientRepeatDialogueId":"ch2_kai_ambient_repeat","dialogueWhenAllFlags":["ch2PhotoCaptured","ch2Act1EchoDecided"],"dialogueWhenReadyId":"ch2_kai_reward_booth"}},{"id":"ch2_rin","type":"npc","characterId":"rin","displayLabel":"RIN","position":{"x":16,"y":10},"spriteId":"rin_ch2_idle","mapSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frame":{"x":531,"y":110,"width":78,"height":126},"display":{"width":38,"height":61}},"interaction":{"kind":"talk","frontPosition":{"x":16,"y":11,"facing":"up"},"frontPositions":[{"x":16,"y":11,"facing":"up"},{"x":15,"y":10,"facing":"right"},{"x":17,"y":10,"facing":"left"},{"x":16,"y":9,"facing":"down"}],"prompt":"按 E 交談","enabled":true,"dialogueId":"ch2_rin_ambient_intro","ambientTalkedFlag":"ch2RinAmbientTalked","ambientRepeatDialogueId":"ch2_rin_wait","requiredFlag":"ch2Act2BridgeComplete","dialogueWhenReadyId":"ch2_rin_activity_wait"}},{"id":"ch2_mio","type":"npc","characterId":"mio","displayLabel":"MIO","position":{"x":19,"y":12},"spriteId":"mio_ch2_idle","mapSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frame":{"x":791,"y":110,"width":78,"height":126},"display":{"width":38,"height":61}},"interaction":{"kind":"talk","frontPosition":{"x":19,"y":11,"facing":"down"},"frontPositions":[{"x":19,"y":11,"facing":"down"},{"x":18,"y":12,"facing":"right"},{"x":20,"y":12,"facing":"left"}],"prompt":"按 E 交談","enabled":true,"dialogueId":"ch2_act1_mio_photo_plan","requiredFlag":"ch2Act1MioMet","dialogueWhenReadyId":"ch2_act1_mio_repeat","conditionalFlag":"mioConsequenceReportPending","dialogueWhenFlagId":"ch2_report_to_mio"}},{"id":"ch2_event_board","type":"object","landmarkId":"event_board","displayLabel":"活動公布欄","position":{"x":8,"y":19},"spriteId":"ch2_event_board","interactionIcon":"assets/ui/ch2/interactions/event_board.png","closeupAsset":"assets/images/ch2/environment/ch2_event_board_bg.png","interactionIconOffset":{"x":0,"y":39},"interaction":{"kind":"ch2_landmark","flag":"ch2EventBoardKnown","dialogueId":"ch2_landmark_event_board","frontPosition":{"x":8,"y":20,"facing":"up"},"frontPositions":[{"x":8,"y":20,"facing":"up"},{"x":7,"y":19,"facing":"right"},{"x":9,"y":19,"facing":"left"}],"prompt":"按 E 查看活動公布欄"}},{"id":"ch2_event_map","type":"object","landmarkId":"event_map","displayLabel":"會場地圖","position":{"x":19,"y":19},"spriteId":"ch2_event_map","interaction":{"kind":"ch2_landmark","flag":"ch2EventMapKnown","dialogueId":"ch2_landmark_event_map","frontPosition":{"x":19,"y":20,"facing":"up"},"frontPositions":[{"x":19,"y":20,"facing":"up"},{"x":18,"y":19,"facing":"right"},{"x":20,"y":19,"facing":"left"}],"prompt":"按 E 查看會場地圖"}},{"id":"ch2_meeting_point","type":"object","landmarkId":"meeting_point","displayLabel":"集合地點","position":{"x":14,"y":18},"spriteId":"ch2_meeting_point","interaction":{"kind":"ch2_landmark","flag":"ch2MeetingPointKnown","dialogueId":"ch2_landmark_meeting_point","frontPosition":{"x":14,"y":19,"facing":"up"},"frontPositions":[{"x":14,"y":19,"facing":"up"},{"x":13,"y":18,"facing":"right"},{"x":15,"y":18,"facing":"left"}],"prompt":"按 E 查看集合地點"}},{"id":"ch2_photo_spot","type":"object","landmarkId":"photo_spot","displayLabel":"一般拍照區","position":{"x":5,"y":14},"spriteId":"ch2_photo_spot","image":"assets/ui/ch2/photo_spot_camera.png","interaction":{"kind":"ch2_photo_spot_entry","hiddenUntilFlag":"ch2Act1MioMet","hiddenWhenFlag":"ch2Act1EchoDecided","frontPosition":{"x":6,"y":14,"facing":"left"},"frontPositions":[{"x":6,"y":14,"facing":"left"},{"x":5,"y":13,"facing":"down"},{"x":5,"y":15,"facing":"up"}],"prompt":"按 E 進入一般拍照區"}},{"id":"ch2_public_screen","type":"object","landmarkId":"public_screen","displayLabel":"公共螢幕","position":{"x":26,"y":9},"spriteId":"ch2_public_screen","interaction":{"kind":"ch2_landmark","flag":"ch2PublicScreenKnown","dialogueId":"ch2_landmark_public_screen","frontPosition":{"x":23,"y":9,"facing":"right"},"frontPositions":[{"x":23,"y":9,"facing":"right"},{"x":23,"y":8,"facing":"right"},{"x":23,"y":10,"facing":"right"}],"prompt":"按 E 查看公共螢幕"}},{"id":"ch2_rest_area","type":"object","landmarkId":"rest_area","displayLabel":"休息區","position":{"x":25,"y":14},"spriteId":"ch2_rest_area","interaction":{"kind":"inspect","frontPosition":{"x":22,"y":14,"facing":"right"},"prompt":"按 E 查看休息區","message":"桌椅整齊地排在遮棚下。"}},{"id":"ch2_group_photo_area","type":"object","landmarkId":"group_photo_area","displayLabel":"團體照區","position":{"x":4,"y":3},"spriteId":"ch2_group_photo_area","interactionIcon":"assets/ui/ch2/landmarks/ch2-photo-area-icon.png","interactionIconOffset":{"x":0,"y":24},"interaction":{"kind":"ch2_story","eventId":"ch2_act3_group_photo","requiredFlag":"ch2Act3AnnouncementComplete","frontPosition":{"x":4,"y":4,"facing":"up"},"frontPositions":[{"x":4,"y":4,"facing":"up"},{"x":3,"y":3,"facing":"right"},{"x":5,"y":3,"facing":"left"}],"prompt":"按 E 一起拍照"}},{"id":"ch2_stage","type":"object","landmarkId":"stage","displayLabel":"舞台","position":{"x":14,"y":3},"spriteId":"ch2_stage","interaction":{"kind":"inspect","frontPosition":{"x":14,"y":5,"facing":"up"},"prompt":"按 E 查看舞台","message":"舞台設備已經準備完成。"}},{"id":"ch2_game_reward_booth","type":"object","landmarkId":"game_reward_booth","displayLabel":"限定獎勵攤位","position":{"x":9,"y":13},"visualBounds":{"x":9,"y":13,"width":2,"height":4},"iconAnchor":{"x":0.5,"y":0.3},"spriteId":"ch2_event_booth","interactionIcon":"assets/ui/ch2/interactions/booth.png","closeupAsset":"assets/images/ch2/environment/ch2_game_reward_booth_bg.png","interaction":{"kind":"ch2_optional","eventId":"game_reward_survey","hiddenUntilFlag":"ch2KaiRewardBoothMentioned","frontPosition":{"x":11,"y":13,"facing":"left"},"frontPositions":[{"x":11,"y":13,"facing":"left"},{"x":11,"y":14,"facing":"left"},{"x":11,"y":15,"facing":"left"}],"prompt":"按 E 查看限定獎勵攤位"}},{"id":"ch2_online_follower","type":"npc","characterId":"event_visitor","displayLabel":"活動參加者","position":{"x":14,"y":21},"spriteId":"ch2_npc_male_01","mapSprite":{"sheet":"assets/sprites/ch2/npcs/ch2_npc_male_01_walk.png","sheetSize":{"width":1536,"height":1024},"display":{"width":75,"height":75},"animation":{"columns":3,"rows":4,"frameOrigin":{"x":384,"y":0},"frameWidth":256,"frameHeight":256,"idleColumn":1,"defaultDirection":"down","directionRows":{"down":0,"left":1,"right":2,"up":3}}},"roaming":{"requiredFlags":["ch2LookingForMioEligible"],"roamAnchors":[{"x":14,"y":21},{"x":12,"y":18},{"x":12,"y":13},{"x":14,"y":11}],"navigationArea":{"x":5,"y":5,"width":21,"height":18},"movementSpeed":540,"idleDuration":{"min":500,"max":900},"persistSteps":true,"recognition":{"requiredFlags":["ch2LookingForMioEligible"],"recognitionFlag":"ch2MaleNpcRecognizedPlayer","dialogueStartedFlag":"ch2MaleNpcApproachDialogueStarted","completeFlag":"mioFollowerEncountered","radius":6,"conversationDistance":1,"stepMs":420,"eventId":"looking_for_mio_approach"}},"interaction":{"kind":"ch2_optional","eventId":"looking_for_mio","requiredFlag":"mioFollowerEncountered","hiddenUntilFlag":"ch2LookingForMioEligible","hiddenWhenFlag":"mioFollowerEncountered","frontPosition":{"x":14,"y":20,"facing":"down"},"prompt":"按 E 交談"}},{"id":"ch2_act2_photo_booth","type":"object","displayLabel":"活動拍照區","position":{"x":20,"y":7},"spriteId":"ch2_event_booth","interactionIcon":"assets/ui/ch2/landmarks/ch2-event-area-icon.png","interactionIconOffset":{"x":0,"y":20},"interaction":{"kind":"ch2_story","eventId":"ch2_act2_photo_post","requiredFlag":"ch2Act2BridgeComplete","frontPosition":{"x":21,"y":7,"facing":"left"},"prompt":"按 E 前往活動區"}},{"id":"ch2_consent_foreshadow","type":"npc","characterId":"ch2_npc_female_01","displayLabel":"活動參加者","position":{"x":22,"y":10},"spriteId":"ch2_npc_female_01","mapSprite":{"sheet":"assets/sprites/ch2/npcs/ch2_npc_female_01_walk.png","sheetSize":{"width":1199,"height":1312},"display":{"width":80,"height":88},"animation":{"columns":3,"rows":4,"frameOrigin":{"x":150,"y":0},"frameWidth":300,"frameHeight":328,"idleColumn":1,"defaultDirection":"down","directionRows":{"down":0,"left":1,"right":2,"up":3}}},"roaming":{"home":{"x":22,"y":10},"roamArea":{"x":20,"y":10,"width":6,"height":3},"movementSpeed":580,"idleDuration":{"min":1700,"max":4000},"moveDuration":{"min":800,"max":1700}},"interaction":{"kind":"ch2_story","eventId":"ch2_consent_foreshadow","hiddenUntilFlag":"ch2Act2PostCompleted","hiddenWhenFlag":"ch2ConsentForeshadowSeen","frontPosition":{"x":22,"y":11,"facing":"up"},"prompt":"按 E 聽聽對話"}},{"id":"ch2_roaming_female","type":"npc","characterId":"ch2_npc_female_01","displayLabel":"活動參加者","position":{"x":18,"y":18},"spriteId":"ch2_npc_female_01","mapSprite":{"sheet":"assets/sprites/ch2/npcs/ch2_npc_female_01_walk.png","sheetSize":{"width":1199,"height":1312},"display":{"width":80,"height":88},"animation":{"columns":3,"rows":4,"frameOrigin":{"x":150,"y":0},"frameWidth":300,"frameHeight":328,"idleColumn":1,"defaultDirection":"down","directionRows":{"down":0,"left":1,"right":2,"up":3}}},"roaming":{"home":{"x":18,"y":18},"roamAnchors":[{"x":12,"y":18},{"x":12,"y":12},{"x":14,"y":11},{"x":21,"y":11},{"x":22,"y":17}],"navigationArea":{"x":5,"y":10,"width":19,"height":12},"movementSpeed":580,"idleDuration":{"min":1700,"max":4000},"moveDuration":{"min":800,"max":1700}},"interaction":{"kind":"talk","dialogueId":"ch2_npc_female_smalltalk","frontPosition":{"x":18,"y":19,"facing":"up"},"prompt":"按 E 交談"}}],"roamingEnemies":[],"triggers":[{"id":"ch2_start_explore","type":"quest","position":{"x":15,"y":20},"activation":"enter","questId":"ch2_explore_event","stageId":"find_mio","message":"主線任務已更新：找到 MIO。","once":true},{"id":"ch2_community_to_neighborhood","type":"exit","landmarkId":"main_entrance","position":{"x":14,"y":22},"activation":"interact","prompt":"按 E 離開活動會場","to":"neighborhood","targetPosition":{"x":24,"y":21},"targetDirection":"up"},{"id":"ch2_survey_delayed_consequence","type":"event","position":{"x":12,"y":13},"activation":"enter","condition":{"flag":"surveyCompleted","equals":true},"eventId":"ch2_survey_delayed_consequence","once":true},{"id":"ch2_survey_delayed_consequence_north","type":"event","position":{"x":11,"y":12},"activation":"enter","condition":{"flag":"surveyCompleted","equals":true},"eventId":"ch2_survey_delayed_consequence","once":true},{"id":"ch2_survey_delayed_consequence_south","type":"event","position":{"x":11,"y":14},"activation":"enter","condition":{"flag":"surveyCompleted","equals":true},"eventId":"ch2_survey_delayed_consequence","once":true},{"id":"ch2_act2_consequence_east","type":"event","position":{"x":22,"y":7},"activation":"enter","condition":{"flag":"ch2Act2PostCompleted","equals":true},"eventId":"ch2_act2_consequence","once":true},{"id":"ch2_act2_consequence_south","type":"event","position":{"x":21,"y":8},"activation":"enter","condition":{"flag":"ch2Act2PostCompleted","equals":true},"eventId":"ch2_act2_consequence","once":true},{"id":"ch2_act3_consequence_east","type":"event","position":{"x":5,"y":6},"activation":"enter","condition":{"flag":"ch2GroupPhotoPostCompleted","equals":true},"eventId":"ch2_act3_consequence","once":true},{"id":"ch2_act3_consequence_west","type":"event","position":{"x":3,"y":6},"activation":"enter","condition":{"flag":"ch2GroupPhotoPostCompleted","equals":true},"eventId":"ch2_act3_consequence","once":true}],"connections":[]},{"id":"ch2_photo_spot","type":"map","chapterId":"ch2_share","bgmId":"DAILY_EXPLORATION","displayName":"一般拍照區","description":"花牆前留出了一片寬敞的拍照空間。","theme":"community_event","mapArt":{"baseImage":"assets/maps/ch2_photo_spot/photo_spot_map.png","logicalSize":{"width":1402,"height":1122},"tileSize":48,"gridVisible":false,"playerSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frameSize":{"width":78,"height":126},"display":{"width":38,"height":61},"directions":{"down":[{"x":7,"y":110},{"x":87,"y":110},{"x":167,"y":110}],"left":[{"x":7,"y":245},{"x":87,"y":245},{"x":167,"y":245}],"right":[{"x":7,"y":374},{"x":87,"y":374},{"x":167,"y":374}],"up":[{"x":7,"y":500},{"x":87,"y":500},{"x":167,"y":500}]}}},"grid":{"width":29,"height":23},"spawn":{"x":14,"y":21},"spawnFacing":"up","collisions":[],"collisionRects":[{"id":"north_border","x":0,"y":0,"width":29,"height":1},{"id":"west_border","x":0,"y":1,"width":1,"height":22},{"id":"east_border","x":28,"y":1,"width":1,"height":22},{"id":"stage_and_flower_wall","x":8,"y":1,"width":13,"height":8},{"id":"west_scenery","x":1,"y":1,"width":5,"height":13},{"id":"east_scenery","x":24,"y":1,"width":4,"height":13},{"id":"west_lower_garden","x":1,"y":14,"width":4,"height":6},{"id":"east_lower_garden","x":24,"y":14,"width":4,"height":6},{"id":"south_garden_left","x":1,"y":20,"width":11,"height":2},{"id":"south_garden_right","x":17,"y":20,"width":11,"height":2}],"entities":[{"id":"ch2_photo_spot_mio","type":"npc","characterId":"mio","displayLabel":"MIO","position":{"x":14,"y":10},"spriteId":"mio_ch2_idle","mapSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frame":{"x":791,"y":110,"width":78,"height":126},"display":{"width":38,"height":61}},"interaction":{"kind":"ch2_photo_capture","hiddenWhenFlag":"ch2Act1EchoDecided","frontPosition":{"x":14,"y":11,"facing":"up"},"frontPositions":[{"x":14,"y":11,"facing":"up"},{"x":13,"y":10,"facing":"right"},{"x":15,"y":10,"facing":"left"}],"prompt":"按 E 和 MIO 拍照"}}],"roamingEnemies":[],"triggers":[{"id":"ch2_photo_spot_return","type":"exit","position":{"x":14,"y":22},"activation":"interact","prompt":"按 E 返回活動會場","to":"ch2_community_event","targetPosition":{"x":6,"y":14},"targetDirection":"left"}],"connections":[]},{"id":"ch2_final_data_world","type":"map","chapterId":"ch2_share","bgmId":"MEMORY_GALLERY","displayName":"陌生空間","description":"一片安靜而陌生的空間。","theme":"ch2_final_data","mapArt":{"baseImage":"assets/maps/ch2_final_data_world/ChatGPT Image 2026年8月30日 下午12_47_00.png","logicalSize":{"width":864,"height":576},"tileSize":48,"gridVisible":false,"playerSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frameSize":{"width":78,"height":126},"display":{"width":38,"height":61},"directions":{"down":[{"x":7,"y":110},{"x":87,"y":110},{"x":167,"y":110}],"left":[{"x":7,"y":245},{"x":87,"y":245},{"x":167,"y":245}],"right":[{"x":7,"y":374},{"x":87,"y":374},{"x":167,"y":374}],"up":[{"x":7,"y":500},{"x":87,"y":500},{"x":167,"y":500}]}}},"grid":{"width":18,"height":12},"spawn":{"x":9,"y":9},"spawnFacing":"up","collisions":[],"collisionRects":[{"id":"north_boundary","x":0,"y":0,"width":18,"height":1},{"id":"west_boundary","x":0,"y":1,"width":1,"height":11},{"id":"east_boundary","x":17,"y":1,"width":1,"height":11},{"id":"south_boundary","x":1,"y":11,"width":16,"height":1}],"entities":[{"id":"ch2_final_photo_keeper","type":"npc","characterId":"photo_keeper","displayLabel":"PHOTO KEEPER","position":{"x":8,"y":9},"direction":"right","spriteId":"photo_keeper_final_idle","mapSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frame":{"x":1280,"y":105,"width":88,"height":135},"display":{"width":44,"height":68}},"interactionRadius":1,"interaction":{"kind":"talk","prompt":"按 E 與 PHOTO KEEPER 交談","dialogueId":"ch2_final_photo_keeper_intro","conditionalFlag":"ch2FinalPhotoKeeperIntroComplete","dialogueWhenFlagId":"ch2_final_photo_keeper_repeat","enabled":true}}],"roamingEnemies":[],"triggers":[],"connections":[]},{"id":"ch3_school","type":"map","bgmId":"DAILY_EXPLORATION","displayName":"第三章 · 校園走廊","description":"到右上方找 MIO，看看她在玩什麼。","theme":"campus","mapArt":{"baseImage":"assets/ch34/1.webp","tilesetSource":"assets/maps/school_interior/source/school_interior_tileset.png","logicalSize":{"width":1448,"height":1086},"tileSize":48,"gridVisible":false,"playerSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frameSize":{"width":78,"height":126},"display":{"width":38,"height":61},"directions":{"down":[{"x":7,"y":110},{"x":87,"y":110},{"x":167,"y":110}],"left":[{"x":7,"y":245},{"x":87,"y":245},{"x":167,"y":245}],"right":[{"x":7,"y":374},{"x":87,"y":374},{"x":167,"y":374}],"up":[{"x":7,"y":500},{"x":87,"y":500},{"x":167,"y":500}]}}},"grid":{"width":30,"height":23},"spawn":{"x":15,"y":20},"spawnFacing":"up","collisions":[{"x":13,"y":18},{"x":16,"y":18}],"collisionRects":[{"id":"outside_northwest","x":0,"y":0,"width":12,"height":2},{"id":"outside_northeast","x":18,"y":0,"width":12,"height":2},{"id":"outside_southwest","x":0,"y":18,"width":12,"height":5},{"id":"outside_southeast","x":18,"y":18,"width":12,"height":5},{"id":"kai_room_divider","x":6,"y":4,"width":1,"height":3},{"id":"upper_center_divider","x":12,"y":4,"width":1,"height":3},{"id":"kai_room_south_wall_left","x":0,"y":8,"width":4,"height":1},{"id":"kai_room_south_wall_right","x":7,"y":8,"width":5,"height":1},{"id":"kai_seats_left","x":1,"y":5,"width":1,"height":2},{"id":"kai_seats_center","x":3,"y":5,"width":1,"height":2},{"id":"kai_seats_right","x":5,"y":5,"width":1,"height":2},{"id":"upper_library","x":18,"y":2,"width":5,"height":3},{"id":"upper_lockers","x":25,"y":3,"width":4,"height":3},{"id":"middle_washroom","x":0,"y":8,"width":5,"height":4},{"id":"middle_classroom","x":24,"y":8,"width":6,"height":5},{"id":"lower_left_stairs","x":0,"y":14,"width":4,"height":4},{"id":"lower_right_stairs","x":26,"y":14,"width":4,"height":4},{"id":"campus_wall_0","x":12,"y":0,"width":6,"height":3},{"id":"campus_wall_1","x":0,"y":2,"width":12,"height":2},{"id":"campus_wall_2","x":18,"y":2,"width":12,"height":2},{"id":"campus_wall_3","x":7,"y":4,"width":4,"height":2},{"id":"campus_wall_4","x":7,"y":8,"width":6,"height":3},{"id":"campus_wall_5","x":17,"y":8,"width":6,"height":3},{"id":"campus_wall_6","x":6,"y":14,"width":7,"height":2},{"id":"campus_wall_7","x":17,"y":14,"width":7,"height":2},{"id":"campus_wall_8","x":12,"y":21,"width":6,"height":2},{"id":"campus_wall_9","x":12,"y":18,"width":2,"height":3},{"id":"campus_wall_10","x":16,"y":18,"width":2,"height":3},{"id":"campus_wall_11","x":12,"y":5,"width":1,"height":2},{"id":"campus_wall_12","x":17,"y":5,"width":1,"height":2},{"id":"campus_wall_13","x":12,"y":11,"width":1,"height":2},{"id":"campus_wall_14","x":17,"y":11,"width":1,"height":2},{"id":"campus_wall_15","x":19,"y":5,"width":3,"height":1},{"id":"campus_wall_16","x":24,"y":4,"width":1,"height":2},{"id":"campus_wall_17","x":24,"y":8,"width":1,"height":5},{"id":"campus_wall_18","x":5,"y":14,"width":1,"height":4},{"id":"campus_wall_19","x":24,"y":14,"width":1,"height":4}],"entities":[{"id":"ch3_kai","type":"npc","characterId":"kai","position":{"x":4,"y":4},"direction":"down","spriteId":"kai_school_idle","mapSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frame":{"x":271,"y":110,"width":78,"height":126},"display":{"width":38,"height":61}},"interactionRadius":1,"interaction":{"kind":"ch3","role":"kai","prompt":"按 E 與 KAI 交談"}},{"id":"ch3_mio","type":"npc","characterId":"mio","position":{"x":24,"y":7},"direction":"left","spriteId":"mio_school_idle","mapSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frame":{"x":791,"y":110,"width":78,"height":126},"display":{"width":38,"height":61}},"interactionRadius":1,"interaction":{"kind":"ch3","role":"mio","prompt":"按 E 與 MIO 交談"}},{"id":"ch3_rin","type":"npc","characterId":"rin","position":{"x":20,"y":6},"direction":"down","spriteId":"rin_school_idle","mapSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frame":{"x":531,"y":110,"width":78,"height":126},"display":{"width":38,"height":61}},"interactionRadius":1,"interaction":{"kind":"ch3","role":"rin","prompt":"按 E 與 RIN 交談"}},{"id":"ch3_board","type":"object","position":{"x":8,"y":8},"spriteId":"environment_notice_board","interaction":{"kind":"ch3","role":"board","prompt":"按 E 查看走廊公布欄","frontPosition":{"x":8,"y":11,"facing":"up"}}}],"roamingEnemies":[],"triggers":[],"connections":[]},{"id":"ch4_school","type":"map","bgmId":"DAILY_EXPLORATION","displayName":"第四章 · 放學後的走廊","description":"到右上方找 RIN。可以先向 MIO、KAI 打聽訊息。","theme":"campus","mapArt":{"baseImage":"assets/ch34/1.webp","tilesetSource":"assets/maps/school_interior/source/school_interior_tileset.png","logicalSize":{"width":1448,"height":1086},"tileSize":48,"gridVisible":false,"playerSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frameSize":{"width":78,"height":126},"display":{"width":38,"height":61},"directions":{"down":[{"x":7,"y":110},{"x":87,"y":110},{"x":167,"y":110}],"left":[{"x":7,"y":245},{"x":87,"y":245},{"x":167,"y":245}],"right":[{"x":7,"y":374},{"x":87,"y":374},{"x":167,"y":374}],"up":[{"x":7,"y":500},{"x":87,"y":500},{"x":167,"y":500}]}}},"grid":{"width":30,"height":23},"spawn":{"x":15,"y":20},"spawnFacing":"up","collisions":[{"x":13,"y":18},{"x":16,"y":18}],"collisionRects":[{"id":"outside_northwest","x":0,"y":0,"width":12,"height":2},{"id":"outside_northeast","x":18,"y":0,"width":12,"height":2},{"id":"outside_southwest","x":0,"y":18,"width":12,"height":5},{"id":"outside_southeast","x":18,"y":18,"width":12,"height":5},{"id":"kai_room_divider","x":6,"y":4,"width":1,"height":3},{"id":"upper_center_divider","x":12,"y":4,"width":1,"height":3},{"id":"kai_room_south_wall_left","x":0,"y":8,"width":4,"height":1},{"id":"kai_room_south_wall_right","x":7,"y":8,"width":5,"height":1},{"id":"kai_seats_left","x":1,"y":5,"width":1,"height":2},{"id":"kai_seats_center","x":3,"y":5,"width":1,"height":2},{"id":"kai_seats_right","x":5,"y":5,"width":1,"height":2},{"id":"upper_library","x":18,"y":2,"width":5,"height":3},{"id":"upper_lockers","x":25,"y":3,"width":4,"height":3},{"id":"middle_washroom","x":0,"y":8,"width":5,"height":4},{"id":"middle_classroom","x":24,"y":8,"width":6,"height":5},{"id":"lower_left_stairs","x":0,"y":14,"width":4,"height":4},{"id":"lower_right_stairs","x":26,"y":14,"width":4,"height":4},{"id":"campus_wall_0","x":12,"y":0,"width":6,"height":3},{"id":"campus_wall_1","x":0,"y":2,"width":12,"height":2},{"id":"campus_wall_2","x":18,"y":2,"width":12,"height":2},{"id":"campus_wall_3","x":7,"y":4,"width":4,"height":2},{"id":"campus_wall_4","x":7,"y":8,"width":6,"height":3},{"id":"campus_wall_5","x":17,"y":8,"width":6,"height":3},{"id":"campus_wall_6","x":6,"y":14,"width":7,"height":2},{"id":"campus_wall_7","x":17,"y":14,"width":7,"height":2},{"id":"campus_wall_8","x":12,"y":21,"width":6,"height":2},{"id":"campus_wall_9","x":12,"y":18,"width":2,"height":3},{"id":"campus_wall_10","x":16,"y":18,"width":2,"height":3},{"id":"campus_wall_11","x":12,"y":5,"width":1,"height":2},{"id":"campus_wall_12","x":17,"y":5,"width":1,"height":2},{"id":"campus_wall_13","x":12,"y":11,"width":1,"height":2},{"id":"campus_wall_14","x":17,"y":11,"width":1,"height":2},{"id":"campus_wall_15","x":19,"y":5,"width":3,"height":1},{"id":"campus_wall_16","x":24,"y":4,"width":1,"height":2},{"id":"campus_wall_17","x":24,"y":8,"width":1,"height":5},{"id":"campus_wall_18","x":5,"y":14,"width":1,"height":4},{"id":"campus_wall_19","x":24,"y":14,"width":1,"height":4}],"entities":[{"id":"ch4_kai","type":"npc","characterId":"kai","position":{"x":4,"y":4},"direction":"down","spriteId":"kai_school_idle","mapSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frame":{"x":271,"y":110,"width":78,"height":126},"display":{"width":38,"height":61}},"interactionRadius":1,"interaction":{"kind":"ch4","role":"kai","prompt":"按 E 與 KAI 交談"}},{"id":"ch4_mio","type":"npc","characterId":"mio","position":{"x":24,"y":7},"direction":"left","spriteId":"mio_school_idle","mapSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frame":{"x":791,"y":110,"width":78,"height":126},"display":{"width":38,"height":61}},"interactionRadius":1,"interaction":{"kind":"ch4","role":"mio","prompt":"按 E 與 MIO 交談"}},{"id":"ch4_rin","type":"npc","characterId":"rin","position":{"x":20,"y":6},"direction":"down","spriteId":"rin_school_idle","mapSprite":{"sheet":"assets/sprites/ch1/source/ch1_character_spritesheet.png","sheetSize":{"width":1536,"height":1024},"frame":{"x":531,"y":110,"width":78,"height":126},"display":{"width":38,"height":61}},"interactionRadius":1,"interaction":{"kind":"ch4","role":"rin","prompt":"按 E 與 RIN 交談"}},{"id":"ch4_board","type":"object","position":{"x":8,"y":8},"spriteId":"environment_notice_board","interaction":{"kind":"ch4","role":"board","prompt":"按 E 查看走廊公布欄","frontPosition":{"x":8,"y":11,"facing":"up"}}}],"roamingEnemies":[],"triggers":[],"connections":[]}]},"skills.json":{"skills":[]}};
modules["js/core/Compact.js"]=(()=>{
const compactPaths={
  "assets/images/ch2/environment/ch2_event_board_bg.png": "assets/compact/art00.webp",
  "assets/images/ch2/environment/ch2_game_reward_booth_bg.png": "assets/compact/art01.webp",
  "assets/images/ch2/reward_booth/reward_showcase.png": "assets/compact/art02.webp",
  "assets/maps/ch2_community_event/community_event_area.png": "assets/compact/art03.webp",
  "assets/maps/ch2_final_data_world/ChatGPT Image 2026年8月30日 下午12_47_00.png": "assets/compact/art04.webp",
  "assets/maps/ch2_photo_spot/photo_spot_map.png": "assets/compact/art05.webp",
  "assets/sprites/ch1/source/ch1_character_spritesheet.png": "assets/compact/art06.webp",
  "assets/sprites/ch2/npcs/ch2_npc_female_01_walk.png": "assets/compact/art07.webp",
  "assets/sprites/ch2/npcs/ch2_npc_male_01_walk.png": "assets/compact/art08.webp",
  "assets/ui/ch2/interactions/booth.png": "assets/compact/art09.webp",
  "assets/ui/ch2/interactions/event_board.png": "assets/compact/art10.webp",
  "assets/ui/ch2/landmarks/ch2-event-area-icon.png": "assets/compact/art11.webp",
  "assets/ui/ch2/landmarks/ch2-photo-area-icon.png": "assets/compact/art12.webp",
  "assets/ui/ch2/photo_spot_camera.png": "assets/compact/art13.webp"
};
function compact(url){return compactPaths[url]??url}

return {compact};})();
modules["js/core/ArtGate.js"]=(()=>{
class ArtGate {
  constructor(files) {
    this.files = files;
    this.images = [];
    this.ready = false;
  }

  prepare() {
    if (this.pending) return this.pending;
    if (typeof Image === 'undefined' || !Image.prototype?.decode) {
      this.ready = true;
      return Promise.resolve(true);
    }
    this.images = this.files.map(file => {
      const img = new Image();
      img.src = 'assets/ch34/' + file + '.webp';
      return img;
    });
    this.pending = Promise.all(this.images.map(img => img.decode())).then(() => {
      this.ready = true;
      return true;
    }).catch(() => {
      this.pending = null;
      return false;
    });
    return this.pending;
  }

  wait(container, label, resume) {
    const pending = this.prepare();
    if (this.ready) return false;
    const status = document.createElement('p');
    status.setAttribute('role', 'status');
    status.textContent = '正在準備' + label + '…';
    container.replaceChildren(status);
    pending.then(ok => {
      if (!status.isConnected || container.closest('[hidden]')) return;
      if (ok) return resume();
      status.textContent = label + '載入失敗，請檢查連線。';
      const retry = document.createElement('button');
      retry.textContent = '重新載入';
      retry.onclick = resume;
      status.append(retry);
    });
    return true;
  }
}

return {ArtGate};})();
modules["js/ch4/Signal.js"]=(()=>{
const texts=['明天早自習到操場練大隊接力，記得帶水壺！','可以幫我問 KAI，願不願意早點到，陪我練交棒嗎？','上次我掉棒，有人一直怪我。我好怕明天又被罵……這件事先別告訴別人，好嗎？'];
const names=['練習通知','陪練請求','掉棒後的心事'];
const recipients=['留在原對話','私訊 KAI','班群 · 28 人'];
const modes=['複製文字','整頁截圖','轉傳原訊息'];
function begin(){return {stage:'invite',asked:[],mode:0,selected:[0],to:2,notice:'',round:0,tries:0}}
function teamStart(){return {...begin(),team:{},faults:0}}
function sent(c){return c.mode===1?[0,1,2]:c.selected}
function exposed(c){return c.to!==0&&(sent(c).includes(2)||(sent(c).includes(1)&&c.to===2))}
function retaining(c){
 return c.stage==='switch'&&c.round===1&&c.runner?.x===8&&c.runner.y===0;
}
function consent(c){
 if(!c.to)return '未轉傳私訊，由 MIO 另發公告。';
 return sent(c).map(i=>{
  const who=i?'rin':'mio';
  const valid=i===0||i===1&&c.to===1;
  const status=!c.asked.includes(who)?'未先詢問，未取得同意':!valid?'已詢問，但超出同意範圍':'已取得有效同意';
  return names[i]+' · '+status+(i===2?'（只限原對話）':i===1?'（只限 KAI）':'');
 }).join('／');
}
function result(c){
 if(!c.to)return 'RIN 保留原本的私訊，MIO 另外發了練習通知。';
 const where=recipients[c.to];
 const post=c.withdrawn?'原訊息已收回，對方可能已讀。':'仍可看到訊息。';
 const known=c.copied?(c.removed?'KAI 已回覆刪除另存的副本。':'KAI 仍有一份副本。'):'';
 return where+' · '+post+known+(c.contacted?(c.to===2?'已請全班刪除。':'已請 KAI 刪除。'):'')+'其他截圖或轉存仍無法確認。';
}
function waves(c){
 if(c.team)return [
 {lines:['RIN 的陪練邀請'],ports:['留在原對話','KAI','班群'],target:[1],hint:'RIN 只想約 KAI，別附上原因。',story:'RIN：請把陪練時間私下交給 KAI。我想自己跟他說其他的事。'},
 null,
 {title:'大隊接力',lines:['起跑','過彎','衝刺'],ports:['MIO','RIN','KAI'],target:[2,0,1],hint:'先換道繞過障礙，再靠近隊友。'}
 ];

 return [
 {title:'第一棒 · 誰先收到？',story:'回到最初的兩人私訊。通知是 MIO 打的，陪練請求是 RIN 回覆的。兩句各自先傳給誰？',lines:['MIO 的練習通知','RIN 的陪練請求'],ports:['班群','MIO','RIN'],target:[2,1],hint:'KAI 是後來想找的人。先看看 RIN 當時正和誰聊天。'},
 {title:'第二棒 · 分開傳遞',story:'全班在等練習時間。RIN 說：「只請 KAI 陪我練交棒。掉棒被怪的事，我只跟 MIO 說。」',lines:names,ports:['留在原對話','KAI','班群'],target:[2,1,0],hint:'同意找人陪練，也同意說出害怕的原因嗎？分開看兩句話。'},
 {title:'最後一棒 · 大隊接力',story:'哨音響了！避開欄架，跑進黃色交棒區。等 RIN 伸手，再把棒子交給她。',lines:['接力棒'],ports:['MIO','RIN','KAI'],target:[1],hint:'看清楚隊友，RIN 在中間揮手。'}
 ];
}
function loadWave(c){
 c.runner={x:0,y:2,leg:0,steady:!!c.runner?.steady};delete c.routes;delete c.fixed;
}
function hurdle(c,x,y){
 const leg=c.runner?.leg||0;
 return x===3&&y===2||x===5&&y===(c.round===1?0:3)||
   (leg===1&&x===2&&y===1)||(leg===2&&x===4&&y===4)||
   (!c.team?.train&&!c.practiced&&c.round===2&&x===6&&y===2);
}
function move(c,a){
 const set=s=>{c.stage=s};
 const pick=(prefix)=>a.startsWith(prefix)&&/^[012]$/.test(a.slice(prefix.length));
 c.notice='';
 if(c.team&&({kai:'train',mio:'mark',sideline:'pace'})[c.stage]===a){
   if(a==='mark'&&!c.laneMap)return false;
   c.team[a]=true;
   c.notice={train:'KAI 收好了內側欄架，中線後段的欄架已搬走，前段仍要換道。',mark:'MIO 貼好了色帶，接棒人旁會出現箭頭。',pace:'RIN：一、二、伸手！我會多等你一拍。'}[a];return true;
 }
 switch(c.stage){
 case 'invite':if(a==='read'){c.read=true;break}if(a!=='go')return false;set('hall');break;
 case 'breakSim':if(a==='hallPause'){c.simPaused=true;set('walk');break}if(a==='restartSim'){c.tasks=0;loadWave(c);set('switch');break}if(a!=='resumeSim')return false;set('switch');break;
 case 'doneSim':if(a!=='returnHall')return false;c.walking=true;set('walk');break;
 case 'walk':
  if(c.simPaused&&(a==='track'||a==='rin')){delete c.simPaused;set('breakSim');break}
  if(a==='track'){c.round=2;set('switch');loadWave(c);break}
  if(['kai','board','mio','rin'].includes(a)){c.walking=true;set(a==='rin'?'sideline':a);if(a==='kai'&&!c.team)c.practiced=true;if(a==='board')c.laneMap=true;break}
  return false;
 case 'sideline':if(a==='reopen'){set('after');break}if(a!=='back')return false;set('walk');break;
 case 'hall':
  if(!['kai','board','rin','mio'].includes(a))return false;
  if(a==='rin'){set('compose');break}
  if(a==='kai'&&!c.team)c.practiced=true;
  if(a==='board')c.laneMap=true;
  if(a==='mio'){c.mioGuide=true;if(!c.asked.includes('mio'))c.asked.push('mio')}
  set(a);break;
 case 'kai':case 'board':case 'mio':if(a!=='back')return false;set(c.walking?'walk':'hall');break;
 case 'compose':
  if(pick('hold')){c.selected=[Number(a.at(-1))];c.mode=2;c.notice='已選這則訊息，請確認收件人再預覽。';break}
  if(['rin','mio'].includes(a)){
   if(!c.asked.includes(a))c.asked.push(a);
   c.notice=a==='rin'?'RIN：陪練那句只給 KAI。被責怪的事，連 KAI 也先不要說。':'MIO：時間和水壺可以提醒全班。RIN 的話要問她。';break
  }
  if(pick('mode')){c.mode=+a.at(-1);break}
  if(pick('to')){c.to=+a.at(-1);break}
  if(pick('msg')&&c.mode===1){c.notice='整頁截圖無法只挑一句。改用複製文字或轉傳原訊息試試看。';break}
  if(pick('msg')&&c.mode!==1){
   const i=+a.at(-1);
   c.selected=c.selected.includes(i)?c.selected.filter(n=>n!==i):[...c.selected,i].sort();
   break;
  }
  if(a!=='preview')return false;
  if(c.to&&!sent(c).length){c.notice='先選一段訊息，或選留在原對話。';break}
  set('preview');break;
 case 'preview':
  if(a==='edit'){set('compose');break}
  if(a!=='send')return false;
  c.copied=exposed(c);
  c.unasked=c.to?['mio','rin'].filter(k=>!c.asked.includes(k)&&(k==='mio'?sent(c).includes(0):sent(c).some(i=>i!==0))):[];
  set('after');break;
 case 'after':
  if(a==='contact'&&c.to&&!c.contacted){c.contacted=true;c.notice=c.to===1?'已請 KAI 刪除，無法確認是否還有其他副本。':'已在班群請大家刪除副本，無法確認每台裝置。';break}
  if(a==='withdraw'&&c.to&&!c.withdrawn){c.withdrawn=true;c.notice='原貼文已收回。先前看過的人仍可能記得。';break}
  if(a==='remove'&&c.copied&&!c.removed){c.removed=true;c.notice='KAI：我刪掉另存的那一份了。';break}
  if(a==='talk'&&!c.talked){c.talked=true;c.notice=exposed(c)?c.withdrawn && c.removed?'RIN：謝謝你處理兩份訊息。下次先問我吧。':c.withdrawn?'RIN：還能請 KAI 刪除他存的那份嗎？':c.removed?'RIN：還能把原訊息收回嗎？':'RIN：能幫忙收回，也請存過的人刪除嗎？':'MIO：下次要換收件人，再問我們一次。';break}
  if(a!=='boss')return false;
  c.trust=c.copied?(c.withdrawn&&c.removed&&c.talked?'repair':'hurt'):c.unasked?.length?'unsure':'trusted';
  if(c.trust==='trusted'||c.trust==='repair'){if(c.team)c.assist=true;else c.laneMap=true}
  if(c.round===2||c.walking){c.round=2;set('walk');break}
  set('switch');loadWave(c);break;
 case 'switch':{
  if(!c.runner)loadWave(c);
  const p=c.runner,w=waves(c)[c.round];
  if(c.team&&c.round===0){
    if(a==='exitSim'){set('breakSim');break}
    if(!c.tasks){if(a!=='announce')return false;c.tasks=1;break}
    if(c.tasks===2){if(a!=='keep')return false;c.tasks=3;c.round=2;set('doneSim');break}
  }
  if(a==='pause'){p.paused=!p.paused;break}
  if(p.paused)return false;
  if(a==='steady'){p.steady=!p.steady;break}
  if(a==='miss'){if(c.team&&c.round===2)c.faults++;c.notice=c.round===2?'還沒接穩！等隊友伸手再試。':retaining(c)?'等亮起後按保留，訊息會留在原對話。':'訊號還沒同步，等亮起再傳。';break}
  if(a==='retry'){Object.assign(p,{x:0,y:2});break}
  if(a==='hint'){p.hint=true;c.notice=w.hint;break}
  if(a==='dash'&&c.team&&c.round===2){
    if(p.x===8||p.cool){c.notice='先用方向鍵調整步伐。';break}
    const end=Math.min(8,p.x+2);
    while(p.x<end){
      if(hurdle(c,p.x+1,p.y)){c.faults++;c.notice='前方有欄架，先換道再衝！';break}
      p.x++;
    }
    p.cool=true;break
  }
  const d={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[a];
  if(d){
    const x=p.x+d[0],y=p.y+d[1];
    if(x<0||x>8||y<0||y>4||hurdle(c,x,y)){if(c.team&&c.round===2&&hurdle(c,x,y))c.faults++;c.notice=c.round===2?(hurdle(c,x,y)?'碰到條紋欄架，先換道再跑。':'已到跑道邊界，往場內移動。'):'訊號被擋住了，試試換一條路。';break}
    p.cool=false;Object.assign(p,{x,y});break;
  }
  if(a!=='pass')return false;
  c.tries++;
  if(p.x!==8||p.y%2){c.notice=c.round===2?'跑到右側黃色格，再按交棒。':'移到右側收件端，再按傳送。';break}
  if(p.y!==2*w.target[p.leg]){c.notice=retaining(c)?'這則訊息另有指定對象。'+w.hint:'先停一下，還沒交出。'+w.hint;break}
  if(c.team&&c.round===0){c.tasks=2;break}
  if(++p.leg<w.lines.length){Object.assign(p,{x:0,y:2,hint:false,cool:false});c.notice=c.team?'交棒成功！接手下一棒。':'傳送成功！換下一則訊息。';break}
  if(++c.round===3){set('quiet');break}
  if(c.round===2){set('walk');c.walking=true;c.notice='';break}
  loadWave(c);c.notice='傳送成功！';break;
 }
 case 'quiet':
  if(c.legacy49&&!c.secured){
   if(a!=='final')return false;
   c.guard??=3;c.seals??=[];c.used??=[];c.jam??=c.legacy49.shared?2:c.legacy49.location?1:0;set('boss49');break
  }
  if(a!=='reflect')return false;set('reflect');break;
 case 'boss49':{
  if(a==='exitBoss'){set('quiet');break}
  if(a==='resetBoss'){c.guard=3;c.seals=[];c.used=[];c.shield49=false;c.guide49=false;c.jam=c.legacy49.shared?2:c.legacy49.location?1:0;break}
  if(!c.guard)return false;
  const slot=['cover','contain','revoke'].indexOf(a);
  const item={train:0,mark:1,pace:2}[a];
  if(a==='scan'){c.notice=['鏡頭正在拼合背景。','副本正往班群擴散。','過期權限仍在呼叫。'][c.jam];break}
  const use=Number.isInteger(item)&&c.team[item===0?'train':item===1?'mark':'pace']&&!c.used.includes(a);
  if(slot<0&&!use)return false;
  if(use||slot===c.jam){
   if(use){
    c.used.push(a);
    if(a==='pace')c.guard=Math.min(3,c.guard+1);
    if(a==='train')c.shield49=true;
    if(a==='mark')c.guide49=true;
   }
   c.seals.push(c.jam);
   c.notice=['KAI：遮掉背景，不能再拼出住處了！','MIO：我已聯絡持有者，仍可能有未知副本。','RIN：權限關閉了。先前留存的資料還要分開處理。'][c.jam];
   if(c.seals.length===3){c.secured=true;set('quiet');break}
  }else{
   if(c.shield49)c.shield49=false;else c.guard--;c.notice=['追蹤鏡從背景找到路牌。','複製蟲把截圖分到更多裝置。','回聲塔又送出一次請求。'][c.jam];
  }
  do{c.jam=(c.jam+1)%3}while(c.seals.includes(c.jam));
  break;
 }
 default:return false;
 }
 return true;
}

return {texts,names,recipients,modes,begin,teamStart,sent,exposed,retaining,consent,result,waves,hurdle,move};})();
modules["js/ch4/Panel.js"]=(()=>{
const {texts,names,modes,recipients,sent,exposed,result,consent,retaining,waves,hurdle}=modules["js/ch4/Signal.js"];
const btn=(a,t,cls='')=>'<button type="button" data-ping="'+a+'" class="'+cls+'"'+(cls==='on'?' aria-pressed="true"':'')+'>'+t+'</button>';
const next=(a,t)=>btn(a,t,'next');
const box=(who,t)=>'<div class="sig-bubble"><b>'+who+'</b>'+t+'</div>';
const thread=(ids,source=true)=>ids.map(i=>box(source?(i===0?'MIO':'RIN'):'文字片段',texts[i])).join('');
const select=(items,key,v)=>'<div class="sig-options">'+items.map((x,i)=>btn(key+i,x,i===v?'on':'')).join('')+'</div>';
const responses=c=>(c.asked.includes('mio')?box('MIO','早自習、操場和水壺可以提醒全班。RIN 的話要問她。'):btn('mio','私訊問 MIO'))+(c.asked.includes('rin')?box('RIN','只跟 KAI 說想請他陪練。被怪的事情，連 KAI 也不要說。'):btn('rin','問問 RIN'));
const sports=(file,cls,alt='')=>'<img class="'+cls+'" src="assets/ch34/'+file+'.webp" draggable="false" alt="'+alt+'">';
function network(c,w,p){
 const nodes=Array.from({length:45},(_,i)=>{
  const x=i%9,y=Math.floor(i/9),here=x===p.x&&y===p.y,port=x===8&&y%2===0;
  return '<div class="lane-cell'+(here&&port?' handoff':'')+'">'+(hurdle(c,x,y)?'<i class="noise45">×</i>':here?'<i class="carrier packet45">✉</i>':'')+(port?'<b>'+'ABC'[y/2]+'</b>':'')+'</div>';
 }).join('');
 return '<div class="net45"><div class="race-grid">'+nodes+'</div></div><div class="destinations">'+w.ports.map((name,i)=>'<b>'+'ABC'[i]+'　'+name+((p.hint||c.assist||c.mioGuide&&c.round===0)&&w.target[p.leg]===i?' ◀':'')+'</b>').join('')+'</div><div class="baton-cue" role="status">'+(p.paused?'已暫停':'將信封送到右側收件端')+'</div>';
}
function field(c,w,p){
 const mates=['KAI','RIN','MIO'];
 const base=c.team?[0,4,12][p.leg]:c.round===0?(p.leg===0?12:8):0;
 const ports=w.ports.map((name,i)=>{
  const role=mates.includes(name)?name:null;
  const label=name+((p.hint||(!c.team&&c.assist)||c.mioGuide&&c.round===0||((c.team?c.team.mark:c.laneMap)&&c.round===2))&&w.target[p.leg]===i?' ◀':'');
  return {role,label,frame:4*(1+mates.indexOf(role))};
 });
 const grid=Array.from({length:45},(_,i)=>{
  const x=i%9,y=Math.floor(i/9),gate=x===8&&y%2===0,here=p.x===x&&p.y===y;
  const mate=ports[y/2];
  const person=mate?.role?sports('9-'+mate.frame,'waiting ready-run',mate.role)+sports('9-'+(mate.frame+3),'waiting reach',mate.role):'<strong class="group-port">'+(mate?.label.includes('班群')?'群':'私')+'</strong>';
  const receiver=gate?sports('10-3','zone')+person+'<b>'+mate.role+'</b>':'';
  const player=here?sports('9-'+(base+1),'carrier','持棒跑者')+(gate?sports('9-'+(base+2),'carrier reach','交棒'):''):'';
  return '<div class="lane-cell'+(gate&&here?' handoff':'')+'">'+receiver+player+(hurdle(c,x,y)?'<span class="barrier48" data-barrier="'+x+'-'+y+'">'+sports('10-'+(x===3?1:2),'hurdle','障礙')+'</span>':'')+'</div>';
 }).join('');
 const onMark=p.x===8&&p.y%2===0;
 return '<div class="race-view"><div class="race-grid">'+grid+'</div></div><div class="destinations">'+ports.map(t=>'<b>'+t.label+'</b>').join('')+'</div>'+
 '<div class="baton-cue" role="status">'+(p.paused?'已暫停':onMark?(p.steady?'輔助中 · 可交棒':'等隊友伸手…'):'跑向 '+w.ports[w.target[p.leg]]+' 的黃色交棒區')+'</div>';
}
function panel(c){
 let title='',left='',body='',actions='',channel='PING　/　私人對話';
 switch(c.stage){
 case 'invite':
 if(!c.read)return '<header><b>放學後　16:08</b>'+btn('menu','儲存 · 主選單')+'</header><div class="lock44">'+btn('read','<span class="phone-notification-mark">P</span><b>PING · MIO</b><br>班群在問練習時間，可以直接傳截圖嗎？<br><small>點開通知</small>')+'</div>';
 title='不能轉傳的那句話';
 left=box('MIO → RIN　16:08','班群在問明天幾點練大隊接力。我直接截圖貼上去比較快，可以嗎？')+box('RIN → MIO','等一下！截圖會把我剛才說的話也一起傳出去。');
 body='運動會倒數三天。上次大隊接力練習，RIN 交棒時掉了棒。下課鐘響了，班群跳出一則訊息。「明天還要練嗎？要帶什麼？」<p>回走廊右上方找 RIN。也可以先問 MIO、KAI，或查看左側公布欄。</p>';
 actions=next('go','回到校園走廊');break;
 case 'walk':return '';
 case 'breakSim':
 title='模擬已存檔';left=box('MIO','我幫你守著訊號，想繼續就回來。');body='已完成 '+(c.tasks||0)+' / 3';actions=next('resumeSim','繼續模擬')+btn('restartSim','重試模擬')+btn('hallPause','回走廊 · 找 RIN 續玩')+btn('menu','存檔離開');break;
 case 'doneSim':
 channel='SWITCH · 模擬結果';title='三件事都辦好了';left=box('MIO','全班收到集合通知了。')+box('KAI','陪練的事就我們知道。明早見！')+box('RIN','謝謝你把我的心事留在這裡。');body='已完成 3 / 3 · 剩餘 0<br>模擬不會改變先前轉傳的紀錄。回校園找朋友準備，或直接走到南側操場。';actions=next('returnHall','模擬完成，回到走廊');break;
 case 'sideline':
 title='RIN · 接力前';left=box('RIN',trustLine(c));body='從走廊中央往下走，到南側出口前往操場。';actions=(c.team&&!c.team.pace?btn('pace','陪 RIN 練習喊拍子，延長交棒時間'):'')+btn('reopen','打開 PING 看紀錄')+next('back','回到走廊');break;
 case 'kai':case 'board':case 'mio':
 title=({kai:'跑道旁的 KAI',board:'運動會布告欄',mio:'先聽 MIO 怎麼說'})[c.stage];
 left=box(({kai:'KAI',mio:'MIO',board:'五、六年級大隊接力'})[c.stage],({kai:'我明天可以早點到操場。對了，上次有人收回班群照片，我存下來的那張還在耶。來，我陪你練內側交棒，最後一棒可以走中間！',mio:'練習時間可以傳到班群。RIN 那兩句，要分開問她願不願意。我會標出第一棒原本的收件人。',board:'明天早自習在操場集合。帶水壺、穿運動鞋，先練習交棒。記住接棒位置，最後一棒會標出隊友。'})[c.stage]);
 body=c.walking?'從中央走廊往下走到南側出口。':'RIN 在走廊右上方等你。';actions=next('back','回走廊');
 if(c.team){
  if(c.stage==='kai'){left=box('KAI','可以幫我收內側的練習欄架嗎？這樣跑到後段就不用再繞路。');if(!c.team.train)actions=btn('train','一起搬開欄架')+actions}
  if(c.stage==='board')left=box('接棒表','你 → KAI → MIO → RIN。拿著這張表，去右邊找 MIO 標位置。');
  if(c.stage==='mio'){left=box('MIO',c.laneMap?'有接棒表了！一起貼上指路色帶吧。':'左邊布告欄有接棒表，幫我記下順序，回來一起標位置。');if(c.laneMap&&!c.team.mark)actions=btn('mark','一起標記接棒位置')+actions}
 }break;
 case 'compose':
 title='陪 RIN 選擇傳給誰';
 left='<p>MIO ↔ RIN　兩人的私訊紀錄</p>'+texts.map((t,i)=>btn('msg'+i,(sent(c).includes(i)?'✓ ':'○ ')+(i===0?'MIO':'RIN')+'　'+t,sent(c).includes(i)?'on':'')).join('')+'<small>'+(c.mode===1?'整頁截圖會帶出所有對話和姓名。':'長按一則訊息直接選取轉傳，輕點可複選。')+'</small>';
 body=responses(c)+'<h3>怎麼分享？</h3>'+select(modes,'mode',c.mode)+'<h3>讓誰看？</h3>'+select(recipients,'to',c.to);
 actions=next('preview','先看收件畫面');break;
 case 'preview':
 title=c.to?'送出前，換個位置看':'先保留私訊';
 channel='預覽　/　尚未送出';
 left='<p>'+recipients[c.to]+'</p>'+(c.to?(c.mode===1?'<b>截圖 · MIO ↔ RIN　16:08</b>':c.mode===2?'<b>已標明原傳送者的轉傳內容</b>':'<b>RIN 複製的文字</b>')+thread(sent(c),c.mode!==0):thread([0,1,2]));
 body=c.to?'原本只有 MIO 和 RIN。現在「'+recipients[c.to]+'」將收到上面的內容。<p>對方可以另外存下來。想換對象、少傳一句，或先問問看嗎？</p>':'不傳出這段對話。請 MIO 重新寫：「明天早自習請到操場練大隊接力，記得帶水壺！」';
 body+=box('本次分享範圍',consent(c));
 const issues=sent(c).filter(i=>i===2||i===1&&c.to===2);
 const missing=sent(c).filter(i=>!c.asked.includes(i?'rin':'mio'));
 const warning=!c.to?'':issues.length?'超出同意範圍 · '+issues.map(i=>names[i]).join('、'):missing.length?'尚未取得同意 · '+missing.map(i=>names[i]).join('、'):'';
 actions=(warning?'<strong role="alert" class="scope46">'+warning+'</strong>':'')+btn('edit','回去調整')+next('send',c.to?'模擬送出':'請 MIO 另發公告');break;
 case 'after':
 title=c.to?'訊息到了，然後呢？':'公告和私訊分開了';
 channel='PING　/　'+(c.to?recipients[c.to]:'班群 · 新公告');
 left=(c.to===1&&!c.copied&&c.contacted?box('KAI','收到，我會刪除留存的內容。'):'')+(c.to&&!c.withdrawn?thread(sent(c),c.mode!==0):'')+box('收件狀態',result(c))+(c.copied?box('KAI',c.removed?'另存的那份我已經刪掉了。':'我剛剛另外存了一份，要留著嗎？'):'');
 body=consequence(c)+(c.unasked.length?'<p>送出前還沒問過 '+c.unasked.map(x=>x.toUpperCase()).join('、')+'。</p>':'')+(c.talked?'<p>你已和當事人談過。</p>':'');
 actions=(!c.talked?btn('talk','和兩人談談'):'')+(c.to&&!c.withdrawn?btn('withdraw','收回貼文'):'')+(c.copied&&!c.removed?btn('remove','請 KAI 刪副本'):'')+(c.to&&!c.contacted&&(c.to===2||!c.copied)?btn('contact',c.to===2?'請班群成員刪除副本':'聯絡 KAI 確認刪除'):'')+next('boss',c.walking?'回到校園':'進入 SWITCH · 訊息模擬');break;
 case 'switch':{
 const w=waves(c)[c.round],p=c.runner||{x:0,y:2,leg:0};
 title=w.title;channel='運動會　/　大隊接力';
 if(c.team&&c.round===0&&c.tasks!==1){
  channel='SWITCH · 已完成 '+(c.tasks||0)+' / 3 · 剩餘 '+(3-(c.tasks||0));
  title=c.tasks?'留給兩個人的話':'幫忙集合全班';
  left=c.tasks?box('RIN',texts[2])+box('KAI','陪練沒問題。我只收到時間，其他事等她想說再說。'):box('MIO',texts[0])+box('RIN','我的陪練邀請先別貼出去喔。');
  body=c.tasks?'把心事留在原對話，不再產生新的副本。':'MIO：幫我單獨貼這一則到班群，好嗎？';
  actions=next(c.tasks?'keep':'announce',c.tasks?'保留在原對話':'只貼集合公告')+btn('exitSim','存檔退出模擬');break;
 }
 if(c.round<2){
  channel='SWITCH　/　虛擬訊息模擬　'+(c.round+1)+' / 2';
  title=c.team?'替 RIN 約陪練':c.round?'分開傳遞':'誰先收到？';if(c.team)channel='SWITCH · 已完成 1 / 3 · 剩餘 2';
  left='<b>模擬訊息 ｜ '+w.lines[p.leg]+'</b>'+network(c,w,p);
  body=w.story+(retaining(c)?'<p>按 E 或「保留」，讓這句話留在原對話。</p>':'<p>用方向鍵或 WASD 移動信封，避開干擾。收件端亮起時按 E 傳送。</p>');
  actions=p.paused?next('pause','繼續'):btn('left','←')+btn('up','↑')+btn('down','↓')+btn('right','→')+next('pass',retaining(c)?'保留':'傳送')+btn('hint','提示')+btn('steady',p.steady?'恢復計時':'不計時輔助')+btn('retry','重新定位')+btn('pause','暫停');if(c.team)actions+=btn('exitSim','存檔退出模擬');break;
 }
 left='<b>'+sports('10-0','race-icon')+(c.team?['你','KAI','MIO'][p.leg]:c.round===0?(p.leg===0?'MIO':'RIN'):'你')+' 持棒 ｜ '+w.lines[p.leg]+'</b>'+field(c,w,p);
 if(c.team){
   title=''+w.lines[p.leg]+' · 第 '+(p.leg+1)+' / 3 棒 · 交給 '+w.ports[w.target[p.leg]];
   w.story='衝刺兩格後走一步。碰撞與搶拍 '+c.faults+' 次 · '+(c.team.train?'中線後段少一欄 ':'')+(c.team.mark?'色帶指路 ':'')+(c.team.pace?'加長交棒時間':'');
 }
 body=p.paused?'暫停中，進度已保留。':(c.team?'<progress aria-label="接力進度" max="27" value="'+(9*p.leg+p.x)+'"></progress> ':'')+w.story+'<p>方向鍵或 WASD 跑動或換道。進入黃色格，等「現在交棒」亮起再按 E 或點交棒。</p>';
 actions=p.paused?next('pause','繼續跑'):btn('left','←')+btn('up','↑')+btn('down','↓')+btn('right','→')+(c.team?btn('dash',p.cool?'調整步伐':'衝刺 F'):'')+next('pass','交棒')+btn('hint','看提示')+btn('steady',p.steady?'恢復計時':'不計時輔助')+btn('retry','重跑這一棒')+btn('pause','暫停');break;
 }
 case 'boss49':{
 const history=c.legacy49,notes=[
 history.chapters?.[0]?(history.asked?'你曾先問過照片當事人。':'照片分享前，還能再問問入鏡的人。'):'家裡的照片也可能拍進地址。',
 history.chapters?.[1]?(history.location?'活動貼文曾標示當下位置。':'活動照片沒有標示精確即時位置。'):'轉發出去的照片可能另有副本。',
 history.chapters?.[2]?(history.league?'聯賽站仍留著成績。':history.shared?'你另行撤下了聯賽成績。':'你沒有傳送聯賽成績。'):'撤權不會自動清除舊紀錄。'];
 channel='SWITCH · 賽後防衛戰　'+c.seals.length+' / 3';
 title=c.guard?'殘影核心 · ' +['追蹤鏡','複製蟲','回聲塔'][c.jam]:'防線暫時中斷';
 left='<div class="core49 layer'+c.jam+'"><span>'+['◎','▣','◉'][c.jam]+'</span><strong>護盾 '+c.guard+' / 3'+(c.shield49?' ＋ 擋板':'')+'</strong></div>'+box('前章線索',notes[c.jam])+(c.guide49?box('MIO',['檢查畫面邊角的環境資訊。','想想怎樣讓副本不再送出。','看看誰仍有讀取的權限。'][c.jam]):'');
 body=c.guard?box('RIN','運動會影片被捲進模擬器了！'+['校門後的路牌越來越清楚。','一個檔案變成了四個。','關掉畫面，定位請求又亮了。'][c.jam])+'<p>每次行動後敵人會換招。可觀察，或用夥伴道具擋下一招。</p>':'已保留接力成績。重新挑戰時，護盾和道具會補滿。';
 actions=(c.guard?btn('scan','觀察')+btn('cover','遮蔽背景')+btn('contain','攔截轉傳')+btn('revoke','撤銷權限')+['train','mark','pace'].map((k,i)=>c.team[k]&&!c.used.includes(k)?btn(k,['KAI 擋板 · 擋一次失誤','MIO 導引帶 · 顯示線索','RIN 節拍器 · 補盾'][i]):'').join(''):'')+btn('resetBoss','重新挑戰')+btn('exitBoss','返回會場');
 break;
 }
 case 'quiet':case 'complete':
 title=c.stage==='quiet'?'運動會當天 · 接力區':'第四章完成';channel='SPORTS DAY　/　大隊接力';
 left=box('RIN · 賽後',trustLine(c))+box('分享前的確認',c.asked.length?'問過 '+c.asked.map(x=>x.toUpperCase()).join('、'):'沒有先詢問')+box('有效同意 · 依送出當時判斷',consent(c))+box('你的選擇',c.to?modes[c.mode]+' · '+sent(c).map(i=>names[i]).join('、')+' → '+recipients[c.to]:'保留原對話')+box('最後的狀態',result(c)+(c.talked?'你也和當事人談過。':''));
 body=(c.team?box('三棒完成 · '+(c.faults===0?'默契十足':c.faults<4?'穩住節奏':'堅持到底'),'碰撞與搶拍 '+c.faults+' 次，夥伴協助 '+Object.keys(c.team).length+' / 3。'):'')+finishLine(c)+box('MIO','你願意告訴我，不代表我可以告訴全班。')+box('NULL','照片、位置、遊戲紀錄，還有你說過的話……把它們放在一起，會看見誰？');
 if(c.secured)left=box('守住三條防線','已停止模擬中的拼圖、轉傳和追蹤。現實裡仍須確認對方同意，並聯絡持有副本的人。')+left;
 actions=c.stage==='quiet'?(c.legacy49&&!c.secured?next('final',c.seals?'繼續防衛戰':'保護運動會影片 · 進入 SWITCH'):next('reflect','想想這次的選擇')):btn('replay','重玩第四章')+next('menu','回主選單');break;
 default:throw Error('Unknown communication stage');
 }
 if(['invite','compose','preview','after'].includes(c.stage)){
  const preview=c.stage==='preview';
  return '<div class="phone-shell ping44"><div class="phone-status"><b>NULL PHONE</b>'+btn('menu','存檔離開')+'</div><div class="phone-conversation-header"><span class="phone-avatar">P</span><b>'+channel+'</b></div><div class="phone-content"><h2 tabindex="-1">'+title+'</h2><div class="phone-thread">'+left+'</div><div class="ping-controls">'+body+'</div><p role="status">'+c.notice+'</p>'+(preview?'</div>':'')+'<footer>'+actions+'</footer>'+(preview?'':'</div>')+'</div>';
 }
 return '<header><b>'+(c.stage==='switch'&&c.round===2?'運動會　｜　大隊接力':'04　不能轉傳的那句話')+'</b>'+btn('menu','儲存 · 主選單')+'</header><div class="sig-pair"><aside><div class="sig-channel">'+channel+'</div>'+left+'</aside><article><h2 tabindex="-1">'+title+'</h2>'+body+'<p role="status">'+c.notice+'</p><footer>'+actions+'</footer>'+(c.stage==='switch'&&c.round===2?'':'<small>虛構通訊演練 · 不會傳送真實訊息</small>')+'</article></div>';
}

function trustLine(c){
 return ({trusted:'你先問過才傳，我很放心。交棒時我會揮手讓你看見！',repair:'謝謝你跟我說，也處理了副本。今天我們再一起練一次。',hurt:'我還在意那段話被傳出去。跑完我們一起確認還有誰留著，好嗎？',unsure:'下次也先讓我看看你要傳的內容，好嗎？'})[c.trust]||'我們一起跑完最後一棒。';
}
function consequence(c){
 const ids=sent(c);
 if(!c.to)return box('班群 · MIO','明天早自習到操場練大隊接力，記得帶水壺！')+box('RIN','謝謝你另外寫，這樣我就放心了。');
 if(c.withdrawn)return box('RIN',c.removed?'謝謝你也處理了 KAI 的副本。':'訊息收回了，但已經看過的人可能還記得。');
 if(ids.includes(2))return (c.to===2?box('班群 · 同學','RIN 是不是不想跑了？明天要換人嗎？'):box('KAI','我不知道她上次掉棒後這麼難過。'))+box('RIN',c.to===2?'我沒有說要換人……那句話我只想跟 MIO 說。':'我只想請 KAI 陪練，沒有要告訴他原因。');
 if(ids.includes(1)&&c.to===2)return box('班群 · 同學','RIN 要找人陪練嗎？')+box('RIN','我只想私下問 KAI，怎麼全班都知道了？');
 if(ids.includes(1))return box('KAI','沒問題！我明天早點到，陪她練幾次交棒。')+box('RIN','這樣我就比較安心了。');
 return c.to===2?box('班群 · KAI','收到！明天早自習，操場見。')+box('RIN','班群看得到集合通知了，謝謝你沒貼其他的話。'):box('KAI','收到，我會記得帶水壺。')+box('MIO','那我再通知其他同學。');
}
function finishLine(c){
 const line=exposed(c)?c.withdrawn?'謝謝你幫忙收回。下次轉傳前，我想自己決定哪一句給誰看。':sent(c).includes(2)?'我只想跟 MIO 說掉棒後的心情。現在誰還看得到，我想跟你一起確認。':'我只想請 KAI 陪練。下次麻煩你先問我，別直接貼到班群。':c.to===1&&sent(c).includes(1)&&!c.withdrawn?'KAI 陪我練了幾次。他不用知道我的心事，也能幫我。':'謝謝你讓我自己決定，那天的心情要跟誰說。';
 return sports('11','race-finale','運動會結束，四位夥伴在跑道交棒')+'<p>RIN 伸出手，接穩了你交出的棒子。比賽結束後，她在跑道旁等你。</p>'+box('RIN',line);
}

return {panel};})();
modules["js/core/GameMode.js"]=(()=>{
const GAME_MODE = Object.freeze({
  EXPLORATION: 'EXPLORATION',
  DIALOGUE: 'DIALOGUE',
  PUZZLE: 'PUZZLE',
  BATTLE: 'BATTLE',
  NULL_BOSS: 'NULL_BOSS',
  MENU: 'MENU',
  REFLECTION: 'REFLECTION',
  ECHO: 'ECHO',
});

const GAME_MODES = Object.freeze(Object.values(GAME_MODE));

const isGameMode = (value) => GAME_MODES.includes(value);

return {GAME_MODE,GAME_MODES,isGameMode};})();
modules["js/ch4/ChapterFour.js"]=(()=>{
const {ArtGate}=modules["js/core/ArtGate.js"];
const {teamStart,move,waves,retaining}=modules["js/ch4/Signal.js"];
const {panel}=modules["js/ch4/Panel.js"];
const {GAME_MODE}=modules["js/core/GameMode.js"];
class ChapterFour{
 constructor(g){
  this.trackArt=new ArtGate(['8','9-1','9-2','9-5','9-6','9-13','9-14','9-4','9-7','9-8','9-11','9-12','9-15','10-0','10-1','10-2','10-3','10-4','10-5']);
  this.finishArt=new ArtGate(['11','9-9']);
  this.networkArt=new ArtGate(['2']);
  this.g=g;this.screen=g.root.querySelector('#signal-screen');
  g.root.querySelector('#ch4-start').addEventListener('click',()=>this.start());
  globalThis.document?.addEventListener?.('keydown',e=>{
   if(this.screen.hidden||this.screen.dataset.stage!=='switch'||e.ctrlKey||e.altKey||e.metaKey)return;
   const a={arrowup:'up',arrowdown:'down',arrowleft:'left',arrowright:'right',w:'up',a:'left',s:'down',d:'right',e:'pass',p:'pause'}[e.key.toLowerCase()];
   if(e.key.toLowerCase()==='f'&&this.progress.round===2&&this.progress.team&&!e.repeat){e.preventDefault();this.act('dash');return}
   if(a){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat||!['pass','pause'].includes(a))this.act(a)}
  },true);
  let touch=null;
  const cancel=()=>{clearTimeout(touch?.timer);touch=null};
  this.screen.addEventListener('pointerdown',e=>{
   cancel();
   const id=e.target.closest('[data-ping]')?.dataset.ping;
   if(!id?.startsWith('msg')||e.button!==0)return;
   touch={x:e.clientX,y:e.clientY,timer:setTimeout(()=>{
    cancel();this.suppressUntil=performance.now()+420;
    if(!this.screen.hidden&&this.progress.stage==='compose')this.act('hold'+id.at(-1));
   },500)};
  });
  this.screen.addEventListener('pointermove',e=>{if(touch&&Math.hypot(e.clientX-touch.x,e.clientY-touch.y)>10)cancel()});
  for(const type of ['pointerup','pointercancel','pointerleave'])this.screen.addEventListener(type,cancel);
  this.screen.addEventListener('contextmenu',e=>{if(e.target.closest('[data-ping^=msg]'))e.preventDefault()});
  this.screen.addEventListener('click',e=>{
   if(e.detail&&performance.now()<this.suppressUntil)return;
   const a=e.target.closest('[data-ping]')?.dataset.ping;
   if(a)this.act(a);
  });
 }
 get progress(){
  const c=this.g.state.get('activeFlow.ch4');
  if(c?.stage==='switch'&&!c.runner)c.runner={x:0,y:2,leg:0};
  return c;
 }
 save(c){this.g.state.set('activeFlow.ch4',c);this.g.saveManager.save()}
 start(replay=false){
  const g=this.g,s=g.state;
  if(!s.get('flags.ch3Complete'))return;
  if(this.progress&&!replay)return this.resume();
  if(replay){
   if(!s.get('flags.ch4Complete')||!window.confirm('重玩第四章？會備份目前進度，保留前三章。'))return;
   g.saveManager.backup();s.update('reflections',a=>a.filter(x=>x.id!=='ch4_reflection'));
   s.set('quests.ch4_signal',null);s.set('exploration.mapPositions.ch4_school',null);
  }
  s.set('chapter','CH4_SIGNAL');s.set('flags.ch4Complete',false);s.set('flags.ch4ReflectionComplete',false);
  s.set('activeFlow.reflection',null);s.set('activeFlow.ch4',{...teamStart(),legacy49:{
    asked:!!s.get('flags.photo_choice_ask_first'),
    location:(s.get('echo.posts')||[]).some(p=>p.location==='CURRENT_LOCATION'),
    league:!!s.get('activeFlow.ch3.active.league'),
    shared:!!s.get('activeFlow.ch3.shared'),
    chapters:[!!s.get('flags.ch1Complete'),!!s.get('echo.posts')?.length,!!s.get('activeFlow.ch3')]
   },assist:!!s.get('flags.repairedClue')});g.questManager.start('ch4_signal');this.resume();
 }
 resume(){
  clearTimeout(this.cueTimer);
  const g=this.g,c=this.progress;
  g.chapterThree.hide();g.phoneManager.hide();this.screen.hidden=true;
  if(c.stage==='hall'||c.stage==='walk'){
   const hall=g.data.scenes.find(s=>s.id==='ch4_school');
   hall.entities=hall.entities.filter(e=>e.id!=='ch4_track');
   hall.description=c.simPaused?'右上方找 RIN 接續模擬，或先陪其他夥伴準備。':c.stage==='walk'?'南側出口到操場。選做：左上找 KAI、左側看布告欄後找右側 MIO、右上陪 RIN。':'右上找 RIN。選做：左上協助 KAI、左側讀布告欄後找右側 MIO。';
   if(c.stage==='walk'){this.trackArt.prepare();this.finishArt.prepare()}else this.networkArt.prepare();
   if(c.stage==='walk')hall.entities.push({id:'ch4_track',type:'object',position:{x:15,y:19},displayLabel:c.simPaused?'SWITCH':'操場 ↓',interaction:{kind:'ch4',role:'track',prompt:c.simPaused?'按 E 取回模擬進度':'按 E 前往運動會操場'}});
   g.mapManager.enter('ch4_school');return
  }
  if(c.stage==='reflect'){g.startReflection('ch4_reflection');return}
  g.root.dataset.gameMode='signal';g.state.set('mode',GAME_MODE.MENU);g.state.set('playerMovementLocked',true);
  const sport=c.stage==='switch'&&c.round===2;
  const gate=sport?this.trackArt:['switch','boss49'].includes(c.stage)?this.networkArt:['quiet','complete'].includes(c.stage)?this.finishArt:null;
  if(sport||c.stage==='boss49')this.finishArt.prepare();
  if(gate&&!gate.ready){
   this.screen.hidden=false;
   this.screen.dataset.stage='loading';
   this.screen.dataset.world='other';
   if(gate.wait(this.screen,sport?'運動會跑道':gate===this.networkArt?'訊息模擬':'結局插圖',()=>this.resume())){
    this.screen.insertAdjacentHTML('beforeend','<button data-ping="menu">儲存 · 主選單</button>');
    return;
   }
  }
  const same=this.screen.dataset.stage===c.stage;
  const focus=globalThis.document.activeElement?.dataset?.ping;
  this.screen.dataset.world=c.stage==='switch'?(c.round===2?'sport':'network'):c.stage==='boss49'?'network':'other';this.screen.dataset.stage=c.stage;this.screen.innerHTML=panel(c);this.screen.hidden=false;
  if(c.stage==='after'||c.stage==='compose'&&c.notice)this.screen.querySelector('.ping44 footer')?.scrollIntoView?.({block:'nearest'});
  if(c.stage==='switch'&&(!c.team||c.round===2||c.tasks===1))this.armPass(c.runner);

  if(!same)this.screen.scrollTop=0;
  if(same&&c.notice)this.screen.querySelector('[role=status]')?.scrollIntoView?.({block:'nearest'});
  const target=same&&focus?this.screen.querySelector('[data-ping="'+focus+'"]'):null;
  (target||this.screen.querySelector('h2'))?.focus?.({preventScroll:true});
 }
 armPass(p){
  this.canPass=false;
  const cue=this.screen.querySelector('.baton-cue');
  if(!cue||p.paused||p.x!==8||p.y%2)return;
  const pulse=open=>{
   this.canPass=open;
   cue.dataset.open=String(open);
   this.screen.querySelector('.handoff')?.classList.toggle('pass-now',open);
   cue.textContent=this.screen.dataset.world==='network'?(open?(retaining(this.progress)?'現在保留！':'現在傳送！'):'等候同步…'):open?(p.steady?'輔助中 · 可交棒':'現在交棒！'):'等隊友伸手…';
   if(!p.steady)this.cueTimer=setTimeout(()=>pulse(!open),open?(this.progress.team?.pace?2550:1550):550);
  };
  pulse(!!p.steady);
 }
 act(a){
  const c=this.progress,g=this.g;
  if(!c)return;
  if(a==='menu'){clearTimeout(this.cueTimer);this.screen.hidden=true;g.returnToMainMenu();return}
  if(this.screen.dataset.stage==='loading')return;
  if(a==='replay')return this.start(true);
  const prev=c.stage;
  const before=c.stage==='switch'?{...c.runner}:null;
  if(before&&!before.paused&&a==='pass'&&before.x===8&&before.y===2*waves(c)[c.round].target[before.leg]&&!before.steady&&!this.canPass&&this.screen.querySelector('.baton-cue'))a='miss';
  const finish=before&&c.round===2&&a==='pass'&&!before.paused&&before.x===8&&before.y===2?this.screen.querySelector('.race-view')?.cloneNode?.(true):null;
  if(!move(c,a))return;
  if(prev!==c.stage&&['compose','switch','reflect'].includes(c.stage)){
   g.state.set('activeFlow.ch4',c);g.questManager.advance('ch4_signal',c.stage);
  }
  this.save(c);this.resume();
  if(!before||before.paused||c.stage==='walk'||this.screen.dataset.stage==='loading')return;
  const sprite=this.screen.querySelector('.carrier');
  if(a==='pass'&&c.stage==='quiet'){
   if(finish&&!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
    finish.classList.add('finish45');finish.setAttribute('aria-hidden','true');
    const rin=finish.querySelector('.handoff .waiting.reach');
    if(rin)rin.src='assets/ch34/9-9.webp';
    this.screen.append(finish);setTimeout(()=>finish.remove(),1000);
   }
   const target=this.screen.querySelector('.baton-cue')||this.screen.querySelector('h2');
   target?.insertAdjacentHTML?.('afterbegin','<img class="race-icon" src="assets/ch34/10-4.webp" alt="交棒成功">');
  }else if(c.round===2&&(a==='miss'||c.notice.startsWith('換條'))){
   this.screen.querySelector('.baton-cue')?.insertAdjacentHTML?.('afterbegin','<img class="race-icon" src="assets/ch34/10-5.webp" alt="再試一次">');
  }else if(sprite?.animate&&['up','down','left','right'].includes(a)&&!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
   const cell=sprite.parentNode.getBoundingClientRect(),x=(before.x-c.runner.x)*cell.width,y=(before.y-c.runner.y)*cell.height;
   sprite.animate([{transform:'translate('+x+'px,'+y+'px)'},{transform:'translate('+x/2+'px,'+(y/2-4)+'px)'},{transform:'translate(0,0)'}],{duration:145,easing:'ease-out'});
  }
 }
 complete(){
  const g=this.g,c=this.progress;
  if(c?.stage!=='reflect'||c.round!==3||!g.state.get('reflections').some(x=>x.id==='ch4_reflection'))return;
  c.stage='complete';g.state.set('activeFlow.reflection',null);g.state.set('chapter','CH4_COMPLETE');
  g.state.set('flags.ch4Complete',true);g.state.set('quests.ch4_signal.status','completed');
  g.state.set('quests.ch1_guidance',{currentStage:'ch4_complete',objective:'第四章已完成',status:'COMPLETED',completed:true,progress:1,maxProgress:1});
  g.audioManager.stopBGM({fade:500});this.save(c);this.resume();
 }
}

return {ChapterFour};})();
modules["js/ch3/Flight.js"]=(()=>{
const routes=[
 {start:20,pickup:22,goal:4,rocks:[7,12,17,23]},
 {start:0,pickup:5,goal:24,rocks:[3,6,10,14,19,21]},
 {start:22,pickup:11,goal:4,rocks:[2,5,9,13,16,23]}
];
const directions={up:-5,right:1,down:5,left:-1};
const labels={up:'上',right:'右',down:'下',left:'左'};
function slide(route,pos,dir){
 const delta=directions[dir];
 if(!delta)return pos;
 while(true){
   const next=pos+delta;
   if(next<0||next>=25||route.rocks.includes(next)||
    (Math.abs(delta)===1&&Math.floor(pos/5)!==Math.floor(next/5)))return pos;
   pos=next;
 }
}
function path(route,pos,target=route.goal){
 const q=[[pos,[]]],seen=new Set();
 for(const [p,moves] of q){
  if(p===target)return moves;
  if(p===route.goal)continue;
  if(seen.has(p))continue;
  seen.add(p);
  for(const d of Object.keys(directions))q.push([slide(route,p,d),[...moves,d]]);
 }
 return null;
}
function newFlight(audit=true){
 return {audit,stage:'intro',round:0,pos:routes[0].start,steps:0,rescues:[],retries:0,legs:[],answers:[],chain:[],feedback:'',review:[],errors:0};
}
const categories=['主動提供','功能權限','活動紀錄'];
function cards(c){
 return [
  [c.gold?'你送出的飛行代號「小彗星」':'例子：MIO 主動送出的代號「月兔」',0,'由玩家選擇並送出的代號，和飛行表現無關。'],
  ['這次配送用了 '+c.steps+' 步',2,'你沒有填步數，遊戲在操作時累計。'],
  ['允許遊戲讀取位置'+(c.gps?'（已同意）':'（這次已拒絕）'),1,'這是允許使用某種功能。讀到的位置才是資料。'],
  [c.rescues?.length?'救援 '+c.rescues.length+' 艘小艇':'重飛 '+c.retries+' 次',2,'航行簿會計算重飛和救援次數，不用你填。'],
  ['允許遊戲發送通知'+(c.notify?'（已同意）':'（這次已拒絕）'),1,'這是決定遊戲能不能提醒你。']
 ];
}
const flow=[
 ['蒐集','飛船移動時，遊戲數了步數。'],
 ['儲存','星港把步數寫進本局的航行簿。'],
 ['使用','星港用步數算出航行效率。'],
 ['傳遞','星港把步數送到另一個服務「聯賽站」。']
];
const controls={gps:'定位權限',notify:'通知權限',book:'星港的航行簿',league:'聯賽站的成績',alias:'飛行代號'};
function apply(c,a){
 const stage=c.stage;
 if(typeof a!=='string')return false;
 c.feedback='';
 const next=s=>{c.stage=s};
 switch(stage){
 case 'reward':
  if(!['gold','skip'].includes(a))return false;
  c.gold=a==='gold';next('gps');break;
 case 'gps':
  if(!['allow','manual'].includes(a))return false;
  c.gps=a==='allow';next(c.gps?(c.audit?'fly':'notify'):'port');if(c.gps)c.port='月灣';break;
 case 'port':
  if(!['月灣','星礁'].includes(a))return false;
  c.port=a;next(c.audit?'fly':'notify');break;
 case 'notify':
  if(!['allow','deny'].includes(a))return false;
  c.notify=a==='allow';next('fly');break;
 case 'fly':{
  const route=routes[c.round];
  c.rescues??=[];
  c.from=null;
  if(a==='reset'){c.retries++;c.pos=route.start;c.feedback='回到出發點。先前的步數仍會記在航行簿。';break}
  if(a==='rescue'){
   if(c.rescues.includes(c.round)){c.feedback='本趟小艇已接回，現在可以送貨。';break}
   const moves=path(route,c.pos,route.pickup);
   c.feedback=moves?.length?'救援艇 往「'+labels[moves[0]]+'」飛，先別碰到 ★。':'從這裡無法先到小艇，請重飛本趟。';break;
  }
  if(a==='hint'){
   const moves=path(route,c.pos);
   c.feedback=moves?.length?'送貨信標 試試往「'+labels[moves[0]]+'」飛。':'這裡到不了終點，請按重飛。';break
  }
  if(!Object.hasOwn(directions,a))return false;
  const p=slide(route,c.pos,a);
  if(p===c.pos){c.feedback='這個方向被擋住了。';break}
  c.from=c.pos;c.pos=p;c.steps++;
  if(p===route.pickup&&!c.rescues.includes(c.round)){
    c.rescues.push(c.round);
    c.feedback=c.rescues.length===3?'三艘小艇都得救了！解鎖極光船。現在把最後一件包裹送到 ★。':'小艇已接回。救援 '+c.rescues.length+'／3，繼續送往 ★。';
  }
  if(p===route.goal){
    c.legs.push(c.steps-c.legs.reduce((x,y)=>x+y,0));
    if(c.round===routes.length-1)next('result');
    else {c.from=null;c.pos=routes[++c.round].start;if(c.audit&&c.round===1)next('notify');c.feedback=c.stage==='notify'?'第一趟送達了！通知只會影響提醒，不影響救援。':'送達！下一趟，讓飛船停在金色信標上。'}
  }break;
 }
 case 'result':
  if(!['share','keep'].includes(a))return false;
  c.shared=a==='share';next('receipt');break;
 case 'receipt':
  if(a!=='back')return false;next('find');break;
 case 'archive':{
  const room=c.room,d={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[a];
  if(!d)return false;
  const x=room.x+d[0],y=room.y+d[1];
  if(x<0||x>6||y<0||y>3||y===0&&x!==3||y===3&&x!==3){c.feedback='資料櫃擋住了路。沿著地板移動。';break}
  Object.assign(room,{x,y});
  const i=y===1?[0,3,6].indexOf(x):-1;
  if(i>=0&&!room.found.includes(i)){
   room.found.push(i);c.feedback='找到線索 · ' +cards(c)[i][0];
  }
  if(y===0){
   if(room.found.length===3){next('files');c.feedback='管理員：把你找到的三份資料依來源歸檔，就能查看它們存在哪裡。'}
   else c.feedback='管理員：還少 '+(3-room.found.length)+' 份紀錄。看看左右兩側的工作台。';
  }
  break;
 }
 case 'files':{
  if(!/^file[0-2]-[0-2]$/.test(a))return false;
  const i=Number(a[4]),k=Number(a[6]);
  if(c.answers.includes(i))return false;
  const card=cards(c)[i];
  if(k!==card[1]){c.errors++;c.feedback=card[2];break}
  c.answers.push(i);c.feedback=categories[k]+' · '+card[2];
  if(c.answers.length===3){
   c.active={gps:false,notify:c.notify,book:true,league:c.shared,alias:c.gold};
   c.page='port';c.review=['port'];next('desk');
  }break;
 }
 case 'desk':{
  if(c.page==='port'&&a==='limit'){
   c.active.alias=false;c.active.notify=false;
   c.feedback='已關閉提醒並移除代號，獎勵不變。航行簿和聯賽副本需另行處理。';break
  }
  if(['port','league'].includes(a)){
   c.page=a;if(!c.review.includes(a))c.review.push(a);break;
  }
  if(a==='finish'){
   if(!c.review.includes('league')){c.feedback='還要查聯賽站，確認它是否收到副本。';break}
   c.broken=0;c.cuts=[];next('proof');break;
  }
  const k=a.slice(4);
  if(!a.startsWith('off-')||!(c.page==='port'?['book','alias','notify']:['league']).includes(k)||!c.active[k])return false;
  c.active[k]=false;
  c.feedback=({book:c.shared?'星港已刪除這份航行簿，聯賽站的狀態不會跟著變。':'星港已刪除這份航行簿。',league:'聯賽站已撤下成績，別人先前的截圖可能還在。',alias:'代號已移除，已取得的船仍可使用。',notify:'通知已關閉，資料不會跟著刪除。'})[k];break;
 }
 case 'proof':{
  if(!/^link[0-2]-[0-2]$/.test(a))return false;
  const i=Number(a[4]),k=Number(a[6]);
  if(c.cuts.includes(k)||c.cuts.some(j=>relays(c)[j].answer===i))return false;
  const link=relays(c)[k];
  c.lastCut=null;if(i!==link.answer){c.errors++;c.feedback=link.hint;break}
  c.lastCut=k;c.cuts.push(k);c.broken=c.cuts.length;c.feedback=link.result;
  if(c.broken===3)next('clear');break;
 }
 case 'sort':{
  const card=cards(c)[c.answers.length];
  if(!['0','1','2'].includes(a))return false;
  if(Number(a)!==card[1]){c.errors++;c.feedback=card[2];break}
  c.answers.push(Number(a));c.feedback='上一張：'+card[0]+' → '+categories[card[1]]+'。';
  if(c.answers.length===cards(c).length)next('summary');
  break;
 }
 case 'summary':
  if(a!=='next')return false;next('flow');break;
 case 'flow':{
  if(!['0','1','2','3'].includes(a)||c.chain.includes(Number(a)))return false;
  if(Number(a)!==c.chain.length){
    c.errors++;c.feedback=['先找出數字是怎麼來的。','斷線後還能看見步數，代表它先被寫到哪裡？','哪一步把數字變成了新的結果？','最後，哪一步讓另一個服務拿到步數？'][c.chain.length];break;
  }
  c.chain.push(Number(a));
  if(c.chain.length===4){
   c.active={gps:false,notify:c.notify,book:true,league:c.shared,alias:c.gold};
   next('control');
  }break;
 }
 case 'control':{
  if(a==='finish'){
   if(c.review.length!==Object.keys(controls).length)return false;
   c.broken=0;next('relay');break;
  }
  const key=Object.keys(controls)[c.review.length];
  if(!key||!(c.active[key]?['remove','keep']:['ok']).includes(a))return false;
  const remove=a==='remove';if(remove)c.active[key]=false;
  c.review.push(key);
  c.feedback=({gps:c.gps?'本次定位已到期。自動選出的港口仍記在航行簿裡。':'你沒有開定位，航行簿還是記下你手選的港口。',notify:'通知設定只改變提醒，不會擦掉步數。',book:c.shared?'聯賽站有自己的成績表，還要另外處理。':'這一局沒有把步數交給聯賽站。',league:c.shared?(remove?'聯賽站已回覆：成績撤下。其他人先前的截圖不會跟著消失。':'聯賽站仍保留成績。'):'你沒有傳遞步數給聯賽站。',alias:'代號和航行紀錄是分開管理的。'})[key];
  break;
 }
 case 'relay':{
  const link=relays(c)[c.broken];
  if(!['0','1','2'].includes(a))return false;
  if(Number(a)!==link.answer){c.feedback=link.hint;c.errors++;break}
  c.broken++;c.feedback='第 '+c.broken+' 條已拆解。'+link.result;
  if(c.broken===3)next('clear');
  break;
 }
 case 'clear':
  if(a!=='leave')return false;
  next('end');break;
 default:return false;
 }
 return true;
}


// RELAY assembles three false links from the current run.
function relays(c){
 return [
 {title:'誰寫下這個數字？',claim:'「你飛了 '+c.steps+' 步。這份資料一定是你在報名時填的。」',
 options:[c.gold?'刪掉飛行代號':'出示空白的代號欄','出示逐趟紀錄：'+c.legs.join(' + ')+' 步','關閉通知'],
 hint:'想想每次飛船停下來時，哪一個數字會自己變動？',answer:1,
 result:'航行簿的步數來自操作。玩家不必填表，遊戲也能記下活動。'},
 {title:'必要的通行證？',claim:c.gps?'「你用定位找到了港口，所以不開定位就不能飛。」':'「你沒開定位，不可能從'+c.port+'港出發。」',
 options:[c.gps?'示範改用手選港口':'出示手動選擇「'+c.port+'港」的紀錄','開啟通知來導航','用代號替代位置'],
 hint:'找港口和駕駛飛船是兩件事。看看出發頁還有哪一種選法。',answer:0,
 result:'手選港口也能飛。定位在這款遊戲裡只是為了自動選港。'},
 {title:'消失的副本？',claim:(c.shared?'回看送出成績的那一刻。':'借看 MIO 參賽的情境。')+'「只要刪掉星港航行簿，聯賽站的成績也會消失。」',
 options:['再刪一次航行簿','撤回定位權限','向聯賽站查詢及申請撤下'],
 hint:'步數送出後，哪個服務手上也有一份？',answer:2,
 result:c.shared?(c.active.league?'你選擇讓聯賽站保留成績。星港不能代替它刪除。':'你另外向聯賽站要求撤下，並收到了確認。'):'MIO 得另外向聯賽站申請。你沒有參賽，這一局只要管理星港的紀錄。'}
 ];
}

function outcome(c){
 const notice=!c.notify?'你從未開啟通知。':c.active.notify?'你仍允許送達通知。':'你曾允許通知，後來已關閉。';
 const port=c.active.book?'星港仍保留航行簿。':'星港已刪除航行簿。';
 const league=!c.shared?'你沒參賽，聯賽站沒有收到成績。':c.active.league?'聯賽站仍保留成績。':'聯賽站已依你的要求撤下成績。';
 return {notice,port,league};
}

return {routes,directions,labels,slide,path,newFlight,categories,cards,flow,controls,apply,relays,outcome};})();
modules["js/views/FlightView.js"]=(()=>{
const {ArtGate}=modules["js/core/ArtGate.js"];
const {routes,slide,labels,cards,flow,controls,categories,relays}=modules["js/ch3/Flight.js"];

const btn=(id,label,style='')=>'<button type="button" class="'+style+'" data-flight="'+id+'">'+label+'</button>';
const tag=t=>'<span class="flight-tag">'+t+'</span>';
const art=(i,group=3)=>'<img class="star-piece" draggable="false" alt="" src="assets/ch34/'+group+'-'+i+'.webp">';
const icon=i=>art(i,6);
function relayArt(cuts,lastCut=null){
 if(typeof cuts==='number')cuts=[0,1,2].slice(0,cuts);
 const links=[[150,17],[47,143],[254,144]].map(([x,y],i)=>
  '<path class="'+(i===lastCut?'broken44':'live44')+'" d="M150 87L'+x+' '+y+'" stroke="'+(i===lastCut?'#fff3a1':cuts.includes(i)?'transparent':'#7ffff9')+'" stroke-width="4" stroke-dasharray="6 4"/>').join('');
 return '<div class="core-art" role="img" aria-label="剩餘 '+(3-cuts.length)+' 條連線"><svg viewBox="0 0 300 200">'+links+'</svg></div>';
}
function grid(c){
 const r=routes[c.round];
 const stops=c.kaiGuide?Object.keys(labels).map(dir=>slide(r,c.pos,dir)):[];
 const pending=!c.rescues?.includes(c.round);
 const cell=p=>'第 '+(Math.floor(p/5)+1)+' 列，第 '+(p%5+1)+' 欄';
 const info='五乘五星圖。飛船'+cell(c.pos)+'。終點'+cell(r.goal)+(pending?'。小艇'+cell(r.pickup):'。已救援')+'。岩石：'+r.rocks.map(cell).join('、');
 const offset=c.from==null?'':' style="--dx:'+((c.from%5-c.pos%5)*100)+'%;--dy:'+((Math.floor(c.from/5)-Math.floor(c.pos/5))*100)+'%"';
 return '<div class="flight-grid" role="img" aria-label="'+info+'">'+Array.from({length:25},(_,i)=>{
 const kind=i===c.pos?'ship':i===r.goal?'goal':r.rocks.includes(i)?'rock':i===r.pickup&&pending?'beacon':'space';
 return '<span class="f-'+kind+(stops.includes(i)&&i!==c.pos?' kai-stop':'')+'"'+(kind==='ship'?offset:'')+'>'+(kind==='ship'?art(c.rescues?.length===3?2:c.gold?1:0)+art(11):kind==='goal'?art(8):kind==='beacon'?art(3):kind==='rock'?art(4+r.rocks.indexOf(i)%4):i===r.pickup?art(10):'')+'</span>';
 }).join('')+'</div>';
}
function flightPanel(c){
 const ship=art(c.rescues?.length===3?2:c.gold?1:0);
 const steps=c.steps+' 步';
 const primary='flight-primary';
 let title,body='',actions='',visual='';
 const row=(key,value)=>'<div class="flight-row"><span>'+key+'</span><b>'+value+'</b></div>';
 const choice=(yes,no)=>btn('allow',yes,primary)+btn('deny',no);
 switch(c.stage){
 case 'archive':{
  const {x,y,found}=c.room;
  title='星港資料室';
  const stamp=(col,row,content)=>'<span style="left:'+(32+col*6)+'%;top:'+([37,49,58,69][row])+'%">'+content+'</span>';
  visual='<div class="archive-map">'+stamp(3,0,'<b>管理員</b>')+
   [0,3,6].map((col,i)=>found.includes(i)?'':stamp(col,1,icon([0,3,1][i]))).join('')+
   stamp(x,y,'<i class="room-player" aria-label="玩家"></i>')+'</div>';
  body=tag('已找到 '+found.length+'／3')+'<p>移動到發亮的紀錄上，再走到上方找管理員。</p>'+found.map(i=>row(['名冊','航行簿','權限'][i],cards(c)[i][0])).join('');
  actions='<div class="flight-pad">'+['left','up','down','right'].map((k,i)=>btn(k,['←','↑','↓','→'][i]+labels[k])).join('')+'</div>';break;
 }
 case 'reward':
 title='出發前，想換艘船嗎？';
 body='MIO 拿出手機：「來幫我送三趟貨吧！」<br>送出預設代號「小彗星」，星港會把它存進玩家名冊，送你一艘金色飛船。兩種船速度相同。也可以不填，靠救援解鎖極光船。';
 actions=btn('gold','送出「小彗星」・領金船',primary)+btn('skip','不提供・用藍船');
 visual='<div class="flight-pair">'+art(0)+art(1)+'</div>';break;
 case 'gps':
 visual=icon(1);title='要自動選港口嗎？';
 body='星港可以讀取一次模擬位置，找出最近的港口。手動選也能配送，不影響獎勵。';
 actions=btn('allow','允許這次定位',primary)+btn('manual','不允許・自己選');break;
 case 'port':
 title='選一座出發港';body='選擇要停靠的港口，不需要提供你的位置。';actions=btn('月灣','月灣')+btn('星礁','星礁');break;
 case 'notify':
 visual=icon(2);title=c.round===1?'全部送達時要收到提醒嗎？':'送達時要提醒嗎？';body='已'+(c.gps?'依模擬位置自動選擇':'手動選擇')+c.port+'港。允許通知後，完成配送會有一則站內提醒。關閉通知也能看紀錄。';
 actions=choice('允許通知','不用提醒');break;
 case 'fly':
 title=['01　月台出發','02　穿過星礁','03　最後的信標'][c.round];visual=grid(c);
 body=tag(c.port+'港')+tag(steps)+tag('救援 '+(c.rescues?.length||0)+'／3')+'<p>方向鍵、WASD 或點按。滑到障礙前才停。停在金色信標送達，自動進下一趟。</p><p class="flight-extra">'+(c.rescues?.includes(c.round)?'本趟小艇已救援 ✓':'選做：先停在白色救援艇所在格救援。救滿三艘換極光船。')+'</p>';
 if(c.kaiGuide)body+=tag('KAI · 青框標出下一步能停的位置');
 actions='<div class="flight-pad">'+Object.keys(labels).map(k=>btn(k,({up:'↑',left:'←',right:'→',down:'↓'})[k]+labels[k])).join('')+'</div>'+btn('reset','本趟重飛')+btn('hint','送貨提示')+btn('rescue','救援提示');break;
 case 'result':
 title='三趟全數送達！';
 if(c.rescues?.length===3)visual='<div class="flight-orbit">'+ship+'</div>';
 body=art(9)+(c.notify?tag('新通知 · 包裹已送達'):'')+row('星港航行簿',steps+(c.steps===9?' · 最短配送':' · 三趟送達'))+row('救援 '+(c.rescues?.length||0)+'／3',c.rescues?.length===3?'全員獲救 · 極光船已解鎖':'選做 · 不影響配送')+row('各趟步數',c.legs.join(' ／ '))+row('重飛次數',c.retries)+'<p>要參加聯賽嗎？另一個服務「聯賽站」會收到本局步數，用隨機編號登上成績表。兩邊各存一份。</p>';
 actions=btn('share','送出步數・參加聯賽',primary)+btn('keep','只留在星港');break;
 case 'receipt':
 title=c.shared?'聯賽站已收到步數':'步數只留在星港';
 body=row('星港名冊',c.gold?'小彗星':'未填代號')+row('星港航行簿',c.port+'港 · '+steps)+row('聯賽站',c.shared?'已收到 '+steps:'沒收到')+'<p>RIN 想知道，明明沒填步數，怎麼會有這本航行簿？</p>';
 actions=btn('back','回走廊找 RIN',primary);break;
 case 'files':
 case 'proof':{
  const proof=c.stage==='proof';
  const done=proof?c.cuts:c.answers;
  title=proof?'RELAY · 用證據拆線':'星港資料室 · 線索歸檔';
  const evidence=proof?[
   c.gps?'選港頁｜定位已到期，另有手動選港鍵':'出發單｜手選'+c.port+'港，定位未開啟',
   '本機逐趟紀錄｜'+c.legs.join(' ＋ ')+' ＝ '+steps,
   c.shared?'聯賽回條｜'+(c.active.league?'本站另存 '+steps:'本站已另行撤下成績'):'MIO 的示範回條｜聯賽站另存成績，須向本站申請撤下'
  ]:cards(c).slice(0,3).map(x=>x[0]);
  const targets=proof?relays(c).map(x=>x.claim):categories;
  const taken=i=>proof?done.some(k=>relays(c)[k].answer===i):done.includes(i);
  const chips=evidence.map((label,i)=>taken(i)?'':'<button type="button" draggable="true" data-chip="'+i+'" aria-pressed="false">'+icon((proof?[1,3,5]:[0,4,1])[i])+label+'</button>').join('');
  visual='<div class="case-stack">'+(proof?'<b>RELAY　連線 '+(3-done.length)+' / 3</b><meter min="0" max="3" value="'+(3-done.length)+'"></meter>'+relayArt(done,c.lastCut):'<b>待查資料</b>')+chips+'</div>';
  body=tag('已完成 '+done.length+'／3')+(proof?'<details class="route-data48"><summary>查看我的步數流向</summary><p>飛船操作 → 星港航行簿（'+(c.active.book?'保留':'已刪除')+'）</p><p>'+(c.shared?'曾傳到聯賽站 → '+(c.active.league?'仍有副本':'已另行撤下'):'未參賽 → 聯賽站未收到')+'</p><p>模擬操作不會清除本機學習紀錄。</p></details>':'')+'<p>拖曳'+(proof?'證據到錯誤說法':'卡片到資料夾')+'，或先點卡片再點目標。可自由選順序。</p>';
  actions=targets.map((label,i)=>proof&&done.includes(i)?'':'<button type="button" class="case-target" data-bin="'+i+'">'+(proof?icon(11):icon(6+i))+label+'</button>').join('');
  break;
 }
 case 'desk':{
  const port=c.page==='port';
  title='資料管理員 · '+(port?'星港':'聯賽站');
  const tab=(id,name)=>btn(id,icon(id==='port'?3:5)+name,c.page===id?primary:'');
  const remove=(id,label)=>c.active[id]?btn('off-'+id,icon(id==='league'?10:9)+label):'';
  visual='<div class="case-stack"><b>資料去向　'+c.review.length+'／2</b>'+tab('port','01　星港航行簿')+tab('league','02　聯賽站')+'<p>蒐集 · 移動時數步數<br>儲存 · 寫入航行簿<br>使用 · 比對是否最短送達<br>傳遞 · '+(c.shared?'已送聯賽站':'未參賽，沒有送出')+'</p></div>';
  if(port){
    body=row('航行簿',c.active.book?c.port+'港 · '+c.legs.join(' + ')+' 步':'已刪除')+row('代號',c.active.alias?'小彗星':c.gold?'已移除':'未提供')+row('定位',c.gps?'一次定位已到期':'從未允許')+row('通知',c.active.notify?'允許中':c.notify?'已撤回':'從未允許');
    actions=(c.active.notify&&c.active.alias?btn('limit','只留配送紀錄 · 關閉通知及移除代號'):'')+remove('notify','關閉通知')+remove('alias','移除代號')+remove('book','刪除航行簿');
  }else{
    body=row('本站成績',c.active.league?steps:c.shared?'已撤下':'未收到')+'<p>'+(c.shared?'聯賽站獨立保存成績。撤下不會清掉別人已存的截圖。':'這局只在星港處理步數。MIO 參賽後，聯賽站另存成績，得另外申請撤下。')+'</p>';
    actions=remove('league','請聯賽站撤下成績');
  }
  body+='<p class="case-note">只刪除情境內的資料。本機仍保留步數與學習進度供查案和反思，主選單「設定與存檔」可清除進度與備份。</p>';
  actions+=c.review.length===2?btn('finish','保留目前設定 · 迎戰 RELAY',primary):btn('league','查另一份紀錄 →',primary);
  break;
 }
 case 'sort':
 title='這一筆從哪裡來？';
 body=tag('分類 '+(c.answers.length+1)+'／5')+'<h3>'+cards(c)[c.answers.length][0]+'</h3>';
 actions=categories.map((x,i)=>btn(i,x)).join('');break;
 case 'summary':
 title='五張資料卡歸位';
 body=cards(c).map(([label,k])=>row(label,categories[k])).join('');
 actions=btn('next','追蹤步數的去向',primary);break;
 case 'flow':
 title='重建聯賽的資料流程';
 body=(c.shared?'追蹤你送出的 '+steps+'。':'你沒有參賽。現在借看 MIO 的參賽流程，你的步數仍留在星港。')+'<p>依序選出從飛行到登上聯賽的四個步驟。</p>'+c.chain.map(i=>tag(flow[i][0]+' ✓')).join('');
 actions=[2,0,3,1].filter(i=>!c.chain.includes(i)).map(i=>btn(i,flow[i][1],'flight-wide')).join('');break;
 case 'control':{
 const key=Object.keys(controls)[c.review.length];
 title=key?'檢查你的設定':'這趟航行留下了什麼？';
 body=(!c.shared&&c.review.length===0?'MIO 的示範結束了。現在看你自己的紀錄。':'')+'<p class="flight-chain">蒐集 → 儲存 → 使用 → '+(c.shared?'傳遞':'未傳遞給聯賽站')+'</p>';
 if(key){
 const access=['gps','notify'].includes(key);
 body+=tag('檢查 '+(c.review.length+1)+'／5')+'<h3>'+controls[key]+'</h3>'+(key==='gps'?(c.gps?'一次定位已到期。':'你沒有開啟定位。')+'航行簿仍記著你'+(c.gps?'自動':'手動')+'選的「'+c.port+'港」。':c.active[key]?access?'這項權限已開啟。下一次還要用嗎？':'這裡有一份你的資料。要怎麼處理？':access?'未開啟，不需要撤回。':'這裡沒有你的資料。');
 actions=c.active[key]?btn('remove',access?'關閉權限':key==='league'?'請聯賽站撤下成績':'刪除這一份')+btn('keep',access?'繼續允許':'保留這一份'):btn('ok','已確認',primary);
 }else{
 body+=Object.entries(controls).map(([k,t])=>row(t,k==='gps'&&c.gps?'已到期':['gps','notify'].includes(k)?c.active[k]?'開啟':'關閉':c.active[k]?'保留':'無資料')).join('');
 actions=btn('finish','迎戰 RELAY',primary);
 }break;
 }
 case 'relay':{
  const link=relays(c)[c.broken];
  title=link.title;
  visual=relayArt(c.broken);
  body=tag('章末魔王 · RELAY')+tag('已拆解 '+c.broken+'／3')+'<p>轉送核心把兩件事錯接在一起了。找出證據，切斷連線。</p><h3>'+link.claim+'</h3>';
  actions=link.options.map((x,i)=>btn(i,x,'flight-wide')).join('');break;
 }
 case 'clear':
  title='三條錯接的線，都斷開了。';
  visual=relayArt(3,c.lastCut);
  body='RELAY 靜了下來。螢幕上只剩一行字。「紀錄說得出你飛了幾步，卻說不出你為什麼出發。」';
  actions=btn('leave','回到走廊找 RIN',primary);break;
 default:throw Error('Unknown flight panel '+c.stage);
 }
 if(['reward','gps','port','notify'].includes(c.stage)){
   const topic={reward:'PING · MIO',gps:'定位權限',port:'手動選港',notify:'通知權限'}[c.stage];
   return '<div class="phone-shell"><div class="phone-status"><b>NULL PHONE</b><span>星港快遞</span></div><div class="phone-conversation-header">'+(visual||icon(1))+'<b>'+topic+'</b></div><div class="phone-content"><h2 tabindex="-1">'+title+'</h2><p>'+body+'</p><div class="phone-replies">'+actions+'</div><small>模擬操作，不會讀取裝置權限。</small></div></div>';
 }
 const room=['files','desk'].includes(c.stage)?'<img class="archive-room" alt="星港資料室" src="assets/ch34/5.webp">':'';
 return '<div class="flight-visual">'+room+(visual||'<div class="flight-orbit">'+ship+'</div>')+'</div><article><div class="flight-kicker">星港快遞　/　'+(c.stage==='fly'?'航行中':'第三章')+'</div><h2 tabindex="-1">'+title+'</h2><div class="flight-body">'+body+'</div><p class="flight-note" role="status">'+c.feedback+'</p><div class="flight-actions">'+actions+'</div><small>虛構服務演練 · 不讀取裝置權限、不外傳。學習進度保存在本機。</small></article>';
}

class FlightView{
 constructor(root,act){
  this.relayArt=new ArtGate(['7','2','6-1','6-3','6-5','6-11']);
  this.screen=root.querySelector('#flight-screen');
  let drag=null;
  const place=(chip,bin)=>{
   if(chip==null){this.screen.querySelector('.flight-note').textContent='先選一張卡片。';return}
   drag=null;act((this.screen.dataset.stage==='proof'?'link':'file')+chip+'-'+bin);
  };
  this.screen.addEventListener('dragstart',ev=>{
   const chip=ev.target.closest('[data-chip]');if(!chip)return;
   drag=chip.dataset.chip;ev.dataTransfer.setData('text/plain',drag);
  });
  this.screen.addEventListener('dragover',ev=>{if(drag!=null&&ev.target.closest('[data-bin]'))ev.preventDefault()});
  this.screen.addEventListener('drop',ev=>{
   const bin=ev.target.closest('[data-bin]');if(!bin||drag==null)return;
   ev.preventDefault();place(drag,bin.dataset.bin);
  });
  this.screen.addEventListener('dragend',()=>{drag=null});
  this.screen.addEventListener('click',ev=>{
   if(['files','proof'].includes(this.screen.dataset.stage)){
    const chip=ev.target.closest('[data-chip]'),bin=ev.target.closest('[data-bin]');
    if(chip){
     for(const el of this.screen.querySelectorAll('[data-chip]'))el.setAttribute('aria-pressed',String(el===chip));
     this.screen.querySelector('.flight-note').textContent='已選「'+chip.textContent+'」，再選放置位置。';
     return;
    }
    if(bin)return place(this.screen.querySelector('[data-chip][aria-pressed="true"]')?.dataset.chip,bin.dataset.bin);
   }
   const action=ev.target.closest('[data-flight]')?.dataset?.flight;
   if(action)act(action);
  });
  document.addEventListener('keydown',ev=>{
   if(this.screen.hidden||!['fly','archive'].includes(this.screen.dataset.stage)||ev.ctrlKey||ev.altKey||ev.metaKey)return;
   const key={arrowup:'up',arrowdown:'down',arrowleft:'left',arrowright:'right',w:'up',s:'down',a:'left',d:'right'}[ev.key.toLowerCase()];
   if(key){ev.preventDefault();if(!ev.repeat)act(key)}
  });
 }
 render(c){
  if(['archive','files','desk'].includes(c.stage))this.relayArt.prepare();
  if(['proof','relay','clear'].includes(c.stage)&&!this.relayArt.ready){
   this.screen.hidden=false;this.screen.dataset.stage='loading';
   if(this.relayArt.wait(this.screen.querySelector('.flight-panel'),'RELAY',()=>this.render(c)))return;
  }
  const previous=this.screen.dataset.stage,focus=document.activeElement?.dataset?.flight;
  this.screen.hidden=false;this.screen.dataset.stage=c.stage;
  this.screen.dataset.hit=c.lastCut!=null?'cut':c.stage==='proof'&&c.feedback?'miss':'';
  this.screen.classList.toggle('flight-aurora',c.rescues?.length===3);this.screen.classList.toggle('flight-gold',Boolean(c.gold));
  this.screen.querySelector('.flight-panel').innerHTML=flightPanel(c);
  const same=previous===c.stage&&focus?this.screen.querySelector('[data-flight="'+focus+'"]'):null;
  (same||this.screen.querySelector('h2')).focus({preventScroll:true});
  if(['files','proof'].includes(c.stage))this.screen.querySelector('[data-chip]')?.focus({preventScroll:true});
  if(previous!==c.stage||['files','desk','proof'].includes(c.stage))this.screen.scrollTop=0;
 }
 close(){this.screen.hidden=true}
}

return {flightPanel,FlightView};})();
modules["js/ch3/ChapterThree.js"]=(()=>{
const {apply,newFlight,outcome}=modules["js/ch3/Flight.js"];
const {FlightView}=modules["js/views/FlightView.js"];
const {GAME_MODE}=modules["js/core/GameMode.js"];

const scene='ch3_school',quest='ch3_data';
class ChapterThree {
 constructor(game){
  this.game=game;
  this.view=new FlightView(game.root,a=>this.act(a));
  const bind=(id,cb)=>game.root.querySelector('#'+id).addEventListener('click',cb);
  bind('ch3-start',()=>this.start());
  bind('ch3-menu',()=>this.menu());
  bind('ch3-replay',()=>this.start(true));
  bind('flight-pause',()=>this.menu());
 }
 get progress(){const c=this.game.state.get('activeFlow.ch3');return c?.active?.gps?{...c,active:{...c.active,gps:false}}:c}
 store(c){this.game.state.set('activeFlow.ch3',c);this.game.saveManager.save()}
 start(replay=false){
  const g=this.game;
  if(!g.state.get('flags.ch2Complete'))return;
  if(this.progress&&!replay)return this.resume();
  if(replay){
   if(!g.state.get('flags.ch3Complete')||!window.confirm('重新遊玩第三章？本章紀錄與反思將重新開始，前兩章會保留。'))return;
   g.saveManager.backup();
   g.state.update('reflections',list=>list.filter(x=>x.id!=='ch3_reflection'));
   g.state.set('quests.ch3_data',null);
   g.state.set('exploration.mapPositions.ch3_school',null);
  }
  g.state.set('flags.ch3ReflectionComplete',false);
  g.state.set('flags.ch3Complete',false);
  g.state.set('chapter','CH3_DATA');
  g.state.set('activeFlow.dialogue',null);
  g.state.set('activeFlow.reflection',null);
  g.state.set('activeFlow.ch3',newFlight());
  g.questManager.start(quest);
  this.resume();
 }
 hide(){
  this.view.close();
  const g=this.game;
  for(const id of ['title-screen','ch2-complete-screen','ch3-complete-screen','map-screen','quest-notification','dialogue-scene','reflection-screen']){
   g.root.querySelector('#'+id).hidden=true;
  }
 }
 menu(){
  this.hide();this.game.returnToMainMenu();
 }
 resume(){
  const g=this.game,c=this.progress;
  this.hide();
  if(c.stage==='complete')return this.complete();
  if(c.stage==='reflect')return g.startReflection('ch3_reflection');
  if(['intro','meet','find','end'].includes(c.stage)){
   const pending=g.state.get('activeFlow.dialogue');
   this.map();
   if(pending?.context?.kind==='ch3')return this.talk(pending.context.role);
   if(['intro','end'].includes(c.stage))this.talk(c.stage);
   return;
  }
  this.panel();
 }
 map(){
  this.view.close();
  const g=this.game;
  g.data.scenes.find(x=>x.id===scene).description=this.progress.stage==='find'?'到走廊右上方，找 MIO 左邊的 RIN。':'到走廊右上方找 MIO。';
  g.mapManager.enter(scene);
 }
 interact(role){
  if(role==='mio'&&this.progress.stage==='find')role='after';
  if(role==='rin'&&this.progress.stage!=='find')role='wait';
  this.talk(role);return '';
 }
 talk(role){
  const g=this.game;
  g.root.querySelector('#quest-notification').hidden=true;
  const ctx={kind:'ch3',role,overlay:true,returnContext:{sceneId:scene,position:{...g.mapManager.position},facing:g.state.get('exploration.facing')}};
  g.dialogueManager.start('ch3_'+role,'校園走廊',ctx);
 }
 finish(role){
  const g=this.game,c=this.progress;
  g.state.set('activeFlow.dialogue',null);g.state.set('exploration.returnContext',null);
  if(role==='intro')c.stage='meet';
  if(role==='kai')c.kaiGuide=true;
  if(role==='mio')c.stage='reward';
  if(role==='rin'){
   c.stage=c.audit?'archive':'sort';
   c.room={x:3,y:3,found:[]};
  }
  if(role==='end')c.stage='reflect';
  this.store(c);
  if(role==='mio'||role==='rin'){
   g.questManager.advance(quest,role==='mio'?'play':'audit');
   return this.panel();
  }
  if(role==='end'){
   g.questManager.advance(quest,'reflect');this.hide();g.startReflection('ch3_reflection');return;
  }
  this.map();
 }
 panel(){
  const g=this.game;
  g.root.querySelector('#map-screen').hidden=true;
  g.root.querySelector('#quest-notification').hidden=true;
  g.state.set('mode',GAME_MODE.MENU);g.state.set('playerMovementLocked',true);
  g.root.dataset.gameMode='flight';this.view.render(this.progress);
 }
 act(a){
  const c=this.progress;
  if(!c||!apply(c,a))return;
  this.store(c);
  if(c.stage==='find'){this.game.questManager.advance(quest,'trace');this.map();return}
  if(c.stage==='end'){this.map();this.talk('end');return}
  this.panel();
 }
 complete(){
  const g=this.game,c=this.progress;
  if(c.broken!==3||!g.state.get('reflections').some(x=>x.id==='ch3_reflection')||!['reflect','complete'].includes(c.stage))return;
  c.stage='complete';g.state.set('chapter','CH3_COMPLETE');g.state.set('flags.ch3Complete',true);
  g.state.set('quests.ch3_data.status','completed');
  g.state.set('quests.ch1_guidance',{discovered:true,currentStage:'ch3_complete',status:'COMPLETED',completed:true,objective:'第三章已完成',progress:1,maxProgress:1});
  const result=outcome(c);
  g.state.set('activeFlow.reflection',null);g.state.set('mode',GAME_MODE.MENU);g.state.set('playerMovementLocked',true);
  g.root.dataset.gameMode='ch3-complete';this.hide();
  const screen=g.root.querySelector('#ch3-complete-screen');
  screen.hidden=false;
  g.root.querySelector('#ch3-recap').textContent='三趟配送共 '+c.steps+' 步。救援 '+(c.rescues?.length||0)+' 艘小艇。'+(c.rescues?.length===3?'取得極光船！':'')+(c.gold?'你用代號換了金船。':'你沒有提供代號。')+result.notice+result.port+result.league;
  g.audioManager.stopBGM({fade:500});this.store(c);
 }
}

return {ChapterThree};})();
modules["js/core/GameState.js"]=(()=>{
const { GAME_MODE }=modules["js/core/GameMode.js"];

const GAME_STATE_VERSION = '0.4.0';

const initialGameState = Object.freeze({
  version: GAME_STATE_VERSION,
  mode: GAME_MODE.MENU,
  playerMovementLocked: true,
  chapter: 'PROLOGUE',
  sceneId: 'home_intro',
  exploration: {
    mapPositions: {},
    facing: 'down',
    returnContext: null,
    interactionTargetId: null
  },
  activeFlow: { dialogue: null, puzzle: null, memory: null, reflection: null, summary: null, echo: null },
  player: { name: '主角', level: 1, hp: 100, maxHp: 100, sp: 50, maxSp: 50 },
  stats: { privacyAwareness: 0, digitalFootprint: 0, parentTrust: 50, communication: 0, agency: 0 },
  emotion: 'AWARENESS',
  flags: {},
  choices: [],
  quests: {},
  echo: { drafts: [], posts: [], notifications: [], nextOrder: 1 },
  noticeBoardState: {},
  privacyClues: [],
  inventory: [],
  puzzleProgress: {},
  defeatedEnemies: [],
  defeatedBosses: [],
  reflections: [],
  trace: { photosShared: 0, locationShares: 0, profileDataShared: 0, consentAsked: 0, riskyChoices: 0, safeChoices: 0 }
});

const clone = (value) => structuredClone(value);
const pathParts = (path) => Array.isArray(path) ? path : String(path).split('.').filter(Boolean);

class GameState {
  #state;

  constructor(seed = initialGameState) { this.#state = clone(seed); }

  get(path) {
    if (!path) return clone(this.#state);
    const value = pathParts(path).reduce((current, key) => current?.[key], this.#state);
    return clone(value);
  }

  set(path, value) {
    const keys = pathParts(path);
    if (!keys.length || keys.includes('__proto__') || keys.includes('constructor') || keys.includes('prototype')) {
      throw new TypeError('GameState 路徑無效。');
    }
    const next = clone(this.#state);
    const leaf = keys.pop();
    const target = keys.reduce((current, key) => {
      if (!current[key] || typeof current[key] !== 'object') current[key] = {};
      return current[key];
    }, next);
    target[leaf] = clone(value);
    this.#state = next;
    return this.get();
  }

  update(path, updater) {
    if (typeof updater !== 'function') throw new TypeError('updater 必須是函式。');
    return this.set(path, updater(this.get(path)));
  }

  replace(nextState) {
    if (!nextState || typeof nextState !== 'object') throw new TypeError('存檔格式無效。');
    this.#state = clone(nextState);
    return this.get();
  }

  reset() { this.#state = clone(initialGameState); return this.get(); }
}

return {GAME_STATE_VERSION,initialGameState,GameState};})();
modules["js/echo/EchoVisibility.js"]=(()=>{
function canCharacterSeePost(post,characterId,{friendIds=[]}={}){
  if(!post||post.status!=='POSTED'||post.deleted)return false;
  if(post.audience==='PUBLIC')return true;
  if(post.audience==='FRIENDS')return friendIds.includes(characterId);
  if(post.audience==='SELECTED')return (post.selectedAudience??[]).includes(characterId);
  return false;
}

return {canCharacterSeePost};})();
modules["js/echo/EchoConsent.js"]=(()=>{
function evaluateGroupPhotoConflict(post, askedBeforePosting) {
  if (!post || post.status !== 'POSTED' || post.deleted) return null;
  if (!askedBeforePosting) return 'no_ask';
  return post.audience === 'PUBLIC' ? 'public_preference' : null;
}

return {evaluateGroupPhotoConflict};})();
modules["js/core/DataLoader.js"]=(()=>{
const DATA_MANIFEST = Object.freeze({
  chapters: { file: 'chapters.json', root: 'chapters', shape: 'array', required: ['id'] },
  scenes: { file: 'scenes.json', root: 'scenes', shape: 'array', required: ['id'] },
  characters: { file: 'characters.json', root: 'characters', shape: 'object', required: ['displayName'] },
  dialogues: { file: 'dialogues.json', root: 'dialogues', shape: 'array', required: ['id', 'lines'] },
  bossDialogues: { file: 'boss_dialogues.json', root: 'bossDialogues', shape: 'array', required: ['id', 'lines'] },
  act3Dialogues: { file: 'act3_dialogues.json', root: 'act3Dialogues', shape: 'array', required: ['id', 'lines'] },
  environmentDialogues: { file: 'environment_dialogues.json', root: 'environmentDialogues', shape: 'array', required: ['id', 'lines'] },
  choices: { file: 'choices.json', root: 'choices', shape: 'array', required: ['id'] },
  quests: { file: 'quests.json', root: 'quests', shape: 'array', required: ['id'] },
  puzzles: { file: 'puzzles.json', root: 'puzzles', shape: 'array', required: ['id'] },
  memories: { file: 'memories.json', root: 'memories', shape: 'array', required: ['id', 'image', 'questions'] },
  enemies: { file: 'enemies.json', root: 'enemies', shape: 'array', required: ['id', 'displayName'] },
  bosses: { file: 'bosses.json', root: 'bosses', shape: 'array', required: ['id', 'displayName'] },
  skills: { file: 'skills.json', root: 'skills', shape: 'array', required: ['id', 'displayName'] },
  items: { file: 'items.json', root: 'items', shape: 'array', required: ['id', 'displayName'] },
  endings: { file: 'endings.json', root: 'endings', shape: 'array', required: ['id'] }
  ,reflections: { file: 'reflections.json', root: 'reflections', shape: 'array', required: ['id', 'questions'] }
});

class DataLoadError extends Error {
  constructor(dataset, reason, cause) {
    super(`資料「${dataset}」載入失敗：${reason}`, { cause });
    this.name = 'DataLoadError';
    this.dataset = dataset;
  }
}

const isRecord = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const isInteger = (value) => Number.isInteger(value);
const pointKey = (point) => `${point.x},${point.y}`;

const assertMapPoint = (dataset, scene, point, label) => {
  if (!isRecord(point) || !isInteger(point.x) || !isInteger(point.y)) {
    throw new DataLoadError(dataset, `場景「${scene.id}」的${label}座標必須是整數 x／y。`);
  }
  if (point.x < 0 || point.y < 0 || point.x >= scene.grid.width || point.y >= scene.grid.height) {
    throw new DataLoadError(dataset, `場景「${scene.id}」的${label}座標超出地圖邊界。`);
  }
};

const assertUniqueIds = (dataset, scene, records, label) => {
  const ids = new Set();
  records.forEach((record) => {
    if (!isRecord(record) || typeof record.id !== 'string' || !record.id) {
      throw new DataLoadError(dataset, `場景「${scene.id}」的${label}缺少有效 ID。`);
    }
    if (ids.has(record.id)) throw new DataLoadError(dataset, `場景「${scene.id}」有重複的${label} ID「${record.id}」。`);
    ids.add(record.id);
  });
};

const validateMapScenes = (dataset, scenes) => {
  const sceneIds = new Set(scenes.map((scene) => scene.id));
  scenes.filter((scene) => scene.type === 'map').forEach((scene) => {
    if (!isRecord(scene.grid) || !isInteger(scene.grid.width) || !isInteger(scene.grid.height) || scene.grid.width < 1 || scene.grid.height < 1) {
      throw new DataLoadError(dataset, `地圖場景「${scene.id}」需要正整數 grid.width／grid.height。`);
    }
    assertMapPoint(dataset, scene, scene.spawn, '出生點');
    const collisions = scene.collisions ?? [];
    const entities = scene.entities ?? [];
    const triggers = scene.triggers ?? [];
    if (!Array.isArray(collisions) || !Array.isArray(entities) || !Array.isArray(triggers)) {
      throw new DataLoadError(dataset, `場景「${scene.id}」的 collisions、entities、triggers 必須是陣列。`);
    }
    const collisionKeys = new Set();
    collisions.forEach((point) => {
      assertMapPoint(dataset, scene, point, '碰撞');
      const key = pointKey(point);
      if (collisionKeys.has(key)) throw new DataLoadError(dataset, `場景「${scene.id}」有重複碰撞座標「${key}」。`);
      collisionKeys.add(key);
    });
    const collisionRects=scene.collisionRects??[];
    if(!Array.isArray(collisionRects))throw new DataLoadError(dataset,`場景「${scene.id}」的 collisionRects 必須是陣列。`);
    collisionRects.forEach((rect)=>{if(!isInteger(rect.x)||!isInteger(rect.y)||!isInteger(rect.width)||!isInteger(rect.height)||rect.width<1||rect.height<1||rect.x<0||rect.y<0||rect.x+rect.width>scene.grid.width||rect.y+rect.height>scene.grid.height)throw new DataLoadError(dataset,`場景「${scene.id}」有無效的碰撞矩形。`);});
    assertUniqueIds(dataset, scene, entities, '地圖實體');
    entities.forEach((entity) => {
      assertMapPoint(dataset, scene, entity.position, `地圖實體「${entity.id}」`);
      if (!['npc', 'object'].includes(entity.type)) throw new DataLoadError(dataset, `地圖實體「${entity.id}」的 type 無效。`);
      if (typeof entity.spriteId !== 'string' || !entity.spriteId) throw new DataLoadError(dataset, `地圖實體「${entity.id}」缺少 spriteId。`);
      if (entity.interaction && typeof entity.interaction.prompt !== 'string') throw new DataLoadError(dataset, `地圖實體「${entity.id}」缺少繁中互動提示。`);
    });
    const roamingEnemies=scene.roamingEnemies??[];
    if(!Array.isArray(roamingEnemies))throw new DataLoadError(dataset,`場景「${scene.id}」的 roamingEnemies 必須是陣列。`);
    assertUniqueIds(dataset,scene,roamingEnemies,'遊走敵人');
    roamingEnemies.forEach((enemy)=>{assertMapPoint(dataset,scene,{x:enemy.spawnX,y:enemy.spawnY},`遊走敵人「${enemy.id}」出生點`);if(enemy.mapId!==scene.id||typeof enemy.encounterId!=='string'||typeof enemy.sprite!=='string')throw new DataLoadError(dataset,`遊走敵人「${enemy.id}」資料不完整。`);});
    assertUniqueIds(dataset, scene, triggers, 'Trigger');
    triggers.forEach((trigger) => {
      assertMapPoint(dataset, scene, trigger.position, `Trigger「${trigger.id}」`);
      if (!['exit', 'quest', 'puzzle', 'battle', 'boss', 'event'].includes(trigger.type)) throw new DataLoadError(dataset, `Trigger「${trigger.id}」的 type 無效。`);
      if (!['enter', 'interact'].includes(trigger.activation)) throw new DataLoadError(dataset, `Trigger「${trigger.id}」的 activation 無效。`);
      if (trigger.activation === 'interact' && typeof trigger.prompt !== 'string') throw new DataLoadError(dataset, `Trigger「${trigger.id}」缺少繁中互動提示。`);
      if (trigger.type === 'exit' && (!sceneIds.has(trigger.to) || trigger.to === scene.id)) throw new DataLoadError(dataset, `出口 Trigger「${trigger.id}」指向無效場景。`);
      if(trigger.type==='exit'&&trigger.targetPosition){const targetScene=scenes.find((item)=>item.id===trigger.to);assertMapPoint(dataset,targetScene,trigger.targetPosition,`出口 Trigger「${trigger.id}」的目的地`);if(!['up','down','left','right'].includes(trigger.targetDirection))throw new DataLoadError(dataset,`出口 Trigger「${trigger.id}」缺少有效的目的地方向。`);}
      if(trigger.type==='exit'&&trigger.destinationWhen){const destination=trigger.destinationWhen;const targetScene=scenes.find((item)=>item.id===destination.to);if(!targetScene||targetScene.id===scene.id||typeof destination.flag!=='string'||typeof destination.prompt!=='string')throw new DataLoadError(dataset,`出口 Trigger「${trigger.id}」的條件目的地無效。`);if(destination.targetPosition){assertMapPoint(dataset,targetScene,destination.targetPosition,`出口 Trigger「${trigger.id}」的條件目的地`);if(!['up','down','left','right'].includes(destination.targetDirection))throw new DataLoadError(dataset,`出口 Trigger「${trigger.id}」的條件目的地方向無效。`);}}
      if (trigger.type === 'quest' && !trigger.questId) throw new DataLoadError(dataset, `任務 Trigger「${trigger.id}」缺少 questId。`);
      if (trigger.type === 'puzzle' && !trigger.puzzleId) throw new DataLoadError(dataset, `解謎 Trigger「${trigger.id}」缺少 puzzleId。`);
      if (trigger.type === 'battle' && !trigger.enemyId) throw new DataLoadError(dataset, `戰鬥 Trigger「${trigger.id}」缺少 enemyId。`);
      if (trigger.type === 'boss' && !trigger.bossId) throw new DataLoadError(dataset, `Boss Trigger「${trigger.id}」缺少 bossId。`);
    });
  });
};

class DataLoader {
  #cache = new Map();

  constructor({ baseUrl = './data/', fetchImpl = async url=>new Response(JSON.stringify(db[url.split("/").pop()])) } = {}) {
    if (typeof fetchImpl !== 'function') throw new TypeError('DataLoader 需要 fetch 函式。');
    this.baseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
    this.fetchImpl = fetchImpl;
  }

  async load(name, { force = false } = {}) {
    const schema = DATA_MANIFEST[name];
    if (!schema) throw new DataLoadError(name, '未定義的資料集。');
    if (!force && this.#cache.has(name)) return structuredClone(this.#cache.get(name));
    let response;
    try {
      response = await this.fetchImpl.call(globalThis, `${this.baseUrl}${schema.file}`, { cache: 'no-store' });
    } catch (error) {
      throw new DataLoadError(name, '無法連線到資料檔案。', error);
    }
    if (!response?.ok) throw new DataLoadError(name, `HTTP ${response?.status ?? '未知錯誤'}。`);
    let document;
    try { document = await response.json(); }
    catch (error) { throw new DataLoadError(name, 'JSON 格式無效。', error); }
    const value = this.validate(name, document);
    this.#cache.set(name, value);
    return structuredClone(value);
  }

  async loadAll(progress) {
    let loaded=0;
    const entries = await Promise.all(Object.keys(DATA_MANIFEST).map(async name=>{
      const value=await this.load(name);progress?.(++loaded);return [name,value];
    }));
    return Object.fromEntries(entries);
  }

  validate(name, document) {
    const schema = DATA_MANIFEST[name];
    if (!isRecord(document)) throw new DataLoadError(name, '根節點必須是物件。');
    if (!(schema.root in document)) throw new DataLoadError(name, `缺少根欄位「${schema.root}」。`);
    const value = document[schema.root];
    if (schema.shape === 'array' && !Array.isArray(value)) throw new DataLoadError(name, `欄位「${schema.root}」必須是陣列。`);
    if (schema.shape === 'object' && !isRecord(value)) throw new DataLoadError(name, `欄位「${schema.root}」必須是物件。`);
    const records = Array.isArray(value) ? value : Object.entries(value).map(([id, record]) => ({ id, ...record }));
    records.forEach((record, index) => {
      if (!isRecord(record)) throw new DataLoadError(name, `第 ${index + 1} 筆資料必須是物件。`);
      const missing = schema.required.filter((field) => !(field in record));
      if (missing.length) throw new DataLoadError(name, `第 ${index + 1} 筆缺少必要欄位：${missing.join('、')}。`);
    });
    if (name === 'scenes') validateMapScenes(name, records);
    return value;
  }

  clear(name) { name ? this.#cache.delete(name) : this.#cache.clear(); }
  has(name) { return this.#cache.has(name); }
}

return {DATA_MANIFEST,DataLoadError,DataLoader};})();
modules["js/managers/SaveManager.js"]=(()=>{
const { GAME_STATE_VERSION, initialGameState }=modules["js/core/GameState.js"];

const SAVE_KEY = 'nullPrivacyRpg.save.v1';
const LEGACY_GAME_STATE_VERSIONS = Object.freeze(['0.1.0','0.2.0','0.3.0']);

const blockedKeys = new Set(['__proto__', 'constructor', 'prototype']);
const isRecord = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

const mergeState = (defaults, saved) => {
  if (Array.isArray(defaults)) return Array.isArray(saved) ? structuredClone(saved) : structuredClone(defaults);
  if (!isRecord(defaults)) return saved === undefined ? structuredClone(defaults) : structuredClone(saved);
  const result = structuredClone(defaults);
  if (!isRecord(saved)) return result;
  Object.entries(saved).forEach(([key, value]) => {
    if (blockedKeys.has(key)) return;
    result[key] = key in defaults ? mergeState(defaults[key], value) : structuredClone(value);
  });
  return result;
};

const migrateGameState = (savedState) => {
  if (!isRecord(savedState)) throw new Error('存檔狀態格式無效。');
  if (savedState.version !== GAME_STATE_VERSION && !LEGACY_GAME_STATE_VERSIONS.includes(savedState.version)) {
    throw new Error('存檔版本不相容。');
  }
  const migrated = mergeState(initialGameState, savedState);
  migrated.version = GAME_STATE_VERSION;
  return migrated;
};

class SaveManager {
  constructor(gameState, storage = window.localStorage) {
    this.gameState = gameState;
    this.storage = storage;
    this.slot=SAVE_KEY;this.expected=storage.getItem(SAVE_KEY);
  }
  watch(){
    this.guarded=true;
    window.addEventListener('storage',e=>{
      if(e.storageArea===this.storage&&(e.key===SAVE_KEY||e.key===null))this.writable();
    });
  }
  writable(){
    if(!this.guarded)return true;
    if(!this.conflict&&this.expected===this.storage.getItem(SAVE_KEY))return true;
    if(!this.conflict){this.conflict=true;this.onConflict?.()}
    return false;
  }
  beginTiming(root){
    this.watch();
    let last=performance.now(),chapter=0;
    this.clock=()=>{
      const now=performance.now(),delta=now-last;last=now;
      if(chapter&&delta>0&&delta<5000)this.gameState.update('flags.playMs.c'+chapter,x=>(x||0)+Math.round(delta));
      const f=this.gameState.get('flags');
      chapter=document.hidden||!root.querySelector('#title-screen')?.hidden||f.ch4Complete?0:
        this.gameState.get('activeFlow.ch4')?4:f.ch3Complete?0:this.gameState.get('activeFlow.ch3')?3:f.ch2Complete?0:
        f.ch2Started||f.ch2OpeningStarted||f.ch2OpeningSeen?2:f.ch1Complete?0:1;
    };
    this.clockReset=()=>{chapter=0;last=performance.now()};
    setInterval(this.clock,1000);
    document.addEventListener('visibilitychange',()=>{this.clock();if(document.hidden&&this.hasSave()&&!this.conflict&&root.querySelector('#title-screen')?.hidden)this.save()});
    window.addEventListener('pagehide',()=>{if(this.hasSave()&&root.querySelector('#title-screen')?.hidden&&!this.conflict)this.save()});
  }

  timestamp(){
    try{return JSON.parse(this.storage.getItem(SAVE_KEY))?.savedAt;}catch{return null;}
  }
  backup() {
    if(!this.writable())return;
    const old=this.storage.getItem(SAVE_KEY);
    if(old)this.storage.setItem(SAVE_KEY+'.backup',old);
  }
  hasBackup(){return !!this.storage.getItem(SAVE_KEY+'.backup');}
  restoreBackup() {
    if(!this.writable())return;
    const old=this.storage.getItem(SAVE_KEY+'.backup');
    if(!old)return;
    migrateGameState(JSON.parse(old).state);
    const current=this.storage.getItem(SAVE_KEY);
    this.storage.setItem(SAVE_KEY,old);this.expected=old;this.clockReset?.();
    if(current)this.storage.setItem(SAVE_KEY+'.backup',current);
  }
  hasSave() { return this.storage.getItem(SAVE_KEY) !== null; }

  save() {
    if(!this.writable())return;
    this.clock?.();const payload = { savedAt: new Date().toISOString(), state: this.gameState.get() };
    const raw=JSON.stringify(payload);this.storage.setItem(SAVE_KEY,raw);this.expected=raw;
    return payload;
  }

  load() {
    if(!this.writable())return null;this.clockReset?.();
    const raw = this.storage.getItem(SAVE_KEY);
    if (!raw) return null;
    try {
      const payload = JSON.parse(raw);
      if (!payload?.state) throw new Error('存檔內容不完整。');
      const migratedState = migrateGameState(payload.state);
      this.gameState.replace(migratedState);
      if (payload.state.version !== GAME_STATE_VERSION) this.save();
      return payload;
    } catch (error) {
      throw new Error(`無法讀取存檔：${error.message}`);
    }
  }

  eraseLearning() {
    if(!this.writable())return;
    this.storage.removeItem(SAVE_KEY+'.backup');
    this.storage.removeItem(SAVE_KEY);this.expected=null;this.clockReset?.();
    this.gameState.replace(initialGameState);
  }
  reset() {
    if(!this.writable())return;
    this.backup();
    this.storage.removeItem(SAVE_KEY);this.expected=null;this.clockReset?.();
    this.gameState.replace(initialGameState);
    return this.gameState.get();
  }
}

return {SAVE_KEY,LEGACY_GAME_STATE_VERSIONS,migrateGameState,SaveManager};})();
modules["js/managers/ChoiceManager.js"]=(()=>{
class ChoiceManager {
  constructor(gameState) { this.gameState = gameState; }
  apply(choice) {
    Object.entries(choice.effects ?? {}).forEach(([path, delta]) => {
      this.gameState.update(path, (current = 0) => current + delta);
    });
    Object.entries(choice.set ?? {}).forEach(([path, value]) => {
      this.gameState.set(path, value);
    });
    this.gameState.update('choices', (choices) => [...choices, choice.id]);
    this.gameState.set(`flags.${choice.id}`, true);
    return choice.resultText;
  }
}

return {ChoiceManager};})();
modules["js/managers/DialogueManager.js"]=(()=>{
const {outcome}=modules["js/ch3/Flight.js"];
class DialogueManager {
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

return {DialogueManager};})();
modules["js/managers/InputManager.js"]=(()=>{
class InputManager {
  constructor({ root, dialogueManager, getMapManager, onControls, onJournal, isModalOpen }) {
    this.root = root; this.dialogueManager = dialogueManager; this.getMapManager = getMapManager;
    this.onControls=onControls;this.onJournal=onJournal;this.isModalOpen=isModalOpen;
    this.onKeyDown = this.onKeyDown.bind(this);
    this.onPointerProfileChange = this.onPointerProfileChange.bind(this);
    this.onTouchInteractPointerDown = this.onTouchInteractPointerDown.bind(this);
    this.onTouchInteractClick = this.onTouchInteractClick.bind(this);
    this.onTouchMovePointerDown = this.onTouchMovePointerDown.bind(this);
    this.onTouchMoveClick = this.onTouchMoveClick.bind(this);
    this.lastPointerInteraction=0;this.lastPointerMove=0;
    this.debugTouch=new URLSearchParams(globalThis.location?.search??'').has('debugTouch');
  }
  start() {
    document.addEventListener('keydown', this.onKeyDown);
    this.coarsePointer = window.matchMedia('(pointer: coarse)');
    this.noHover = window.matchMedia('(hover: none)');
    this.coarsePointer.addEventListener?.('change', this.onPointerProfileChange);
    this.noHover.addEventListener?.('change', this.onPointerProfileChange);
    this.touchButton=this.root.querySelector('#touch-interact');
    this.touchButton?.addEventListener('pointerdown',this.onTouchInteractPointerDown);
    this.touchButton?.addEventListener('click',this.onTouchInteractClick);
    this.mapControls=this.root.querySelector('#map-controls');
    this.mapControls?.addEventListener('pointerdown',this.onTouchMovePointerDown);
    this.mapControls?.addEventListener('click',this.onTouchMoveClick);
    this.onPointerProfileChange();
  }
  onPointerProfileChange() {
    const touchCapable = this.coarsePointer?.matches || this.noHover?.matches || navigator.maxTouchPoints > 0;
    this.root.dataset.touchCapable = String(Boolean(touchCapable));
    this.getMapManager()?.refreshInteraction();
  }
  trace(label,value=''){if(this.debugTouch)console.debug(label,value);}
  requestInteraction(source='unknown') {
    const manager=this.getMapManager();
    if(source==='keyboard')this.trace('[KEYBOARD] E_RECEIVED');
    else if(source==='touch')this.trace('[TOUCH] INTERACTION_REQUESTED');
    this.trace('[INTERACTION] REQUESTED',source);
    this.trace('[INTERACTION] TARGET',manager?.currentInteraction?.id??null);
    this.trace('[INTERACTION] TARGET_TYPE',manager?.currentInteraction?.interaction?.kind??manager?.currentInteraction?.type??null);
    this.trace('[INTERACTION] TRIGGER_START',source);
    const success=manager?.interact()??false;
    this.trace('[INTERACTION] SUCCESS',success);
    return success;
  }
  interact() { return this.requestInteraction('programmatic'); }
  move(dx, dy) { return this.getMapManager()?.move(dx, dy) ?? false; }
  onTouchInteractPointerDown(event){if(event.pointerType==='mouse')return;this.trace('[TOUCH] button-pointerdown');this.lastPointerInteraction=performance.now();event.preventDefault();this.requestInteraction('touch');}
  onTouchInteractClick(){this.trace('[TOUCH] button-click');if(performance.now()-this.lastPointerInteraction<500)return;this.requestInteraction('touch');}
  moveFromButton(button,source='touch'){const moves={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};const delta=moves[button?.dataset.move];if(!delta)return false;this.trace('[TOUCH] move',`${button.dataset.move} (${source})`);return this.move(...delta);}
  onTouchMovePointerDown(event){const button=event.target.closest?.('[data-move]');if(!button||event.pointerType==='mouse')return;this.lastPointerMove=performance.now();event.preventDefault();this.moveFromButton(button,'pointerdown');}
  onTouchMoveClick(event){const button=event.target.closest?.('[data-move]');if(!button||performance.now()-this.lastPointerMove<500)return;this.moveFromButton(button,'click');}
  onKeyDown(event) {
    if(this.isModalOpen?.())return;
    if (this.root.querySelector('#dialogue-scene')?.hidden && !this.root.querySelector('#map-screen')?.hidden) {
      const key=String(event.key??'').toLowerCase();
      if(key==='m'){event.preventDefault();this.onControls?.();return;}
      if(key==='j'){event.preventDefault();this.onJournal?.();return;}
      if (event.code === 'KeyE' || key === 'e') { event.preventDefault(); this.requestInteraction('keyboard'); return; }
      const directions = { ArrowUp: [0,-1], ArrowDown: [0,1], ArrowLeft: [-1,0], ArrowRight: [1,0], w:[0,-1], s:[0,1], a:[-1,0], d:[1,0], KeyW:[0,-1], KeyS:[0,1], KeyA:[-1,0], KeyD:[1,0] };
      const delta = directions[event.code]??directions[event.key]??directions[key];
      if (delta) { event.preventDefault(); this.move(...delta); }
      return;
    }
    if (this.root.querySelector('#dialogue-scene')?.hidden) return;
    const choiceButtons=[...this.root.querySelectorAll('#dialogue-choices:not([hidden]) button')];
    if(choiceButtons.length&&(event.key==='ArrowDown'||event.key==='ArrowUp')){
      event.preventDefault();const current=choiceButtons.indexOf(document.activeElement);const delta=event.key==='ArrowDown'?1:-1;choiceButtons[(current+delta+choiceButtons.length)%choiceButtons.length].focus();return;
    }
    if (event.key === 'Enter' && !event.target.closest('button')) { event.preventDefault(); if(this.dialogueManager.complete)this.dialogueManager.finish();else this.dialogueManager.next(); }
    if (event.code === 'Space') { event.preventDefault(); this.dialogueManager.reveal(); }
    if (event.key === 'Escape') this.dialogueManager.finish();
  }
}

return {InputManager};})();
modules["js/managers/SceneManager.js"]=(()=>{
class SceneManager {
  constructor({ gameState, dialogueManager }) { this.gameState = gameState; this.dialogueManager = dialogueManager; }
  enter(scene, context={}) {
    this.gameState.set('sceneId', scene.id);
    if (scene.dialogueId) this.dialogueManager.start(scene.dialogueId, scene.displayName, context);
  }
}

return {SceneManager};})();
modules["js/views/DialogueView.js"]=(()=>{
class DialogueView {
  constructor(root) {
    this.root = root;
    this.scene = root.querySelector('#dialogue-scene');
    this.portraitLayer = root.querySelector('#portrait-layer');
    this.nameElement = root.querySelector('#speaker-name');
    this.textElement = root.querySelector('#dialogue-text');
    this.choiceElement = root.querySelector('#dialogue-choices');
    this.resultElement = root.querySelector('#choice-result');
    this.environmentVisual=root.querySelector('#environment-dialogue-visual');this.environmentImage=root.querySelector('#environment-dialogue-image');
    this.typeTimer = null;
  }

  open(sceneName,{overlay=false,label='事件對話',environment=false}={}) {
    this.overlay=overlay;
    this.root.querySelector('#title-screen').hidden = true;
    if(!overlay)this.root.querySelector('#map-screen').hidden=true;
    this.scene.hidden = false;
    this.scene.classList.toggle('dialogue-scene--overlay',overlay);
    this.scene.classList.toggle('dialogue-scene--environment',environment);
    this.scene.querySelector('[data-dialogue-label]').textContent=label;
    this.scene.querySelector('[data-scene-name]').textContent = sceneName;
    this.choiceElement.hidden = true;
    this.resultElement.hidden = true;
  }

  renderParticipants(participants, characters) {
    this.portraitLayer.replaceChildren(...participants.map((participant) => {
      const character = characters[participant.characterId];
      const figure = document.createElement('figure');
      figure.className = `portrait portrait--${participant.position}`;
      figure.dataset.characterId = participant.characterId;
      if(character.presentationClass){figure.classList.add(`portrait--${character.presentationClass}`);figure.setAttribute('aria-label',`${character.displayName} 暫時資料剪影`);return figure;}
      const image = document.createElement('img');
      image.src = character.portraits[participant.expression] ?? character.portraits[character.defaultPortrait];
      image.alt = `${character.displayName} 角色立繪`;
      image.addEventListener('error', () => { figure.classList.add('portrait--missing'); image.alt = `${character.displayName} 立繪載入失敗`; }, { once: true });
      figure.append(image);
      return figure;
    }));
  }

  renderEnvironment(dialogue){const source=dialogue.environmentImage??dialogue.visual?.asset??'';if(!this.environmentVisual||!this.environmentImage)return;this.scene.classList.toggle('dialogue-scene--ch2-photo',Boolean(source&&source.includes('images/ch2/echo/')));this.environmentVisual.hidden=!source;if(source)this.environmentImage.src=source;else this.environmentImage.removeAttribute('src');this.environmentImage.alt=dialogue.environmentAlt??dialogue.visual?.alt??`${dialogue.label}照片展示`;}

  playPhotoFlash(){
    this.scene.classList.remove('is-photo-flash');
    void this.scene.offsetWidth;
    this.scene.classList.add('is-photo-flash');
    this.scene.addEventListener('animationend',()=>this.scene.classList.remove('is-photo-flash'),{once:true});
  }

  renderLine(line, character) {
    this.scene.querySelector('.audience-change')?.remove();
    if(line.audience){
      const cards=document.createElement('div');cards.className='audience-change';
      for(const [i,t] of line.audience.entries()){
        const card=document.createElement('strong');
        card.textContent=(i?'現在　':'原本　')+t+(t==='公開'?' · 路人也看得到':t==='朋友'?' · 限好友':'');
        cards.append(card);
      }
      this.textElement.before(cards);
    }
    this.nameElement.textContent = character.displayName;
    clearInterval(this.typeTimer);
    this.textElement.textContent = '';
    this.textElement.dataset.fullText = line.text;
    let index = 0;
    this.typeTimer = setInterval(() => {
      index += 1;
      this.textElement.textContent = line.text.slice(0, index);
      if (index >= line.text.length) { clearInterval(this.typeTimer); this.typeTimer = null; }
    }, 28);
    this.portraitLayer.querySelectorAll('.portrait').forEach((portrait) => {
      const speaking = portrait.dataset.characterId === line.speakerId;
      portrait.classList.toggle('is-speaking', speaking);
      portrait.classList.toggle('is-muted', !speaking);
      if (speaking && line.expression) {
        const image = portrait.querySelector('img');
        if(image)image.src = character.portraits[line.expression] ?? character.portraits[character.defaultPortrait];
      }
    });
  }

  isTyping() { return this.typeTimer !== null; }
  revealLine() { clearInterval(this.typeTimer); this.typeTimer = null; this.textElement.textContent = this.textElement.dataset.fullText ?? ''; }

  showChoices(choices, onSelect) {
    this.choiceElement.replaceChildren(...choices.map((choice) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = choice.label;
      button.addEventListener('click', () => onSelect(choice));
      return button;
    }));
    this.choiceElement.hidden = false;
    this.choiceElement.querySelector('button')?.focus();
  }

  showResult(text) {
    this.choiceElement.hidden = true;
    this.resultElement.textContent = text;
    this.resultElement.hidden = false;
    const closeButton = this.root.querySelector('#dialogue-close');
    if (closeButton) closeButton.textContent = '結束對話';
  }

  close() {
    clearInterval(this.typeTimer); this.typeTimer = null;
    this.scene.hidden = true;
    this.scene.classList.remove('dialogue-scene--overlay');
    this.scene.classList.remove('dialogue-scene--environment');
    this.scene.classList.remove('dialogue-scene--ch2-photo');
    if(this.environmentVisual)this.environmentVisual.hidden=true;if(this.environmentImage)this.environmentImage.removeAttribute('src');
    if(!this.overlay)this.root.querySelector('#title-screen').hidden = false;
    this.overlay=false;
    const closeButton = this.root.querySelector('#dialogue-close');
    if (closeButton) closeButton.textContent = '返回標題';
  }
}

return {DialogueView};})();
modules["js/systems/InteractionSystem.js"]=(()=>{
const FACING_OFFSET = Object.freeze({
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
});

const distance = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
const samePoint = (a, b) => a.x === b.x && a.y === b.y;

class InteractionSystem {
  static findTarget(scene, playerPosition, facing = 'down') {
    const offset = FACING_OFFSET[facing] ?? FACING_OFFSET.down;
    const facedPosition = { x: playerPosition.x + offset.x, y: playerPosition.y + offset.y };
    const candidates = [];

    for (const entity of scene.entities ?? []) {
      if (!entity.interaction || entity.interaction.enabled === false) continue;
      // Information fragments use the standard adjacent range on every side,
      // regardless of facing. Distance also selects a single nearest fragment.
      if(entity.interaction.kind==='ch2_final_fragment'){
        const range=distance(playerPosition,entity.position);
        if(range<=1)candidates.push({source:'entity',...entity,score:range-2});
        continue;
      }
      const fronts=entity.interaction.frontPositions??(entity.interaction.frontPosition?[entity.interaction.frontPosition]:[]);
      if(fronts.length){
        const front=fronts.find((position)=>samePoint(playerPosition,position)&&facing===(position.facing??'up'));
        if(!front)continue;
        candidates.push({source:'entity',...entity,score:0});
        continue;
      }
      if(distance(playerPosition,entity.position)>1)continue;
      candidates.push({ source: 'entity', ...entity, score: samePoint(entity.position, facedPosition) ? 0 : 2 });
    }
    for (const trigger of scene.triggers ?? []) {
      if (trigger.activation !== 'interact' || distance(playerPosition, trigger.position) > 1) continue;
      const score = samePoint(trigger.position, playerPosition) ? 0 : samePoint(trigger.position, facedPosition) ? 1 : 3;
      candidates.push({ source: 'trigger', ...trigger, score });
    }
    return candidates.sort((a, b) => a.score - b.score || a.id.localeCompare(b.id))[0] ?? null;
  }
}


return {InteractionSystem};})();
modules["js/managers/RoamingEnemyManager.js"]=(()=>{
const { GAME_MODE }=modules["js/core/GameMode.js"];

const DIRECTIONS=Object.freeze([
  {id:'down',dx:0,dy:1,row:0},{id:'left',dx:-1,dy:0,row:1},
  {id:'right',dx:1,dy:0,row:2},{id:'up',dx:0,dy:-1,row:3}
]);
const randomBetween=(min,max)=>Math.round(min+Math.random()*(max-min));

class RoamingEnemyManager {
  constructor({gameState,view,saveManager,isCollision,onEncounter}){
    this.gameState=gameState;this.view=view;this.saveManager=saveManager;this.isCollision=isCollision;this.onEncounter=onEncounter;
    this.scene=null;this.enemies=[];this.timer=null;
  }

  enter(scene){
    this.stop();this.scene=scene;
    this.enemies=(scene.roamingEnemies??[]).filter((enemy)=>!this.isDefeated(enemy)).map((definition)=>this.restore(definition));
    this.view.renderRoamingEnemies?.(this.enemies);if(this.enemies.length){this.timer=setInterval(()=>this.tick(Date.now()),120);this.timer?.unref?.();}
  }

  restore(definition){
    const saved=this.gameState.get(`flags.roamingEnemies.${definition.id}`)??{};
    return {...definition,x:Number.isInteger(saved.x)?saved.x:definition.spawnX,y:Number.isInteger(saved.y)?saved.y:definition.spawnY,
      direction:saved.direction??definition.direction??'down',state:'IDLE',frame:1,nextActionAt:Date.now()+randomBetween(definition.idleDuration?.min??500,definition.idleDuration?.max??2000),nextStepAt:0,walkUntil:0};
  }

  tick(now){
    if(!this.scene||this.gameState.get('mode')!==GAME_MODE.EXPLORATION||this.gameState.get('playerMovementLocked'))return;
    for(const enemy of this.enemies){
      const player=this.playerPosition();
      if(player&&this.canSeePlayer(enemy,player))this.beginChase(enemy,now,player);
      else if(enemy.state==='CHASE')this.beginIdle(enemy,now);
      else if(enemy.state==='IDLE'&&now>=enemy.nextActionAt)this.beginWalk(enemy,now);
      else if(enemy.state==='WALK'){
        if(now>=enemy.walkUntil){this.beginIdle(enemy,now);continue;}
        if(now>=enemy.nextStepAt)this.step(enemy,now);
      }
      this.view.updateRoamingEnemy?.(enemy);
    }
  }

  beginWalk(enemy,now){const direction=DIRECTIONS[Math.floor(Math.random()*DIRECTIONS.length)];enemy.direction=direction.id;enemy.state='WALK';enemy.frame=0;enemy.walkUntil=now+randomBetween(enemy.moveDuration?.min??800,enemy.moveDuration?.max??2500);enemy.nextStepAt=now;}
  beginChase(enemy,now,player){
    enemy.state='CHASE';
    if(now<enemy.nextStepAt)return;
    const dx=player.x-enemy.x,dy=player.y-enemy.y;
    enemy.direction=Math.abs(dx)>=Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down');
    this.step(enemy,now,enemy.chaseStepMs??260);
  }
  beginIdle(enemy,now){enemy.state='IDLE';enemy.frame=1;enemy.nextActionAt=now+randomBetween(enemy.idleDuration?.min??500,enemy.idleDuration?.max??2000);this.persist(enemy);}

  step(enemy,now,stepDelay=null){
    const direction=DIRECTIONS.find((item)=>item.id===enemy.direction)??DIRECTIONS[0];
    const next={x:enemy.x+direction.dx,y:enemy.y+direction.dy};enemy.nextStepAt=now+(stepDelay??enemy.movementSpeed??360);
    if(!this.inRoamArea(enemy,next)||this.isCollision(next)||this.isReserved(next,enemy)){this.beginIdle(enemy,now);return false;}
    enemy.x=next.x;enemy.y=next.y;enemy.frame=(enemy.frame+1)%3;this.persist(enemy);
    if(this.playerTouches(next))this.encounter(enemy);
    return true;
  }

  checkPlayer(position){if(this.isImmune())return false;const enemy=this.enemies.find((item)=>item.x===position.x&&item.y===position.y);if(!enemy)return false;this.encounter(enemy);return true;}
  encounter(enemy){if(this.isImmune()||this.gameState.get('playerMovementLocked'))return false;enemy.state='IDLE';this.gameState.set('playerMovementLocked',true);this.view.updateRoamingEnemy?.(enemy);this.onEncounter?.(enemy);return true;}
  playerTouches(position){const player=this.gameState.get(`exploration.mapPositions.${this.scene.id}`);return player?.x===position.x&&player?.y===position.y;}
  playerPosition(){return this.gameState.get(`exploration.mapPositions.${this.scene.id}`);}
  canSeePlayer(enemy,player){
    if(this.isImmune()||!player)return false;
    const dx=player.x-enemy.x,dy=player.y-enemy.y,distance=Math.abs(dx)+Math.abs(dy);
    if(distance===0||distance>(enemy.detectionRadius??4)||(dx!==0&&dy!==0))return false;
    const stepX=Math.sign(dx),stepY=Math.sign(dy);
    for(let x=enemy.x+stepX,y=enemy.y+stepY;x!==player.x||y!==player.y;x+=stepX,y+=stepY){
      if(this.isCollision({x,y}))return false;
    }
    return this.inRoamArea(enemy,player);
  }
  isImmune(){return Date.now()<(this.gameState.get('flags.encounterImmunityUntil')??0);}
  inRoamArea(enemy,point){const area=enemy.roamArea;if(area)return point.x>=area.x&&point.x<area.x+area.width&&point.y>=area.y&&point.y<area.y+area.height;return Math.abs(point.x-enemy.spawnX)+Math.abs(point.y-enemy.spawnY)<=(enemy.roamRadius??3);}
  isReserved(point,current){return this.enemies.some((enemy)=>enemy!==current&&enemy.x===point.x&&enemy.y===point.y)||(this.scene.triggers??[]).some((trigger)=>trigger.position.x===point.x&&trigger.position.y===point.y);}
  isDefeated(enemy){return enemy.respawnPolicy!=='RESPAWN'&&Boolean(this.gameState.get(`flags.enemyDefeated.${enemy.id}`));}
  persist(enemy){this.gameState.set(`flags.roamingEnemies.${enemy.id}`,{x:enemy.x,y:enemy.y,direction:enemy.direction,state:enemy.state});this.saveManager.save();}
  markDefeated(id){this.gameState.set(`flags.enemyDefeated.${id}`,true);this.enemies=this.enemies.filter((enemy)=>enemy.id!==id);this.view.removeRoamingEnemy?.(id);this.saveManager.save();}
  stop(){if(this.timer)clearInterval(this.timer);this.timer=null;}
}

return {RoamingEnemyManager};})();
modules["js/managers/RoamingNpcManager.js"]=(()=>{
const { GAME_MODE }=modules["js/core/GameMode.js"];

const DIRECTIONS=Object.freeze([
  {id:'down',dx:0,dy:1},{id:'left',dx:-1,dy:0},
  {id:'right',dx:1,dy:0},{id:'up',dx:0,dy:-1}
]);
const randomBetween=(min,max)=>Math.round(min+Math.random()*(max-min));
const distance=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
const shuffled=(items)=>items.map((value)=>({value,sort:Math.random()})).sort((a,b)=>a.sort-b.sort).map(({value})=>value);

class RoamingNpcManager {
  constructor({gameState,view,saveManager,isCollision,onPositionChange,onApproach}){
    this.gameState=gameState;this.view=view;this.saveManager=saveManager;this.isCollision=isCollision;this.onPositionChange=onPositionChange;this.onApproach=onApproach;
    this.scene=null;this.npcs=[];this.timer=null;
  }

  enter(scene){
    this.stop();this.scene=scene;this.npcs=[];this.syncVisibleNpcs();
    if((scene.entities??[]).some((entity)=>entity.roaming)){this.timer=setInterval(()=>this.tick(Date.now()),140);this.timer?.unref?.();}
  }

  syncVisibleNpcs(){
    for(const entity of this.scene?.entities??[]){
      if(!entity.roaming||this.npcs.some((npc)=>npc.entity.id===entity.id)||!this.isVisible(entity))continue;
      const saved=this.gameState.get(`flags.roamingNpcs.${entity.id}`)??{};
      if(Number.isInteger(saved.x)&&Number.isInteger(saved.y)){entity.position.x=saved.x;entity.position.y=saved.y;}
      const now=Date.now(),roaming=entity.roaming;
      this.npcs.push({entity,direction:saved.direction??roaming.direction??'down',state:'IDLE',frame:1,walkFrame:0,target:null,path:[],nextActionAt:now+this.idleDuration(roaming),nextStepAt:0,pausedUntil:0});
      this.refreshFronts(entity);
      this.view.updateRoamingNpc?.(entity,{direction:saved.direction??roaming.direction??'down',state:'IDLE',frame:1});
    }
  }

  tick(now){
    this.syncVisibleNpcs();
    if(!this.scene||this.gameState.get('mode')!==GAME_MODE.EXPLORATION||this.gameState.get('playerMovementLocked'))return;
    for(const npc of this.npcs){
      if(!this.isVisible(npc.entity))continue;
      if(this.handleRecognition(npc,this.playerPosition(),now)){this.update(npc);continue;}
      if(!this.isActive(npc.entity)){this.update(npc);continue;}
      if(now<npc.pausedUntil){this.update(npc);continue;}
      const player=this.playerPosition();
      if(this.shouldFollow(npc,player))this.follow(npc,player,now);
      else if(npc.state==='IDLE'&&now>=npc.nextActionAt)this.beginWalk(npc,now);
      else if(npc.state==='WALK'){
        if(!npc.path.length&&now>=npc.nextStepAt)this.beginIdle(npc,now);
        else if(now>=npc.nextStepAt)this.stepTowardTarget(npc,now);
      }else if(npc.state==='FOLLOW'&&now>=npc.nextActionAt)this.beginIdle(npc,now);
      this.update(npc);
    }
  }

  idleDuration(roaming){return randomBetween(roaming.idleDuration?.min??1500,roaming.idleDuration?.max??4000);}
  beginWalk(npc,now){const route=this.chooseRoute(npc.entity);if(!route){this.beginIdle(npc,now,700);return;}npc.target={...route.at(-1)};npc.path=route;npc.state='WALK';npc.walkFrame=0;npc.frame=0;npc.nextStepAt=now;}
  beginIdle(npc,now,minimum=0){npc.state='IDLE';npc.frame=1;npc.walkFrame=0;npc.target=null;npc.path=[];npc.nextActionAt=now+Math.max(minimum,this.idleDuration(npc.entity.roaming));}
  chooseRoute(entity){const roaming=entity.roaming,area=roaming.roamArea,points=[];if(roaming.destination)points.push(roaming.destination);else if(roaming.roamAnchors?.length)points.push(...roaming.roamAnchors.filter((point)=>distance(entity.position,point)>=3));else if(area)for(let y=area.y;y<area.y+area.height;y++)for(let x=area.x;x<area.x+area.width;x++)if(distance(entity.position,{x,y})>=3)points.push({x,y});else{const home=roaming.home??entity.position,radius=roaming.roamRadius??3;for(let y=home.y-radius;y<=home.y+radius;y++)for(let x=home.x-radius;x<=home.x+radius;x++)if(distance(home,{x,y})<=radius&&distance(entity.position,{x,y})>=3)points.push({x,y});}for(const target of shuffled(points)){if(this.isBlocked(entity,target))continue;const route=this.findRoute(entity,target);if(route?.length)return route;}return null;}
  findRoute(entity,target){const start=entity.position,queue=[start],visited=new Map([[`${start.x},${start.y}`,null]]);while(queue.length){const current=queue.shift();if(current.x===target.x&&current.y===target.y){const route=[];let cursor=current;while(cursor&&!(cursor.x===start.x&&cursor.y===start.y)){route.unshift(cursor);cursor=visited.get(`${cursor.x},${cursor.y}`);}return route;}for(const direction of DIRECTIONS){const next={x:current.x+direction.dx,y:current.y+direction.dy},key=`${next.x},${next.y}`;if(visited.has(key)||!this.inRoamArea(entity,next)||this.isBlocked(entity,next))continue;visited.set(key,current);queue.push(next);}}return null;}
  isBlocked(entity,point){return this.isCollision(point,entity.id)||this.isReserved(point,entity.id);}
  stepTowardTarget(npc,now,delay=null){const next=npc.path[0];if(!next)return false;const dx=next.x-npc.entity.position.x,dy=next.y-npc.entity.position.y;npc.direction=Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down');if(this.isBlocked(npc.entity,next)){this.beginIdle(npc,now,700);return false;}npc.nextStepAt=now+(delay??npc.entity.roaming.movementSpeed??520);npc.entity.position={...next};npc.path.shift();const frames=[0,1,2,1];npc.frame=frames[npc.walkFrame%frames.length];npc.walkFrame+=1;if(!npc.path.length&&npc.entity.roaming.completeFlag)this.gameState.set(`flags.${npc.entity.roaming.completeFlag}`,true);this.refreshFronts(npc.entity);this.persist(npc);this.onPositionChange?.();return true;}
  step(npc,now,delay=null){
    const direction=DIRECTIONS.find((item)=>item.id===npc.direction)??DIRECTIONS[0];
    const next={x:npc.entity.position.x+direction.dx,y:npc.entity.position.y+direction.dy};
    npc.nextStepAt=now+(delay??npc.entity.roaming.movementSpeed??520);
    if(!this.inRoamArea(npc.entity,next)||this.isCollision(next,npc.entity.id)||this.isReserved(next,npc.entity.id)){this.beginIdle(npc,now);return false;}
    npc.entity.position={...next};const frames=[0,1,2,1];npc.frame=frames[npc.walkFrame%frames.length];npc.walkFrame+=1;this.refreshFronts(npc.entity);this.persist(npc);this.onPositionChange?.();return true;
  }

  shouldFollow(npc,player){const follow=npc.entity.roaming.follow;if(!follow||!player||this.gameState.get(`flags.${follow.completeFlag}`))return false;return (follow.requiredFlags??[]).every((flag)=>Boolean(this.gameState.get(`flags.${flag}`)))&&distance(npc.entity.position,player)<= (follow.noticeRadius??5);}
  follow(npc,player,now){
    const gap=distance(npc.entity.position,player);
    if(gap<=1){npc.state='IDLE';npc.frame=1;npc.direction=this.faceToward(npc.entity.position,player);npc.pausedUntil=now+700;return;}
    if(now<npc.nextStepAt)return;
    npc.state='FOLLOW';
    const dx=player.x-npc.entity.position.x,dy=player.y-npc.entity.position.y;
    const preferred=Math.abs(dx)>=Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down');
    const alternate=Math.abs(dx)>=Math.abs(dy)?(dy<0?'up':'down'):(dx<0?'left':'right');
    npc.direction=preferred;if(!this.step(npc,now,npc.entity.roaming.follow.stepMs??420)){npc.direction=alternate;this.step(npc,now,npc.entity.roaming.follow.stepMs??420);}
  }

  handleRecognition(npc,player,now){
    const recognition=npc.entity.roaming?.recognition;if(!recognition||!player||this.gameState.get(`flags.${recognition.completeFlag}`))return false;
    if(!(recognition.requiredFlags??[]).every((flag)=>Boolean(this.gameState.get(`flags.${flag}`))))return false;
    const recognized=Boolean(this.gameState.get(`flags.${recognition.recognitionFlag}`));
    if(!recognized){
      if(distance(npc.entity.position,player)>(recognition.radius??6))return false;
      this.gameState.set(`flags.${recognition.recognitionFlag}`,true);this.saveManager?.save();
      this.view.showNpcRecognition?.(npc.entity,900);
    }
    if(this.gameState.get(`flags.${recognition.dialogueStartedFlag}`))return true;
    if(distance(npc.entity.position,player)<=(recognition.conversationDistance??1)){
      npc.state='IDLE';npc.frame=1;npc.path=[];npc.target=null;npc.direction=this.faceToward(npc.entity.position,player);
      this.gameState.set(`flags.${recognition.dialogueStartedFlag}`,true);this.persist(npc);this.onApproach?.(npc.entity,recognition);return true;
    }
    if(now<npc.nextStepAt)return true;
    const route=this.routeToConversation(npc.entity,player,recognition.conversationDistance??1);
    if(!route.length){
      npc.state='IDLE';npc.frame=1;npc.path=[];npc.nextStepAt=now+300;
      if((npc.failedApproaches=(npc.failedApproaches??0)+1)<4)return true;
      this.view.showMessage?.('訪客隔著人群向你喊話。');
      this.gameState.set(`flags.${recognition.dialogueStartedFlag}`,true);
      this.persist(npc);this.onApproach?.(npc.entity,recognition);return true;
    }
    npc.failedApproaches=0;
    npc.path=route;npc.state='FOLLOW';this.stepTowardTarget(npc,now,recognition.stepMs??420);return true;
  }

  routeToConversation(entity,player,conversationDistance){
    const candidates=[];
    for(let y=player.y-conversationDistance;y<=player.y+conversationDistance;y++)for(let x=player.x-conversationDistance;x<=player.x+conversationDistance;x++){
      const point={x,y};if(distance(point,player)!==conversationDistance||this.isBlocked(entity,point))continue;
      const route=this.findRoute(entity,point);if(route?.length)candidates.push(route);
    }
    return candidates.sort((a,b)=>a.length-b.length)[0]??[];
  }

  pause(id,player){const npc=this.npcs.find((item)=>item.entity.id===id);if(!npc)return;const now=Date.now();npc.state='IDLE';npc.frame=1;npc.walkFrame=0;npc.target=null;npc.path=[];npc.direction=this.faceToward(npc.entity.position,player);npc.pausedUntil=now+900;npc.nextActionAt=npc.pausedUntil+this.idleDuration(npc.entity.roaming);this.update(npc);}
  faceToward(from,to){const dx=to.x-from.x,dy=to.y-from.y;return Math.abs(dx)>=Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down');}
  refreshFronts(entity){if(!entity.interaction)return;const {x,y}=entity.position;entity.interaction.frontPositions=[{x,y:y+1,facing:'up'},{x:x-1,y,facing:'right'},{x:x+1,y,facing:'left'},{x,y:y-1,facing:'down'}];}
  update(npc){this.view.updateRoamingNpc?.(npc.entity,npc);}
  playerPosition(){return this.gameState.get(`exploration.mapPositions.${this.scene.id}`);}
  inRoamArea(entity,point){const roaming=entity.roaming,area=roaming.navigationArea??roaming.roamArea;if(area)return point.x>=area.x&&point.x<area.x+area.width&&point.y>=area.y&&point.y<area.y+area.height;return distance(point,roaming.home??entity.position)<=(roaming.roamRadius??3);}
  isReserved(point,id){return (this.scene.entities??[]).some((entity)=>entity.id!==id&&entity.position.x===point.x&&entity.position.y===point.y)||(this.scene.triggers??[]).some((trigger)=>trigger.position.x===point.x&&trigger.position.y===point.y);}
  isVisible(entity){const interaction=entity.interaction??{};return (interaction.visibleWhenAllFlags??[]).every((flag)=>this.gameState.get(`flags.${flag}`))&&(!interaction.hiddenUntilFlag||this.gameState.get(`flags.${interaction.hiddenUntilFlag}`))&&(!interaction.hiddenWhenFlag||!this.gameState.get(`flags.${interaction.hiddenWhenFlag}`));}
  isActive(entity){const roaming=entity.roaming??{};return (roaming.requiredFlags??[]).every((flag)=>Boolean(this.gameState.get(`flags.${flag}`)))&&(!roaming.completeFlag||!this.gameState.get(`flags.${roaming.completeFlag}`));}
  persist(npc){this.gameState.set(`flags.roamingNpcs.${npc.entity.id}`,{x:npc.entity.position.x,y:npc.entity.position.y,direction:npc.direction});if(npc.entity.roaming.persistSteps)this.saveManager?.save();}
  stop(){if(this.timer)clearInterval(this.timer);this.timer=null;}
}

return {RoamingNpcManager};})();
modules["js/managers/PartyFollowerManager.js"]=(()=>{
const { GAME_MODE }=modules["js/core/GameMode.js"];

const DIRECTIONS=[
  {id:'down',dx:0,dy:1},{id:'left',dx:-1,dy:0},
  {id:'right',dx:1,dy:0},{id:'up',dx:0,dy:-1}
];
const distance=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
const key=(point)=>`${point.x},${point.y}`;

class PartyFollowerManager {
  constructor({gameState,view,saveManager,isCollision,onPositionChange}){
    this.gameState=gameState;this.view=view;this.saveManager=saveManager;this.isCollision=isCollision;this.onPositionChange=onPositionChange;
    this.scene=null;this.playerPosition=null;this.followers=[];this.timer=null;
  }

  enter(scene,playerPosition){
    this.stop();this.scene=scene;this.playerPosition={...playerPosition};this.followers=[];
    this.syncFollowers({sceneEntry:true});
    if(this.followers.length){this.timer=setInterval(()=>this.tick(Date.now()),120);this.timer?.unref?.();}
  }

  setFollower(characterId,{targetDistance=2,stepMs=320}={}){
    const previous=this.record(characterId);
    this.gameState.set(`flags.partyFollowers.${characterId}`,{...previous,active:true,targetDistance,stepMs,sceneId:this.scene?.id??previous.sceneId??null});
    this.syncFollowers();this.ensureTimer();this.saveManager?.save();
  }

  clearFollower(characterId){
    const previous=this.record(characterId);
    this.gameState.set(`flags.partyFollowers.${characterId}`,{...previous,active:false});
    const follower=this.followers.find((item)=>item.entity.characterId===characterId);
    if(follower){follower.state='IDLE';follower.frame=1;this.update(follower);}
    this.followers=this.followers.filter((item)=>item.entity.characterId!==characterId);
    if(!this.followers.length)this.stop();
    this.saveManager?.save();
  }

  isFollowing(characterId){return Boolean(this.record(characterId).active);}

  recordPlayerPosition(position){
    this.playerPosition={...position};
    for(const follower of this.followers){const last=follower.trail.at(-1);if(!last||last.x!==position.x||last.y!==position.y)follower.trail.push({...position});if(follower.trail.length>96)follower.trail.splice(0,follower.trail.length-96);}
  }

  syncFollowers({sceneEntry=false}={}){
    for(const [characterId,record] of Object.entries(this.gameState.get('flags.partyFollowers')??{})){
      if(!record?.active||this.followers.some((item)=>item.entity.characterId===characterId))continue;
      const entity=(this.scene?.entities??[]).find((item)=>item.type==='npc'&&item.characterId===characterId);
      if(!entity)continue;
      const saved=this.gameState.get(`flags.partyFollowerPositions.${characterId}`);
      if(saved&&record.sceneId===this.scene.id&&this.valid(saved)&&!this.isCollision(saved,entity.id))entity.position={x:saved.x,y:saved.y};
      const follower={entity,state:'IDLE',frame:1,walkFrame:0,direction:saved?.direction??'down',nextStepAt:0,failedRoutes:0,trail:this.playerPosition?[{...this.playerPosition}]:[]};
      this.followers.push(follower);
      if(sceneEntry&&(record.sceneId!==this.scene.id||distance(entity.position,this.playerPosition)>14))this.recoverNearPlayer(follower);
      this.gameState.set(`flags.partyFollowers.${characterId}.sceneId`,this.scene.id);
      this.refreshFronts(entity);this.update(follower);
    }
  }

  ensureTimer(){if(!this.timer&&this.followers.length){this.timer=setInterval(()=>this.tick(Date.now()),120);this.timer?.unref?.();}}

  tick(now){
    this.syncFollowers();this.ensureTimer();
    if(!this.scene||this.gameState.get('mode')!==GAME_MODE.EXPLORATION||this.gameState.get('playerMovementLocked'))return;
    for(const follower of this.followers)this.followBreadcrumb(follower,now);
  }

  followBreadcrumb(follower,now){
    const record=this.record(follower.entity.characterId),gap=record.targetDistance??2;
    if(!record.active)return;
    while(follower.trail.length>gap&&this.same(follower.entity.position,follower.trail[0]))follower.trail.shift();
    while(follower.trail.length>gap&&this.isCollision(follower.trail[0],follower.entity.id))follower.trail.shift();
    if(follower.trail.length<=gap){this.idle(follower);return;}
    if(now<follower.nextStepAt)return;
    const target=follower.trail[0],route=this.findRoute(follower.entity,target);
    if(!route.length){
      follower.failedRoutes+=1;
      if(follower.failedRoutes>=8&&distance(follower.entity.position,this.playerPosition)>14)this.recoverNearPlayer(follower);
      else this.idle(follower);
      follower.nextStepAt=now+240;return;
    }
    follower.failedRoutes=0;this.step(follower,route[0],now,record.stepMs??320);
  }

  step(follower,next,now,stepMs){
    if(this.isCollision(next,follower.entity.id)){this.idle(follower);return false;}
    const dx=next.x-follower.entity.position.x,dy=next.y-follower.entity.position.y;
    follower.direction=Math.abs(dx)>=Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down');
    follower.state='FOLLOW';follower.nextStepAt=now+stepMs;follower.entity.position={...next};
    const frames=[0,1,2,1];follower.frame=frames[follower.walkFrame%frames.length];follower.walkFrame+=1;
    this.refreshFronts(follower.entity);this.persist(follower);this.update(follower);this.onPositionChange?.();return true;
  }

  findRoute(entity,target){
    const start=entity.position;if(this.same(start,target))return [];
    const queue=[start],visited=new Map([[key(start),null]]);
    while(queue.length){
      const current=queue.shift();
      for(const direction of DIRECTIONS){
        const next={x:current.x+direction.dx,y:current.y+direction.dy},nextKey=key(next);
        if(visited.has(nextKey)||!this.valid(next)||this.isCollision(next,entity.id))continue;
        visited.set(nextKey,current);
        if(this.same(next,target)){const route=[next];let cursor=current;while(cursor&&!this.same(cursor,start)){route.unshift(cursor);cursor=visited.get(key(cursor));}return route;}
        queue.push(next);
      }
    }
    return [];
  }

  recoverNearPlayer(follower){
    const candidates=DIRECTIONS.map(({dx,dy})=>({x:this.playerPosition.x-dx,y:this.playerPosition.y-dy}));
    const safe=candidates.find((point)=>this.valid(point)&&!this.isCollision(point,follower.entity.id));
    if(!safe)return false;
    follower.entity.position={...safe};follower.failedRoutes=0;this.refreshFronts(follower.entity);this.persist(follower);this.update(follower);this.onPositionChange?.();return true;
  }

  idle(follower){if(follower.state==='IDLE')return;follower.state='IDLE';follower.frame=1;follower.walkFrame=0;this.update(follower);}
  refreshFronts(entity){if(!entity.interaction)return;const {x,y}=entity.position;entity.interaction.frontPositions=[{x,y:y+1,facing:'up'},{x:x-1,y,facing:'right'},{x:x+1,y,facing:'left'},{x,y:y-1,facing:'down'}];}
  persist(follower){const {characterId}=follower.entity;this.gameState.set(`flags.partyFollowerPositions.${characterId}`,{...follower.entity.position,direction:follower.direction});this.saveManager?.save();}
  update(follower){this.view.updateRoamingNpc?.(follower.entity,follower);}
  record(characterId){return this.gameState.get(`flags.partyFollowers.${characterId}`)??{};}
  valid(point){const grid=this.scene?.grid;return Number.isInteger(point?.x)&&Number.isInteger(point?.y)&&point.x>=0&&point.y>=0&&point.x<grid.width&&point.y<grid.height;}
  same(a,b){return a?.x===b?.x&&a?.y===b?.y;}
  stop(){if(this.timer)clearInterval(this.timer);this.timer=null;}
}

return {PartyFollowerManager};})();
modules["js/core/MapAssetCache.js"]=(()=>{
const sceneAssetUrls = (scene) => {
  const urls = [scene?.mapArt?.baseImage, scene?.mapArt?.objectImage, scene?.mapArt?.playerSprite?.sheet];
  for (const entity of scene?.entities ?? []) urls.push(entity.mapSprite?.sheet,entity.image,entity.interactionIcon );
  for (const enemy of scene?.roamingEnemies ?? []) urls.push(enemy.sprite);
  return [...new Set(urls.filter(Boolean))];
};

class MapAssetCache {
  constructor({ ImageClass = globalThis.Image } = {}) {
    this.ImageClass = ImageClass;
    this.entries = new Map();
  }

  preload(url) {
    if (!url || typeof this.ImageClass !== 'function') return Promise.resolve(false);
    if (this.entries.has(url)) return this.entries.get(url);
    const promise = new Promise((resolve) => {
      const image = new this.ImageClass();
      image.decoding = 'async';
      image.onload = async () => {
        try { await image.decode?.(); } catch {}
        resolve(true);
      };
      image.onerror = () => resolve(false);
      image.src = url;
      if (image.complete && image.naturalWidth > 0) image.onload();
    });
    this.entries.set(url, promise);
    return promise;
  }

  preloadScene(scene) {
    if(scene?.id?.startsWith('ch2_'))return Promise.all([this.preload(scene.mapArt?.baseImage)]);
    return Promise.all(sceneAssetUrls(scene).map((url) => this.preload(url)));
  }

  preloadNeighbors(scene, scenes) {
    const ids = new Set((scene?.connections ?? []).map((connection) => connection.to));
    for (const trigger of scene?.triggers ?? []) {
      if (trigger.type !== 'exit') continue;
      ids.add(trigger.to);
      if (trigger.destinationWhen?.to) ids.add(trigger.destinationWhen.to);
    }
    const generation=this.generation=(this.generation||0)+1;
    if(scene.id.startsWith('ch2_')||globalThis.navigator?.connection?.saveData)return Promise.resolve([]);
    const queue=scenes.filter(s=>ids.has(s.id)&&!s.id.startsWith('ch2_')).map(s=>s.mapArt?.baseImage).filter(Boolean);
    const run=async()=>{for(const url of queue){if(generation!==this.generation)return;await this.preload(url)}};
    if(globalThis.requestIdleCallback){requestIdleCallback(run);return Promise.resolve([])}
    return run();
  }

  has(url) { return this.entries.has(url); }
}

return {MapAssetCache};})();
modules["js/managers/MapManager.js"]=(()=>{
const { GAME_MODE }=modules["js/core/GameMode.js"];
const { InteractionSystem }=modules["js/systems/InteractionSystem.js"];
const { RoamingEnemyManager }=modules["js/managers/RoamingEnemyManager.js"];
const { RoamingNpcManager }=modules["js/managers/RoamingNpcManager.js"];
const { PartyFollowerManager }=modules["js/managers/PartyFollowerManager.js"];
const { MapAssetCache }=modules["js/core/MapAssetCache.js"];

class MapManager {
  constructor({ scenes, gameState, view, saveManager, onEncounter, onPuzzle, onInteract, onExit, onEnter, onMove, onNpcApproach, assetCache = new MapAssetCache() }) {
    this.scenes = scenes; this.gameState = gameState; this.view = view; this.saveManager = saveManager; this.onEncounter=onEncounter; this.onPuzzle=onPuzzle;
    this.onInteract=onInteract;this.onExit=onExit;this.onEnter=onEnter;this.onMove=onMove;this.assetCache=assetCache;this.scene = null; this.position = { x: 0, y: 0 };
    this.roamingEnemies=new RoamingEnemyManager({gameState,view,saveManager,isCollision:(position)=>this.isCollision(position),onEncounter:(enemy)=>this.handleRoamingEncounter(enemy)});
    this.roamingNpcs=new RoamingNpcManager({gameState,view,saveManager,isCollision:(position,ignoreId)=>this.isCollision(position,ignoreId),onPositionChange:()=>this.refreshInteraction(),onApproach:onNpcApproach});
    this.partyFollowers=new PartyFollowerManager({gameState,view,saveManager,isCollision:(position,ignoreId)=>this.isCollision(position,ignoreId),onPositionChange:()=>this.refreshInteraction()});
  }
  enter(sceneId, { resetToSpawn = false, position = null, direction = null } = {}) {
    const measureStart=globalThis.performance?.now?.()??0;
    const scene = this.scenes.find((item) => item.id === sceneId && item.type === 'map');
    if (!scene) throw new Error(`找不到探索場景：${sceneId}`);
    if(scene.id==='home_map'&&!this.gameState.get('flags.albumParentPostBattleComplete')){
      const albumQuest=this.gameState.get('quests.ch1_album_path')??{};
      const phase3Recorded=(albumQuest.completedStages??[]).includes('complete_album_profile_phase')||albumQuest.stageId==='complete_album_profile_phase';
      const parentConversationPending=Boolean(this.gameState.get('flags.albumAwaitingParent')||this.gameState.get('flags.albumPhase3Complete')||this.gameState.get('flags.albumBattleComplete')||(this.gameState.get('defeatedBosses')??[]).includes('album')||phase3Recorded);
      if(parentConversationPending)this.gameState.set('flags.albumAwaitingParent',true);
    }
    this.scene = scene;
    const savedPosition = this.gameState.get(`exploration.mapPositions.${scene.id}`);
    const useTransitionPosition=this.isValidPosition(position)&&!this.isCollision(position);
    const useSavedPosition=!useTransitionPosition&&!resetToSpawn&&this.isValidPosition(savedPosition)&&!this.isCollision(savedPosition);
    this.position = useTransitionPosition ? {...position} : useSavedPosition ? savedPosition : { ...scene.spawn };
    if(useTransitionPosition&&direction)this.gameState.set('exploration.facing',direction);
    else if(!useSavedPosition&&scene.spawnFacing)this.gameState.set('exploration.facing',scene.spawnFacing);
    this.gameState.set('sceneId', scene.id);
    this.gameState.set('mode', GAME_MODE.EXPLORATION);
    this.gameState.set('playerMovementLocked', false);
    this.persistExploration();
    this.view.open(); this.view.render(scene, this.position, (to) => this.enter(to), (enemyId)=>this.onEncounter?.(enemyId), (puzzleId)=>this.onPuzzle?.(puzzleId));this.roamingEnemies.enter(scene);this.roamingNpcs.enter(scene);this.partyFollowers.enter(scene,this.position); this.view.move(this.position, this.gameState.get('exploration.facing') ?? scene.spawnFacing ?? 'down');this.refreshInteraction();this.onEnter?.(scene);
    this.assetCache.preloadNeighbors(scene,this.scenes);
    const measureEnd=globalThis.performance?.now?.()??measureStart;
    this.lastEnterMetric={sceneId:scene.id,durationMs:Number((measureEnd-measureStart).toFixed(2))};
    globalThis.performance?.measure?.(`map-enter:${scene.id}`,{start:measureStart,end:measureEnd});
  }
  move(dx, dy) {
    if (!this.scene || this.gameState.get('playerMovementLocked')) return false;
    const facing = Math.abs(dx) >= Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down');
    const grid = this.grid;
    const next = {
      x: Math.max(0, Math.min(grid.width - 1, this.position.x + dx)),
      y: Math.max(0, Math.min(grid.height - 1, this.position.y + dy))
    };
    this.gameState.set('exploration.facing', facing);
    const moved=!this.isCollision(next);
    if (moved) {this.position = next;this.partyFollowers.recordPlayerPosition(this.position);}
    this.persistExploration();
    this.view.move(this.position, facing, { blocked: this.isCollision(next) });
    if(moved&&this.roamingEnemies.checkPlayer(this.position))return true;
    if(moved&&this.activateEnterTrigger())return true;
    this.refreshInteraction();
    if(moved)this.onMove?.(this.position,this.scene);
    return moved;
  }

  activateEnterTrigger(){
    const trigger=(this.scene?.triggers??[]).find((item)=>item.activation==='enter'&&item.position.x===this.position.x&&item.position.y===this.position.y&&this.meetsCondition(item)&&!(item.once&&this.gameState.get(`flags.triggers.${item.id}`)));
    if(!trigger)return false;
    if(trigger.once)this.gameState.set(`flags.triggers.${trigger.id}`,true);
    if(trigger.type==='battle'){
      const countPath=`flags.encounterCounts.${this.scene.id}`;
      const count=this.gameState.get(countPath)??0;
      const limit=this.scene.maxRandomEncounters??2;
      if(count>=limit){this.view.showMessage?.('這個區域已經恢復平靜，暫時不會再遇到小怪。');this.saveManager.save();return true;}
      this.gameState.set(countPath,count+1);this.saveManager.save();this.onEncounter?.(trigger.enemyId);return true;
    }
    if(trigger.type==='quest'){
      const message=this.onInteract?.({...trigger,source:'trigger',interaction:{kind:'quest',message:trigger.message}});
      if(message)this.view.showMessage?.(message);
      this.saveManager.save();return true;
    }
    if(trigger.type==='event'){
      const message=this.onInteract?.({...trigger,source:'trigger',interaction:{kind:'act_event',eventId:trigger.eventId}});
      if(message)this.view.showMessage?.(message);
      this.saveManager.save();return true;
    }
    return false;
  }
  handleRoamingEncounter(enemy){
    const countPath=`flags.encounterCounts.${this.scene.id}`;
    const count=this.gameState.get(countPath)??0;
    const limit=this.scene.maxRandomEncounters??2;
    if(count>=limit){
      this.roamingEnemies.markDefeated(enemy.id);
      this.gameState.set('playerMovementLocked',false);
      this.view.showMessage?.('這個區域已經恢復平靜，暫時不會再遇到小怪。');
      return;
    }
    this.gameState.set(countPath,count+1);this.saveManager.save();
    const launch=()=>this.onEncounter?.(enemy.encounterId,{roamingEnemyId:enemy.id,enemyType:enemy.enemyType});
    if(this.view.transition)this.view.transition(launch);else launch();
  }

  northFirst(target){
    return target?.id==='neighborhood_to_ch2_community_event'&&!this.gameState.get('flags.ch2Started')&&!this.gameState.get('flags.ch2OpeningSceneActive')&&!this.gameState.get('flags.ch2TravelToEventAvailable')?'↑ 目前先往北側照片街道，再到學校。':null;
  }
  interact() {
    if (!this.scene || this.gameState.get('playerMovementLocked') || this.gameState.get('mode') !== GAME_MODE.EXPLORATION) return false;
    const target = this.refreshInteraction();
    if (!target) return false;
    if (target.source === 'entity') {
      this.roamingNpcs.pause(target.id,this.position);
      const message = this.onInteract?.(target, this.scene);
      if (message) this.view.showMessage?.(message);
    } else if (target.type === 'exit') {
      if(this.northFirst(target)){this.view.showMessage?.(this.northFirst(target));return true}
      if(this.onExit?.(target,this.scene))return true;
      const conditionMet=this.meetsCondition(target);
      if(conditionMet){const destination=this.resolveDestination(target);const options={position:destination.targetPosition??null,direction:destination.targetDirection??null};this.gameState.set('playerMovementLocked',true);if(this.view.transition)this.view.transition(()=>this.enter(destination.to,options));else this.enter(destination.to,options);}else this.view.showMessage?.(target.lockedMessage??'目前無法進入。');
    }
    else if (target.type === 'puzzle') this.onPuzzle?.(target.puzzleId);
    else if (target.type === 'boss') {
      const conditionMet = this.meetsCondition(target);
      if (conditionMet) this.onEncounter?.(target.bossId);
      else this.view.showMessage?.(target.lockedMessage ?? '無法進入。');
    }
    return true;
  }

  refreshInteraction() {
    const facing = this.gameState.get('exploration.facing') ?? 'down';
    this.view.refreshEntityVisibility?.(this.scene);
    const entities=(this.scene?.entities??[]).filter((entity)=>this.isEntityVisible(entity)&&!(entity.interaction?.kind!=='talk'&&entity.interaction?.requiredFlag&&!this.gameState.get(`flags.${entity.interaction.requiredFlag}`)));
    this.currentInteraction = this.scene ? InteractionSystem.findTarget({...this.scene,entities}, this.position, facing) : null;
    if(this.currentInteraction?.interaction?.hiddenUntilFlag&&!this.gameState.get(`flags.${this.currentInteraction.interaction.hiddenUntilFlag}`))this.currentInteraction=null;
    if(this.currentInteraction?.interaction?.hiddenWhenFlag&&this.gameState.get(`flags.${this.currentInteraction.interaction.hiddenWhenFlag}`))this.currentInteraction=null;
    if(this.currentInteraction?.interaction?.kind!=='talk'&&this.currentInteraction?.interaction?.requiredFlag&&!this.gameState.get(`flags.${this.currentInteraction.interaction.requiredFlag}`))this.currentInteraction=null;
    this.gameState.set('exploration.interactionTargetId', this.currentInteraction?.id ?? null);
    const destination=this.currentInteraction?.type==='exit'?this.resolveDestination(this.currentInteraction):null;
    const prompt = this.northFirst(this.currentInteraction) ?? this.currentInteraction?.interaction?.prompt ?? destination?.prompt ?? this.currentInteraction?.prompt ?? '';
    this.view.setInteraction?.(prompt, this.currentInteraction?.id ?? null);
    return this.currentInteraction;
  }

  get grid() { return this.scene?.grid ?? { width: 6, height: 4 }; }
  setFollower(characterId,options){this.partyFollowers.setFollower(characterId,options);}
  clearFollower(characterId){this.partyFollowers.clearFollower(characterId);}
  meetsCondition(target){const single=!target.condition||this.gameState.get(`flags.${target.condition.flag}`)===target.condition.equals;const anyFlags=target.requiredAnyFlags??[];return single&&(!anyFlags.length||anyFlags.some((flag)=>this.gameState.get(`flags.${flag}`)));}
  resolveDestination(target){
    const alternate=target.destinationWhen;
    if(target.id==='album_room_to_gallery'&&alternate&&!this.gameState.get('flags.albumParentPostBattleComplete')&&(this.gameState.get('flags.albumPhase3Complete')||this.gameState.get('flags.albumBattleComplete')||this.gameState.get('defeatedBosses')?.includes('album')))return {...target,...alternate};
    if(alternate&&this.gameState.get(`flags.${alternate.flag}`)===alternate.equals)return {...target,...alternate};
    return target;
  }
  isValidPosition(position) {
    return position && Number.isInteger(position.x) && Number.isInteger(position.y)
      && position.x >= 0 && position.y >= 0 && position.x < this.grid.width && position.y < this.grid.height;
  }
  isEntityVisible(entity){const interaction=entity.interaction??{};const all=(interaction.visibleWhenAllFlags??[]).every((flag)=>this.gameState.get(`flags.${flag}`));return all&&(!interaction.hiddenUntilFlag||this.gameState.get(`flags.${interaction.hiddenUntilFlag}`))&&(!interaction.hiddenWhenFlag||!this.gameState.get(`flags.${interaction.hiddenWhenFlag}`));}
  isCollision(position,ignoreEntityId=null) { const interactionFront=!ignoreEntityId&&(this.scene?.entities??[]).filter((entity)=>this.isEntityVisible(entity)).some((entity)=>{const fronts=entity.interaction?.frontPositions??(entity.interaction?.frontPosition?[entity.interaction.frontPosition]:[]);return fronts.some((front)=>front.x===position.x&&front.y===position.y);});if(interactionFront)return false;return (this.scene?.collisions ?? []).some((point) => point.x === position.x && point.y === position.y) || (this.scene?.collisionRects ?? []).some((rect)=>position.x>=rect.x&&position.x<rect.x+rect.width&&position.y>=rect.y&&position.y<rect.y+rect.height) || (this.scene?.entities ?? []).filter((entity)=>!entity.nonBlocking&&entity.id!==ignoreEntityId&&this.isEntityVisible(entity)).some((entity) => ['npc','object'].includes(entity.type) && entity.position.x === position.x && entity.position.y === position.y); }
  persistExploration() {
    this.gameState.set(`exploration.mapPositions.${this.scene.id}`, this.position);
    this.saveManager.save();
  }
}

return {MapManager};})();
modules["js/controllers/CameraController.js"]=(()=>{
class CameraController {
  constructor({ viewport, world }) { this.viewport = viewport; this.world = world; }

  static calculate({ viewportWidth, viewportHeight, worldWidth, worldHeight, targetX, targetY }) {
    const maxX = Math.max(0, worldWidth - viewportWidth);
    const maxY = Math.max(0, worldHeight - viewportHeight);
    return {
      x: Math.max(0, Math.min(maxX, targetX - viewportWidth / 2)),
      y: Math.max(0, Math.min(maxY, targetY - viewportHeight / 2)),
      maxX, maxY
    };
  }

  follow(position, grid) {
    if (!this.viewport || !this.world || !grid?.width || !grid?.height) return;
    const viewportWidth = this.viewport.clientWidth;
    const viewportHeight = this.viewport.clientHeight;
    const worldWidth = this.world.offsetWidth;
    const worldHeight = this.world.offsetHeight;
    const targetX = (position.x + 0.5) * worldWidth / grid.width;
    const targetY = (position.y + 0.5) * worldHeight / grid.height;
    const camera = CameraController.calculate({ viewportWidth, viewportHeight, worldWidth, worldHeight, targetX, targetY });
    this.world.style.setProperty('--camera-x', `${-camera.x}px`);
    this.world.style.setProperty('--camera-y', `${-camera.y}px`);
    this.viewport.dataset.cameraActive = String(camera.maxX > 0 || camera.maxY > 0);
  }
}

return {CameraController};})();
modules["js/config/DebugConfig.js"]=(()=>{
const DEBUG_MAP = false;

return {DEBUG_MAP};})();
modules["js/views/MapView.js"]=(()=>{
const { CameraController }=modules["js/controllers/CameraController.js"];
const { DEBUG_MAP }=modules["js/config/DebugConfig.js"];

function syncImageLayer(layer, source) {
  if (!layer) return;
  const url = source?.trim() || null;
  layer.hidden = !url;
  if (layer.getAttribute('src') === url) return;
  if (url) layer.src = url;
  else layer.removeAttribute('src');
}

class MapView {
  constructor(root, gameState = null) {
    this.root = root;
    this.gameState = gameState;
    this.screen = root.querySelector('#map-screen');
    this.grid = root.querySelector('#map-grid');
    this.viewport = root.querySelector('#map-viewport');
    this.camera = new CameraController({ viewport: this.viewport, world: this.grid });
    this.title = root.querySelector('#map-title');
    this.description = root.querySelector('#map-description');
    this.exits = root.querySelector('#map-exits');
    this.player = root.querySelector('#map-player');
    this.groundLayer = root.querySelector('#map-ground-layer');
    this.objectLayer = root.querySelector('#map-object-layer');
    this.collisionLayer = root.querySelector('#map-collision-layer');
    this.entityLayer = root.querySelector('#map-entity-layer');
    this.debugLayer = root.querySelector('#map-debug-layer');
    this.debugInfo = root.querySelector('#map-debug-info');
    this.interactionPrompt = root.querySelector('#map-interaction-prompt');
    this.touchInteract = root.querySelector('#touch-interact');
    this.message = root.querySelector('#map-message');
    this.onResize = () => this.lastPosition && this.camera.follow(this.lastPosition, this.lastGrid);
    window.addEventListener('resize', this.onResize);
  }
  open() { this.root.querySelector('#title-screen').hidden = true; this.root.querySelector('#dialogue-scene').hidden = true; this.screen.hidden = false; }
  transition(run){
    this.screen.classList.add('is-transitioning');
    window.requestAnimationFrame(()=>{
      run();
      window.requestAnimationFrame(()=>this.screen.classList.remove('is-transitioning'));
    });
  }
  render(scene, position, onExit, onEncounter, onPuzzle) {
    this.scene=scene;
    this.screen.classList.remove('is-null-forming','has-null-revealed','is-null-encounter');
    this.screen.dataset.theme = scene.theme;
    this.screen.dataset.debugMap = String(DEBUG_MAP);
    this.grid.style.setProperty('--map-columns', scene.grid?.width ?? 6);
    this.grid.style.setProperty('--map-rows', scene.grid?.height ?? 4);
    const mapArt=scene.mapArt??null;
    this.grid.style.setProperty('--map-world-width', `${(scene.grid?.width ?? 6) * (mapArt?.tileSize ?? 48)}px`);
    this.playerSprite=mapArt?.playerSprite??null;this.playerStep=0;this.lastPlayerPosition=null;
    this.player.classList.toggle('has-map-sprite',Boolean(this.playerSprite));
    const logicalWidth=mapArt?.logicalSize?.width??scene.grid?.width??6;
    const logicalHeight=mapArt?.logicalSize?.height??scene.grid?.height??4;
    this.grid.style.setProperty('--map-aspect',`${logicalWidth} / ${logicalHeight}`);
    this.grid.dataset.mapArt=String(Boolean(mapArt?.baseImage));
    this.grid.dataset.gridVisible=String(mapArt?.gridVisible!==false);
    this.grid.setAttribute('aria-label',`${scene.displayName}，${scene.grid?.width??6} 乘 ${scene.grid?.height??4} 格探索地圖`);
    syncImageLayer(this.groundLayer, mapArt?.baseImage);
    syncImageLayer(this.objectLayer, mapArt?.objectImage);
    this.title.textContent = scene.displayName;
    this.description.textContent = scene.description;
    this.player.style.setProperty('--player-x', position.x);
    this.player.style.setProperty('--player-y', position.y);
    this.collisionLayer?.replaceChildren(...(scene.collisions ?? []).map((point) => {
      const tile = document.createElement('span');
      tile.className = 'map-collision';
      tile.style.setProperty('--tile-x', point.x);
      tile.style.setProperty('--tile-y', point.y);
      tile.setAttribute('aria-hidden', 'true');
      return tile;
    }));
    this.entityLayer?.replaceChildren(this.createFragmentConnections(scene),...(scene.entities ?? []).filter((entity)=>this.isEntityVisible(entity)).map((entity) => this.createEntitySprite(entity)));
    this.entityVisibilityKey=this.visibleEntityKey(scene);
    this.renderDebug(scene);
    this.lastGrid=scene.grid;this.showMessage('');
    const buttons=scene.connections.map((connection) => {
      const button = document.createElement('button');
      button.type = 'button'; button.textContent = connection.direction;
      button.title = connection.label;
      button.addEventListener('click', () => onExit(connection.to));
      return button;
    });
    if(scene.puzzleId){ const puzzle=document.createElement('button'); puzzle.type='button'; puzzle.textContent='進行照片檢查'; puzzle.className='puzzle-button'; puzzle.addEventListener('click',()=>onPuzzle(scene.puzzleId)); buttons.unshift(puzzle); }
    this.exits.replaceChildren(...buttons);
  }
  isEntityVisible(entity){if(entity.interaction?.kind==='memory'&&!this.gameState?.get('flags.memoryInvestigationUnlocked'))return false;const interaction=entity.interaction??{};const all=(interaction.visibleWhenAllFlags??[]).every((flag)=>this.gameState?.get(`flags.${flag}`));return all&&(!interaction.hiddenUntilFlag||this.gameState?.get(`flags.${interaction.hiddenUntilFlag}`))&&(!interaction.hiddenWhenFlag||!this.gameState?.get(`flags.${interaction.hiddenWhenFlag}`));}
  showPublicPhoto(){return this.gameState?.get('flags.groupPhotoExposed')&&!this.gameState?.get('flags.postDeleted');}
  visibleEntityKey(scene=this.scene){return (scene?.id==='ch2_community_event'&&this.showPublicPhoto()?'photo:':'')+(scene?.entities??[]).filter((entity)=>this.isEntityVisible(entity)).map((entity)=>entity.id).join('|');}
  refreshEntityVisibility(scene=this.scene){
    if(!scene||this.visibleEntityKey(scene)===this.entityVisibilityKey)return false;
    this.entityLayer?.querySelectorAll(':scope > .map-entity').forEach((node)=>node.remove());
    const sprites=(scene.entities??[]).filter((entity)=>this.isEntityVisible(entity)).map((entity)=>this.createEntitySprite(entity));
    this.entityLayer?.prepend(...sprites);this.entityVisibilityKey=this.visibleEntityKey(scene);return true;
  }
  createEntitySprite(entity){
      const sprite = document.createElement('span');
      sprite.className = `map-entity map-entity--${entity.type}`;
      if(entity.interaction?.kind)sprite.classList.add(`map-entity--interaction-${entity.interaction.kind}`);
      if(entity.fragmentType)sprite.classList.add(`map-fragment--${entity.fragmentType.toLowerCase()}`);
      if(entity.id==='ch2_final_convergence')sprite.classList.add('map-final-convergence');
      if(entity.presentationClass)sprite.classList.add(`map-entity--${entity.presentationClass}`);
      if(entity.convergenceReady)sprite.classList.add('is-ready');
      sprite.dataset.entityId = entity.id;
      if(entity.viewed)sprite.dataset.viewed='true';
      const iconWorldAnchor=entity.visualBounds&&entity.iconAnchor?{
        x:entity.visualBounds.x+entity.visualBounds.width*entity.iconAnchor.x,
        y:entity.visualBounds.y+entity.visualBounds.height*entity.iconAnchor.y
      }:null;
      sprite.style.setProperty('--entity-x', iconWorldAnchor?iconWorldAnchor.x-.5:entity.position.x);
      sprite.style.setProperty('--entity-y', iconWorldAnchor?iconWorldAnchor.y-.5:entity.position.y);
      const label = entity.displayLabel??(entity.characterId ? entity.characterId.replaceAll('_', ' ').toUpperCase() : '物件');
      if(entity.mapSprite){
        const {sheet,sheetSize,frame,display,animation}=entity.mapSprite;
        if(animation){
          sprite.classList.add('map-entity--sprite','map-entity--animated-sprite');
          sprite.style.width=`${display?.width??animation.frameWidth}px`;
          sprite.style.height=`${display?.height??animation.frameHeight}px`;
          sprite.style.backgroundImage=`url("${sheet}")`;
          sprite.dataset.direction=animation.defaultDirection??'down';sprite.dataset.state='IDLE';
          this.applyAnimatedNpcFrame(sprite,entity.mapSprite,{direction:animation.defaultDirection??'down',state:'IDLE',frame:animation.idleColumn??1});
        }else{
        const scale=(display?.width??frame.width)/frame.width;
        sprite.classList.add('map-entity--sprite');
        sprite.style.width=`${display?.width??frame.width}px`;
        sprite.style.height=`${display?.height??Math.round(frame.height*scale)}px`;
        sprite.style.backgroundImage=`url("${sheet}")`;
        sprite.style.backgroundSize=`${sheetSize.width*scale}px ${sheetSize.height*scale}px`;
        sprite.style.backgroundPosition=`-${frame.x*scale}px -${frame.y*scale}px`;
        }
      }else if(entity.image){
        sprite.classList.add('map-entity--image');
        sprite.style.backgroundImage=`url("${entity.image}")`;
      }else if(!entity.presentationClass)sprite.textContent = label;
      if(entity.id==='ch2_public_screen'&&this.showPublicPhoto()){
        const preview=document.createElement('img');preview.className='event-public-photo';
        preview.src='assets/images/ch2/echo/ch2_group_photo_01.png';preview.alt='公開放映團體照';sprite.append(preview);
      }
      const friendlyCharacters=['parent','kai','rin','mio','photo_kid','photo_keeper'];
      if(entity.type==='npc'&&friendlyCharacters.includes(entity.characterId)){
        const nameTag=document.createElement('span');nameTag.className='map-friendly-label';nameTag.textContent=label;sprite.append(nameTag);
      }
      if(entity.interactionIcon){sprite.classList.add('map-entity--has-interaction-icon');if(iconWorldAnchor)sprite.classList.add('map-entity--world-icon-anchor');sprite.style.setProperty('--interaction-icon-offset-x',`${entity.interactionIconOffset?.x??0}px`);sprite.style.setProperty('--interaction-icon-offset-y',`${entity.interactionIconOffset?.y??8}px`);const icon=document.createElement('img');icon.className='map-interaction-icon';icon.src=entity.interactionIcon;icon.alt='可互動';sprite.append(icon);}
      sprite.setAttribute('aria-label', entity.type==='npc'?`${label} 地圖角色`:`${label} 可互動物件`);
      return sprite;
  }
  createFragmentConnections(scene){
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.classList.add('map-fragment-connections');svg.setAttribute('viewBox',`0 0 ${scene.grid?.width??1} ${scene.grid?.height??1}`);svg.setAttribute('aria-hidden','true');
    const byId=new Map((scene.fragmentNodes??[]).map((node)=>[node.id,node]));
    for(const edge of scene.fragmentConnections??[]){const from=byId.get(edge.from),to=byId.get(edge.to);if(!from||!to)continue;const line=document.createElementNS('http://www.w3.org/2000/svg','line');line.setAttribute('x1',from.position.x+.5);line.setAttribute('y1',from.position.y+.5);line.setAttribute('x2',to.position.x+.5);line.setAttribute('y2',to.position.y+.5);svg.append(line);}
    return svg;
  }
  beginNullFormation(){
    this.screen.classList.add('is-null-forming','is-null-encounter');
    this.entityLayer?.querySelectorAll('.map-entity--interaction-ch2_final_fragment[data-viewed="true"]').forEach((node)=>node.classList.add('is-null-reacting'));
    const svg=this.entityLayer?.querySelector('.map-fragment-connections');svg?.classList.add('is-null-reacting');
    // Temporary light flow from actual viewed nodes, not additional semantic connections.
    for(const node of this.scene.fragmentNodes??[]){if(!node.viewed)continue;const ray=document.createElementNS('http://www.w3.org/2000/svg','line');ray.classList.add('null-formation-ray');ray.setAttribute('x1',node.position.x+.5);ray.setAttribute('y1',node.position.y+.5);ray.setAttribute('x2',9.5);ray.setAttribute('y2',2.5);svg?.append(ray);}
    this.entityLayer?.querySelector('.map-final-convergence')?.classList.add('is-null-reacting');
  }
  revealNull(){this.screen.classList.add('has-null-revealed','is-null-encounter');this.entityLayer?.querySelector('[data-entity-id="ch2_final_null"]')?.classList.add('is-revealed');}
  finishNullFormation(){this.screen.classList.remove('is-null-forming');this.entityLayer?.querySelectorAll('.null-formation-ray').forEach((node)=>node.remove());this.entityLayer?.querySelectorAll('.is-null-reacting').forEach((node)=>node.classList.remove('is-null-reacting'));this.revealNull();}
  updateRoamingNpc(entity,npc){
    const sprite=this.entityLayer?.querySelector(`.map-entity[data-entity-id="${entity.id}"]`);if(!sprite)return;
    sprite.style.setProperty('--entity-x',entity.position.x);sprite.style.setProperty('--entity-y',entity.position.y);
    const animation=entity.mapSprite?.animation;if(!animation)return;
    this.applyAnimatedNpcFrame(sprite,entity.mapSprite,npc);
    sprite.dataset.direction=npc.direction;sprite.dataset.state=npc.state;
  }
  showNpcRecognition(entity,duration=900){
    const sprite=this.entityLayer?.querySelector(`.map-entity[data-entity-id="${entity.id}"]`);if(!sprite)return;
    sprite.querySelector('.map-npc-recognition-emote')?.remove();
    const emote=document.createElement('span');emote.className='map-npc-recognition-emote';emote.textContent='!';emote.setAttribute('aria-label','注意到玩家');sprite.append(emote);
    setTimeout(()=>emote.remove(),duration);
  }
  applyAnimatedNpcFrame(sprite,mapSprite,npc){
    const animation=mapSprite.animation,rows=animation.directionRows??{down:0,left:1,right:2,up:3};
    const column=npc.state==='IDLE'?(animation.idleColumn??1):(npc.frame??0),row=rows[npc.direction]??0;
    const frameWidth=animation.frameWidth,frameHeight=animation.frameHeight;
    const originX=animation.frameOrigin?.x??0,originY=animation.frameOrigin?.y??0;
    const scaleX=(mapSprite.display?.width??frameWidth)/frameWidth;
    const scaleY=(mapSprite.display?.height??frameHeight)/frameHeight;
    sprite.style.backgroundSize=`${mapSprite.sheetSize.width*scaleX}px ${mapSprite.sheetSize.height*scaleY}px`;
    sprite.style.backgroundPosition=`-${(originX+column*frameWidth)*scaleX}px -${(originY+row*frameHeight)*scaleY}px`;
  }
  locator49(p){
    const m=this.scene,b=this.root.querySelector('#mini49');
    if(!b?.querySelector||!m?.grid)return;
    const get=k=>this.gameState?.get(k),flag=k=>get('flags.'+k);
    const step=get('quests.ch2_explore_event.stageId')||'';
    const goal={
     home_map:flag('albumAwaitingParent')?'home_parent':'neighborhood',
     neighborhood:flag('ch2TravelToEventAvailable')?'ch2_community_event':'photo_street',
     photo_street:'school_front',school_front:'school_interior',
     school_interior:flag('talkedTo.kai')?'memory_gallery':'school_kai',
     memory_gallery:flag('albumRoomUnlocked')?'album_room':!flag('memoryInvestigationUnlocked')||flag('memoryGalleryInvestigated')?'gallery_keeper':null,
     album_room:flag('albumAwaitingParent')?'memory_gallery':'album_phase1_event',
     ch2_community_event:step==='go_photo_spot'?'ch2_photo_spot':step==='prepare_to_leave'?'neighborhood':/kai/.test(step)?'ch2_kai':/mio|explore_event_area/.test(step)?'ch2_mio':null,
     ch2_photo_spot:'ch2_photo_spot_mio',
     ch3_school:get('activeFlow.ch3.stage')==='find'?'ch3_rin':'ch3_mio',
     ch4_school:!get('activeFlow.ch4.simPaused')&&get('activeFlow.ch4.stage')==='walk'?'ch4_track':'ch4_rin'
    }[m.id];
    const entities=(m.entities||[]).filter(e=>this.isEntityVisible(e));
    const goalNode=[...entities,...(m.triggers||[])].find(e=>goal&&(e.id===goal||e.to===goal));
    const t=goalNode?.position,dx=t?t.x-p.x:0,dy=t?t.y-p.y:0;
    const sx=110/m.grid.width,sy=80/m.grid.height;
    const dot=(v,color,size)=>'<circle cx="'+(5+(v.x+.5)*sx)+'" cy="'+(5+(v.y+.5)*sy)+'" r="'+size+'" fill="'+color+'"/>';
    const walls=[...(m.collisionRects||[]),...(m.collisions||[])].map(v=>'<rect x="'+(5+v.x*sx)+'" y="'+(5+v.y*sy)+'" width="'+((v.width||1)*sx)+'" height="'+((v.height||1)*sy)+'" fill="#395775"/>').join('');
    b.querySelector('svg').innerHTML=walls+entities.map(e=>dot(e.position,'#d9e9ff',1.8)).join('')+(t?dot(t,'#ffcb48',5):'')+dot(p,'#19ffe1',3);
    b.querySelector('small').textContent=t?'黃點 '+(dx>0?'→':dx<0?'←':'')+(dy>0?'↓':dy<0?'↑':'')+' '+(Math.abs(dx)+Math.abs(dy))+' 格':'綠點是你';
    b.title='綠點是你，白點為人物與物件，黃點是目標，距離不含繞路';
  }
  move(position, facing = 'down', {blocked=false}={}) {
    this.player.style.setProperty('--player-x', position.x);
    this.player.style.setProperty('--player-y', position.y);
    this.player.dataset.facing = facing;
    const moved=this.lastPlayerPosition&&(this.lastPlayerPosition.x!==position.x||this.lastPlayerPosition.y!==position.y);
    if(this.playerSprite){const frames=this.playerSprite.directions?.[facing]??this.playerSprite.directions?.down??[];if(moved&&!blocked&&frames.length)this.playerStep=(this.playerStep+1)%frames.length;const frame=frames[this.playerStep%Math.max(frames.length,1)];if(frame)this.applyPlayerFrame(frame);}
    this.locator49(position);this.lastPlayerPosition={...position};this.lastPosition={...position};this.camera.follow(position,this.lastGrid);
    this.root.querySelector('#map-position').textContent = `位置：${position.x + 1}，${position.y + 1}`;
    if(DEBUG_MAP&&this.debugInfo)this.debugInfo.textContent=`Map: ${this.sceneId} · Tile: ${position.x}, ${position.y}`;
  }
  renderRoamingEnemies(enemies){
    this.entityLayer?.querySelectorAll('.map-roaming-enemy').forEach((node)=>node.remove());
    this.debugLayer?.querySelectorAll('.map-roam-debug').forEach((node)=>node.remove());
    for(const enemy of enemies){
      const sprite=document.createElement('span');sprite.className='map-roaming-enemy';sprite.dataset.enemyId=enemy.id;sprite.setAttribute('aria-label',`${enemy.enemyType} 地圖敵人`);
      const label=document.createElement('span');label.className='map-roaming-enemy-label';label.textContent=enemy.enemyType;sprite.append(label);this.entityLayer?.append(sprite);this.updateRoamingEnemy(enemy);
      if(enemy.roamArea&&this.debugLayer){const area=document.createElement('span');area.className='map-roam-debug map-roam-debug-area';area.style.setProperty('--roam-x',enemy.roamArea.x);area.style.setProperty('--roam-y',enemy.roamArea.y);area.style.setProperty('--roam-width',enemy.roamArea.width);area.style.setProperty('--roam-height',enemy.roamArea.height);area.textContent=`${enemy.id} ROAM`;this.debugLayer.append(area);const spawn=document.createElement('span');spawn.className='map-roam-debug map-roam-debug-spawn';spawn.style.setProperty('--tile-x',enemy.spawnX);spawn.style.setProperty('--tile-y',enemy.spawnY);spawn.textContent='S';this.debugLayer.append(spawn);}
    }
  }
  updateRoamingEnemy(enemy){
    const sprite=this.entityLayer?.querySelector(`.map-roaming-enemy[data-enemy-id="${enemy.id}"]`);if(!sprite)return;
    const rows={down:0,left:1,right:2,up:3};const column=enemy.state==='WALK'?(enemy.frame??0):1;
    sprite.style.setProperty('--enemy-x',enemy.x);sprite.style.setProperty('--enemy-y',enemy.y);sprite.style.setProperty('--enemy-frame-x',String(column));sprite.style.setProperty('--enemy-frame-y',String(rows[enemy.direction]??0));sprite.style.backgroundImage=`url("${enemy.sprite}")`;sprite.dataset.state=enemy.state;
  }
  removeRoamingEnemy(id){this.entityLayer?.querySelector(`.map-roaming-enemy[data-enemy-id="${id}"]`)?.remove();}
  renderDebug(scene){this.sceneId=scene.id;if(!this.debugLayer||!this.debugInfo)return;this.debugInfo.hidden=!DEBUG_MAP;if(!DEBUG_MAP){this.debugLayer.replaceChildren();return;}const tiles=[];const add=(className,x,y,label)=>{const tile=document.createElement('span');tile.className=`map-debug-tile ${className}`;tile.style.setProperty('--tile-x',x);tile.style.setProperty('--tile-y',y);tile.textContent=label;tiles.push(tile);};for(const rect of scene.collisionRects??[])for(let y=rect.y;y<rect.y+rect.height;y++)for(let x=rect.x;x<rect.x+rect.width;x++)add('map-debug-collision',x,y,'C');for(const entity of scene.entities??[]){if(entity.type==='npc'){const radius=entity.interactionRadius??1;for(let y=entity.position.y-radius;y<=entity.position.y+radius;y++)for(let x=entity.position.x-radius;x<=entity.position.x+radius;x++)if(Math.abs(x-entity.position.x)+Math.abs(y-entity.position.y)<=radius)add('map-debug-interaction',x,y,'I');}}for(const trigger of scene.triggers??[])add(trigger.type==='exit'?'map-debug-transition':'map-debug-event',trigger.position.x,trigger.position.y,trigger.type==='exit'?'T':'E');this.debugLayer.replaceChildren(...tiles);}
  applyPlayerFrame(frame){const sprite=this.playerSprite;const scale=(sprite.display?.width??sprite.frameSize.width)/sprite.frameSize.width;this.player.style.width=`${sprite.display?.width??sprite.frameSize.width}px`;this.player.style.height=`${sprite.display?.height??Math.round(sprite.frameSize.height*scale)}px`;this.player.style.backgroundImage=`url("${sprite.sheet}")`;this.player.style.backgroundSize=`${sprite.sheetSize.width*scale}px ${sprite.sheetSize.height*scale}px`;this.player.style.backgroundPosition=`-${frame.x*scale}px -${frame.y*scale}px`;}
  setInteraction(prompt, targetId) {
    const touchCapable=this.root.dataset.touchCapable==='true';
    const touchLabel=this.getTouchLabel(prompt);
    const visiblePrompt=touchCapable?String(prompt).replace(/\[?E\]?\s*/gi,'').replace(/按\s*互動/,'').replace(/按\s*/,'').trim():prompt;
    this.interactionPrompt.textContent = visiblePrompt;
    this.interactionPrompt.hidden = !prompt;
    this.interactionPrompt.dataset.targetId = targetId ?? '';
    const marker=this.root?.querySelector?.('#target48');
    if(marker&&this.scene){
      const s=this.scene;
      const target=[...(s.entities||[]),...(s.triggers||[])].find(e=>e.id===targetId);
      const north=s.id==='neighborhood'&&!this.gameState?.get('flags.ch2Started')&&!this.gameState?.get('flags.ch2TravelToEventAvailable');
      const point=north&&(!target||target.id==='neighborhood_to_ch2_community_event')?s.triggers.find(t=>t.id==='neighborhood_to_photo_street')?.position:target?.position;
      marker.hidden=!point;
      if(point){
        const px=Number(this.player?.style?.getPropertyValue?.('--player-x'));
        const py=Number(this.player?.style?.getPropertyValue?.('--player-y'));
        const overPlayer=point.x===px&&point.y>=py&&point.y<=py+1;
        const shift=overPlayer?(point.x<s.grid.width/2?1:-1):0;
        marker.style.left=(point.x+.5+shift)*100/s.grid.width+'%';
        marker.style.top=Math.max(0,point.y-1)*100/s.grid.height+'%';
        marker.textContent=north&&point.y===0?'↑ 照片街道':touchCapable?'互動':'E';
      }
    }
    if(this.touchInteract){
      this.touchInteract.textContent=touchLabel;
      this.touchInteract.setAttribute('aria-label',touchLabel);
      this.touchInteract.dataset.targetId=targetId??'';
      this.touchInteract.hidden=!prompt||!touchCapable;
    }
  }
  getTouchLabel(prompt=''){
    const text=String(prompt);
    if(/交談|對話/.test(text))return '對話';
    if(/布告欄|公布欄|查看|調查/.test(text))return '查看';
    if(/照片|檢查/.test(text))return '檢查';
    if(/進入|出口|離開|門/.test(text))return '進入';
    return '互動';
  }
  showMessage(message) { this.message.textContent = message; this.message.hidden = !message; }
}

return {MapView};})();
modules["js/systems/BattleFormula.js"]=(()=>{
class BattleFormula {
  static damage({ baseDamage, emotionMultiplier = 1, defenseMultiplier = 1, statusMultiplier = 1 }) {
    return Math.max(0, Math.round(baseDamage * emotionMultiplier * defenseMultiplier * statusMultiplier));
  }
}

return {BattleFormula};})();
modules["js/systems/EmotionSystem.js"]=(()=>{
const EMOTIONS = Object.freeze({
  IMPULSE:{id:'IMPULSE',displayName:'衝動'}, RESTRAINT:{id:'RESTRAINT',displayName:'克制'}, AWARENESS:{id:'AWARENESS',displayName:'覺察'}
});
const ADVANTAGE={IMPULSE:'RESTRAINT',RESTRAINT:'AWARENESS',AWARENESS:'IMPULSE'};
class EmotionSystem {
  static multiplier(attacker, defender){ if(attacker===defender)return 1; return ADVANTAGE[attacker]===defender?1.25:.8; }
  static label(id){ return EMOTIONS[id]?.displayName ?? '未知'; }
  static next(id){ const order=['AWARENESS','RESTRAINT','IMPULSE']; return order[(order.indexOf(id)+1)%order.length]; }
}

return {EMOTIONS,EmotionSystem};})();
modules["js/systems/StatusSystem.js"]=(()=>{
const STATUS_DEFINITIONS=Object.freeze({
  EXPOSED:{displayName:'曝光',duration:3,stackable:false,effects:{incomingMultiplier:1.2}},
  TRACKED:{displayName:'被追蹤',duration:3,stackable:false,effects:{incomingMultiplier:1.1}},
  OVERWHELMED:{displayName:'不堪負荷',duration:2,stackable:false,effects:{outgoingMultiplier:.75}},
  CONFUSED:{displayName:'混亂',duration:2,stackable:false,effects:{outgoingMultiplier:.8}},
  PROTECTED:{displayName:'受保護',duration:2,stackable:false,effects:{incomingMultiplier:.75}},
  REFLECTING:{displayName:'反思中',duration:2,stackable:false,effects:{outgoingMultiplier:1.1}},
  PRESSURED:{displayName:'受壓迫',duration:2,stackable:true,effects:{outgoingMultiplier:.9}},
  DEFINED:{displayName:'被定義',duration:3,stackable:false,effects:{incomingMultiplier:1.25}}
});
class StatusSystem {
  static add(statuses,id){ const definition=STATUS_DEFINITIONS[id]; if(!definition)throw new Error(`未知狀態：${id}`); const existing=statuses.find((s)=>s.id===id); if(existing){existing.duration=definition.duration;if(definition.stackable)existing.stacks+=1;return statuses;} statuses.push({id,duration:definition.duration,stacks:1}); return statuses; }
  static tick(statuses){ return statuses.map((s)=>({...s,duration:s.duration-1})).filter((s)=>s.duration>0); }
  static multiplier(statuses,key){ return statuses.reduce((total,status)=>total*(STATUS_DEFINITIONS[status.id]?.effects[key]??1),1); }
  static describe(statuses){ return statuses.map((s)=>`${STATUS_DEFINITIONS[s.id]?.displayName}（${s.duration}）`); }
}

return {STATUS_DEFINITIONS,StatusSystem};})();
modules["js/managers/BattleManager.js"]=(()=>{
const { BattleFormula }=modules["js/systems/BattleFormula.js"];
const { EmotionSystem }=modules["js/systems/EmotionSystem.js"];
const { STATUS_DEFINITIONS, StatusSystem }=modules["js/systems/StatusSystem.js"];

const BATTLE_PHASE = Object.freeze({ START:'BATTLE_START', PLAYER:'PLAYER_TURN', PLAYER_RESOLVE:'PLAYER_ACTION_RESOLVE', ENEMY:'ENEMY_TURN', ENEMY_RESOLVE:'ENEMY_ACTION_RESOLVE', STATUS:'STATUS_RESOLVE', CHECK:'CHECK_END', VICTORY:'VICTORY', DEFEAT:'DEFEAT' });
const LABELS={BATTLE_START:'戰鬥開始',PLAYER_TURN:'玩家回合',PLAYER_ACTION_RESOLVE:'結算玩家行動',ENEMY_TURN:'敵方回合',ENEMY_ACTION_RESOLVE:'結算敵方行動',STATUS_RESOLVE:'狀態結算',CHECK_END:'確認勝敗',VICTORY:'勝利',DEFEAT:'敗北',SPECIAL_VICTORY:'特殊勝利',PHASE_COMPLETE:'第一階段完成'};

class BattleManager {
  constructor({ gameState, enemies, bosses=[], view, saveManager, onStart, onExit }) { this.gameState=gameState; this.enemies=enemies; this.bosses=bosses; this.view=view; this.saveManager=saveManager; this.onStart=onStart; this.onExit=onExit;this.context={}; }
  start(enemyId,context={}) {
    const source=this.enemies.find((enemy)=>enemy.id===enemyId); if(!source) throw new Error(`找不到敵人：${enemyId}`);
    this.context=context;this.onStart?.(this.context,source);
    const player=this.gameState.get('player');
    this.battle={ phase:BATTLE_PHASE.START, round:1, player:{...player,emotion:this.gameState.get('emotion'),statuses:[]}, enemy:{...source,emotion:source.emotion??'AWARENESS',hp:source.maxHp,statuses:[]}, clue:'', ended:false };
    this.view.resetResult(); this.view.open(); this.view.addLog(`${source.displayName} 出現了。`); this.transition(BATTLE_PHASE.PLAYER);this.persistBattle();
  }
  startBoss(bossId,context={}){const source=this.bosses.find((boss)=>boss.id===bossId);if(!source)throw new Error(`找不到 Boss：${bossId}`);this.context=context;this.onStart?.(this.context,source);const player=this.gameState.get('player');const phaseLimit=context.phaseLimit??null;const phaseIndex=source.phases.findIndex((phase)=>phase.id===phaseLimit);const startResistance=phaseIndex>0?source.phases[phaseIndex-1].minResistance-1:source.maxResistance;this.battle={phase:BATTLE_PHASE.START,round:1,player:{...player,emotion:this.gameState.get('emotion'),statuses:[]},enemy:{...source,maxHp:source.maxResistance,hp:startResistance,statuses:[]},isBoss:true,phaseLimit,bossPhase:null,observeCount:0,communicateCount:0,askFirstUnlocked:false,clue:'',ended:false};this.updateBossPhase(true);this.view.resetResult();this.view.open();this.view.addLog(phaseLimit?`ALBUM 展開「${this.battle.bossPhase.displayName}」屏障。`:'ALBUM 守著所有被分享的照片。');this.transition(BATTLE_PHASE.PLAYER);this.persistBattle();}
  restore(snapshot){const source=snapshot.isBoss?this.bosses.find((item)=>item.id===snapshot.enemyId):this.enemies.find((item)=>item.id===snapshot.enemyId);if(!source)throw new Error(`無法還原戰鬥：${snapshot.enemyId}`);this.context=snapshot.context??{};this.onStart?.(this.context,source);this.battle={phase:BATTLE_PHASE.PLAYER,round:snapshot.round,player:{...this.gameState.get('player'),...snapshot.player,statuses:snapshot.player.statuses??[]},enemy:{...source,maxHp:snapshot.isBoss?source.maxResistance:source.maxHp,hp:snapshot.enemyHp,statuses:[]},isBoss:snapshot.isBoss,phaseLimit:snapshot.phaseLimit??snapshot.context?.phaseLimit??null,observeCount:snapshot.observeCount??0,communicateCount:snapshot.communicateCount??0,askFirstUnlocked:snapshot.askFirstUnlocked??false,tactics:snapshot.tactics??{},clue:snapshot.clue??'',ended:false,bossPhase:null};if(snapshot.isBoss)this.updateBossPhase(true);this.view.resetResult();this.view.open();this.view.addLog(`已還原第 ${snapshot.round} 回合的戰鬥。`);this.transition(BATTLE_PHASE.PLAYER);}
  persistBattle(){if(!this.battle||this.battle.ended)return;this.gameState.set('flags.activeBattle',{enemyId:this.battle.enemy.id,isBoss:Boolean(this.battle.isBoss),phaseLimit:this.battle.phaseLimit??null,round:this.battle.round,enemyHp:this.battle.enemy.hp,player:{hp:this.battle.player.hp,sp:this.battle.player.sp,emotion:this.battle.player.emotion,statuses:this.battle.player.statuses},observeCount:this.battle.observeCount??0,communicateCount:this.battle.communicateCount??0,askFirstUnlocked:this.battle.askFirstUnlocked??false,tactics:this.battle.tactics??{},clue:this.battle.clue,context:this.context});this.saveManager.save();}
  clearBattleCheckpoint(){this.gameState.set('flags.activeBattle',null);}
  updateBossPhase(initial=false){if(!this.battle.isBoss)return;const next=this.battle.enemy.phases.find((phase)=>this.battle.enemy.hp>=phase.minResistance)??this.battle.enemy.phases.at(-1);if(this.battle.bossPhase?.id!==next.id){this.battle.bossPhase=next;Object.assign(this.battle.enemy,{intent:next.intent,actionName:next.actionName,attack:next.attack,inflictedStatus:next.inflictedStatus});if(!initial)this.view.addLog(`ALBUM 進入「${next.displayName}」階段，戰鬥狀態保持不變。`);}}
  transition(phase) { this.battle.phase=phase; this.render(); }
  strategy(){
    const b=this.battle,t=b.tactics??{},id=b.phaseLimit||b.enemy.id;
    const photos=this.gameState.get('puzzleProgress.rin_photo_inspection.evidence')??[];
    const allies=this.gameState.get('partners.knownIds')??[];
    const surge=id==='sharer'&&!t.stopped&&(t.copies||0)>0;
    const trail=['好友','班群','公開'].map((v,i)=>i<(t.copies||0)?'◌'+v:v).join(' → ');
    const slot=id==='sharer'?(t.stopped?1:0):id.startsWith('phase_')?Number(id[6]):t.tracking??0;
    const decoy={sharer:t.stopped?'再縮小一次':'只關通知',phase_1_memory:'替大家同意',phase_2_exposure:'刪掉自己的相簿',phase_3_profile:'用背景猜姓名'}[id];
    const info={
      sharer:[t.stopped?'新轉傳已停，舊副本仍在':trail+(surge?' · 下一回合連續轉傳兩次':' · 即將複製'),t.stopped?'聯絡收件人刪副本':'縮小範圍',t.stopped?'處理已傳出的副本':'阻止下一次複製'],
      tracker:[['校徽 → 學校','定位 → 地點','時鐘 → 作息'][slot],['遮蔽校徽','模糊位置','遮蔽時間'][slot],'解除追蹤'],
      phase_1_memory:['同意盾 · 誰也在照片裡？','私人珍藏','保留回憶，先不公開'],
      phase_2_exposure:[t.stopped?'已停止新轉傳':trail,'縮小範圍','停止新增觀眾'],
      phase_3_profile:['正把背景拼成身分',photos.length?'RIN 相片 '+photos.map(n=>n+1).join('、'):'用回憶比對','線索不等於證明']
    }[id];
    if(!info)return {};
    const helper=id==='sharer'||id==='phase_2_exposure'?allies.includes('kai')?'KAI 暫停轉傳':'':photos.length?'RIN 辨識照片':allies.includes('mio')?'MIO 協商界線':'';
    return {counterId:'MASK_'+id+'_'+slot,alternative:t.ready&&decoy?decoy:id==='tracker'&&t.ready?['模糊位置','遮蔽時間','遮蔽校徽'][slot]:'',slot,intent:info[0],counter:t.ready?info[1]:'',reason:info[2],helper:!t.assisted&&helper?helper:'',photos};
  }
  render() { const phaseNumber=this.battle.isBoss?this.battle.enemy.phases.findIndex((phase)=>phase.id===this.battle.bossPhase?.id)+1:0;const ordinal={1:'一',2:'二',3:'三'}[phaseNumber]??phaseNumber;const phaseLabel=this.battle.phase==='PHASE_COMPLETE'?`第${ordinal}階段完成`:LABELS[this.battle.phase];this.view.render({...this.battle,strategy:this.strategy(),hasEvidence:this.battle.isBoss&&this.hasConsentEvidence(),phaseLabel,canAct:this.battle.phase===BATTLE_PHASE.PLAYER&&!this.battle.ended}); }
  act(action) {
    if(this.battle.phase!==BATTLE_PHASE.PLAYER||this.battle.ended)return;
    const b=this.battle,t=b.tactics??={},plan=this.strategy();
    if(action.startsWith('MASK_')){
      if(!plan.counter)return;
      if(action!==plan.counterId && action!=='MASK_'+plan.slot){
        if(b.enemy.id==='sharer'){
          t.copies=Math.min(3,(t.copies||0)+1);
          b.clue=t.stopped?'縮小範圍無法移除舊副本。請聯絡收到的人。':'通知靜音了，但照片還在轉傳。先控制能看的人。';
          this.view.addLog(b.clue);this.persistBattle();this.render();return;
        }
        if(b.isBoss){
          b.clue='相簿反擊！'+plan.reason+'。請重新觀察或請夥伴協助。';
          t.ready=false;this.view.addLog(b.clue);this.persistBattle();this.render();return;
        }
        b.clue='先看敵方預告。這次要阻止的是「'+plan.intent+'」。';
        this.view.addLog(b.clue);this.render();return;
      }
      action='COUNTER';
    }
    if(!['ATTACK','OBSERVE','ALLY','COUNTER','EMOTION','COMMUNICATE','ASK_FIRST','SET_IMPULSE','SET_RESTRAINT','SET_AWARENESS'].includes(action)||action==='COMMUNICATE'&&!b.isBoss)return;
    if(action==='COUNTER'&&!plan.counter||action==='ALLY'&&(!plan.helper||b.player.sp<8)||action==='ASK_FIRST'&&!b.askFirstUnlocked)return;
    const stance=action.startsWith('SET_')?action.slice(4):'';
    if(stance&&(!['IMPULSE','RESTRAINT','AWARENESS'].includes(stance)||b.player.sp<5||t.cooldown))return;
    t.cooldown=false;
    this.transition(BATTLE_PHASE.PLAYER_RESOLVE);
    if(action==='OBSERVE'&&plan.intent){
      t.block=!t.ready;t.ready=true;
      if(!b.isBoss)b.observeCount++;
    }
    if(action==='COUNTER'||action==='ALLY'||stance){
      if(stance){
        b.player.sp-=5;b.player.emotion=stance;t.cooldown=true;
        if(stance==='IMPULSE')b.enemy.hp=Math.max(0,b.enemy.hp-23);
        else if(stance==='AWARENESS'){t.ready=true;t.block=true}
        else {t.block=true;StatusSystem.add(b.player.statuses,'PROTECTED');if(b.enemy.id==='sharer'){t.copies=0;this.view.addLog('克制阻止擴散，轉傳鏈已重置。')}if(b.enemy.id==='tracker'){t.tracking=((t.tracking??0)+2)%3;t.ready=true;this.view.addLog('反向追查，已看穿下一條線索。')}}
        this.view.addLog(stance==='IMPULSE'?'衝動：快速打散干擾，這回合沒有防護。':stance==='AWARENESS'?'覺察：找出對策並打斷敵方。':'克制：阻止這次行動並獲得防護。');
      }else{
        const ally=action==='ALLY';
        if(ally){b.player.sp-=8;t.assisted=true;t.ready=true}
        t.block=true;
        b.player.statuses=b.player.statuses.filter(s=>!['TRACKED','EXPOSED'].includes(s.id));
        if(!ally&&(b.enemy.id==='sharer'||b.phaseLimit==='phase_2_exposure'))t.stopped=true;
        const amount=ally?10:b.isBoss?14:b.enemy.id==='sharer'?31:34;
        if(!ally&&b.enemy.id==='tracker'&&b.enemy.hp>amount&&(this.gameState.get('defeatedEnemies')??[]).includes('tracker')&&!t.assisted){
          t.ready=false;
          this.view.addLog('TRACKER 切換到新的線索，舊遮罩失效。觀察、覺察或請夥伴協助。');
        }
        b.enemy.hp=Math.max(b.isBoss?1:0,b.enemy.hp-amount);
        if(!ally&&b.phaseLimit==='phase_3_profile'&&this.hasConsentEvidence())t.proved=true;
        if(!ally&&b.enemy.id==='tracker')t.tracking=(plan.slot+1)%3;
        if(!ally&&b.isBoss)t.ready=false;
        b.clue=(ally?plan.helper:plan.counter)+' · '+(b.phaseLimit==='phase_3_profile'&&!ally?'比對成功！背景只能提供線索，不能證明姓名。':plan.reason);
        if(b.phaseLimit==='phase_1_memory'&&!ally)b.clue='已改為私人珍藏，記得詢問其他入鏡的人。';
        if(!ally&&b.phaseLimit==='phase_2_exposure')b.clue='已阻止新轉傳。先前的副本仍可能存在。';
        this.view.addLog(b.clue+'，打斷成功。');
        this.view.feedback?.('communicate',{enemyId:b.enemy.id});
      }
    }
    else
    if(action==='ATTACK'){ const emotionMultiplier=EmotionSystem.multiplier(this.battle.player.emotion,this.battle.enemy.emotion); const statusMultiplier=StatusSystem.multiplier(this.battle.player.statuses,'outgoingMultiplier'); const modifiers=this.gameState.get('puzzleProgress.photo_check.battleModifiers')??[];const defModifier=modifiers.some((item)=>item.targetId===this.battle.enemy.id&&item.type==='DEF_PERCENT')?1.15:1; const baseDamage=this.battle.isBoss?12:20;const damage=BattleFormula.damage({baseDamage,emotionMultiplier,defenseMultiplier:defModifier,statusMultiplier}); this.battle.enemy.hp=Math.max(0,this.battle.enemy.hp-damage); this.view.addLog(`PLAYER 以「${EmotionSystem.label(this.battle.player.emotion)}」策略行動，情緒倍率 ${emotionMultiplier}、解謎倍率 ${defModifier}，降低 ${damage} 點${this.battle.isBoss?'抗拒度':'生命值'}。`);this.view.feedback?.('player-attack',{enemyId:this.battle.enemy.id,phaseId:this.battle.bossPhase?.id}); }
    else if(action==='OBSERVE'){if(this.battle.isBoss){const clue=this.battle.enemy.clues[Math.min(this.battle.observeCount,this.battle.enemy.clues.length-1)];this.battle.observeCount+=1;this.battle.clue=clue;this.battle.enemy.hp=Math.max(1,this.battle.enemy.hp-8);this.view.addLog(`觀察成功：${clue}。ALBUM 抗拒度降低 8 點。`);}else{this.battle.clue=this.battle.enemy.weakness;this.view.addLog(`觀察成功：發現「${this.battle.clue}」。`);}this.view.feedback?.('observe',{enemyId:this.battle.enemy.id,phaseId:this.battle.bossPhase?.id});}
    else if(action==='EMOTION'){ this.battle.player.sp=Math.max(0,this.battle.player.sp-5); this.battle.player.emotion=EmotionSystem.next(this.battle.player.emotion); StatusSystem.add(this.battle.player.statuses,'PROTECTED'); this.view.addLog(`PLAYER 切換為「${EmotionSystem.label(this.battle.player.emotion)}」，並進入「受保護」狀態。`);this.view.feedback?.('emotion',{enemyId:this.battle.enemy.id}); }
    else if(action==='COMMUNICATE'&&this.battle.isBoss){this.battle.communicateCount+=1;const puzzleDone=this.hasConsentEvidence();const reduction=t.stopped?23:puzzleDone?14:8;this.battle.enemy.hp=Math.max(1,this.battle.enemy.hp-reduction);this.view.addLog(puzzleDone?`你說明照片中的人也有決定權，ALBUM 抗拒度降低 ${reduction} 點。`:'缺少照片線索，ALBUM 只稍微動搖。');this.view.feedback?.('communicate',{enemyId:this.battle.enemy.id,phaseId:this.battle.bossPhase?.id});}
    else if(action==='ASK_FIRST'&&this.battle.isBoss&&this.battle.askFirstUnlocked){this.specialVictory();return;}
    if(this.battle.isBoss&&this.checkLimitedPhaseEnd())return;
    if(this.battle.isBoss){this.updateBossPhase();const puzzleDone=this.hasConsentEvidence();this.battle.askFirstUnlocked=this.battle.bossPhase?.id==='phase_3_profile'&&puzzleDone&&(t.proved||this.battle.observeCount>=2&&this.battle.communicateCount>=1);}
    this.transition(BATTLE_PHASE.CHECK); if(this.checkEnd())return;
    this.transition(BATTLE_PHASE.ENEMY); this.enemyTurn();
  }
  enemyTurn() {
    const b=this.battle,t=b.tactics??{};
    if(t.block){
      t.block=false;b.round++;
      this.view.addLog('已阻止這回合的行動，沒有受到傷害。');
      this.transition(BATTLE_PHASE.PLAYER);this.persistBattle();return;
    }
    if(!t.stopped&&(b.enemy.id==='sharer'||b.phaseLimit==='phase_2_exposure'))t.copies=Math.min(3,(t.copies||0)+(b.enemy.id==='sharer'&&t.copies?2:1));
    if(b.enemy.id==='sharer'&&t.copies===3&&!t.stopped){
      const heal=Math.min(3,b.enemy.maxHp-b.enemy.hp);b.enemy.hp+=heal;
      this.view.addLog('公開副本重新擴散。SHARER 回復 '+heal+' 點，縮小範圍可打斷。');
    }
    const emotionMultiplier=EmotionSystem.multiplier(this.battle.enemy.emotion,this.battle.player.emotion); const statusMultiplier=StatusSystem.multiplier(this.battle.player.statuses,'incomingMultiplier'); const damage=BattleFormula.damage({baseDamage:this.battle.enemy.attack,emotionMultiplier,statusMultiplier});
    const statusId=this.battle.enemy.inflictedStatus??'CONFUSED';const statusName=STATUS_DEFINITIONS[statusId]?.displayName??'混亂';
    this.transition(BATTLE_PHASE.ENEMY_RESOLVE); this.battle.player.hp=Math.max(0,this.battle.player.hp-damage); StatusSystem.add(this.battle.player.statuses,statusId); this.view.addLog(`${this.battle.enemy.displayName} 使用「${this.battle.enemy.actionName??'資料干擾'}」，PLAYER 受到 ${damage} 點傷害並陷入「${statusName}」。`);
    const enemyFeedback=this.battle.enemy.id==='sharer'?'enemy-sharer':this.battle.enemy.id==='tracker'?'enemy-tracker':this.battle.isBoss?'enemy-album':'player-hit';this.view.feedback?.(enemyFeedback,{enemyId:this.battle.enemy.id,phaseId:this.battle.bossPhase?.id});
    this.transition(BATTLE_PHASE.STATUS); this.battle.player.statuses=StatusSystem.tick(this.battle.player.statuses); this.battle.enemy.statuses=StatusSystem.tick(this.battle.enemy.statuses); this.view.addLog('狀態持續時間已結算。');
    this.transition(BATTLE_PHASE.CHECK); if(this.checkEnd())return;
    if(b.enemy.id==='tracker')t.tracking=((t.tracking??0)+1)%3;
    this.battle.round+=1; this.transition(BATTLE_PHASE.PLAYER);this.persistBattle();
  }
  checkEnd() {
    if(this.battle.enemy.hp<=0){ this.battle.ended=true; this.transition(BATTLE_PHASE.VICTORY); const path=this.battle.isBoss?'defeatedBosses':'defeatedEnemies';this.gameState.update(path,(ids)=>ids.includes(this.battle.enemy.id)?ids:[...ids,this.battle.enemy.id]); this.gameState.set('player.hp',this.battle.player.hp); this.gameState.set('player.sp',this.battle.player.sp); this.gameState.set('emotion',this.battle.player.emotion);this.clearBattleCheckpoint(); this.saveManager.save();this.view.feedback?.(this.battle.isBoss?'album-victory':'victory',{enemyId:this.battle.enemy.id,phaseId:this.battle.bossPhase?.id}); this.view.showResult(this.battle.isBoss?'一般勝利':'戰鬥勝利',`${this.battle.enemy.displayName} 已穩定下來。${this.battle.enemy.id==="sharer"?"已有 "+(this.battle.tactics?.copies||0)+" 組可能保留副本。":"你可以返回原探索位置。"}`); return true; }
    if(this.battle.player.hp<=0){ this.battle.ended=true; this.transition(BATTLE_PHASE.DEFEAT);this.clearBattleCheckpoint();this.gameState.set('player.hp',this.battle.player.maxHp);this.saveManager.save(); this.view.showResult('暫時撤退',this.battle.isBoss?'生命值已恢復。回到相簿房間，從這個階段再挑戰。試著觀察線索，再用溝通降低抗拒度。':'生命值已恢復。回到原來的地圖後可以再次挑戰。'); return true; }
    this.render(); return false;
  }
  checkLimitedPhaseEnd(){
    if(!this.battle.phaseLimit)return false;
    const limitedPhase=this.battle.enemy.phases.find((phase)=>phase.id===this.battle.phaseLimit);
    if(!limitedPhase)return false;
    const isFinalPhase=this.battle.enemy.phases.at(-1)?.id===limitedPhase.id;
    if(isFinalPhase?this.battle.enemy.hp>limitedPhase.minResistance:this.battle.enemy.hp>=limitedPhase.minResistance)return false;
    const completion={phase_1_memory:{flag:'albumPhase1Complete',ordinal:'第一',message:'你理解了回憶與同意可以同時被保留。'},phase_2_exposure:{flag:'albumPhase2Complete',ordinal:'第二',message:'你辨認了公開與轉傳會改變照片的控制範圍。'},phase_3_profile:{flag:'albumPhase3Complete',ordinal:'第三',message:'你拆解了多次分享共同拼出的個人資料輪廓。'}}[limitedPhase.id];
    if(!completion)return false;
    this.battle.ended=true;this.transition('PHASE_COMPLETE');
    this.gameState.set(`flags.${completion.flag}`,true);
    this.gameState.set('player.hp',this.battle.player.hp);this.gameState.set('player.sp',this.battle.player.sp);
    this.clearBattleCheckpoint();this.saveManager.save();
    this.view.showResult(`${completion.ordinal}階段完成`,`${completion.message}戰鬥停在「${limitedPhase.displayName}」，已完成本階段。`);
    return true;
  }
  hasConsentEvidence(){
    return ['sideQuests.rinPhotoInspection.completed','flags.allMemoriesComplete','puzzleProgress.photo_check.completed'].some(path=>this.gameState.get(path));
  }
  specialVictory(){this.gameState.set('flags.albumPhase3Complete',true);this.gameState.set('flags.albumAwaitingParent',true);this.gameState.set('flags.albumBattleComplete',true);this.battle.ended=true;this.transition('SPECIAL_VICTORY');this.gameState.update('defeatedBosses',(ids)=>ids.includes('album')?ids:[...ids,'album']);this.gameState.set('flags.albumSpecialVictory',true);this.gameState.set('player.hp',this.battle.player.hp);this.gameState.set('player.sp',this.battle.player.sp);this.clearBattleCheckpoint();this.saveManager.save();this.view.feedback?.('album-victory',{enemyId:'album',phaseId:this.battle.bossPhase?.id});this.view.showResult('特殊勝利','你與 ALBUM 約定：保存回憶之前，先詢問照片中的人。抗拒度不必歸零。');}
  exit(){ if(!this.battle?.ended)return; const battle=this.battle;const context=this.context;this.view.close();this.battle=null;this.context={};this.onExit?.(battle,context); }
}

return {BATTLE_PHASE,BattleManager};})();
modules["js/views/BattleView.js"]=(()=>{
const { EmotionSystem }=modules["js/systems/EmotionSystem.js"];
const { StatusSystem }=modules["js/systems/StatusSystem.js"];
class BattleView {
  constructor(root, characters={}, audioManager=null) {
    this.root=root; this.screen=root.querySelector('#battle-screen');
    this.characters=characters;this.enemyArt=root.querySelector('#battle-enemy-art');this.noiseArt=root.querySelector('.noise-enemy');this.playerPortrait=root.querySelector('#battle-player-portrait');
    this.enemyName=root.querySelector('#enemy-name'); this.enemyHp=root.querySelector('#enemy-hp');
    this.playerHp=root.querySelector('#player-hp'); this.playerSp=root.querySelector('#player-sp');
    this.turn=root.querySelector('#battle-turn'); this.phase=root.querySelector('#battle-phase');
    this.intent=root.querySelector('#enemy-intent'); this.clue=root.querySelector('#battle-clue');
    this.log=root.querySelector('#battle-log'); this.commands=root.querySelector('#battle-commands');
    this.playerEmotion=root.querySelector('#player-emotion'); this.playerStatuses=root.querySelector('#player-statuses'); this.enemyEmotion=root.querySelector('#enemy-emotion');
    this.progressLabel=root.querySelector('#enemy-progress-label');this.bossPhase=root.querySelector('#boss-phase');this.askFirst=root.querySelector('[data-battle-action="ASK_FIRST"]');this.communicate=root.querySelector('[data-battle-action="COMMUNICATE"]');
    this.exitButton=root.querySelector('#battle-exit');this.effects=root.querySelector('#battle-effects');this.message=root.querySelector('#battle-message');this.tip=root.querySelector('#battle-tip');this.logPanel=root.querySelector('#battle-log-panel');this.logToggle=root.querySelector('#battle-log-toggle');this.audio=audioManager;this.effectTimer=null;this.effectQueue=[];this.feedbackActive=false;this.lastBattleKey='';this.lastBossPhase='';
    this.logToggle?.addEventListener('click',()=>{const expanded=this.logToggle.getAttribute('aria-expanded')==='true';this.logToggle.setAttribute('aria-expanded',String(!expanded));this.logToggle.textContent=expanded?'戰鬥紀錄':'關閉紀錄';this.logPanel.hidden=expanded;});
  }
  open() { this.root.querySelector('#title-screen').hidden=true;this.root.querySelector('#map-screen').hidden=true;this.root.querySelector('#reflection-screen').hidden=true; this.screen.hidden=false; }
  render(model) {
    const bossVisual=model.isBoss?model.enemy.visuals?.[model.bossPhase?.id]:null;const enemyVisual=bossVisual??model.enemy.battleArt??null;
    this.enemyArt.hidden=!enemyVisual;this.noiseArt.hidden=Boolean(enemyVisual);
    if(enemyVisual){this.currentBossVisuals=model.isBoss?model.enemy.visuals:null;this.enemyArt.src=enemyVisual;this.enemyArt.alt=model.isBoss?`${model.enemy.displayName}：${model.bossPhase.displayName}`:`${model.enemy.displayName} 戰鬥立繪`;}
    const player=this.characters.player;if(player)this.playerPortrait.src=player.portraits.neutral??player.portraits[player.defaultPortrait];
    this.enemyName.textContent=model.enemy.displayName;
    this.enemyHp.textContent=`${model.enemy.hp}／${model.enemy.maxHp}`;
    this.progressLabel.textContent=model.isBoss?'抗拒度':'生命值';this.bossPhase.textContent=model.isBoss?`目前階段：${model.bossPhase.displayName}`:'';this.screen.dataset.bossPhase=model.bossPhase?.id??'';
    this.exitButton.textContent=model.isBoss?'繼續戰後事件':'返回探索地圖';
    this.enemyHp.closest('section').querySelector('.enemy-bar').style.setProperty('--value',`${model.enemy.hp/model.enemy.maxHp*100}%`);
    this.playerHp.textContent=`${model.player.hp}／${model.player.maxHp}`;
    this.playerSp.textContent=`${model.player.sp}／${model.player.maxSp}`;
    this.playerEmotion.textContent=EmotionSystem.label(model.player.emotion); this.enemyEmotion.textContent=EmotionSystem.label(model.enemy.emotion);
    const statuses=StatusSystem.describe(model.player.statuses); this.playerStatuses.textContent=statuses.length?statuses.join('、'):'無';
    this.turn.textContent=String(model.round); this.phase.textContent=model.phaseLabel;
    this.intent.textContent=model.strategy?.intent||model.enemy.intent; this.clue.textContent=model.clue || '尚未發現';
    const tips={sharer:'照片可能被快速複製；觀察能幫你理解它的行動。',tracker:'不同資訊正在被連結；觀察可能揭露新的線索。',album:'每一階段呈現不同的照片問題，留意目前的變化。'};if(model.isBoss)tips.album=model.askFirstUnlocked?'現在可以先詢問。':'先詢問還需要：'+[model.bossPhase?.id!=='phase_3_profile'?'第三階段':'',!model.hasEvidence?'完成 RIN 支線或三組回憶':'',model.observeCount<2?'觀察 '+(2-model.observeCount)+' 次':'',!model.communicateCount?'溝通 1 次':''].filter(Boolean).join('、');
    this.tip.textContent=`提示：${tips[model.enemy.id]??'觀察可能揭露新的資訊。'}`;
    this.commands.querySelectorAll('button').forEach((button)=>{ button.disabled=!model.canAct || button.dataset.locked==='true'; });this.communicate.disabled=!model.canAct||!model.isBoss;this.communicate.hidden=!model.isBoss;this.askFirst.hidden=!model.isBoss||!model.askFirstUnlocked;this.askFirst.disabled=!model.canAct||!model.askFirstUnlocked;
    const plan=model.strategy??{};
    for(const [key,label,detail] of [['COUNTER',plan.counter,plan.reason],['ALLY',plan.helper,'8 SP · 一次']]){
      const el=this.commands.querySelector(key==='COUNTER'?'[data-counter-slot="first"]':'[data-battle-action="ALLY"]');if(!el)continue;
      if(key==='COUNTER')el.dataset.battleAction='COUNTER';
      el.hidden=!label;if(!label)continue;
      el.querySelector('strong').textContent=label;el.querySelector('small').textContent=detail;
      el.disabled=!model.canAct||key==='ALLY'&&model.player.sp<8;
    }
    const extra=this.commands.querySelector('[data-counter-slot="second"]');
    if(extra)extra.hidden=true;
    if(extra&&plan.alternative){
      const buttons=[this.commands.querySelector('[data-counter-slot="first"]'),extra];
      if(plan.slot%2)buttons.reverse();
      buttons.forEach((el,i)=>{
        el.hidden=false;el.disabled=!model.canAct;el.dataset.battleAction=i?'MASK_DECOY':plan.counterId;
        el.querySelector('strong').textContent=i?plan.alternative:plan.counter;
        el.querySelector('small').textContent='選擇對策';
      });
    }
    if(model.askFirstUnlocked)this.tip.textContent='證據已連上！選「先詢問」可保留回憶、達成特殊勝利。';
    if(plan.intent&&!model.askFirstUnlocked)this.tip.textContent=plan.counter?'觀察敵人現在的行動，選擇能切斷線索的對策。':'先觀察，取得一次防護並找出對策。';
    if(plan.alternative&&!model.askFirstUnlocked)this.tip.textContent='看敵方預告，選出能阻止這次行動的對策。';
    const battleKey=`${model.enemy.id}:${model.phaseLimit??'normal'}`;if(this.lastBattleKey!==battleKey){this.lastBattleKey=battleKey;this.feedback('battle-enter',{enemyId:model.enemy.id,phaseId:model.bossPhase?.id});}
    if(model.isBoss&&this.lastBossPhase&&this.lastBossPhase!==model.bossPhase?.id)this.feedback('phase-transition',{phaseId:model.bossPhase?.id});
    if(model.isBoss)this.lastBossPhase=model.bossPhase?.id??this.lastBossPhase;
  }
  addLog(message) { const item=document.createElement('li'); item.textContent=message; this.log.prepend(item);if(this.message)this.message.textContent=message; }
  showResult(title, detail) { const phaseComplete=title.endsWith('階段完成');const playerRetreated=title==='暫時撤退';if(this.currentBossVisuals&&!phaseComplete&&!playerRetreated){const resultVisual=this.currentBossVisuals.resolve;if(resultVisual){this.enemyArt.src=resultVisual;this.enemyArt.alt='ALBUM 和解狀態';}}if(playerRetreated)this.enemyArt.alt=`${this.enemyName.textContent}：維持目前階段`;if(phaseComplete)this.exitButton.textContent='繼續階段事件';this.root.querySelector('#battle-result-title').textContent=title; this.root.querySelector('#battle-result-text').textContent=detail; this.root.querySelector('#battle-result').hidden=false; this.commands.hidden=true; }
  resetResult() { this.root.querySelector('#battle-result').hidden=true; this.commands.hidden=false; this.log.replaceChildren();if(this.message)this.message.textContent='戰鬥開始。選擇這一回合的行動。';if(this.logPanel)this.logPanel.hidden=true;if(this.logToggle){this.logToggle.setAttribute('aria-expanded','false');this.logToggle.textContent='戰鬥紀錄';} }
  feedback(type,detail={}){if(!this.effects)return;if(this.feedbackActive){if(this.effectQueue.length<4)this.effectQueue.push({type,detail});return;}this.feedbackActive=true;const enemyId=detail.enemyId??this.enemyName.textContent.toLowerCase();this.screen.dataset.feedback=type;this.effects.className=`battle-effects effect--${type} enemy--${enemyId} phase--${detail.phaseId??this.screen.dataset.bossPhase??''}`;this.effects.replaceChildren(...Array.from({length:type==='enemy-sharer'?6:type==='enemy-tracker'||type==='phase-profile'?5:4},(_,index)=>{const fragment=document.createElement('i');fragment.style.setProperty('--i',index);return fragment;}));const sounds={
      'battle-enter':['battle_enter'],'player-attack':['enemy_hit'],'observe':['scan'],'communicate':['communicate'],'emotion':['ui_confirm'],'player-hit':['player_hit'],
      'enemy-sharer':['photo_snap','digital_copy','share_whoosh','player_hit'],'enemy-tracker':['scan','data_connect','tracker_lock','player_hit'],
      'enemy-album':['player_hit'],'phase-transition':['phase_transition'],'victory':['victory'],'album-victory':['phase_transition','victory']
    }[type]??[];const addPhaseSounds=()=>{if(detail.phaseId==='phase_1_memory')sounds.push('photo_snap','scan');if(detail.phaseId==='phase_2_exposure')sounds.push('digital_copy','share_whoosh');if(detail.phaseId==='phase_3_profile')sounds.push('scan','data_connect','tracker_lock');};if(type==='battle-enter'||type==='phase-transition'||type==='enemy-album')addPhaseSounds();sounds.forEach((id,index)=>this.audio?.playSFX(id,{delay:index*140,volume:type==='album-victory'?.72:1}));this.effectTimer=setTimeout(()=>{this.screen.dataset.feedback='';this.effects.className='battle-effects';this.effects.replaceChildren();this.feedbackActive=false;const next=this.effectQueue.shift();if(next)this.feedback(next.type,next.detail);},document.documentElement.classList.contains('reduced-effects')?220:type==='phase-transition'?1200:760);}
  playUiSound(id){this.audio?.playSFX(id);}
  close() { clearTimeout(this.effectTimer);this.effectQueue.length=0;this.feedbackActive=false;this.audio?.stopAll();this.effects?.replaceChildren();this.screen.dataset.feedback='';this.lastBattleKey='';if(this.logPanel)this.logPanel.hidden=true;if(this.logToggle){this.logToggle.setAttribute('aria-expanded','false');this.logToggle.textContent='戰鬥紀錄';}this.screen.hidden=true; }
}

return {BattleView};})();
modules["js/managers/PuzzleManager.js"]=(()=>{
class PuzzleManager {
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

return {PuzzleManager};})();
modules["js/views/PuzzleView.js"]=(()=>{
class PuzzleView {
  constructor(root){this.root=root;this.screen=root.querySelector('#puzzle-screen');this.title=root.querySelector('#puzzle-title');this.instructions=root.querySelector('#puzzle-instructions');this.hotspots=root.querySelector('#photo-hotspots');this.feedback=root.querySelector('#puzzle-feedback');this.progress=root.querySelector('#puzzle-progress');this.image=root.querySelector('#inspection-photo');this.caption=root.querySelector('#inspection-caption');}
  show(){this.root.querySelector('#title-screen').hidden=true;this.root.querySelector('#map-screen').hidden=true;this.screen.hidden=false;}
  open(puzzle,selected,onToggle){this.show();this.screen.classList.remove('puzzle-screen--inspection');this.title.textContent=puzzle.displayName;this.instructions.textContent=puzzle.instructions;this.feedback.textContent='請選擇所有可能透露資訊的線索。';this.feedback.className='puzzle-feedback';this.image.hidden=true;this.caption.hidden=true;this.renderHotspots(puzzle,selected,onToggle);this.buttons('確認線索','重新檢查','返回探索地圖',false);}
  openPhotoInspection(puzzle,index,selected,onToggle,feedback=''){this.show();this.screen.classList.add('puzzle-screen--inspection');this.title.textContent=puzzle.displayName;this.instructions.textContent=puzzle.instructions;const photo=puzzle.photos[index];this.image.src=photo.image;this.image.alt=photo.alt;this.image.style.objectPosition=photo.objectPosition??'center';this.image.hidden=false;this.caption.hidden=false;this.caption.textContent=`${photo.id}｜${photo.title}`;this.feedback.textContent=feedback||'RIN：「你覺得這張照片有什麼需要注意的地方嗎？」';this.feedback.className='puzzle-feedback';this.renderPhotoOptions(puzzle,index,selected,onToggle);this.buttons(index===puzzle.photos.length-1?'完成檢查':'下一張照片','重新開始','稍後繼續',false);}
  renderHotspots(puzzle,selected,onToggle){this.hotspots.replaceChildren(...puzzle.hotspots.map((spot,index)=>{const button=document.createElement('button');button.type='button';button.className=`photo-hotspot photo-hotspot--${index+1}`;button.dataset.hotspot=spot.id;button.setAttribute('aria-pressed',String(selected.has(spot.id)));button.innerHTML=`<strong>${spot.label}</strong><span>${spot.explanation}</span>`;button.addEventListener('click',()=>onToggle(spot.id));return button;}));this.progress.textContent=`已發現 ${selected.size}／${puzzle.required.length}`;}
  renderPhotoOptions(puzzle,index,selected,onToggle){const photo=puzzle.photos[index];this.hotspots.replaceChildren(...puzzle.options.map((option)=>{const button=document.createElement('button');button.type='button';button.className='photo-inspection-option';button.setAttribute('aria-pressed',String(selected.has(option.id)));button.textContent=option.label;button.addEventListener('click',()=>onToggle(option.id));return button;}));this.progress.textContent=`照片 ${index+1}／${puzzle.photos.length}｜${photo.title}`;}
  evidenceStatus(picks,current,compare,preview){
    this.progress.textContent='證據 '+picks.length+'／3　'+picks.map(i=>'#'+(i+1)).join('　');
    if(compare){
      this.progress.textContent='回看 ';
      for(const i of picks){
        const b=document.createElement('button');b.type='button';b.className='evidence-pick';
        b.textContent='#'+(i+1);b.setAttribute('aria-pressed',String(i===current));
        b.onclick=()=>preview(i);this.progress.append(b);
      }
    }
    this.buttons(compare?'比對線索':picks.includes(current)?'移除證據':'加入證據',compare?'回相簿換照片':'提出推論','稍後繼續',false);
    (this.hotspots.querySelector('[aria-pressed="true"]')??this.hotspots.querySelector('button'))?.focus({preventScroll:true});
  }
  showPhotoPrompt(text){this.feedback.textContent=text;this.feedback.className='puzzle-feedback';}
  showPhotoComplete(result){this.feedback.textContent=result||'比對完成，回去找 RIN 吧。';this.feedback.className='puzzle-feedback is-success';this.buttons('檢查完成','重新開始','返回 RIN',true);this.root.querySelector('#puzzle-retry').hidden=true;}
  buttons(submit,retry,exit,submitDisabled){const submitButton=this.root.querySelector('#puzzle-submit');const retryButton=this.root.querySelector('#puzzle-retry');const exitButton=this.root.querySelector('#puzzle-exit');submitButton.textContent=submit;submitButton.disabled=submitDisabled;retryButton.textContent=retry;retryButton.hidden=false;exitButton.textContent=exit;}
  showFailure(missing){this.feedback.textContent=`還有 ${missing} 個線索尚未發現，可以繼續檢查或重試。`;this.feedback.className='puzzle-feedback is-error';}
  showSuccess(modifiers){this.feedback.textContent=`檢查完成！戰鬥優勢：${modifiers.map((item)=>item.displayName).join('、')}`;this.feedback.className='puzzle-feedback is-success';this.root.querySelector('#puzzle-submit').disabled=true;}
  reset(){this.root.querySelector('#puzzle-submit').disabled=false;this.root.querySelector('#puzzle-retry').hidden=false;}
  close(){this.screen.hidden=true;this.screen.classList.remove('puzzle-screen--inspection');}
}

return {PuzzleView};})();
modules["js/managers/ReflectionManager.js"]=(()=>{
class ReflectionManager {
  constructor({definitions,gameState,view,saveManager,onStart,onExit}){this.definitions=definitions;this.gameState=gameState;this.view=view;this.saveManager=saveManager;this.onStart=onStart;this.onExit=onExit;this.definition=null;this.answers={};}
  start(id){this.definition=this.definitions.find((item)=>item.id===id);if(!this.definition)throw new Error(`找不到反思內容：${id}`);this.onStart?.(this.definition);const saved=this.gameState.get('reflections').find((item)=>item.id===id);const draft=this.gameState.get('flags.reflectionDraft')??{};this.answers={...(saved?.answers??draft)};this.view.reset();this.view.open(this.definition,this.answers,(questionId,optionId)=>{this.answers[questionId]=optionId;this.gameState.set('flags.reflectionDraft',{...this.answers});this.saveManager.save();});if(saved)this.view.showComplete(this.definition);}
  submit(){const missing=this.definition.questions.filter((question)=>!this.answers[question.id]);if(missing.length){this.view.showMissing(missing.length);return false;}const isCh2=this.definition.chapter==='CH2'||this.definition.id.startsWith('ch2_');const entry={id:this.definition.id,chapter:this.definition.chapter,completedAt:new Date().toISOString(),answers:{...this.answers}};if(!isCh2&&!['CH3','CH4'].includes(this.definition.chapter))entry.bossResolution=this.gameState.get('flags.albumSpecialVictory')?'special':'standard';this.gameState.update('reflections',(items)=>[...items.filter((item)=>item.id!==entry.id),entry]);if(this.definition.chapter==='CH4')this.gameState.set('flags.ch4ReflectionComplete',true);else if(this.definition.chapter==='CH3')this.gameState.set('flags.ch3ReflectionComplete',true);else if(isCh2)this.gameState.set('flags.ch2ReflectionComplete',true);else this.gameState.set('flags.albumReflectionComplete',true);if(this.definition.id==='album_reflection'&&this.gameState.get('flags.albumBattleComplete'))this.gameState.update('defeatedBosses',(ids)=>ids.includes('album')?ids:[...ids,'album']);this.gameState.set('flags.reflectionDraft',null);this.saveManager.save();this.view.showComplete(this.definition);return true;}
  exit(){this.view.close();this.onExit?.();}
}

return {ReflectionManager};})();
modules["js/views/ReflectionView.js"]=(()=>{
class ReflectionView {
  constructor(root){this.root=root;this.screen=root.querySelector('#reflection-screen');this.title=root.querySelector('#reflection-title');this.introduction=root.querySelector('#reflection-introduction');this.form=root.querySelector('#reflection-form');this.feedback=root.querySelector('#reflection-feedback');}
  open(definition,answers,onChange){this.root.querySelector('#title-screen').hidden=true;this.root.querySelector('#map-screen').hidden=true;this.root.querySelector('#battle-screen').hidden=true;this.screen.hidden=false;this.screen.querySelector('header p').textContent=definition.chapter==='CH4'?'第四章 · 通訊反思':definition.chapter==='CH3'?'第三章 · 航行反思':definition.chapter==='CH2'?'第二章 · 戰後反思':'第一章 · 戰後反思';this.title.textContent=definition.displayName;this.introduction.textContent=definition.introduction;this.feedback.textContent=definition.feedback??'請完成三個反思問題。';this.form.replaceChildren(...definition.questions.map((question,index)=>{const fieldset=document.createElement('fieldset');const legend=document.createElement('legend');legend.textContent=`${index+1}｜${question.prompt}`;fieldset.append(legend,...question.options.map((option)=>{const label=document.createElement('label');const input=document.createElement('input');input.type='radio';input.name=question.id;input.value=option.id;input.checked=answers[question.id]===option.id;input.addEventListener('change',()=>onChange(question.id,option.id));label.append(input,document.createTextNode(option.label));return label;}));return fieldset;}));}
  showMissing(count){this.feedback.textContent=`還有 ${count} 題尚未完成。`;this.feedback.className='reflection-feedback is-error';}
  showComplete(definition={}){this.form.hidden=true;this.root.querySelector('#reflection-submit').hidden=true;this.root.querySelector('#reflection-complete').hidden=false;this.root.querySelector('#reflection-complete').textContent=definition.completeButtonLabel??'繼續第一章總結';this.feedback.textContent=definition.completeMessage??'反思已保存。接下來回顧這一章走過的旅程。';this.feedback.className='reflection-feedback is-success';}
  reset(){this.form.hidden=false;this.root.querySelector('#reflection-submit').hidden=false;this.root.querySelector('#reflection-complete').hidden=true;this.feedback.className='reflection-feedback';}
  close(){this.screen.hidden=true;}
}

return {ReflectionView};})();
modules["js/managers/QuestManager.js"]=(()=>{
const PARTNER_IDS=Object.freeze(['kai','rin','mio','photo_kid','photo_keeper']);
const PARTNER_NAMES=Object.freeze({kai:'KAI',rin:'RIN',mio:'MIO',photo_kid:'PHOTO KID',photo_keeper:'PHOTO KEEPER'});
const NOTICE_BOARD_DISCOVERY=Object.freeze({
  neighborhood:{first:'看起來只是普通的社區公告，不過照片裡似乎也留下了其他資訊。',second:'另一塊公布欄留下的線索不太一樣。分開看很普通，放在一起卻能知道更多。'},
  photo_street:{first:'同一張照片被放在不同地方，留下的資訊也跟著散了出去。',second:'兩處公告各自只留下片段，合在一起卻慢慢拼出了更完整的輪廓。'},
  school_front:{first:'活動、人物和時間被放在同一塊公布欄上，看起來比單張照片透露得更多。',second:'不同公告留下的片段互相呼應，原本零散的資訊開始連在一起。'},
  school_interior:{first:'走廊裡的照片看起來很日常，卻也留下了人物與活動的線索。',second:'不同公布欄上的照片放在一起後，人物、班級和活動之間的關係變得更清楚。'},
  memory_gallery:{first:'照片牆裡有熟悉的畫面，也有自己完全不記得被拍下的瞬間。',second:'兩面照片牆留下不同片段；放在一起後，回憶的輪廓變得更完整，也更難忽視。'}
});

class QuestManager {
  constructor({definitions,gameState,saveManager}){this.definitions=definitions;this.gameState=gameState;this.saveManager=saveManager;}
  definition(id){return this.definitions.find((quest)=>quest.id===id);}
  start(id){
    const definition=this.definition(id);if(!definition)throw new Error(`找不到任務：${id}`);
    const current=this.gameState.get(`quests.${id}`);if(current)return current;
    const state={status:'active',stageId:definition.stages?.[0]?.id??null,completedStages:[]};
    this.gameState.set(`quests.${id}`,state);this.saveManager.save();return state;
  }
  advance(id,stageId){
    const definition=this.definition(id);if(!definition)throw new Error(`找不到任務：${id}`);
    const stage=definition.stages?.find((item)=>item.id===stageId);if(!stage)throw new Error(`找不到任務階段：${stageId}`);
    const current=this.gameState.get(`quests.${id}`)??this.start(id);
    if(current.status==="completed")return current;
    const completed=[...new Set([...(current.completedStages??[]),stageId])];
    const state={...current,status:'active',stageId,completedStages:completed};this.gameState.set(`quests.${id}`,state);this.saveManager.save();return state;
  }
  recordNpcTalk(characterId){
    this.gameState.set(`flags.talkedTo.${characterId}`,true);
    let message='';
    const knownPartners=this.gameState.get('partners.knownIds')??[];
    if(PARTNER_IDS.includes(characterId)&&!knownPartners.includes(characterId)){
      this.gameState.set('partners.knownIds',[...knownPartners,characterId]);
      this.gameState.set(`partners.met.${characterId}`,true);
      message=`認識夥伴：${PARTNER_NAMES[characterId]}`;
    }
    if(this.gameState.get('quests.ch1_album_path.status')==='completed'){this.saveManager.save();return message;}
    if(characterId==='photo_keeper'){this.start('ch1_album_path');this.advance('ch1_album_path','meet_photo_keeper');message='任務已更新：尋找照片留下的隱私線索。';}
    const mainAllies=['kai','mio'];
    if(mainAllies.includes(characterId)&&mainAllies.every((id)=>this.gameState.get(`flags.talkedTo.${id}`))){this.start('ch1_album_path');this.advance('ch1_album_path','meet_album_allies');message='任務已更新：你已聽過兩種不同的分享觀點。';}
    if(this.refreshBossUnlock())message=message||'主線條件完成：相簿房間已解鎖。';
    this.saveManager.save();return message;
  }
  discoverClue(clueId){
    const clues=this.gameState.get('privacyClues')??[];
    if(!clues.includes(clueId))this.gameState.set('privacyClues',[...clues,clueId]);
    this.gameState.set(`flags.privacyClues.${clueId}`,true);
    this.start('ch1_album_path');this.advance('ch1_album_path','find_privacy_clue');this.refreshBossUnlock();this.saveManager.save();
    return !clues.includes(clueId);
  }
  recordMemory(memoryId){
    const aliases={memory_01_home:'family_consent',memory_02_park:'school_identity',memory_03_gym:'sharing_scope'};
    const normalizedId=aliases[memoryId]??memoryId;
    const path=`flags.memoryGalleryInvestigations.${normalizedId}`;
    const isNew=!this.gameState.get(path);this.gameState.set(path,true);
    const ids=['family_consent','school_identity','sharing_scope'];
    const complete=ids.every((id)=>this.gameState.get(`flags.memoryGalleryInvestigations.${id}`));
    this.start('ch1_album_path');
    if(complete){this.gameState.set('flags.memoryGalleryInvestigated',true);this.advance('ch1_album_path','inspect_memory_gallery');}
    this.saveManager.save();
    return {isNew,complete,count:ids.filter((id)=>this.gameState.get(`flags.memoryGalleryInvestigations.${id}`)).length};
  }
  recordNoticeBoard(mapId,boardId,availableBoardCount=1){
    const path=`noticeBoardState.${mapId}`;
    const current=this.gameState.get(path)??{inspectedBoards:[],firstDiscoveryTriggered:false,secondDiscoveryTriggered:false};
    const inspectedBoards=[...(current.inspectedBoards??[])];
    if(inspectedBoards.includes(boardId))return{stage:'repeat',isNew:false,state:current};
    inspectedBoards.push(boardId);
    let stage='additional';
    if(!current.firstDiscoveryTriggered)stage='first';
    else if(!current.secondDiscoveryTriggered&&availableBoardCount>1)stage='second';
    const next={
      inspectedBoards,
      firstDiscoveryTriggered:current.firstDiscoveryTriggered||stage==='first',
      secondDiscoveryTriggered:current.secondDiscoveryTriggered||stage==='second',
      availableBoardCount:Math.max(Number(current.availableBoardCount??0),Number(availableBoardCount??1))
    };
    this.gameState.set(path,next);this.saveManager.save();
    return{stage,isNew:true,state:next,message:NOTICE_BOARD_DISCOVERY[mapId]?.[stage]??''};
  }
  completeGalleryKeeper(){
    this.start('ch1_album_path');
    this.gameState.set('flags.memoryGalleryComplete',true);
    this.gameState.set('flags.photoKeeperFinalDialogueComplete',true);
    this.gameState.set('flags.albumRoomUnlocked',true);
    this.advance('ch1_album_path','meet_gallery_keeper');
    this.advance('ch1_album_path','unlock_album_room');
    this.saveManager.save();
    return '任務已更新：相簿房間的入口已解鎖。';
  }
  refreshBossUnlock(){
    const puzzleDone=Boolean(this.gameState.get('puzzleProgress.photo_check.completed'));
    const clues=(this.gameState.get('privacyClues')??[]).length>=4;
    const mainAllies=['kai','mio'].every((id)=>this.gameState.get(`flags.talkedTo.${id}`));
    const unlocked=puzzleDone&&clues&&mainAllies;
    if(unlocked)this.gameState.set('flags.albumBossUnlocked',true);
    return unlocked;
  }
}

return {QuestManager};})();
modules["js/managers/MemoryInvestigationManager.js"]=(()=>{
class MemoryInvestigationManager {
  constructor({definitions,gameState,view,saveManager,onStart,onComplete,onExit}){
    this.definitions=definitions;this.gameState=gameState;this.view=view;this.saveManager=saveManager;
    this.onStart=onStart;this.onComplete=onComplete;this.onExit=onExit;
    this.memory=null;this.context={};this.questionIndex=0;this.selected=null;this.correct=false;this.stage='closed';this.transitioning=false;
  }

  start(id,context={}){
    const memory=this.definitions.find((item)=>item.id===id);
    if(!memory)throw new Error(`找不到回憶照片：${id}`);
    this.memory=memory;this.context={...context,memoryId:id};this.questionIndex=0;this.selected=null;this.correct=false;this.stage='post';this.transitioning=false;
    this.onStart?.(this.context,memory);
    this.view.openPost(memory,{onInvestigate:()=>this.investigate(),onExit:()=>this.exit()});
  }

  investigate(){
    if(!this.memory||this.stage!=='post'||this.transitioning)return;
    this.stage='question';
    this.questionIndex=0;this.selected=null;this.correct=false;this.renderQuestion();
  }

  renderQuestion(){
    const question=this.memory.questions[this.questionIndex];
    this.view.openQuestion(this.memory,question,this.questionIndex,this.memory.questions.length,{
      onSelect:(id)=>this.select(id),onSubmit:()=>this.submit(),onNext:()=>this.next(),onExit:()=>this.exit()
    });
  }

  select(id){this.selected=id;this.correct=false;this.view.setSelected(id);}

  submit(){
    if(this.stage!=='question'||this.correct)return false;
    if(!this.selected){this.view.showFeedback('請先選擇一個答案。',false);return false;}
    const question=this.memory.questions[this.questionIndex];
    this.correct=this.selected===question.correct;
    this.view.showFeedback(this.correct?question.correctFeedback:question.incorrectFeedback,this.correct);
    if(this.correct)this.view.setAdvance(this.questionIndex<this.memory.questions.length-1?'next':'complete');
    return this.correct;
  }

  next(){
    if(!this.correct||this.transitioning)return false;
    this.transitioning=true;
    if(this.questionIndex<this.memory.questions.length-1){this.questionIndex+=1;this.selected=null;this.correct=false;this.transitioning=false;this.renderQuestion();return true;}
    this.complete();return true;
  }

  complete(){
    const flagPath=`flags.${this.memory.completionFlag}`;
    const isNew=!this.gameState.get(flagPath);
    if(isNew){
      this.gameState.set(flagPath,true);
      const flags=['memory01Complete','memory02Complete','memory03Complete'];
      if(flags.every((flag)=>this.gameState.get(`flags.${flag}`)))this.gameState.set('flags.allMemoriesComplete',true);
      this.onComplete?.(this.memory,this.context);
      this.saveManager.save();
    }
    this.exit();
  }

  exit(){
    if(!this.memory)return;
    const memory=this.memory,context=this.context;
    this.view.close();this.memory=null;this.context={};this.questionIndex=0;this.selected=null;this.correct=false;this.stage='closed';this.transitioning=false;
    this.onExit?.(memory,context);
  }
}

return {MemoryInvestigationManager};})();
modules["js/views/MemoryInvestigationView.js"]=(()=>{
class MemoryInvestigationView {
  constructor(root){
    this.root=root;this.screen=root.querySelector('#memory-investigation-screen');this.author=root.querySelector('#memory-author');
    this.post=root.querySelector('#memory-post-text');this.image=root.querySelector('#memory-photo');this.question=root.querySelector('#memory-question');
    this.options=root.querySelector('#memory-options');this.feedback=root.querySelector('#memory-feedback');this.investigateButton=root.querySelector('#memory-investigate');
    this.submitButton=root.querySelector('#memory-submit');this.nextButton=root.querySelector('#memory-next');this.exitButton=root.querySelector('#memory-exit');
    this.montage=root.querySelector('#memory-montage');this.montageImage=root.querySelector('#memory-montage-image');
  }

  setMemory(memory){this.author.textContent=memory.author;this.post.textContent=memory.postText;this.image.src=memory.image;this.image.alt=memory.alt;}

  openPost(memory,handlers){
    this.setMemory(memory);this.screen.hidden=false;this.screen.dataset.stage='post';this.question.hidden=true;this.options.hidden=true;
    this.question.replaceChildren();this.options.replaceChildren();
    this.feedback.hidden=true;this.investigateButton.hidden=false;this.submitButton.hidden=true;this.nextButton.hidden=true;
    this.bind(this.investigateButton,handlers.onInvestigate);this.bind(this.exitButton,handlers.onExit);
  }

  openQuestion(memory,question,index,total,handlers){
    this.setMemory(memory);this.screen.hidden=false;this.screen.dataset.stage='question';this.question.hidden=false;this.options.hidden=false;
    this.question.replaceChildren(document.createTextNode(`${index+1}／${total}　${question.prompt}`));this.feedback.hidden=true;this.feedback.className='memory-feedback';
    this.options.replaceChildren(...question.options.map((option)=>{const button=document.createElement('button');button.type='button';button.className='memory-option';button.dataset.memoryOption=option.id;button.textContent=option.text;button.setAttribute('aria-pressed','false');button.onclick=()=>handlers.onSelect(option.id);return button;}));
    this.investigateButton.hidden=true;this.submitButton.hidden=false;this.submitButton.disabled=false;this.nextButton.hidden=true;
    this.bind(this.submitButton,handlers.onSubmit);this.bind(this.nextButton,handlers.onNext);this.bind(this.exitButton,handlers.onExit);
  }

  bind(button,handler){button.onclick=handler;}
  setSelected(id){for(const button of this.options.querySelectorAll('[data-memory-option]'))button.setAttribute('aria-pressed',String(button.dataset.memoryOption===id));}
  showFeedback(message,correct){this.feedback.hidden=false;this.feedback.textContent=message;this.feedback.className=`memory-feedback ${correct?'is-success':'is-error'}`;}
  setAdvance(kind){this.submitButton.disabled=true;this.nextButton.hidden=false;this.nextButton.textContent=kind==='next'?'下一題':'完成並返回畫廊';}
  close(){this.screen.hidden=true;this.image.removeAttribute('src');this.question.replaceChildren();this.options.replaceChildren();}

  playMontage(images){
    if(!this.montage||!this.montageImage||!images.length)return;
    this.montage.hidden=false;let index=0;this.montageImage.src=images[index];
    const timer=setInterval(()=>{index+=1;if(index>=images.length){clearInterval(timer);this.montage.hidden=true;this.montageImage.removeAttribute('src');return;}this.montageImage.src=images[index];},420);
  }
}

return {MemoryInvestigationView};})();
modules["js/audio/AudioAssets.js"]=(()=>{
// Public build uses existing synthesized effects. No external tracks are bundled.
const BGM_ASSETS=Object.freeze({});
const AUDIO_ASSETS=Object.freeze({});
const SFX_OPTIONS=Object.freeze({
  battle_enter:{volume:.7,cooldown:650},ui_cursor:{volume:.32,cooldown:95},ui_confirm:{volume:.38,cooldown:100},ui_cancel:{volume:.34,cooldown:100},
  player_hit:{volume:.55,cooldown:180},enemy_hit:{volume:.48,cooldown:140},scan:{volume:.38,cooldown:220},communicate:{volume:.32,cooldown:220},
  photo_snap:{volume:.45,cooldown:160},digital_copy:{volume:.36,cooldown:110},share_whoosh:{volume:.42,cooldown:240},tracker_lock:{volume:.4,cooldown:180},
  data_connect:{volume:.34,cooldown:150},phase_transition:{volume:.55,cooldown:900},victory:{volume:.42,cooldown:800}
});

const SFX_FALLBACKS=Object.freeze({
  battle_enter:[110,.12,'sawtooth'],ui_cursor:[520,.035,'sine'],ui_confirm:[720,.055,'sine'],ui_cancel:[210,.05,'square'],
  player_hit:[95,.09,'sawtooth'],enemy_hit:[145,.07,'square'],scan:[390,.13,'sine'],communicate:[440,.13,'sine'],
  photo_snap:[1800,.025,'square'],digital_copy:[760,.04,'square'],share_whoosh:[240,.12,'sawtooth'],tracker_lock:[980,.08,'square'],
  data_connect:[610,.06,'sine'],phase_transition:[82,.16,'sawtooth'],victory:[740,.13,'sine']
});

return {BGM_ASSETS,AUDIO_ASSETS,SFX_OPTIONS,SFX_FALLBACKS};})();
modules["js/audio/AudioManager.js"]=(()=>{
const { AUDIO_ASSETS, BGM_ASSETS, SFX_FALLBACKS, SFX_OPTIONS }=modules["js/audio/AudioAssets.js"];

const SETTINGS_KEY='nullPrivacyRpg.audio.v1';
class AudioManager{
  constructor(storage=globalThis.localStorage??{getItem(){return null;},setItem(){}}){this.storage=storage;this.context=null;this.active=new Set();this.lastPlayed=new Map();this.timers=new Set();this.maxActive=8;this.bgmAudio=null;this.currentBGM=null;this.currentBGMPath=null;this.bgmFadeTimer=null;this.settings={bgmVolume:.38,sfxVolume:.18,muted:false,bgmMuted:false,sfxMuted:false,reducedEffects:false,...this.load()};}
  load(){try{return JSON.parse(this.storage.getItem(SETTINGS_KEY)??'{}');}catch{return {};}}
  save(){this.storage.setItem(SETTINGS_KEY,JSON.stringify(this.settings));}
  setSFXVolume(value){this.settings.sfxVolume=Math.max(0,Math.min(1,Number(value)));this.save();}
  setBGMVolume(value){this.settings.bgmVolume=Math.max(0,Math.min(1,Number(value)));this.applyBGMVolume();this.save();}
  setMute(value){this.settings.muted=Boolean(value);this.applyBGMVolume();if(this.settings.muted){for(const source of this.active){try{source.stop?.();source.pause?.();}catch{}}this.active.clear();}this.updateMuteUI?.();this.save();}
  setBGMMute(value){this.settings.bgmMuted=Boolean(value);this.applyBGMVolume();this.save();}
  setSFXMute(value){this.settings.sfxMuted=Boolean(value);this.save();}
  setReducedEffects(value){this.settings.reducedEffects=Boolean(value);globalThis.document?.documentElement.classList.toggle('reduced-effects',this.settings.reducedEffects);this.save();}
  bindSettings(root){const mute=root.querySelector('#audio-mute'),quickMute=root.querySelector('#audio-mute-toggle'),bgmMute=root.querySelector('#bgm-mute'),sfxMute=root.querySelector('#sfx-mute'),reduced=root.querySelector('#reduced-effects'),sfxVolume=root.querySelector('#sfx-volume'),bgmVolume=root.querySelector('#bgm-volume');this.updateMuteUI=()=>{if(mute)mute.checked=this.settings.muted;if(quickMute){quickMute.setAttribute('aria-pressed',String(this.settings.muted));quickMute.setAttribute('aria-label',this.settings.muted?'取消全部靜音':'全部靜音');quickMute.textContent=this.settings.muted?'🔇 取消靜音':'🔊 靜音';}};if(mute)mute.addEventListener('change',()=>this.setMute(mute.checked));if(quickMute)quickMute.addEventListener('click',()=>this.setMute(!this.settings.muted));if(bgmMute){bgmMute.checked=this.settings.bgmMuted;bgmMute.addEventListener('change',()=>this.setBGMMute(bgmMute.checked));}if(sfxMute){sfxMute.checked=this.settings.sfxMuted;sfxMute.addEventListener('change',()=>this.setSFXMute(sfxMute.checked));}if(reduced){reduced.checked=this.settings.reducedEffects;reduced.addEventListener('change',()=>this.setReducedEffects(reduced.checked));}if(sfxVolume){sfxVolume.value=String(Math.round(this.settings.sfxVolume*100));sfxVolume.addEventListener('input',()=>this.setSFXVolume(Number(sfxVolume.value)/100));}if(bgmVolume){bgmVolume.value=String(Math.round(this.settings.bgmVolume*100));bgmVolume.addEventListener('input',()=>this.setBGMVolume(Number(bgmVolume.value)/100));}this.updateMuteUI();this.setReducedEffects(this.settings.reducedEffects);}
  targetBGMVolume(){return this.settings.muted||this.settings.bgmMuted?0:this.settings.bgmVolume;}
  applyBGMVolume(){if(this.bgmAudio)this.bgmAudio.volume=this.targetBGMVolume();}
  playBGM(id,{fade=700}={}){const path=BGM_ASSETS[id];if(!path)return false;if(this.bgmAudio&&this.currentBGMPath===path){this.currentBGM=id;this.resumeBGM();return true;}if(typeof Audio==='undefined')return false;const next=new Audio(path);next.loop=true;next.preload='auto';next.volume=0;next.addEventListener('error',()=>console.warn(`Missing BGM Asset: ${id}`),{once:true});const previous=this.bgmAudio;this.bgmAudio=next;this.currentBGM=id;this.currentBGMPath=path;next.play().then(()=>this.fadeTo(next,this.targetBGMVolume(),fade)).catch(()=>{});if(previous)this.fadeTo(previous,0,fade,()=>{previous.pause();previous.removeAttribute('src');});return true;}
  fadeTo(audio,target,duration=700,onDone=null){if(!audio)return;if(duration<=0){audio.volume=Math.max(0,Math.min(1,target));onDone?.();return;}const start=audio.volume,steps=Math.max(1,Math.round(duration/50)),delta=(target-start)/steps;let count=0;const timer=setInterval(()=>{count++;audio.volume=Math.max(0,Math.min(1,start+delta*count));if(count>=steps){clearInterval(timer);this.timers.delete(timer);onDone?.();}},50);this.timers.add(timer);}
  stopBGM({fade=500}={}){const audio=this.bgmAudio;if(!audio)return;this.bgmAudio=null;this.currentBGM=null;this.currentBGMPath=null;this.fadeTo(audio,0,fade,()=>audio.pause());}
  pauseBGM(){this.bgmAudio?.pause();}
  resumeBGM(){if(!this.bgmAudio||this.settings.muted||this.settings.bgmMuted)return false;this.applyBGMVolume();this.bgmAudio.play().catch(()=>{});return true;}
  playSFX(id,{delay=0,volume=1}={}){if(delay){const timer=setTimeout(()=>{this.timers.delete(timer);this.playSFX(id,{volume});},delay);this.timers.add(timer);return true;}if(this.settings.muted||this.settings.sfxMuted||this.settings.sfxVolume<=0)return false;const option=SFX_OPTIONS[id]??{},now=performance.now(),last=this.lastPlayed.get(id)??-Infinity;if(now-last<(option.cooldown??90)||this.active.size>=this.maxActive)return false;this.lastPlayed.set(id,now);const level=Math.max(0,Math.min(1,(option.volume??1)*volume));const asset=AUDIO_ASSETS[id];if(asset)return this.playFile(asset,level,id);return this.playFallback(id,level);}
  playFile(path,level=1,id=''){const audio=new Audio(path);audio.volume=Math.min(1,this.settings.sfxVolume*level);this.active.add(audio);let settled=false;const release=()=>{if(settled)return false;settled=true;this.active.delete(audio);return true;};const fail=()=>{if(release())this.playFallback(id,level);};audio.addEventListener('ended',release,{once:true});audio.addEventListener('error',fail,{once:true});audio.play().catch(fail);return true;}
  playFallback(id,level=1){const preset=SFX_FALLBACKS[id];if(!preset)return false;const AudioContext=window.AudioContext??window.webkitAudioContext;if(!AudioContext)return false;this.context??=new AudioContext();if(this.context.state==='suspended')this.context.resume().catch(()=>{});const [frequency,duration,type]=preset,osc=this.context.createOscillator(),gain=this.context.createGain(),start=this.context.currentTime;osc.type=type;osc.frequency.setValueAtTime(frequency,start);osc.frequency.exponentialRampToValueAtTime(Math.max(40,frequency*.72),start+duration);gain.gain.setValueAtTime(this.settings.sfxVolume*level,start);gain.gain.exponentialRampToValueAtTime(.0001,start+duration);osc.connect(gain).connect(this.context.destination);this.active.add(osc);osc.addEventListener('ended',()=>this.active.delete(osc),{once:true});osc.start(start);osc.stop(start+duration);return true;}
  stopAll(){for(const timer of this.timers){clearTimeout(timer);clearInterval(timer);}this.timers.clear();this.stopBGM({fade:0});for(const source of this.active){try{source.stop?.();source.pause?.();}catch{}}this.active.clear();}
}

return {AudioManager};})();
modules["js/managers/GuidanceManager.js"]=(()=>{
const INTRO_LINES=['照片記錄了我們想留下的瞬間。','朋友、家人、學校、去過的地方……','我們拍下它們，也分享它們。','但當一張照片離開你的手中，\n你還知道它會去到哪裡嗎？','有些資訊從來沒有消失。','它們只是散落在不同的地方，\n等待被重新拼起來。','而最近，\n城市裡開始出現一些奇怪的照片……','《NULL》','第一章'];
const CH2_OPENING_LINES=['你已經開始注意，\n那些藏在照片裡的資訊。','但看見，只是第一步。','當你親手按下「分享」——','資訊就開始離開你的手中。','CHAPTER 02\nSHARE\n分享'];

class GuidanceManager {
  constructor({gameState,saveManager,view,getMode,onIntroComplete,scenes=[]}){this.gameState=gameState;this.saveManager=saveManager;this.view=view;this.getMode=getMode;this.onIntroComplete=onIntroComplete;this.scenes=scenes;this.introIndex=0;this.modalOpen=false;this.pendingNotice=null;}
  startIntro(){this.introIndex=0;this.renderIntro();}
  renderIntro(){this.view.openIntro(INTRO_LINES[this.introIndex],this.introIndex,INTRO_LINES.length,{onContinue:()=>this.nextIntro(),onSkip:()=>this.finishIntro()});}
  nextIntro(){if(this.introIndex<INTRO_LINES.length-1){this.introIndex+=1;this.renderIntro();return;}this.finishIntro();}
  finishIntro(){this.gameState.set('flags.storyIntroductionSeen',true);this.saveManager.save();this.view.closeIntro();this.onIntroComplete?.();}
  startChapter2Opening({index=null,onComplete}={}){this.chapter2OpeningIndex=Math.max(0,Math.min(CH2_OPENING_LINES.length-1,index??this.gameState.get('flags.ch2OpeningIndex')??0));this.chapter2OpeningComplete=onComplete;this.gameState.set('flags.ch2OpeningStarted',true);this.gameState.set('flags.ch2OpeningIndex',this.chapter2OpeningIndex);this.saveManager.save();this.renderChapter2Opening();}
  renderChapter2Opening(){this.view.openIntro(CH2_OPENING_LINES[this.chapter2OpeningIndex],this.chapter2OpeningIndex,CH2_OPENING_LINES.length,{onContinue:()=>this.nextChapter2Opening(),onSkip:()=>this.finishChapter2Opening(),showSkip:false});}
  nextChapter2Opening(){if(this.chapter2OpeningIndex<CH2_OPENING_LINES.length-1){this.chapter2OpeningIndex+=1;this.gameState.set('flags.ch2OpeningIndex',this.chapter2OpeningIndex);this.saveManager.save();this.renderChapter2Opening();return;}this.finishChapter2Opening();}
  finishChapter2Opening(){this.gameState.set('flags.ch2OpeningSeen',true);this.gameState.set('flags.ch2OpeningStarted',false);this.gameState.set('flags.ch2OpeningIndex',null);this.saveManager.save();this.view.closeIntro();this.chapter2OpeningComplete?.();}
  openControls({automatic=false,battle=false}={}){if(this.modalOpen)return;this.modalOpen=true;this.gameState.set('playerMovementLocked',true);if(automatic)this.gameState.set(`flags.${battle?'battleTutorialSeen':'controlsTutorialSeen'}`,true);this.saveManager.save();this.view.openControls({battle,onClose:()=>this.closeModal()});}
  openJournal(){if(this.modalOpen)return;this.modalOpen=true;this.gameState.set('playerMovementLocked',true);const groups=this.journal();const opening=this.openingQuest();if(opening){groups.main=[opening];groups.completed=groups.completed.filter((entry)=>entry.id!=='chapter_complete');}const boardQuest=this.noticeBoardSideQuest();if(boardQuest)groups[boardQuest.completed?'completed':'side'].push(boardQuest);this.view.openJournal(groups,()=>this.closeModal());}
  closeModal(){this.modalOpen=false;this.view.closeModal();if(this.getMode?.()==='EXPLORATION')this.gameState.set('playerMovementLocked',false);this.saveManager.save();this.flushNotice();}
  onExploration(sceneId){this.syncMainQuest(sceneId);if(sceneId==='home_map'&&!this.gameState.get('flags.controlsTutorialSeen')){this.openControls({automatic:true});return;}this.flushNotice();}
  onBattle(enemyId){if(['sharer','tracker'].includes(enemyId)&&!this.gameState.get('flags.battleTutorialSeen'))this.openControls({automatic:true,battle:true});}
  discoverRin(){const completed=Boolean(this.gameState.get('sideQuests.rinPhotoInspection.completed'));const accepted=Boolean(this.gameState.get('sideQuests.rinPhotoInspection.accepted'));this.gameState.set('sideQuests.rinPhotoInspection.discovered',true);this.gameState.set('sideQuests.rinPhotoInspection.status',completed?'COMPLETED':accepted?'ACTIVE':'AVAILABLE');this.gameState.set('sideQuests.rinPhotoInspection.currentStage',completed?'completed':accepted?'inspect_photos':'talk_to_rin');this.saveManager.save();}
  openingQuest(){if(this.gameState.get('flags.ch2OpeningSceneActive')&&!this.gameState.get('flags.ch2PingCompleted'))return{id:'ch2_ping',title:'第二章 · SHARE',description:'家中傳來了 PING 通知。',objective:'查看 MIO 傳來的 PING 訊息。'};if(this.gameState.get('flags.ch2TravelToEventAvailable')&&!this.gameState.get('flags.ch2ArrivedAtEvent'))return{id:'ch2_travel',title:'第二章 · SHARE',description:'MIO 正在社區活動會場等你。',objective:'↘ 離家後沿右側道路往東南出口，按 E 前往活動會場。'};if(this.gameState.get('flags.ch2Started')&&this.gameState.get('quests.ch2_explore_event.stageId')==='find_mio')return{id:'ch2_find_mio',title:'第二章 · SHARE',description:'↗ 從入口往右上方，在會場中央偏右找 MIO。',objective:'在活動會場找到 MIO。'};return null;}
  syncMainQuest(sceneId=this.gameState.get('sceneId')){let quest=this.openingQuest()??this.currentMain(sceneId);if(['school_front','school_interior'].includes(sceneId)){const kaiComplete=Boolean(this.gameState.get('flags.talkedTo.kai'));quest={...quest,id:kaiComplete?'school_clues_after_kai':'find_kai',objective:kaiComplete?'前往照片異常區。':'在校舍裡找到 KAI，和他談談。'};}if(sceneId==='ch2_final_data_world'){const keeperComplete=Boolean(this.gameState.get('flags.ch2FinalPhotoKeeperIntroComplete'));quest={...quest,id:keeperComplete?'explore_final_data_world':'meet_final_photo_keeper',title:'資料世界',objective:keeperComplete?'沿著前方繼續探索。':'和入口附近的 PHOTO KEEPER 談談。',completed:false};}if(quest.id==='talk_parent_after_album')quest={...quest,title:sceneId==='home_map'?'和 PARENT 談談':'回到家中',objective:sceneId==='home_map'?'右下客廳，面向 PARENT 按 E 或點交談。':'到相簿房間左上出口按 E 返家。'};const previous=this.gameState.get('quests.ch1_guidance.currentStage');this.gameState.set('quests.ch1_guidance',{discovered:true,status:quest.completed?'COMPLETED':'ACTIVE',currentStage:quest.id,objective:quest.objective,progress:quest.progress??0,maxProgress:quest.maxProgress??1,completed:quest.completed});const goal=globalThis.document?.querySelector?.('#route48');
    if(goal)goal.textContent=quest.id==='ch2_find_mio'?quest.description:quest.objective||'';
    this.saveManager.save();if(previous&&previous!==quest.id&&!quest.completed)this.queueNotice(quest.objective);return quest;}
  noticeBoardSideObjective(sceneId){const scene=this.scenes.find((item)=>item.id===sceneId);const count=(scene?.entities??[]).filter((entity)=>entity.interaction?.noticeBoard).length;if(!count)return null;const state=this.gameState.get(`noticeBoardState.${sceneId}`)??{};if(!state.firstDiscoveryTriggered)return'調查附近的公布欄，看看照片和公告中留下了什麼。';if(count>1&&!state.secondDiscoveryTriggered)return'再看看附近其他的公告，也許能發現不同的線索。';return null;}
  noticeBoardObjective(){return null;}
  noticeBoardSideQuest(sceneId=this.gameState.get('sceneId')){const scene=this.scenes.find((item)=>item.id===sceneId);const count=(scene?.entities??[]).filter((entity)=>entity.interaction?.noticeBoard).length;if(!count)return null;const objective=this.noticeBoardSideObjective(sceneId);return{title:'公布欄調查',description:'看看照片與公告在環境中留下了哪些片段。',objective:objective??'這個區域的公布欄已調查完成。',completed:objective===null};}
  currentMain(sceneId=this.gameState.get('sceneId')){
    if(sceneId==='ch4_school'&&this.gameState.get('activeFlow.ch4.simPaused'))return {id:'resume_sim',title:'模擬暫停',description:'已保留訊息。',objective:'↗ 找右上方 RIN 續玩 SWITCH。'};
    if(sceneId==='ch4_school'&&this.gameState.get('activeFlow.ch4.stage')==='walk')return {id:'ch4_track',title:'運動會集合',description:'可以先找同學幫忙。',objective:'↓ 中央走廊向南到操場。選做：找 KAI、MIO、RIN。'};
    if(sceneId==='ch4_school'){
      const done=this.gameState.get('flags.ch4Complete');
      return {id:done?'ch4_complete':'ch4_rin',title:'第四章 · 通訊隱私與控制',description:'陪 RIN 處理私人對話。',objective:done?'第四章已完成':'到走廊右上方找 RIN，她在 MIO 左邊。',completed:!!done};
    }
    if(sceneId==='ch3_school'){
      if(this.gameState.get('flags.ch3Complete'))return {id:'ch3_complete',title:'第三章 · 星港快遞',description:'已查明三條連線。',objective:'第三章已完成',completed:true};
      const find=this.gameState.get('activeFlow.ch3.stage')==='find';
      return {id:find?'ch3_trace':'ch3_meet',title:'第三章 · 星港快遞',description:'查清楚遊戲如何取得和使用資料。',objective:find?'到右上方找 MIO 左邊的 RIN，核對航行紀錄。':'往右上方走，找 MIO 開啟遊戲。',completed:false};
    }const flag=(name)=>Boolean(this.gameState.get(`flags.${name}`));const noticeObjective=this.noticeBoardObjective(sceneId);if(flag('ch2Started')){const stage=this.gameState.get('quests.ch2_explore_event.stageId')??'explore_event_area';const objectives={explore_event_area:'逛逛活動會場。',meet_mio:'↗ 從入口往右上方找 MIO，按 E 交談。',go_photo_spot:'沿入口左側步道前往「一般拍照區」，和 MIO 會合。',share_echo_story:'決定照片的位置標示與發布時間。',post_photo_explore:'往右走近獎勵攤位，查看 ECHO 通知。',review_echo_reaction:'有空時查看 ECHO 的新通知。',observe_consequence:'繼續在會場走走，看看發布後的變化。',talk_mio_after_echo:'回去和 MIO 聊聊剛才的 ECHO 反應。',report_mio_consequence:'回到會場中央偏右找 MIO。',find_kai:'繼續逛逛活動會場。',meet_kai:'在活動會場自由探索。',act1_complete:'照片分享後的反應已經處理。',act2_activity_area:'到右上方的活動拍照區找 MIO。',act2_explore:'和 MIO、KAI 繼續逛活動會場。',act2_photo:'到右上方的活動拍照區，看看 MIO 的照片。',act2_consequence:'繼續探索，看看不同分享對象帶來的反應。',act2_reflection_complete:'往左上方的團體照區，留意舞台廣播。',meet_rin:'在活動會場找到 RIN。',group_photo:'到會場左上方的「團體照區」找大家拍合照。',act3_share:'決定是否先詢問，並選擇團體照的分享對象。',act3_repair:'回應大家對團體照分享範圍的想法。',prepare_to_leave:'準備離開。'};return{id:`ch2_${stage}`,title:'第二章 · SHARE',description:'社區活動正在進行。',objective:objectives[stage]??'逛逛活動會場。'};}if(flag('ch1Complete'))return{id:'chapter_complete',title:'第一章',description:'你完成了這段關於照片、分享與界線的旅程。',objective:'第一章已完成。',completed:true};if(flag('albumBattleComplete')||flag('albumAwaitingParent'))return{id:'talk_parent_after_album',title:'回到家中',description:'ALBUM 已經平靜下來。回家和 PARENT 談談。',objective:'回到家中和 PARENT 對話。'};if(flag('albumPhase2Complete'))return{id:'face_final_layer',title:'相簿房間',description:'ALBUM 還留下最後一層資料拼圖。',objective:'繼續面對 ALBUM。'};if(flag('albumPhase1Complete'))return{id:'face_exposure',title:'相簿房間',description:'回憶之後，照片的曝光仍在擴散。',objective:'繼續面對 ALBUM。'};if(flag('albumRoomUnlocked'))return{id:'enter_album_room',title:'通往相簿房間',description:'PHOTO KEEPER 已經打開前往深處的道路。',objective:'前往相簿房間。'};if(flag('memoryGalleryInvestigated'))return{id:'return_keeper',title:'回憶畫廊',description:'三組回憶都已經看過。',objective:'回去和 PHOTO KEEPER 談談。'};if(sceneId==='memory_gallery'&&!flag('memoryInvestigationUnlocked'))return{id:'meet_keeper',title:'回憶畫廊',description:'先找畫廊的守護者。',objective:'↗ 到右上方找 PHOTO KEEPER，按 E 交談。'};if(sceneId==='memory_gallery')return{id:'inspect_memories',title:'回憶畫廊',description:'畫廊裡散落著熟悉的照片。',objective:noticeObjective??'調查畫廊中的回憶照片。'};if(['album_town','data_world'].includes(sceneId)){const stage=this.gameState.get('quests.ch1_album_path.stageId');if(stage==='meet_album_allies')return{id:'album_allies',title:'不同的分享觀點',description:'你已經聽過幾種看待照片分享的方式。',objective:'繼續調查照片留下的線索。'};if(stage==='find_privacy_clue'||stage==='complete_photo_check')return{id:'album_clues',title:'照片留下的線索',description:'資料世界裡散落著照片帶來的資訊。',objective:'從八張照片挑三張，找出共同線索。'};return{id:'meet_keeper',title:'陌生的資料世界',description:'熟悉的照片變成了陌生的景象。',objective:'尋找能說明這裡狀況的人。'};}if(['school_front','school_interior'].includes(sceneId))return{id:'school_clues',title:'校園裡的照片',description:'奇怪的照片一路延伸到學校。',objective:noticeObjective??'在學校尋找 KAI 與其他線索。'};if(sceneId==='photo_street')return{id:'strange_photos',title:'奇怪的照片',description:'街道上出現了不自然的照片痕跡。',objective:noticeObjective??'沿著照片痕跡前往學校。'};if(sceneId==='neighborhood')return{id:'go_neighborhood',title:'前往學校',description:'東南側的活動會場還沒開放。',objective:'↑ 沿右側道路往北側照片街道，按 E 前往學校。'};if(['photo_choice_ask_first','photo_choice_family_only','photo_choice_post_now'].some((id)=>flag(id)))return{id:'leave_home',title:'離開家門',description:'你和 PARENT 已經談過照片分享的事情。',objective:'從家門前往社區。'};return{id:'talk_parent',title:'家中的照片',description:'PARENT 正準備分享一張照片。',objective:'和 PARENT 對話。'};}
  journal(){const main=this.openingQuest()??this.currentMain();const groups={main:[],side:[],partners:[],completed:[]};groups[main.completed?'completed':'main'].push(main);if(this.gameState.get('sideQuests.rinPhotoInspection.discovered')){const side=this.gameState.get('sideQuests.rinPhotoInspection')??{};const completed=side.status==='COMPLETED'||side.completed;groups[completed?'completed':'side'].push({title:'RIN 的照片檢查',description:'RIN 正準備挑選一些照片分享出去。幫她看看照片中是否藏著容易被忽略的資訊。',objective:side.currentStage==='return_to_rin'?'回去和 RIN 談談。':side.status==='ACTIVE'?'檢查 RIN 準備分享的照片。':'和 RIN 談談。',completed});}const partnerDetails={kai:'喜歡快速分享有趣照片的同學。',rin:'正在重新整理照片分享方式的同學。',mio:'會留意照片內容與分享範圍的同學。',photo_kid:'在資料世界收集照片線索的夥伴。',photo_keeper:'守護回憶畫廊與照片入口的夥伴。'};const partnerNames={kai:'KAI',rin:'RIN',mio:'MIO',photo_kid:'PHOTO KID',photo_keeper:'PHOTO KEEPER'};for(const id of this.gameState.get('partners.knownIds')??[])if(partnerNames[id])groups.partners.push({title:partnerNames[id],description:partnerDetails[id],partner:true});return groups;}
  queueNotice(objective){this.pendingNotice=objective;this.flushNotice();}
  flushNotice(){if(!this.pendingNotice||this.modalOpen||['DIALOGUE','BATTLE','PUZZLE','REFLECTION'].includes(this.getMode?.()))return;const text=this.pendingNotice;this.pendingNotice=null;this.view.showNotification(text);}
}


return {GuidanceManager};})();
modules["js/views/GuidanceView.js"]=(()=>{
class GuidanceView {
  constructor(root){this.root=root;this.intro=root.querySelector('#story-intro');this.introText=root.querySelector('#story-intro-text');this.introProgress=root.querySelector('#story-intro-progress');this.modal=root.querySelector('#guidance-modal');this.modalTitle=root.querySelector('#guidance-title');this.modalBody=root.querySelector('#guidance-body');this.notice=root.querySelector('#quest-notification');this.noticeTitle=root.querySelector('#quest-notification-title');this.noticeObjective=root.querySelector('#quest-notification-objective');this.noticeTimer=null;}
  openIntro(line,index,total,{onContinue,onSkip,showSkip=true}){this.hideGameScreens();this.intro.hidden=false;this.introText.textContent=line;this.introProgress.textContent=`${index+1}／${total}`;this.root.querySelector('#story-intro-continue').onclick=onContinue;const skip=this.root.querySelector('#story-intro-skip');skip.hidden=!showSkip;skip.onclick=onSkip;}
  closeIntro(){this.intro.hidden=true;}
  hideGameScreens(){['#title-screen','#dialogue-scene','#map-screen','#battle-screen','#puzzle-screen','#memory-investigation-screen','#reflection-screen','#chapter-summary-screen'].forEach((selector)=>{const node=this.root.querySelector(selector);if(node)node.hidden=true;});}
  openControls({battle=false,onClose}){this.focusModal();this.modal.dataset.panel='controls';this.modalTitle.textContent=battle?'首次戰鬥操作':'操作說明';const touch=this.root.dataset.touchCapable==='true';const exploration=touch?['移動：使用畫面方向控制器','互動：靠近並面向目標後，點擊畫面「互動」按鈕','操作說明與任務清單可由畫面按鈕開啟','對話、解謎與戰鬥皆可直接點擊畫面按鈕']:['移動：方向鍵或 WASD','互動：靠近並面向目標後按 E','操作說明：按 M','任務清單：按 J','對話：Enter 顯示下一句，Space 立即顯示全文'];const items=battle?['每回合從可用的戰鬥指令選擇一項行動。','「攻擊」造成傷害；「觀察」找出線索；「情緒」切換策略並消耗技能值。','PLAYER 行動後由敵方行動，再進入下一回合。']:exploration;this.modalBody.replaceChildren(this.list(items));this.root.querySelector('#guidance-close').onclick=onClose;}
  openJournal(groups,onClose){this.focusModal();this.modal.dataset.panel='journal';this.modalTitle.textContent='任務與夥伴';const labels={main:'主線任務',side:'支線任務',partners:'認識的夥伴',completed:'已完成'};const fragment=document.createDocumentFragment();for(const key of ['main','side','partners','completed']){const section=document.createElement('section');section.className='quest-group';const heading=document.createElement('h3');heading.textContent=labels[key];section.append(heading);const quests=groups[key]??[];if(!quests.length){const empty=document.createElement('p');empty.className='quest-empty';empty.textContent=key==='partners'?'尚未認識夥伴。':'目前沒有任務。';section.append(empty);}else for(const quest of quests){const article=document.createElement('article');article.className=`quest-entry${quest.partner?' partner-entry':''}`;const title=document.createElement('h4');title.textContent=quest.title;const description=document.createElement('p');description.textContent=quest.description;const objective=document.createElement('p');objective.className='quest-objective';objective.textContent=quest.partner?'關係：已認識':quest.completed?'狀態：已完成':`目前目標：${quest.objective}`;article.append(title,description,objective);section.append(article);}fragment.append(section);}this.modalBody.replaceChildren(fragment);this.root.querySelector('#guidance-close').onclick=onClose;}
  list(items){const list=document.createElement('ul');list.className='guidance-list';for(const text of items){const item=document.createElement('li');item.textContent=text;list.append(item);}return list;}
  focusModal(){
    this.previousFocus=document.activeElement;
    this.modal.hidden=false;
    const close=this.root.querySelector('#guidance-close');
    close.focus();
    this.trap=event=>{
      if(event.key==='Escape'||event.key==='Tab'){
        event.preventDefault();event.stopPropagation();
        if(event.key==='Escape')close.click();else close.focus();
      }
    };
    document.addEventListener('keydown',this.trap,true);
  }
  closeModal(){document.removeEventListener('keydown',this.trap,true);this.modal.hidden=true;this.previousFocus?.focus();this.modal.removeAttribute('data-panel');}
  showNotification(objective){clearTimeout(this.noticeTimer);this.noticeTitle.textContent='任務已更新';this.noticeObjective.textContent=objective;this.notice.hidden=false;requestAnimationFrame(()=>this.notice.classList.add('is-visible'));this.noticeTimer=setTimeout(()=>{this.notice.classList.remove('is-visible');setTimeout(()=>{this.notice.hidden=true;},220);},2600);}
}

return {GuidanceView};})();
modules["js/managers/ChapterSummaryManager.js"]=(()=>{
const STATIC_SLIDES=Object.freeze([
  {id:'opening',eyebrow:'第一章',title:'一開始——',lines:['那只是一張照片。','至少，看起來是這樣。'],tone:'quiet'},
  {id:'journey_path',eyebrow:'走過的地方',title:'從家中，到相簿深處',lines:['在 PLAYER HOME，PARENT 準備分享一張照片。','離開 NEIGHBORHOOD 後，PLAYER 遇見 RIN、KAI、MIO，也看見散落在 PHOTO STREET 與 SCHOOL 的照片。','PHOTO KID 與 PHOTO KEEPER 帶 PLAYER 穿過 MEMORY GALLERY，最後面對 ALBUM。'],image:'assets/images/memories/ch1/memory_parent_home.png'},
  {id:'a_photo',eyebrow:'一張照片',title:'記錄、回憶與分享',lines:['我們拍下照片。','留下回憶。','也把它分享給其他人。','KAI：「我只是發了一張照片。」'],image:'assets/images/memories/ch1/memory_parent_gym.png'},
  {id:'inside_photo',eyebrow:'照片裡有什麼？',title:'我們沒有特別注意的部分',keywords:['人物','制服','背景','活動','時間','地點','生活留下的痕跡'],lines:['很多時候，我們注意的是照片裡想拍的東西。','卻不一定注意到——照片同時拍進了什麼。'],image:'assets/environment/boards/school_interior_board.png'},
  {id:'other_people',eyebrow:'照片裡不只有自己',title:'其他人的生活片段',lines:['朋友、同學、老師，也可能出現在照片裡。','我想分享，不代表照片裡的每個人，都想被分享。'],image:'assets/puzzles/rin_photo_inspection/photo_07_prank.png'},
  {id:'sharer',eyebrow:'SHARER',title:'分享之後',lines:['按下分享之後——','照片不一定只停在原本的地方。','它可以被看到、被保存、被複製，再次被分享。'],effect:'copy'},
  {id:'tracker',eyebrow:'TRACKER',title:'線索',keywords:['制服','活動','時間','街道','交通','背景'],lines:['一張照片裡的資訊，也許不多。','但如果還有另一張呢？','不同地方留下的資訊，可以互相補足。'],effect:'connect'},
  {id:'album',eyebrow:'ALBUM',title:'拼起來',lines:['照片沒有自己說出完整答案。','是我們留下的資訊，一點一點連在了一起。'],effect:'profile'},
  {id:'core',eyebrow:'第一章',title:'分享之前，多看一眼',lines:['一張照片，也許看起來沒有什麼。','但照片裡留下的，不一定只有我們想分享的東西。','想一想照片裡有什麼。','想一想誰會看到。','也想一想，照片裡還有誰。'],tone:'clean'},
  {id:'kai_callback',eyebrow:'KAI',title:'「我只是發了一張照片。」',lines:['PLAYER：「……一張照片。」','真的只有一張照片嗎？'],tone:'quiet'},
  {id:'teaser',eyebrow:'下一章',title:'如果不是照片呢？',lines:['照片的問題，暫時告一段落。','但是——','我們每天留下的資訊，真的只有照片嗎？'],effect:'teaser'},
  {id:'teaser_questions',eyebrow:'新的資料訊號',title:'除了照片之外——',keywords:['文字呢？','搜尋呢？','位置呢？'],lines:['我們每天留下的那些痕跡呢？'],effect:'teaser'},
  {id:'final',eyebrow:'《NULL》',title:'第一章完成',lines:['第二章已開放，繼續前往活動會場。'],final:true,tone:'clean'}
]);

class ChapterSummaryManager{
  constructor({gameState,saveManager,view,audioManager,onMenu}){this.gameState=gameState;this.saveManager=saveManager;this.view=view;this.audioManager=audioManager;this.onMenu=onMenu;this.slides=[];this.index=0;}
  buildSlides(){const slides=STATIC_SLIDES.map((slide)=>({...slide,lines:[...(slide.lines??[])],keywords:[...(slide.keywords??[])]}));const journeyIndex=slides.findIndex((slide)=>slide.id==='kai_callback');slides.splice(journeyIndex,0,this.journeySlide());if(this.gameState.get('sideQuests.rinPhotoInspection.completed'))slides.splice(journeyIndex+1,0,{id:'rin_callback',eyebrow:'RIN',title:'照片檢查',lines:['「原來照片裡能看到的東西，比我想的還多。」','「下次發照片之前，我大概會多看一下背景了。」'],image:'assets/puzzles/rin_photo_inspection/photo_02_friends.png'});return slides;}
  journeySlide(){const items=['走過 PLAYER HOME，和 PARENT 談過照片分享','看見照片如何被分享、複製與重新連接','在 SCHOOL 遇見 KAI、MIO，並面對 SHARER 與 TRACKER','穿過 MEMORY GALLERY，面對 ALBUM'];const states=this.gameState.get('noticeBoardState')??{};if(Object.values(states).some((state)=>state?.secondDiscoveryTriggered))items.push('發現不同公告中的資訊可以互相連結');const rinDone=Boolean(this.gameState.get('sideQuests.rinPhotoInspection.completed'));return{id:'journey_review',eyebrow:'你的旅程',title:'第一章留下的片段',checks:items,sideQuest:{completed:rinDone,title:'RIN 的照片檢查',lines:rinDone?['你和 RIN 一起重新看了準備分享的照片。','有些照片沒有明顯問題；有些則值得在分享前多看一眼。']:['尚未完成']}};}
  start({index=null,final=false}={}){this.slides=this.buildSlides();const saved=this.gameState.get('activeFlow.summary.index');this.index=final?this.slides.findIndex((slide)=>slide.final):Math.max(0,Math.min(this.slides.length-1,index??saved??0));this.gameState.set('activeFlow.summary',{index:this.index});this.audioManager?.playBGM('REFLECTION',{fade:900});this.saveManager.save();this.render();}
  render(){const slide=this.slides[this.index];if(slide.id==='teaser'){this.audioManager?.playSFX('phase_transition',{volume:.28});this.audioManager?.stopBGM({fade:1800});this.gameState.set('flags.ch1TeaserSeen',true);}if(slide.final)this.audioManager?.stopBGM({fade:900});this.view.open(slide,{index:this.index,total:this.slides.length,onNext:()=>this.next(),onSkip:()=>this.skip(),onReview:()=>this.review(),onMenu:()=>this.menu()});}
  next(){if(this.index>=this.slides.length-1){this.complete();return;}this.index+=1;this.gameState.set('activeFlow.summary',{index:this.index});this.saveManager.save();this.render();}
  skip(){this.gameState.set('flags.ch1SummarySkipped',true);this.complete();this.index=this.slides.findIndex((slide)=>slide.final);this.render();}
  review(){this.index=this.slides.findIndex((slide)=>slide.id==='journey_review');this.gameState.set('activeFlow.summary',{index:this.index});this.saveManager.save();this.render();}
  complete(){this.gameState.set('flags.ch1SummarySeen',true);this.gameState.set('flags.ch1TeaserSeen',true);this.gameState.set('flags.ch1Complete',true);this.gameState.set('chapter','CH1_COMPLETE');this.gameState.set('activeFlow.summary',null);this.saveManager.save();}
  menu(){this.complete();this.view.close();this.onMenu?.();}
}

return {ChapterSummaryManager};})();
modules["js/views/ChapterSummaryView.js"]=(()=>{
class ChapterSummaryView{
  constructor(root){this.root=root;this.screen=root.querySelector('#chapter-summary-screen');this.eyebrow=root.querySelector('#summary-eyebrow');this.title=root.querySelector('#summary-title');this.visual=root.querySelector('#summary-visual');this.body=root.querySelector('#summary-body');this.progress=root.querySelector('#summary-progress');this.next=root.querySelector('#summary-next');this.skip=root.querySelector('#summary-skip');this.review=root.querySelector('#summary-review');this.menu=root.querySelector('#summary-menu');}
  hideScreens(){['#title-screen','#dialogue-scene','#map-screen','#battle-screen','#puzzle-screen','#memory-investigation-screen','#reflection-screen'].forEach((selector)=>{const node=this.root.querySelector(selector);if(node)node.hidden=true;});}
  open(slide,{index,total,onNext,onSkip,onReview,onMenu}){this.hideScreens();this.screen.hidden=false;this.screen.dataset.effect=slide.effect??'';this.screen.dataset.tone=slide.tone??'';this.eyebrow.textContent=slide.eyebrow;this.title.textContent=slide.title;this.progress.textContent=slide.final?'第一章旅程已保存':`${index+1}／${total}`;this.visual.replaceChildren();if(slide.image){const image=document.createElement('img');image.src=slide.image;image.alt=`${slide.title}回顧畫面`;this.visual.append(image);}else if(slide.effect){for(let i=0;i<8;i++){const fragment=document.createElement('i');fragment.setAttribute('aria-hidden','true');this.visual.append(fragment);}}this.body.replaceChildren();if(slide.keywords?.length){const words=document.createElement('div');words.className='summary-keywords';for(const text of slide.keywords){const span=document.createElement('span');span.textContent=text;words.append(span);}this.body.append(words);}for(const text of slide.lines??[]){const p=document.createElement('p');p.textContent=text;this.body.append(p);}if(slide.checks){const list=document.createElement('ul');list.className='journey-checks';for(const text of slide.checks){const item=document.createElement('li');item.textContent=`✓ ${text}`;list.append(item);}this.body.append(list);}if(slide.sideQuest){const aside=document.createElement('aside');aside.className='summary-sidequest';const heading=document.createElement('h3');heading.textContent='支線任務';const status=document.createElement('strong');status.textContent=`${slide.sideQuest.completed?'✓':'—'} ${slide.sideQuest.title}`;aside.append(heading,status,...slide.sideQuest.lines.map((text)=>{const p=document.createElement('p');p.textContent=text;return p;}));this.body.append(aside);}this.next.hidden=Boolean(slide.final);this.skip.hidden=Boolean(slide.final);this.review.hidden=!slide.final;this.menu.hidden=!slide.final;this.menu.textContent='前往下一章';this.next.onclick=onNext;this.skip.onclick=onSkip;this.review.onclick=onReview;this.menu.onclick=onMenu;}
  close(){this.screen.hidden=true;}
}

return {ChapterSummaryView};})();
modules["js/echo/EchoAssets.js"]=(()=>{
const ECHO_PHOTO_ASSETS = Object.freeze({
  'CH2-MIO-PHOTO-01': './assets/images/ch2/echo/ch2_mio_photo_01.png',
  'CH2-MIO-PHOTO-02': './assets/images/ch2/echo/ch2_mio_photo_02.png',
  'CH2-GROUP-PHOTO-01': './assets/images/ch2/echo/ch2_group_photo_01.png',
  'CH2-GAME-REWARD-BOOTH-BG': './assets/images/ch2/environment/ch2_game_reward_booth_bg.png'
});

const resolveEchoPhoto = (photo) => {
  if (!photo) return null;
  if (typeof photo === 'string') return { id: photo, src: ECHO_PHOTO_ASSETS[photo] ?? null, alt: 'ECHO 照片預覽' };
  return { id: photo.id, src: photo.src ?? ECHO_PHOTO_ASSETS[photo.id] ?? null, alt: photo.alt ?? 'ECHO 照片預覽' };
};

return {ECHO_PHOTO_ASSETS,resolveEchoPhoto};})();
modules["js/managers/EchoManager.js"]=(()=>{
const { resolveEchoPhoto }=modules["js/echo/EchoAssets.js"];

const LOCATION_VALUES = ['CURRENT_LOCATION', 'GENERAL_AREA', 'NO_LOCATION'];
const TIMING_VALUES = ['SHARE_NOW', 'SHARE_LATER'];
const AUDIENCE_VALUES = ['PUBLIC', 'FRIENDS', 'SELECTED', 'PRIVATE'];
const clone = (value) => structuredClone(value);

class EchoManager {
  constructor({ gameState, saveManager, view, onOpen, onClose, onCommit }) {
    this.gameState=gameState;this.saveManager=saveManager;this.view=view;this.onOpen=onOpen;this.onClose=onClose;this.onCommit=onCommit;this.session=null;
  }
  open(config={}) {
    const mode=config.mode==='STORY'?'STORY':'POST';
    this.session={
      id:config.id??`echo-${Date.now()}`,mode,photo:resolveEchoPhoto(config.photo),caption:config.caption??'',
      taggedCharacters:[...(config.taggedCharacters??[])],taggableCharacters:clone(config.taggableCharacters??[]),
      location:this.#initial(config.location,LOCATION_VALUES,'NO_LOCATION'),timing:this.#initial(config.timing,TIMING_VALUES,'SHARE_NOW'),
      audience:this.#initial(config.audience,AUDIENCE_VALUES,'FRIENDS'),selectedAudience:[...(config.selectedAudience??[])],
      selectedOptions:[...(config.selectedOptions??[])],controls:this.#controls(config.controls),audienceOptions:clone(config.audienceOptions??{}),
      contacts:clone(config.contacts??[]),allowSave:config.allowSave!==false,sourceEventId:config.sourceEventId??null,editPostId:config.editPostId??null
    };
    this.gameState.set('activeFlow.echo',{id:this.session.id,config:clone(config)});this.saveManager.save();this.onOpen?.(this.session);this.#render();return clone(this.session);
  }
  close(){if(!this.session)return false;this.view.close();this.gameState.set('activeFlow.echo',null);this.session=null;this.saveManager.save();this.onClose?.();return true;}
  select(kind,value){if(!this.session)return false;const allowed=kind==='location'?LOCATION_VALUES:kind==='timing'?TIMING_VALUES:kind==='audience'?AUDIENCE_VALUES:null;if(!allowed?.includes(value))return false;const rule=this.session.controls[kind];if(rule&&!rule.enabled||rule?.locked)return false;this.session[kind]=value;if(kind==='audience'&&value!=='SELECTED')this.session.selectedAudience=[];this.#persistSession();this.#render();return true;}
  setCaption(value=''){if(!this.session)return false;this.session.caption=String(value).slice(0,280);this.#persistSession();return true;}
  toggleTag(id){if(!this.session||!this.session.taggableCharacters.some((item)=>item.id===id))return false;const list=this.session.taggedCharacters;this.session.taggedCharacters=list.includes(id)?list.filter((value)=>value!==id):[...list,id];this.#persistSession();this.#render();return true;}
  toggleSelected(id){if(!this.session||this.session.audience!=='SELECTED'||!this.session.contacts.some((item)=>item.id===id))return false;const list=this.session.selectedAudience;this.session.selectedAudience=list.includes(id)?list.filter((value)=>value!==id):[...list,id];this.#persistSession();this.#render();return true;}
  publish(){return this.#commit('POSTED');}
  saveForLater(){if(!this.session?.allowSave)return null;this.session.timing='SHARE_LATER';return this.#commit('DRAFT');}
  changeAudience(postId,audience,selectedAudience=[]){if(!AUDIENCE_VALUES.includes(audience))return false;const updated=this.#updateHistory(postId,(post)=>({...post,audience,selectedAudience:audience==='SELECTED'?[...selectedAudience]:[]}));if(updated)this.#notify('分享對象已更新。',postId);return updated;}
  deletePost(postId){const updated=this.#updateHistory(postId,(post)=>({...post,deleted:true,status:'DELETED'}));if(updated)this.#notify('貼文已刪除。',postId);return updated;}
  history(){const state=this.gameState.get('echo')??{};return [...(state.posts??[]),...(state.drafts??[])].sort((a,b)=>a.order-b.order);}
  notifications(){return this.gameState.get('echo.notifications')??[];}
  #initial(config,values,fallback){const value=typeof config==='string'?config:config?.value;return values.includes(value)?value:fallback;}
  #controls(controls={}){const normalize=(value)=>({visible:value?.visible!==false,enabled:value?.enabled!==false,locked:Boolean(value?.locked)});return {tag:normalize(controls.tag),location:normalize(controls.location),timing:normalize(controls.timing),audience:normalize(controls.audience)};}
  #record(status){const echo=this.gameState.get('echo')??{drafts:[],posts:[],notifications:[],nextOrder:1};const order=echo.nextOrder??1;const record={id:this.session.id,contentId:this.session.photo?.id??null,type:this.session.mode,caption:this.session.caption,taggedCharacters:[...this.session.taggedCharacters],location:this.session.location,timing:this.session.timing,audience:this.session.audience,selectedAudience:[...this.session.selectedAudience],status,posted:status==='POSTED',deleted:false,timestamp:new Date().toISOString(),order,sourceEventId:this.session.sourceEventId};const key=status==='POSTED'?'posts':'drafts';echo[key]=[...(echo[key]??[]),record];echo.nextOrder=order+1;this.gameState.set('echo',echo);return record;}
  #commit(status){if(!this.session)return null;if(this.session.audience==='SELECTED'&&!this.session.selectedAudience.length){this.view.notify('請至少選擇一位觀看對象。');return null;}let record;if(this.session.editPostId){this.#updateHistory(this.session.editPostId,(post)=>{record={...post,audience:this.session.audience,selectedAudience:this.session.audience==='SELECTED'?[...this.session.selectedAudience]:[]};return record;});if(!record)return null;this.#notify('分享對象已更新。',record.id);}else{record=this.#record(status);this.#notify(status==='POSTED'?'已發布到 ECHO。':'已儲存，之後可以再發布。',record.id);}this.onCommit?.(clone(record),clone(this.session));this.saveManager.save();this.close();return record;}
  #persistSession(){const flow=this.gameState.get('activeFlow.echo');if(!flow?.config)return;this.gameState.set('activeFlow.echo',{...flow,config:{...flow.config,caption:this.session.caption,taggedCharacters:[...this.session.taggedCharacters],location:{value:this.session.location},timing:{value:this.session.timing},audience:{value:this.session.audience},selectedAudience:[...this.session.selectedAudience]}});this.saveManager.save();}
  #updateHistory(id,updater){const echo=this.gameState.get('echo');let found=false;for(const key of ['posts','drafts'])echo[key]=(echo[key]??[]).map((post)=>{if(post.id!==id)return post;found=true;return updater(post);});if(found){this.gameState.set('echo',echo);this.saveManager.save();}return found;}
  #notify(message,postId=null){const items=this.gameState.get('echo.notifications')??[];this.gameState.set('echo.notifications',[...items,{id:`echo-notice-${items.length+1}`,message,postId,order:items.length+1}]);this.view.notify(message);}
  #render(){this.view.open(this.session,{onClose:()=>this.close(),onSelect:(kind,value)=>this.select(kind,value),onCaption:(value)=>this.setCaption(value),onToggleTag:(id)=>this.toggleTag(id),onToggleSelected:(id)=>this.toggleSelected(id),onPost:()=>this.publish(),onSave:()=>this.saveForLater()});}
}

return {EchoManager};})();
modules["js/views/EchoView.js"]=(()=>{
const LABELS={STORY:'限時內容',POST:'貼文',CURRENT_LOCATION:'目前位置',GENERAL_AREA:'大致區域',NO_LOCATION:'不顯示位置',SHARE_NOW:'現在發布',SHARE_LATER:'稍後發布',PUBLIC:'公開',FRIENDS:'朋友',SELECTED:'特定對象',PRIVATE:'僅自己'};
const FRIEND_GROUPS=['Close Friend','Classmate','Old Classmate','Club Member','Event Contact','Other Contact'];

class EchoView {
  constructor(root){this.root=root;this.screen=root.querySelector('#echo-screen');this.photo=root.querySelector('#echo-photo');this.photoFallback=root.querySelector('#echo-photo-fallback');this.caption=root.querySelector('#echo-caption');this.mode=root.querySelector('#echo-mode');this.title=root.querySelector('#echo-title');this.form=root.querySelector('#echo-form');this.notice=root.querySelector('#echo-notification');this.sessionId=null;this.stage='preview';this.openSetting=null;}
  open(session,handlers){
    if(this.sessionId!==session.id){this.sessionId=session.id;this.stage='preview';this.openSetting=null;}
    this.root.querySelectorAll('#title-screen,#dialogue-scene,#battle-screen,#puzzle-screen,#memory-investigation-screen,#reflection-screen,#chapter-summary-screen').forEach((node)=>node.hidden=true);
    this.screen.hidden=false;this.mode.textContent=`${LABELS[session.mode]} · ECHO`;if(document.activeElement!==this.caption)this.caption.value=session.caption;this.caption.readOnly=Boolean(session.editPostId);this.screen.querySelector('[data-echo-action="post"]').textContent=session.editPostId?'儲存變更':'分享';this.caption.oninput=()=>handlers.onCaption(this.caption.value);this.#photo(session.photo);this.#renderStage(session,handlers);
    this.screen.querySelectorAll('[data-echo-action="close"]').forEach((button)=>button.onclick=handlers.onClose);
    this.screen.querySelector('[data-echo-action="next"]').onclick=()=>{this.stage='compose';this.#renderStage(session,handlers);};
    this.screen.querySelector('[data-echo-action="post"]').onclick=handlers.onPost;
    const save=this.screen.querySelector('[data-echo-action="save"]');save.hidden=!session.allowSave;save.onclick=handlers.onSave;
  }
  close(){this.screen.hidden=true;this.photo.removeAttribute('src');this.form.replaceChildren();this.notice.hidden=true;this.sessionId=null;this.stage='preview';this.openSetting=null;}
  notify(message){this.notice.textContent=message;this.notice.hidden=!message;}
  #photo(photo){this.photo.hidden=!photo?.src;this.photoFallback.hidden=Boolean(photo?.src);if(photo?.src){this.photo.src=photo.src;this.photo.alt=photo.alt;}else this.photoFallback.textContent=photo?.id?`${photo.id}\n照片素材尚未接入`:'尚未選擇照片';}
  #renderStage(session,handlers){
    const preview=this.stage==='preview';this.screen.dataset.echoStage=this.stage;this.title.textContent=preview?'照片預覽':session.editPostId?'修改分享對象':session.sourceEventId==='ch2_act1_mio_story'?'朋友限定 · 背景也可能透露地點':'新貼文';
    this.screen.querySelector('[data-echo-action="next"]').hidden=!preview;this.screen.querySelector('.echo-compose').hidden=preview;this.screen.querySelector('.echo-actions').hidden=preview;this.screen.querySelector('.echo-bottom-nav').hidden=preview;
    if(preview){this.form.replaceChildren();return;}
    const tagLabel=session.taggedCharacters.length?session.taggedCharacters.map((id)=>session.taggableCharacters.find((item)=>item.id===id)?.label??id).join('、'):'尚未標註';
    this.form.replaceChildren(this.#settingRow('標註人物','tag',tagLabel,this.#tagSelector(session,handlers),session.controls.tag),this.#settingRow('新增位置','location',LABELS[session.location],this.#selector('選擇位置','location',['CURRENT_LOCATION','GENERAL_AREA','NO_LOCATION'],session,handlers),session.controls.location),this.#settingRow('分享對象','audience',LABELS[session.audience],this.#selector('選擇分享對象','audience',['PUBLIC','FRIENDS','SELECTED','PRIVATE'],session,handlers),session.controls.audience),this.#settingRow('其他設定','timing',LABELS[session.timing],this.#selector('發布時間','timing',['SHARE_NOW','SHARE_LATER'],session,handlers),session.controls.timing));
    const reach=document.createElement('p');
    reach.className='echo-reach49';
    const group=session.audience==='PUBLIC'?'公開 · 陌生人也看得到':session.audience==='FRIENDS'?'朋友 · 包含以前的同學':session.audience==='PRIVATE'?'僅自己可見':session.audience==='SELECTED'?'指定對象 · '+session.selectedAudience.length+' 人':'依目前分享範圍';
    reach.textContent=group+'。'+(session.location==='CURRENT_LOCATION'?(session.timing==='SHARE_NOW'?'現在發文，讀者可能知道你人在哪裡。':'稍後發布仍會留下拍攝地點。'):session.location==='GENERAL_AREA'?'仍能看見大致區域。':'背景仍可能透露地點。');
    this.form.append(reach);
    if(session.audience==='FRIENDS')this.form.append(this.#friendsPreview());if(session.audience==='SELECTED')this.form.append(this.#selectedAudience(session,handlers));
  }
  #settingRow(title,kind,value,detail,rule={visible:true,enabled:true,locked:false}){const section=document.createElement('section');section.className='echo-setting';section.hidden=rule.visible===false;const button=document.createElement('button');button.type='button';button.className='echo-setting-row';button.disabled=rule.enabled===false||rule.locked||!detail;button.innerHTML=`<span>${title}</span><span><small>${value}</small> ›</span>`;button.setAttribute('aria-expanded',String(this.openSetting===kind));if(detail){detail.hidden=this.openSetting!==kind;button.onclick=()=>{this.openSetting=this.openSetting===kind?null:kind;detail.hidden=this.openSetting!==kind;button.setAttribute('aria-expanded',String(this.openSetting===kind));};}section.append(button);if(detail)section.append(detail);return section;}
  #selector(title,kind,values,session,handlers){const rule=session.controls[kind];const field=document.createElement('fieldset');field.className='echo-selector';field.hidden=!rule.visible;field.disabled=!rule.enabled||rule.locked;const legend=document.createElement('legend');legend.textContent=title;field.append(legend,...values.map((value)=>{const button=document.createElement('button');button.type='button';button.textContent=LABELS[value];button.dataset.echoValue=value;button.setAttribute('aria-pressed',String(session[kind]===value));button.onclick=()=>handlers.onSelect(kind,value);return button;}));return field;}
  #tagSelector(session,handlers){const field=document.createElement('fieldset');field.className='echo-selected-audience echo-tag-selector';const legend=document.createElement('legend');legend.textContent='標記人物';field.append(legend,...session.taggableCharacters.map((character)=>{const label=document.createElement('label');const input=document.createElement('input');input.type='checkbox';input.checked=session.taggedCharacters.includes(character.id);input.onchange=()=>handlers.onToggleTag(character.id);label.append(input,document.createTextNode(character.label??character.id));return label;}));if(!session.taggableCharacters.length){const empty=document.createElement('p');empty.textContent='目前沒有可標記人物。';field.append(empty);}return field;}
  #friendsPreview(){const section=document.createElement('section');section.className='echo-audience-preview';const heading=document.createElement('h3');heading.textContent='這則內容會顯示給朋友';const list=document.createElement('ul');for(const group of FRIEND_GROUPS){const item=document.createElement('li');item.textContent=group;list.append(item);}section.append(heading,list);return section;}
  #selectedAudience(session,handlers){const field=document.createElement('fieldset');field.className='echo-selected-audience';const legend=document.createElement('legend');legend.textContent='選擇觀看對象';field.append(legend,...session.contacts.map((contact)=>{const label=document.createElement('label');const input=document.createElement('input');input.type='checkbox';input.checked=session.selectedAudience.includes(contact.id);input.onchange=()=>handlers.onToggleSelected(contact.id);label.append(input,document.createTextNode(contact.label??contact.id));return label;}));if(!session.contacts.length){const empty=document.createElement('p');empty.textContent='本次事件沒有可選對象。';field.append(empty);}return field;}
}

return {EchoView};})();
modules["js/views/PhoneView.js"]=(()=>{
const OPENING_MESSAGES = [
  '你今天有空嗎？',
  '附近有個社區活動',
  '好像滿多東西可以逛的',
  '我等等要過去',
  'RIN 他們好像也會去',
  '你要不要一起來？'
];

const PING_REPLIES = Object.freeze({
  A: { player: '好啊，我等等過去。', mio: ['好～', '我先去逛一下', '你到了再找我！'] },
  B: { player: '你們已經到了嗎？', mio: ['我剛到～', 'RIN 好像已經跑去逛了', '你到了再找我！'] },
  C: { player: '那邊有什麼？', mio: ['我也還沒逛完 XD', '好像有拍照區跟一些活動攤位', '你自己來看啦', '到了再找我！'] }
});

class PhoneView {
  constructor(root) {
    this.root = root;
    this.notification = root.querySelector('#phone-notification');
    this.screen = root.querySelector('#phone-screen');
    this.content = root.querySelector('#phone-content');
    this.closeButton = root.querySelector('#phone-close');
    this.onOpen = null; this.onReply = null; this.onClose = null;
    this.boundClick = (event) => this.handleClick(event);
    this.boundKeydown = (event) => { if (event.key === 'Escape' && !this.screen?.hidden) this.onClose?.(); };
    root.addEventListener('click', this.boundClick);
    document.addEventListener('keydown', this.boundKeydown);
  }

  bind({ onOpen, onReply, onClose }) { this.onOpen = onOpen; this.onReply = onReply; this.onClose = onClose; }
  showNotification({app='PING',title='PING · MIO',message='「你今天有空嗎？」'}={}) { if (!this.notification) return;this.notification.querySelector('strong').textContent=title;this.notification.querySelector('small').textContent=message;this.notification.querySelector('.phone-notification-mark').textContent=app==='ECHO'?'E':'P';this.notification.setAttribute('aria-label',`開啟 ${app} 通知`);this.notification.hidden = false;const link=this.root?.querySelector?.('#unread48')??globalThis.document?.querySelector?.('#unread48');if(link){link.hidden=false;link.textContent=app+' 未讀'} }
  hideNotification() { const link=globalThis.document?.querySelector?.('#unread48');if(link)link.hidden=true; if (this.notification) this.notification.hidden = true; }
  close() { if (this.screen) this.screen.hidden = true; }

  handleClick(event) {
    const action = event.target.closest('[data-phone-action]')?.dataset.phoneAction;
    if (!action) return;
    if (action === 'open') this.onOpen?.();
    else if (action === 'close') this.onClose?.();
    else if (action.startsWith('reply-')) this.onReply?.(action.slice(-1));
    else if (action === 'ping') this.renderPing(this.reply);
    else if (action === 'echo') this.renderReference('ECHO', '拍完照片後，可以在這裡使用既有的 ECHO 貼文功能。');
    else if (action === 'notifications') this.renderReference('通知', 'MIO 在 PING 傳來了一則訊息。');
  }

  open(reply = null) {
    this.reply = reply;
    if (this.screen) this.screen.hidden = false;
    this.renderPing(reply);
  }

  message(text, side = 'mio') {
    const row = document.createElement('p');
    row.className = `phone-message phone-message--${side}`;
    row.textContent = text;
    return row;
  }

  renderPing(reply = null) {
    this.reply = reply;
    if (!this.content) return;
    const fragment = document.createDocumentFragment();
    const heading = document.createElement('header');
    heading.className = 'phone-conversation-header';
    heading.innerHTML = '<span class="phone-avatar">M</span><div><strong>MIO</strong><small>PING 私人訊息</small></div>';
    fragment.append(heading);
    const thread = document.createElement('div'); thread.className = 'phone-thread';
    OPENING_MESSAGES.forEach((line) => thread.append(this.message(line)));
    if (reply && PING_REPLIES[reply]) {
      const branch = PING_REPLIES[reply];
      thread.append(this.message(branch.player, 'player'));
      branch.mio.forEach((line) => thread.append(this.message(line)));
      thread.append(this.message('等等見～'));
    }
    fragment.append(thread);
    if (!reply) {
      const choices = document.createElement('div'); choices.className = 'phone-replies';
      Object.entries(PING_REPLIES).forEach(([id, branch]) => {
        const button = document.createElement('button'); button.type = 'button';
        button.dataset.phoneAction = `reply-${id}`; button.textContent = branch.player; choices.append(button);
      });
      fragment.append(choices);
    } else {
      const hint = document.createElement('p'); hint.className = 'phone-complete-hint'; hint.textContent = '關閉 NULL PHONE 後，就可以出門前往活動會場。'; fragment.append(hint);
    }
    this.content.replaceChildren(fragment);
    this.setActiveApp('ping');
    queueMicrotask(() => { const threadNode = this.content?.querySelector('.phone-thread'); if (threadNode) threadNode.scrollTop = threadNode.scrollHeight; });
  }

  renderReference(title, text) {
    if (!this.content) return;
    const panel = document.createElement('section'); panel.className = 'phone-reference';
    const heading = document.createElement('h2'); heading.textContent = title;
    const copy = document.createElement('p'); copy.textContent = text;
    panel.append(heading, copy); this.content.replaceChildren(panel); this.setActiveApp(title.toLowerCase());
  }

  setActiveApp(app) {
    this.screen?.querySelectorAll('[data-phone-action="ping"], [data-phone-action="echo"], [data-phone-action="notifications"]').forEach((button) => button.classList.toggle('is-active', button.dataset.phoneAction === app));
  }
}

return {PING_REPLIES,PhoneView};})();
modules["js/managers/PhoneManager.js"]=(()=>{
const { PING_REPLIES }=modules["js/views/PhoneView.js"];

class PhoneManager {
  constructor({ gameState, saveManager, view, onOpen, onComplete, onClose, onEchoReaction }) {
    this.gameState = gameState; this.saveManager = saveManager; this.view = view;
    this.onOpen = onOpen; this.onComplete = onComplete; this.onClose = onClose; this.onEchoReaction = onEchoReaction;
    view.bind({ onOpen: () => this.open(), onReply: (reply) => this.selectReply(reply), onClose: () => this.close() });
  }

  presentNotification() {
    if (this.gameState.get('flags.ch2PingCompleted')) return;
    this.gameState.set('flags.ch2PingNotificationShown', true);
    this.saveManager.save(); this.view.showNotification({app:'PING',title:'PING · MIO',message:'「你今天有空嗎？」'});
  }

  presentEchoReactionNotification(message='1 則新通知') {
    if (!this.gameState.get('flags.ch2EchoReactionAvailable') || this.gameState.get('flags.ch2EchoReactionSeen')) return;
    this.gameState.set('flags.ch2EchoReactionNotificationShown', true);
    this.saveManager.save(); this.view.showNotification({app:'ECHO',title:'ECHO',message});
  }

  open() {
    if (this.gameState.get('flags.ch2EchoReactionAvailable') && !this.gameState.get('flags.ch2EchoReactionSeen')) {
      this.view.hideNotification(); this.onOpen?.(); this.onEchoReaction?.(); return;
    }
    if (this.gameState.get('flags.ch2PingCompleted') && !this.gameState.get('flags.ch2OpeningSceneActive')) return;
    this.view.hideNotification();
    this.gameState.set('flags.ch2PingOpened', true);
    this.saveManager.save(); this.onOpen?.();
    this.view.open(this.gameState.get('flags.ch2PingReply') ?? null);
  }

  selectReply(reply) {
    if (!PING_REPLIES[reply] || this.gameState.get('flags.ch2PingCompleted')) return;
    this.gameState.set('flags.ch2PingReply', reply);
    this.gameState.set('flags.ch2PingCompleted', true);
    this.gameState.set('flags.ch2TravelToEventAvailable', true);
    this.saveManager.save(); this.view.open(reply); this.onComplete?.(reply);
  }

  close() {
    this.view.close(); this.onClose?.();
    if (!this.gameState.get('flags.ch2PingCompleted')) this.view.showNotification({app:'PING',title:'PING · MIO',message:'「你今天有空嗎？」'});
  }

  hide() { this.view.hideNotification(); this.view.close(); }
}

return {PhoneManager};})();
modules["js/final/Ch2FinalSnapshot.js"]=(()=>{
const { canCharacterSeePost }=modules["js/echo/EchoVisibility.js"];

const AUDIENCES=new Set(['PUBLIC','FRIENDS','SELECTED','PRIVATE']);
const LOCATIONS=new Set(['CURRENT_LOCATION','GENERAL_AREA','NO_LOCATION']);
const TIMINGS=new Set(['SHARE_NOW','SHARE_LATER']);
const DISCLOSURE_FIELDS=new Set(['nickname','ageRange','platform','email','phone','school','birthday','gameId']);
const REWARDS=new Set(['coins','equipment','skin']);
const clone=(value)=>structuredClone(value);
const unique=(values)=>[...new Set((values??[]).filter((value)=>typeof value==='string'&&value.length))];

function read(source,path){if(source&&typeof source.get==='function')return source.get(path);return String(path).split('.').filter(Boolean).reduce((current,key)=>current?.[key],source);}
function allEchoRecords(source){const echo=read(source,'echo')??{};return [...(echo.posts??[]),...(echo.drafts??[])].filter(Boolean);}
function canonicalRecord(source,{idPath,sourceEventId}){const records=allEchoRecords(source);const id=idPath?read(source,idPath):null;return records.filter((record)=>(id&&record.id===id)||record.sourceEventId===sourceEventId).sort((a,b)=>(b.order??0)-(a.order??0))[0]??null;}

function normalizeRecord(record,fallback={}){
  if(!record&&!fallback.available)return null;
  const actual=record??fallback;const deleted=Boolean(actual.deleted||actual.status==='DELETED');const audience=AUDIENCES.has(actual.audience)?actual.audience:null;
  return{source:record?'echo':'legacy_flags',contentId:actual.contentId??fallback.contentId??null,sourceEventId:actual.sourceEventId??fallback.sourceEventId??null,caption:typeof actual.caption==='string'?actual.caption:null,taggedCharacters:unique(actual.taggedCharacters),location:LOCATIONS.has(actual.location)?actual.location:null,timing:TIMINGS.has(actual.timing)?actual.timing:null,audience,selectedAudience:audience==='SELECTED'?unique(actual.selectedAudience):[],status:deleted?'DELETED':actual.status??(actual.posted?'POSTED':null),posted:Boolean(actual.posted||actual.status==='POSTED'||deleted),deleted};
}

function legacyPhoto01(source){const location={current:'CURRENT_LOCATION',general:'GENERAL_AREA',none:'NO_LOCATION'}[read(source,'flags.act1LocationMode')];const timing={now:'SHARE_NOW',later:'SHARE_LATER'}[read(source,'flags.act1Timing')];return{available:Boolean(read(source,'flags.ch2Act1EchoDecided')||location||timing),contentId:'CH2-MIO-PHOTO-01',sourceEventId:'ch2_act1_mio_story',location,timing,audience:'FRIENDS',status:'POSTED',posted:true};}
function legacyPhoto02(source){const audience={public:'PUBLIC',friends:'FRIENDS',selected:'SELECTED',private:'PRIVATE'}[read(source,'flags.act2Audience')];return{available:Boolean(read(source,'flags.ch2Act2PostCompleted')||audience),contentId:'CH2-MIO-PHOTO-02',sourceEventId:'ch2_act2_mio_post',location:'NO_LOCATION',timing:'SHARE_NOW',audience,selectedAudience:read(source,'flags.act2SelectedAudience')??[],status:'POSTED',posted:true};}
function legacyGroupPhoto(source){const audience={public:'PUBLIC',friends:'FRIENDS',selected:'SELECTED',private:'PRIVATE'}[read(source,'flags.groupPhotoAudience')];const deleted=Boolean(read(source,'flags.postDeleted'));return{available:Boolean(read(source,'flags.ch2GroupPhotoPostCompleted')||audience||deleted),contentId:'CH2-GROUP-PHOTO-01',sourceEventId:'ch2_act3_group_post',location:'NO_LOCATION',timing:'SHARE_NOW',audience,selectedAudience:read(source,'flags.groupPhotoSelectedAudience')??[],status:deleted?'DELETED':'POSTED',posted:true,deleted};}

function optionalDisclosure(source){
  const categories=unique(read(source,'flags.surveyDataShared')).filter((field)=>DISCLOSURE_FIELDS.has(field));const first=read(source,'flags.firstReward')??read(source,'flags.surveyRewardType');const second=read(source,'flags.secondReward');const bonusAudience={public:'PUBLIC',friends:'FRIENDS',selected:'SELECTED',private:'PRIVATE'}[read(source,'flags.bonusShareAudience')]??null;
  return{rewardBooth:{discovered:Boolean(read(source,'flags.surveyDiscovered')),started:Boolean(read(source,'flags.surveyStarted')),cancelled:Boolean(read(source,'flags.surveyCancelled')),completed:Boolean(read(source,'flags.surveyCompleted')),providedCategories:categories,rewards:[first,second].filter((reward)=>REWARDS.has(reward)),bonusShare:{choice:read(source,'flags.bonusShareChoice')??null,completed:Boolean(read(source,'flags.bonusShareCompleted')),audience:bonusAudience,selectedAudience:bonusAudience==='SELECTED'?unique(read(source,'flags.bonusShareSelectedAudience')):[]}},lookingForMio:{eligible:Boolean(read(source,'flags.ch2LookingForMioEligible')),encountered:Boolean(read(source,'flags.mioFollowerEncountered')),response:read(source,'flags.ch2LookingForMioResponse')??null,reported:Boolean(read(source,'flags.mioFollowerReportedToMio')),resolved:Boolean(read(source,'flags.mioFollowerConsequenceComplete'))}};
}

function synthesizeFragments(snapshot){
  const fragments=[];const connections=[];const ids=new Set();const add=(fragment)=>{fragments.push(fragment);ids.add(fragment.id);return fragment.id;};const connect=(from,to,relation)=>{if(ids.has(from)&&ids.has(to))connections.push({from,to,relation});};
  const addPost=(source,post)=>{if(!post)return;const photo=add({id:`${source}.photo`,type:'PHOTO',source,value:post.contentId,explicit:true,optional:false});if(post.location&&post.location!=='NO_LOCATION')connect(photo,add({id:`${source}.location`,type:'LOCATION',source,value:post.location,explicit:true,optional:false}),'contains_explicit_location');if(post.timing)connect(photo,add({id:`${source}.timing`,type:'TIMING',source,value:post.timing,explicit:true,optional:false}),'has_sharing_timing');for(const characterId of post.taggedCharacters)connect(photo,add({id:`${source}.tag.${characterId}`,type:'TAG',source,value:characterId,explicit:true,optional:false}),'tags_character');if(post.audience)connect(photo,add({id:`${source}.audience`,type:'AUDIENCE',source,value:{mode:post.audience,selected:post.selectedAudience},explicit:true,optional:false}),'visible_to_audience');connect(photo,add({id:`${source}.persistence`,type:'POST_PERSISTENCE',source,value:{status:post.status,posted:post.posted,deleted:post.deleted},explicit:true,optional:false}),'has_current_post_state');};
  addPost('photo01',snapshot.photo01);addPost('photo02',snapshot.photo02);addPost('groupPhoto',snapshot.groupPhoto?.post);
  if(snapshot.groupPhoto?.post){const consent=add({id:'groupPhoto.consent',type:'CONSENT',source:'groupPhoto',value:{asked:snapshot.groupPhoto.consentAsked,preference:snapshot.groupPhoto.rinPreference},explicit:true,optional:false});connect('groupPhoto.photo',consent,'has_consent_context');if(snapshot.groupPhoto.repairAction)connect('groupPhoto.photo',add({id:'groupPhoto.repair',type:'REPAIR',source:'groupPhoto',value:snapshot.groupPhoto.repairAction,explicit:true,optional:false}),'has_repair_outcome');}
  const booth=snapshot.optionalDisclosure.rewardBooth;if(booth.completed&&booth.providedCategories.length){const disclosure=add({id:'rewardBooth.disclosure',type:'OPTIONAL_DISCLOSURE',source:'rewardBooth',value:booth.providedCategories,explicit:true,optional:true});if(booth.rewards.length)connect(disclosure,add({id:'rewardBooth.reward',type:'REWARD',source:'rewardBooth',value:booth.rewards,explicit:true,optional:true}),'associated_with_reward');}
  const looking=snapshot.optionalDisclosure.lookingForMio;if(looking.encountered)connect('photo01.photo',add({id:'photo01.contextualInference',type:'CONTEXTUAL_INFERENCE',source:'lookingForMio',value:{response:looking.response,reported:looking.reported,resolved:looking.resolved},explicit:false,optional:true}),'supported_real_world_inference');
  return{fragments,connections};
}

function buildCh2FinalSnapshot(source){
  const photo01=normalizeRecord(canonicalRecord(source,{sourceEventId:'ch2_act1_mio_story'}),legacyPhoto01(source));const photo02=normalizeRecord(canonicalRecord(source,{idPath:'flags.act2PostId',sourceEventId:'ch2_act2_mio_post'}),legacyPhoto02(source));const groupPost=normalizeRecord(canonicalRecord(source,{idPath:'flags.groupPhotoPostId',sourceEventId:'ch2_act3_group_post'}),legacyGroupPhoto(source));const optional=optionalDisclosure(source);
  const snapshot={version:1,photo01,photo02:photo02?{...photo02,rinVisible:canCharacterSeePost(photo02,'rin',{friendIds:['mio','kai','rin']})}:null,groupPhoto:groupPost?{post:groupPost,originalAudience:read(source,"flags.originalGroupAudience")??groupPost.audience,askedAgain:Boolean(read(source,"flags.groupAskedAgain")),consentAsked:read(source,'flags.consentAsked')??null,rinPreference:read(source,'flags.rinSharePreference')??null,conflict:{occurred:Boolean(read(source,'flags.consentConflict')),type:read(source,'flags.groupPhotoConflictType')??null,unresolved:Boolean(read(source,'flags.consentConflictUnresolved'))},repairAction:read(source,'flags.groupPhotoRepairChoice')??null}:null,optionalDisclosure:optional,consequence:{photo01Resolved:Boolean(read(source,'flags.ch2Act1ConsequenceResolved')),photo01Route:read(source,'flags.ch2ConsequenceRoute')??null}};
  return clone({...snapshot,...synthesizeFragments(snapshot)});
}

return {buildCh2FinalSnapshot};})();
modules["js/final/Ch2InformationFragments.js"]=(()=>{
const POSITIONS=[{x:7,y:8},{x:10,y:8},{x:5,y:7},{x:12,y:7},{x:7,y:6},{x:10,y:6},{x:5,y:5},{x:12,y:5},{x:8,y:4},{x:10,y:4}];
const SOURCE_LABEL={photo01:'第一張照片',photo02:'活動貼文',groupPhoto:'團體照',rewardBooth:'獎勵攤位',lookingForMio:'現場辨認'};
const AUDIENCE={PUBLIC:'公開',FRIENDS:'朋友',SELECTED:'指定對象',PRIVATE:'只有自己'};
const LOCATION={CURRENT_LOCATION:'當時所在的位置',GENERAL_AREA:'活動會場的大致區域'};
const TIMING={SHARE_NOW:'拍下後不久',SHARE_LATER:'稍後'};
const REPAIR={CHANGE_AUDIENCE:'改變分享對象',DELETE_POST:'刪除貼文',KEEP_POST:'保留貼文',change_audience:'改變分享對象',delete_post:'刪除貼文',delete:'刪除貼文',keep:'保留貼文'};
const disclosure={nickname:'暱稱',ageRange:'年齡範圍',platform:'使用平台',email:'電子郵件',phone:'電話',school:'學校',birthday:'生日',gameId:'遊戲帳號'};

function textFor(fragment,group){
  if(group&&fragment.type==='CONSENT'){
    const who=group.post.deleted?'已刪除':AUDIENCE[group.post.audience]??'未指定';
    const then=AUDIENCE[group.originalAudience]??'未知';
    const status=group.conflict.unresolved?'同意問題仍待處理。':group.askedAgain?'事後重新詢問過。':group.consentAsked?'上傳前已詢問。':'上傳前沒有詢問。';
    return '團體照原本：'+then+'，目前：'+who+'。'+status+(then==='公開'||group.post.deleted?'看過的人可能留有副本。':'不打卡也可能從背景認出地點。');
  }
  const label=SOURCE_LABEL[fragment.source]??'這段資訊';
  if(fragment.type==='PHOTO')return `${label}留在了 ECHO 裡。`;
  if(fragment.type==='LOCATION')return `${label}附上了${LOCATION[fragment.value]??'位置資訊'}。`;
  if(fragment.type==='TIMING')return `${label}在${TIMING[fragment.value]??'選定的時間'}被分享。`;
  if(fragment.type==='TAG')return `${label}旁連著名字「${String(fragment.value).toUpperCase()}」。被標註不等於能看見貼文。`;
  if(fragment.type==='AUDIENCE')return `${label}最後分享給：${AUDIENCE[fragment.value?.mode]??'未指定對象'}。分享對象和照片中的標註是兩件事。`;
  if(fragment.type==='CONSENT')return `拍團體照前，大家${fragment.value?.asked?'先談過':'沒有先談'}是否分享；RIN 希望照片不要公開。`;
  if(fragment.type==='POST_PERSISTENCE')return fragment.value?.deleted?'這則內容曾經發布，後來已被刪除。刪除是現在的狀態，發布紀錄曾經存在。':fragment.value?.posted?'這則內容目前仍保留在 ECHO。':'這則內容目前只是草稿。';
  if(fragment.type==='REPAIR')return `團體照最後的處理是：${REPAIR[fragment.value]??'重新調整分享方式'}。`;
  if(fragment.type==='OPTIONAL_DISCLOSURE')return `為了領取虛構獎勵，曾提供：${fragment.value.map((item)=>disclosure[item]??item).join('、')}。`;
  if(fragment.type==='CONTEXTUAL_INFERENCE')return '有人沒有看到附加地點，仍從照片背景認出了活動現場。這是從情境推測出的資訊。';
  return `${label}形成了一段可辨認的資訊。`;
}

function select(snapshot){
  const all=(snapshot.fragments??[]).filter((fragment)=>fragment.type!=='REWARD');
  const chosen=[];const add=(item)=>{if(item&&!chosen.some((entry)=>entry.id===item.id))chosen.push(item);};
  const find=(source,type)=>all.find((item)=>item.source===source&&item.type===type);
  add(find('photo01','PHOTO'));add(find('photo01','LOCATION')??find('photo01','TIMING'));add(find('photo01','TAG'));
  add(find('photo02','AUDIENCE')??find('photo02','PHOTO'));
  add(find('groupPhoto','CONSENT'));add(find('groupPhoto','POST_PERSISTENCE'));add(find('groupPhoto','REPAIR')??find('groupPhoto','AUDIENCE'));
  add(find('rewardBooth','OPTIONAL_DISCLOSURE'));add(find('lookingForMio','CONTEXTUAL_INFERENCE'));
  for(const fragment of all)if(chosen.length<5)add(fragment);
  return chosen.slice(0,8);
}

function resolveCh2InformationFragments(snapshot){
  const selected=select(snapshot);
  const fragments=selected.map((fragment,index)=>({...fragment,position:POSITIONS[index],title:SOURCE_LABEL[fragment.source]??'資訊碎片',text:textFor(fragment,snapshot.groupPhoto)}));
  const ids=new Set(fragments.map((item)=>item.id));
  const connections=(snapshot.connections??[]).filter((item)=>ids.has(item.from)&&ids.has(item.to));
  const optionalIds=fragments.filter((item)=>item.optional).map((item)=>item.id);
  const requiredIds=fragments.filter((item)=>!item.optional).map((item)=>item.id);
  return{fragments,connections,requiredIds,optionalIds};
}

function fragmentEntity(fragment){
  const fronts=[{x:fragment.position.x,y:fragment.position.y+1,facing:'up'},{x:fragment.position.x-1,y:fragment.position.y,facing:'right'},{x:fragment.position.x+1,y:fragment.position.y,facing:'left'},{x:fragment.position.x,y:fragment.position.y-1,facing:'down'}];
  return{id:`ch2_fragment_${fragment.id.replaceAll('.','_')}`,type:'object',displayLabel:'資訊碎片',position:{...fragment.position},nonBlocking:true,fragmentType:fragment.type,interactionRadius:1,interaction:{kind:'ch2_final_fragment',fragmentId:fragment.id,prompt:'按 E 查看資訊碎片',frontPositions:fronts}};
}

return {resolveCh2InformationFragments,fragmentEntity};})();
modules["js/final/Ch2NullEncounter.js"]=(()=>{
const EXAMPLES={PHOTO:'照片',TIMING:'時間',LOCATION:'地點',TAG:'標記的人',AUDIENCE:'分享對象',CONSENT:'一起入鏡的人',POST_PERSISTENCE:'留下的貼文',REPAIR:'後來的處理方式',OPTIONAL_DISCLOSURE:'填過的資料類型',CONTEXTUAL_INFERENCE:'照片背景留下的線索'};

function buildNullRouteExamples(fragmentModel){
  const types=new Set((fragmentModel?.fragments??[]).map((fragment)=>fragment.type));const ordered=['PHOTO','TIMING','LOCATION','TAG','AUDIENCE','CONSENT','POST_PERSISTENCE','REPAIR','OPTIONAL_DISCLOSURE','CONTEXTUAL_INFERENCE'];
  const values=ordered.filter((type)=>types.has(type)).map((type)=>EXAMPLES[type]);
  if(types.has('CONTEXTUAL_INFERENCE')&&!types.has('LOCATION')){const index=values.indexOf(EXAMPLES.CONTEXTUAL_INFERENCE);if(index>3)values.splice(3,0,...values.splice(index,1));}
  return values.slice(0,4);
}

function buildNullFirstDialogue(fragmentModel){
  const examples=buildNullRouteExamples(fragmentModel);const list=examples.length?`${examples.join('、')}……`:'留在這裡的資訊……';
  return{id:'ch2_null_first_encounter',label:'聚集起來的資訊',participants:[{characterId:'player',position:'left',expression:'surprised'},{characterId:'photo_keeper',position:'right',expression:'thinking'}],lines:[
    {speakerId:'player',expression:'surprised',text:'那些資訊……怎麼都聚在一起了？'},
    {speakerId:'photo_keeper',expression:'neutral',text:'它們原本只是分散的資訊。'},
    {speakerId:'player',expression:'thinking',text:list},
    {speakerId:'player',expression:'surprised',text:'剛才還散在不同的地方。'},
    {speakerId:'photo_keeper',expression:'thinking',text:'但當不同的資訊開始互相連起來，看起來就不一樣了。'},
    {speakerId:'player',expression:'surprised',text:'那個影子是什麼？'},
    {speakerId:'photo_keeper',expression:'neutral',text:'像是資訊慢慢拼出的一個輪廓。'},
    {speakerId:'player',expression:'thinking',text:'有點像人……可是還看不清楚。'},
    {speakerId:'photo_keeper',expression:'thinking',text:'……再靠近看看。'},
    {speakerId:'player',expression:'neutral',text:'嗯。'}
  ],choices:[],endText:'那個尚未完整的輪廓，安靜地留在資料之中。'};
}

return {buildNullRouteExamples,buildNullFirstDialogue};})();
modules["js/final/NullBossSemantics.js"]=(()=>{
const ASSET_ROOT='./assets/ui/ch2/boss/data-fragments/';
const FRAGMENT_ASSETS=Object.freeze({PHOTO:`${ASSET_ROOT}CH2-BOSS-DATA-PHOTO.png`,TIME:`${ASSET_ROOT}CH2-BOSS-DATA-TIME.png`,LOCATION:`${ASSET_ROOT}CH2-BOSS-DATA-LOCATION.png`,TAG:`${ASSET_ROOT}CH2-BOSS-DATA-TAG.png`,AUDIENCE:`${ASSET_ROOT}CH2-BOSS-DATA-AUDIENCE.png`,SOCIAL_CONNECTION:`${ASSET_ROOT}CH2-BOSS-DATA-SOCIAL-CONNECTION.png`,MESSAGE:`${ASSET_ROOT}CH2-BOSS-DATA-MESSAGE.png`,BACKGROUND_CLUE:`${ASSET_ROOT}CH2-BOSS-DATA-BACKGROUND-CLUE.png`});
const CH2_DATA_PROFILE_BALANCE=Object.freeze({BASE_STABILITY:80,MIN_PROFILE_STABILITY:80,MAX_PROFILE_STABILITY:150,EXPLICIT:{PHOTO:8,TIME:6,LOCATION:10,TAG:6,AUDIENCE:6,SOCIAL_CONNECTION:6,MESSAGE:4,BACKGROUND_CLUE:4},COMPLETED_CONNECTION:{PHOTO_TIME:5,PHOTO_LOCATION:7,PHOTO_TAG:5,PHOTO_BACKGROUND_CLUE:3,TAG_SOCIAL_CONNECTION:5,PHOTO_AUDIENCE:5},CONTEXTUAL_CONNECTION:2,DISRUPTION:{ISOLATED:4,CONTEXTUAL:5,COMPLETED:8}});
const TYPE_MAP=Object.freeze({PHOTO:'PHOTO',TIMING:'TIME',TIME:'TIME',LOCATION:'LOCATION',TAG:'TAG',AUDIENCE:'AUDIENCE',SOCIAL_CONNECTION:'SOCIAL_CONNECTION',MESSAGE:'MESSAGE',BACKGROUND_CLUE:'BACKGROUND_CLUE',CONTEXTUAL_INFERENCE:'BACKGROUND_CLUE'});
const PRIORITY=['PHOTO','TIME','LOCATION','TAG','AUDIENCE','SOCIAL_CONNECTION','MESSAGE','BACKGROUND_CLUE'];
const keyFor=(a,b)=>[a,b].sort().join('_');
const uniqueByType=(items)=>{const out=[];for(const item of items)if(!out.some(existing=>existing.type===item.type))out.push(item);return out;};

function normalizeFragments(snapshot,resolved){const merged=[...(resolved.fragments??[]),...(snapshot.fragments??[])];const out=[];for(const raw of merged){const type=TYPE_MAP[raw.type];if(!type||type==='SOCIAL_CONNECTION')continue;const item={id:raw.id,type,source:raw.source,value:raw.value,explicit:raw.explicit===true,optional:Boolean(raw.optional)};if(!out.some(x=>x.id===item.id))out.push(item);}return out;}
function addUnresolved(fragments,type,id){if(!fragments.some(item=>item.type===type))fragments.push({id,type,source:'inference',value:null,explicit:false,optional:true,state:'UNRESOLVED',unresolved:true});}
function resolveConnections(fragments,snapshot){const byId=new Map(fragments.map(item=>[item.id,item]));const pairs=[];const add=(fromId,toId,relation)=>{const from=byId.get(fromId),to=byId.get(toId);if(!from||!to||pairs.some(p=>p.fromId===fromId&&p.toId===toId))return;pairs.push({fromId,toId,fromType:from.type,toType:to.type,relation});};for(const link of snapshot.connections??[])add(link.from,link.to,link.relation);const photo=fragments.find(item=>item.type==='PHOTO'),background=fragments.find(item=>item.type==='BACKGROUND_CLUE'),location=fragments.find(item=>item.type==='LOCATION');if(photo&&background&&!pairs.some(p=>p.fromId===photo.id&&p.toId===background.id))pairs.push({fromId:photo.id,toId:background.id,fromType:'PHOTO',toType:'BACKGROUND_CLUE',relation:'contextual_background'});if(photo&&location&&!pairs.some(p=>p.fromId===photo.id&&p.toId===location.id))pairs.push({fromId:photo.id,toId:location.id,fromType:'PHOTO',toType:'LOCATION',relation:'inference_location'});const tag=fragments.find(item=>item.type==='TAG'&&item.explicit);if(tag){const social={id:'derived.socialConnection',type:'SOCIAL_CONNECTION',source:'canonical_tag_relation',value:null,explicit:true,optional:true};fragments.push(social);pairs.push({fromId:tag.id,toId:social.id,fromType:'TAG',toType:'SOCIAL_CONNECTION',relation:'tags_character'});}return pairs;}
function classify(fragments,pairs){const byId=new Map(fragments.map(item=>[item.id,item]));for(const item of fragments)item.state=item.state??(item.explicit===true?'EXPLICIT':'UNRESOLVED');for(const item of fragments)if(item.type==='BACKGROUND_CLUE')item.state='CONTEXTUAL';return pairs.map(pair=>{const from=byId.get(pair.fromId),to=byId.get(pair.toId);let state='UNRESOLVED';if(from?.state==='EXPLICIT'&&to?.state==='EXPLICIT')state='EXPLICIT';else if(from?.state==='CONTEXTUAL'||to?.state==='CONTEXTUAL'||pair.relation.startsWith('contextual_'))state='CONTEXTUAL';return{...pair,state};});}
function stabilityFor(fragments,connections){const explicit=uniqueByType(fragments.filter(item=>item.state==='EXPLICIT')).reduce((sum,item)=>sum+(CH2_DATA_PROFILE_BALANCE.EXPLICIT[item.type]??0),0);const completed=connections.filter(item=>item.state==='EXPLICIT').reduce((sum,item)=>sum+(CH2_DATA_PROFILE_BALANCE.COMPLETED_CONNECTION[keyFor(item.fromType,item.toType)]??0),0);const contextual=connections.filter(item=>item.state==='CONTEXTUAL').length*CH2_DATA_PROFILE_BALANCE.CONTEXTUAL_CONNECTION;const final=Math.max(CH2_DATA_PROFILE_BALANCE.MIN_PROFILE_STABILITY,Math.min(CH2_DATA_PROFILE_BALANCE.MAX_PROFILE_STABILITY,CH2_DATA_PROFILE_BALANCE.BASE_STABILITY+explicit+completed+contextual));return{base:CH2_DATA_PROFILE_BALANCE.BASE_STABILITY,explicit,completed,contextual,final};}

function buildNullBossSemanticPlan(snapshot,resolved={fragments:[]}){const fragments=normalizeFragments(snapshot,resolved);addUnresolved(fragments,'PHOTO','unresolved.photo');if(!fragments.some(item=>item.type==='LOCATION'&&item.explicit))addUnresolved(fragments,'LOCATION','unresolved.location');if(!fragments.some(item=>item.type==='TAG'&&item.explicit))addUnresolved(fragments,'TAG','unresolved.tag');const pairs=resolveConnections(fragments,snapshot);const connections=classify(fragments,pairs);const stability=stabilityFor(fragments,connections);const ordered=[...fragments].sort((a,b)=>(PRIORITY.indexOf(a.type)-PRIORITY.indexOf(b.type))||(a.id.localeCompare(b.id)));const usable=ordered.filter(item=>item.state!=='UNRESOLVED'),unresolved=ordered.filter(item=>item.state==='UNRESOLVED');const round1=[...usable.slice(0,4),...unresolved.slice(0,Math.max(0,3-usable.length))].slice(0,5);const round2=[...usable,...unresolved].slice(0,8);while(round2.length<Math.min(3,ordered.length))round2.push(ordered[round2.length]);return{version:2,fragmentStates:Object.fromEntries(ordered.map(item=>[item.id,item.state])),explicitFragments:ordered.filter(item=>item.state==='EXPLICIT').map(item=>item.id),contextualFragments:ordered.filter(item=>item.state==='CONTEXTUAL').map(item=>item.id),unresolvedNodes:unresolved.map(item=>item.id),round1,round2,pairs:connections,connections,profileMaxStability:stability.final,stability,profileLabel:'輪廓穩定度',balance:CH2_DATA_PROFILE_BALANCE};}

return {FRAGMENT_ASSETS,CH2_DATA_PROFILE_BALANCE,buildNullBossSemanticPlan};})();
modules["js/final/NullBossField.js"]=(()=>{
const {CH2_DATA_PROFILE_BALANCE}=modules["js/final/NullBossSemantics.js"];
const FIELD=Object.freeze({width:640,height:300,radius:11,speed:170});
const PACING=Object.freeze({1:35,2:45,3:60,storm:15,warning:1,active:2.5,nodeRange:58});
const NODE_POSITIONS=[{x:160,y:170},{x:475,y:115},{x:230,y:85}];
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function segmentDistance(p,a,b){const dx=b.x-a.x,dy=b.y-a.y;const t=clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy);}

class NullBossField {
  constructor(round=1,plan={},progress={}){
    progress??={};
    this.round=round;this.plan=plan;this.types=plan[round===1?'round1':'round2']??[];
    this.duration=PACING[round]??PACING[1];this.time=clamp(Number(progress.time)||0,0,this.duration);
    this.resolvedNodes=[...new Set(progress.resolvedNodes??[])].filter(id=>[1,2,3].includes(id));
    this.stormTime=this.resolvedNodes.length===3&&this.time>=this.duration?clamp(Number(progress.stormTime)||0,0,PACING.storm):0;
    this.storm=this.round===3&&this.time>=this.duration&&this.resolvedNodes.length===3;
    this.clock=this.time+this.stormTime;this.nextSpawn=this.clock+.6;this.nextConnection=this.clock+2;
    this.serial=0;this.connectionSerial=0;this.player={x:320,y:260};this.objects=[];this.network=[];
    this.contactsThisPhase=0;this.lastContact=null;this.feedbackUntil=0;this.traces=[];this.node=null;this.breakEffect=null;
    this.graceUntil=this.clock+(this.time>0?2:0);this.profileMaxStability=plan.profileMaxStability??CH2_DATA_PROFILE_BALANCE.BASE_STABILITY;
    this.profileStability=plan.profileStability??this.profileMaxStability;
    this.pairs=(plan.connections??plan.pairs??[]).filter(p=>this.types.some(t=>t.id===p.fromId)&&this.types.some(t=>t.id===p.toId));
    this.updateNode();
  }
  checkpoint(){return{time:this.time,resolvedNodes:[...this.resolvedNodes],stormTime:this.stormTime};}
  get tier(){return this.storm?3:Math.min(2,Math.floor(this.time/(this.duration/3)));}
  get connectionLimit(){return this.round===1?0:this.storm?3:Math.min(3,1+this.tier);}
  get inNodeRange(){return Boolean(this.node&&Math.hypot(this.player.x-this.node.x,this.player.y-this.node.y)<=PACING.nodeRange);}
  move(dx,dy,dt){const length=Math.hypot(dx,dy);if(!length)return;const r=FIELD.radius;this.player.x=clamp(this.player.x+dx/length*FIELD.speed*dt,r,FIELD.width-r);this.player.y=clamp(this.player.y+dy/length*FIELD.speed*dt,r,FIELD.height-r);}
  updateNode(){
    if(this.round!==3||this.node||this.resolvedNodes.length===3)return;
    const index=this.resolvedNodes.length;if(this.time<[12,30,48][index])return;
    const pair=this.pairs[index%Math.max(1,this.pairs.length)];
    this.node={id:index+1,...NODE_POSITIONS[index],state:pair?.state??'UNRESOLVED',relation:pair?.relation??null};
    // Broad access lane to the bottom refuge prevents a node from being boxed in.
    this.objects=this.objects.filter(o=>!this.inAccessLane(o,o.r+FIELD.radius));
    this.network=this.network.filter(n=>!this.crossesAccessLane(n.a,n.b));
  }
  inAccessLane(p,padding=0){return Boolean(this.node&&Math.abs(p.x-this.node.x)<44+padding&&p.y>this.node.y-65-padding);}
  crossesAccessLane(a,b){if(!this.node)return false;for(let i=0;i<=20;i++)if(this.inAccessLane({x:a.x+(b.x-a.x)*i/20,y:a.y+(b.y-a.y)*i/20},18))return true;return false;}
  interact(){
    if(!this.inNodeRange)return false;
    const node=this.node;this.resolvedNodes.push(node.id);this.node=null;
    this.profileStability=Math.max(0,this.profileMaxStability*(1-this.resolvedNodes.length/4));
    this.breakEffect={...node,until:this.clock+1};this.network=[];this.objects=[];
    this.nextSpawn=this.clock+.8;this.nextConnection=this.clock+1.2;return true;
  }
  spawn(){
    const limit=this.round===1?4:this.storm?16:6+this.round*2+this.tier*2;
    if(!this.types.length||this.objects.length>=limit)return;
    // Give each information type a readable turn before connections are introduced.
    // The six-second fragment lifetime allows only a brief overlap between types.
    const i=this.serial++,typeIndex=this.round===1?Math.floor(this.time/7):i;
    const semantic=this.types[typeIndex%this.types.length];
    const side=i%4,vertical=side>=2;const x=vertical?100+(i*97)%440:side===0?62:578;
    const y=vertical?(side===2?48:215):65+(i*43)%130;const speed=semantic.type==='PHOTO'?64:78;
    const object={id:i,semantic:semantic.type,state:semantic.state??'UNRESOLVED',sourceId:semantic.id,x,y,
      vx:vertical?(this.tier?((i%3)-1)*24:0):(side===0?speed:-speed),vy:vertical?(side===2?speed*.7:-speed*.7):(this.tier?((i%3)-1)*22:0),
      r:semantic.type==='PHOTO'?18:14,contacted:false,warningUntil:this.clock+.8,until:this.clock+6};
    if(!this.inAccessLane(object,object.r+FIELD.radius))this.objects.push(object);
  }
  spawnConnection(){
    if(!this.pairs.length||this.network.length>=this.connectionLimit)return;
    const i=this.connectionSerial++,pair=this.pairs[i%this.pairs.length];
    // Finite interior segments never seal the wide lower/side refuge.
    const left=i%2===0;const a={x:left?85:350,y:55+(i*37)%105},b={x:left?285:555,y:100+(i*23)%100};
    if(this.crossesAccessLane(a,b))return;
    this.network.push({...pair,id:i,a,b,warningUntil:this.clock+PACING.warning,until:this.clock+PACING.warning+PACING.active,active:false,contacted:false});
  }
  contact(source){
    if(this.clock<this.graceUntil||this.feedbackUntil>this.clock)return;
    this.lastContact={...source};this.contactsThisPhase++;this.feedbackUntil=this.clock+.7;
    this.traces.push({x:this.player.x,y:this.player.y,until:this.clock+1.4});
  }
  step(dt,dx=0,dy=0){
    dt=clamp(dt,0,.05);this.clock+=dt;
    if(this.storm)this.stormTime=Math.min(PACING.storm,this.stormTime+dt);else this.time=Math.min(this.duration,this.time+dt);
    this.lastContact=null;this.move(dx,dy,dt);this.updateNode();
    if(this.round===3&&!this.storm&&this.time>=this.duration&&this.resolvedNodes.length===3){this.storm=true;this.network=[];this.objects=[];this.nextSpawn=this.clock+.8;this.nextConnection=this.clock+1.2;}
    if(this.clock>=this.nextSpawn){this.spawn();this.nextSpawn=this.clock+(this.storm ? .42 : Math.max(.48,1.35-this.round*.15-this.tier*.22));}
    if(this.round>=2&&this.clock>=this.nextConnection){this.spawnConnection();this.nextConnection=this.clock+(this.storm?1.25:2.8-this.tier*.65);}
    for(const o of this.objects){
      if(this.clock<o.warningUntil)continue;
      o.x+=o.vx*dt;o.y+=o.vy*dt;
      if(o.x<60||o.x>580){o.vx*=-1;o.x=clamp(o.x,60,580);}
      if(o.y<45||o.y>215){o.vy*=-1;o.y=clamp(o.y,45,215);}
      if(!o.contacted&&Math.hypot(o.x-this.player.x,o.y-this.player.y)<o.r+FIELD.radius){o.contacted=true;this.contact(o);}
    }
    this.objects=this.objects.filter(o=>o.until>this.clock&&!this.inAccessLane(o,o.r+FIELD.radius));
    for(const n of this.network){n.active=this.clock>=n.warningUntil;if(n.active&&!n.contacted&&segmentDistance(this.player,n.a,n.b)<FIELD.radius+4){n.contacted=true;this.contact({semantic:'CONNECTION',state:n.state});}}
    this.network=this.network.filter(n=>n.until>this.clock);this.traces=this.traces.filter(t=>t.until>this.clock);
    return this.round===3?this.storm&&this.stormTime>=PACING.storm:this.time>=this.duration;
  }
}

return {FIELD,PACING,segmentDistance,NullBossField};})();
modules["js/views/NullBossView.js"]=(()=>{
const {FIELD,PACING}=modules["js/final/NullBossField.js"];
const {FRAGMENT_ASSETS}=modules["js/final/NullBossSemantics.js"];
const {EmotionSystem}=modules["js/systems/EmotionSystem.js"];

const PHASES=[['FRAGMENT','單一資訊'],['CONNECTION','資訊連結'],['PROFILE','輪廓形成']];
const TYPE_LABELS={PHOTO:'照片',TIME:'時間',LOCATION:'位置',TAG:'標註',AUDIENCE:'分享範圍',SOCIAL_CONNECTION:'人際連結',BACKGROUND_CLUE:'背景線索',MESSAGE:'訊息'};
// Keep every existing line, but display only one short utterance at a time.
function narrativePages(lines){
  return (lines??[]).flatMap(line=>String(line).split('\n').reduce((pages,part)=>{
    if(!part)return pages;
    if(part.endsWith('：'))pages.push(part);
    else if(pages.at(-1)?.endsWith('：'))pages[pages.length-1]+=part;
    else pages.push(part);
    return pages;
  },[]));
}

class NullBossView {
  constructor(root){
    this.root=root;this.screen=document.createElement('section');this.screen.id='null-boss-screen';this.screen.className='null-boss-screen';this.screen.hidden=true;this.screen.setAttribute('aria-label','資料輪廓 · 資料場');
    this.screen.innerHTML=`<header class="null-boss-top"><div class="null-encounter-label">CH2 / DATA PROFILE<span>分開的資訊，逐漸連成輪廓</span></div><ol class="null-phase-track" aria-label="戰鬥階段">${PHASES.map(([name,label],i)=>`<li data-stage="${i+1}"><span>PHASE ${i+1}</span><strong>${name}</strong><small>${label}</small></li>`).join('')}</ol></header>
      <div class="null-battle-stage"><section class="null-boss-header" aria-label="Boss 狀態"><div class="null-boss-identity"><p>FINAL BOSS</p><h1>資料輪廓</h1></div><div class="null-boss-visual"><svg class="null-profile-network" viewBox="0 0 300 360" aria-hidden="true"></svg><img class="null-boss-presence-art" src="assets/characters/null/NULL-DATA-SELF-FINAL.png" alt="不完整的資料輪廓" decoding="async"></div><div class="null-profile-status"><p class="null-boss-stability">輪廓穩定度</p><meter class="null-stability-meter" min="0" max="150" value="80" aria-label="輪廓穩定度"></meter><small>資訊與連結形成的完整程度</small></div></section>
      <section class="null-field-area" aria-label="DATA FIELD"><div class="null-field-heading"><strong>DATA FIELD</strong><span class="null-turn-label" role="status"></span><span class="null-boss-phase"></span></div><div class="null-field-slot"><div class="null-data-field" role="img" aria-label="資料場：移動光點，穿過流動的資訊"><svg class="null-data-network" viewBox="0 0 640 300" preserveAspectRatio="none"></svg><div class="null-connection-objective"></div><div class="null-data-traces"></div><div class="null-data-objects"></div><span class="null-player-node" aria-label="PLAYER 光點"></span><span class="null-contact-light" aria-hidden="true"></span></div></div><div class="null-field-guide"><p class="null-node-hint" role="status"></p><div class="null-semantic-key"><span>━ 已明示</span><span>┄ 可能連結</span><span>· · 尚未確定</span></div></div></section></div>
      <section class="null-boss-copy" aria-label="戰鬥對話與回饋"><span class="null-dialogue-label">資料回聲</span><p class="null-boss-response" aria-live="polite"></p><span class="null-message-page"></span></section>
      <footer class="null-boss-footer"><section class="null-player-status" aria-label="PLAYER 狀態"><strong><i></i> PLAYER</strong><span class="null-current-emotion"></span><div class="null-emotion-triangle" aria-label="情緒三角：衝動、克制、覺察"><span data-emotion="IMPULSE">衝動</span><span data-emotion="RESTRAINT">克制</span><span data-emotion="AWARENESS">覺察</span></div></section><section class="null-player-actions" aria-label="玩家行動"><span class="null-action-label">玩家行動</span><div><button class="null-boss-interact" type="button" hidden>中斷連結（E）</button><button class="null-link" type="button" hidden>拆線 Q</button><button class="null-boss-continue" type="button">繼續</button></div><p class="null-boss-instructions"></p></section><div class="null-boss-directions" role="group" aria-label="資料場方向控制"></div></footer>`;
    const directions=[['左上',-1,-1,'↖'],['上',0,-1,'↑'],['右上',1,-1,'↗'],['左',-1,0,'←'],['右',1,0,'→'],['左下',-1,1,'↙'],['下',0,1,'↓'],['右下',1,1,'↘']];
    const controls=this.screen.querySelector('.null-boss-directions');
    for(const [name,x,y,arrow]of directions){const button=document.createElement('button');button.type='button';button.textContent=arrow;button.dataset.dx=x;button.dataset.dy=y;button.setAttribute('aria-label',`光點向${name}`);controls.append(button);}
    root.append(this.screen);this.interact=this.screen.querySelector('.null-boss-interact');this.objective=this.screen.querySelector('.null-connection-objective');this.field=this.screen.querySelector('.null-data-field');this.node=this.screen.querySelector('.null-player-node');this.objects=this.screen.querySelector('.null-data-objects');this.network=this.screen.querySelector('.null-data-network');this.traces=this.screen.querySelector('.null-data-traces');this.action=this.screen.querySelector('.null-boss-continue');this.link=this.screen.querySelector('.null-link');
  }
  linkCount(n,storm){
    const label=storm?'穿越風暴':n?'拆線 Q · '+n:'線索已拆解';
    if(this.link.textContent!==label)this.link.textContent=label;
    this.link.disabled=!n||storm;
  }
  chooseLink(cards,finish){
    const panel=document.createElement('dialog');
    panel.className='link-lab';panel.setAttribute('aria-label','資料連結');
    const button=(label,fn)=>{
      const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;panel.append(b);
    };
    function show(card){
      panel.replaceChildren();
      const h=document.createElement('h2'),p=document.createElement('p');
      h.textContent=card?.name??'先拆哪一條連結？';
      p.textContent=card?.hint??'資料場已暫停。選一條線索，判斷它能說明什麼。拆對會清空障礙、縮短本階段。';
      p.setAttribute('role','status');panel.append(h,p);
      if(card){
        card.answers.forEach((label,i)=>button(label,()=>{
          if(i===card.correct)panel.close(card.id);
          else p.textContent=card.hint+'　再想想，誰能看到？這條線索足以確定嗎？';
        }));
        button('換一條線索',()=>show());
      }else cards.forEach(c=>button(c.name,()=>show(c)));
      button('回資料場',()=>panel.close(''));
      if(panel.open)panel.querySelector('button').focus();
    }
    panel.onclose=()=>{panel.remove();finish(panel.returnValue)};
    show();this.screen.append(panel);panel.showModal();
  }
  open(background){this.screen.style.setProperty('--null-world',`url("${new URL(background,document.baseURI).href}")`);this.screen.hidden=false;}
  phase(phase,round,model=null){
    this.narrativeQueue=[];this.reactionQueue=[];this.messageUntil=0;this.profileKey=null;
    this.screen.dataset.phase=phase;this.screen.dataset.round=round;this.screen.classList.remove('is-collapsed','is-collapsing');this.network.classList.remove('is-collapsing');this.interact.hidden=phase!=='DODGE'||round!==3;this.screen.querySelector('.null-boss-phase').textContent=phase==='DODGE'?'資料流動中':phase==='COMPLETE'?'片刻安靜':`第 ${round} 段`;
    this.screen.querySelector('.null-boss-response').textContent=phase==='COMPLETE'?'光點慢慢停了下來。那個輪廓仍在前方。':phase==='DODGE'?'避開碎片，按「拆線」判讀線索可加快進度。':round===1?'資訊在輪廓周圍流動，間隙時而出現。':'流動的方向，開始有些不同。';
    this.screen.querySelector('.null-boss-instructions').textContent=this.root.dataset.touchCapable==='true'?'按住方向按鈕移動，也可以使用斜向按鈕。':'方向鍵或 WASD 移動；同時按兩個方向可斜向移動。';
    this.action.hidden=phase==='DODGE'||phase==='COLLAPSE';this.action.textContent=phase==='COMPLETE'?'回到資料世界':'繼續';this.screen.classList.remove('is-narrative-paused');
    this.screen.querySelectorAll('.null-boss-directions button').forEach(b=>b.disabled=phase!=='DODGE');
    this.objects.replaceChildren();this.network.replaceChildren();this.traces.replaceChildren();this.field.classList.remove('has-contact');if(model)this.render(model);
    this.updateTurn(phase);this.screen.querySelector('.null-message-page').textContent='';
  }
  playerStatus(emotion){
    this.screen.querySelector('.null-current-emotion').textContent=`目前情緒 · ${EmotionSystem.label(emotion)}`;
    this.screen.querySelectorAll('[data-emotion]').forEach(el=>el.classList.toggle('is-current',el.dataset.emotion===emotion));
  }
  updateTurn(phase){
    this.screen.querySelector('.null-turn-label').textContent=phase==='DODGE'?'DATA FIELD / BOSS TURN':phase==='PLAYER'?'PLAYER TURN':'連結鬆開';
    this.screen.querySelector('.null-action-label').textContent=phase==='DODGE'?'移動避讓 · 等待下一次行動':phase==='PLAYER'?'玩家行動 · 準備好後繼續':'玩家行動';
    this.action.disabled=phase==='DODGE'||phase==='COLLAPSE';
    this.link.hidden=phase!=='DODGE';
    this.screen.querySelectorAll('[data-stage]').forEach(el=>{
      const round=Number(this.screen.dataset.round),stage=Number(el.dataset.stage);
      el.classList.toggle('is-current',round===stage);el.classList.toggle('is-complete',stage<round);
      if(round===stage)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');
    });
  }
  renderProfile(model){
    const meter=this.screen.querySelector('.null-stability-meter');meter.max=model.profileMaxStability||1;meter.value=model.profileStability;
    const overlay=this.screen.querySelector('.null-profile-network');
    const key=`${model.round}:${model.resolvedNodes.length}`;
    // The abstract outline is presentation only; edges below are canonical plan pairs.
    const formation=model.round===3?Math.min(1,.25+model.time/16):1;
    overlay.style.setProperty('--profile-coherence',String(Math.max(.12,formation*model.profileStability/(model.profileMaxStability||1))));
    if(this.profileKey===key)return;this.profileKey=key;overlay.replaceChildren();
    const items=(model.plan[model.round===1?'round1':'round2']??[]).slice(0,8);
    const positions=[[45,66],[245,78],[30,166],[270,184],[44,278],[243,282],[95,330],[208,335]];
    const points=new Map(items.map((item,i)=>[item.id,positions[i]]));
    const svg=(name,attrs)=>{const el=document.createElementNS('http://www.w3.org/2000/svg',name);for(const[k,v]of Object.entries(attrs))el.setAttribute(k,v);return el;};
    if(model.round===3){const outline=svg('path',{d:'M124 77 Q124 43 150 43 Q178 43 178 77 Q178 104 150 107 Q124 104 124 77 M137 108 L134 127 L93 146 L78 215 L104 223 L112 179 L109 275 L130 278 L143 219 L151 219 L166 278 L188 275 L186 179 L200 223 L224 215 L207 146 L169 127 L166 108',class:'null-profile-outline'});overlay.append(outline);}
    if(model.round>1)for(const pair of model.plan.connections??model.plan.pairs??[]){const a=points.get(pair.fromId),b=points.get(pair.toId);if(!a||!b)continue;overlay.append(svg('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],class:`connection-${pair.state.toLowerCase()}`}));}
    items.forEach((item,i)=>{const[x,y]=positions[i];const image=svg('image',{href:FRAGMENT_ASSETS[item.type],x:x-17,y:y-17,width:34,height:34,class:`state-${item.state.toLowerCase()}`});overlay.append(image);});
  }
  render(model){
    this.renderProfile(model);
    this.renderReaction(model.clock);
    this.node.style.left=`${model.player.x/FIELD.width*100}%`;this.node.style.top=`${model.player.y/FIELD.height*100}%`;
    this.screen.querySelector('.null-boss-stability').textContent=`輪廓穩定度　${Math.ceil(model.profileStability??0)}／${model.profileMaxStability??0}`;
    this.objects.replaceChildren(...model.objects.map(o=>{const el=document.createElement('img');el.className=`null-data-shard is-${o.semantic.toLowerCase().replaceAll('_','-')} state-${String(o.state??'UNRESOLVED').toLowerCase()}`;el.src=FRAGMENT_ASSETS[o.semantic];el.alt=o.state==='UNRESOLVED'?'尚未形成的資訊':'資訊碎片';el.style.left=`${o.x/FIELD.width*100}%`;el.style.top=`${o.y/FIELD.height*100}%`;if(o.warningUntil>model.clock)el.classList.add('is-preview');return el;}));
    this.network.replaceChildren(...model.network.flatMap(n=>{if(!n.a||!n.b)return[];const line=document.createElementNS('http://www.w3.org/2000/svg','line');line.setAttribute('x1',n.a.x);line.setAttribute('y1',n.a.y);line.setAttribute('x2',n.b.x);line.setAttribute('y2',n.b.y);line.setAttribute('class',`connection-${String(n.state??'UNRESOLVED').toLowerCase()} ${n.active?'is-active':'is-preview'}`);const node=document.createElementNS('http://www.w3.org/2000/svg','circle');node.setAttribute('cx',(n.a.x+n.b.x)/2);node.setAttribute('cy',(n.a.y+n.b.y)/2);node.setAttribute('r','3');node.setAttribute('class',`connection-node-${String(n.state??'UNRESOLVED').toLowerCase()}`);const ends=[['fromType',n.a],['toType',n.b]].map(([key,p])=>{const image=document.createElementNS('http://www.w3.org/2000/svg','image');image.setAttribute('href',FRAGMENT_ASSETS[n[key]]);image.setAttribute('x',p.x-14);image.setAttribute('y',p.y-14);image.setAttribute('width',28);image.setAttribute('height',28);image.setAttribute('opacity',n.state==='UNRESOLVED'?'.4':n.state==='CONTEXTUAL'?'.7':'1');const title=document.createElementNS('http://www.w3.org/2000/svg','title');title.textContent=n.state==='EXPLICIT'?'已明示的資訊連結':n.state==='CONTEXTUAL'?'可能的線索連結':'尚未確定的連結';image.append(title);return image;});return[line,node,...ends];}));
    this.traces.replaceChildren(...model.traces.map(t=>{const el=document.createElement('i');el.style.left=`${t.x/FIELD.width*100}%`;el.style.top=`${t.y/FIELD.height*100}%`;return el;}));
    this.field.classList.toggle('has-contact',model.feedbackUntil>model.clock);
    const names={1:'單一資訊',2:'資訊連結',3:'輪廓形成'};
    this.screen.dataset.storm=String(model.storm);
    this.screen.querySelector('.null-boss-phase').textContent=model.storm?'資料風暴 · '+Math.ceil(PACING.storm-model.stormTime)+' 秒':names[model.round]+' · '+Math.max(0,Math.ceil(model.duration-model.time))+' 秒';
    this.objective.replaceChildren();
    if(model.node){const marker=document.createElement('span');marker.className=`null-connection-node state-${model.node.state.toLowerCase()}`;marker.textContent=String(model.node.id);marker.setAttribute('aria-label',model.node.state==='EXPLICIT'?'已明示連結節點':model.node.state==='CONTEXTUAL'?'可能連結節點':'尚未確定的連結節點');marker.style.left=model.node.x/FIELD.width*100+'%';marker.style.top=model.node.y/FIELD.height*100+'%';this.objective.append(marker);}
    if(model.breakEffect?.until>model.clock){const effect=document.createElement('span');effect.className='null-node-break';effect.style.left=model.breakEffect.x/FIELD.width*100+'%';effect.style.top=model.breakEffect.y/FIELD.height*100+'%';effect.textContent='連結已中斷';this.objective.append(effect);}
    this.interact.disabled=!model.inNodeRange;this.interact.hidden=model.round!==3||model.storm||this.screen.dataset.phase!=='DODGE';
    this.screen.querySelector('.null-node-hint').textContent=model.round===3?'中斷 '+model.resolvedNodes.length+'／3 · '+(model.storm?'穿過最後的資料風暴':model.resolvedNodes.length===3?'避讓，等待資料風暴':model.node?(model.inNodeRange?'按 E 或「中斷連結」':'靠近編號節點，再中斷連結'):'避讓，等待連結節點出現'):model.round===2?'連線預告 1 秒後啟動；避開線與碎片。':`辨識${TYPE_LABELS[model.objects.at(-1)?.semantic]??'資訊'}碎片 · 移動穿過間隙`;
  }
  showNarrative(lines,event,page=0){
    this.screen.dataset.narrativeEvent=event??'';this.screen.classList.add('is-narrative-paused');
    this.narrativeQueue=narrativePages(lines);this.narrativeIndex=Math.max(0,Math.min(this.narrativeQueue.length-1,Math.floor(Number(page)||0)));this.renderNarrativePage();
    this.screen.querySelector('.null-boss-instructions').textContent='讀完後按「繼續」，資料流動會接著開始。';this.action.hidden=false;this.action.textContent='繼續';
    this.screen.querySelectorAll('.null-boss-directions button').forEach(button=>{button.disabled=true;});
  }
  renderNarrativePage(){
    this.screen.querySelector('.null-boss-response').textContent=this.narrativeQueue[this.narrativeIndex]??'';
    this.screen.querySelector('.null-message-page').textContent=`${this.narrativeIndex+1} / ${this.narrativeQueue.length}`;
  }
  advanceNarrative(){
    if(this.narrativeIndex+1>=this.narrativeQueue.length)return false;
    this.narrativeIndex++;this.renderNarrativePage();return true;
  }
  showReaction(lines,event){
    if(!lines?.length)return;this.screen.dataset.narrativeEvent=event??'';
    this.reactionQueue??=[];this.reactionQueue.push(...narrativePages(lines));
    if(event==='node_break'||event==='data_storm'){this.screen.querySelector('.null-boss-response').textContent=this.reactionQueue.pop();this.messageUntil=(this.lastClock??0)+3.5;}
  }
  renderReaction(clock){
    this.lastClock=clock;
    if(this.screen.dataset.phase!=='DODGE'||clock<this.messageUntil||!this.reactionQueue?.length)return;
    this.screen.querySelector('.null-boss-response').textContent=this.reactionQueue.shift();this.messageUntil=clock+3.5;
  }
  beginCollapse(model){
    this.updateTurn('COLLAPSE');
    this.screen.dataset.phase='COLLAPSE';this.screen.querySelector('.null-node-hint').textContent='';
    this.screen.classList.add('is-collapsing');
    this.screen.querySelector('.null-boss-phase').textContent='連結正在鬆開';
    this.screen.querySelector('.null-boss-response').textContent='連結……斷開了。';
    this.screen.querySelector('.null-boss-instructions').textContent='資訊碎片仍留在資料世界。';
    this.link.hidden=true;this.action.hidden=true;this.interact.hidden=true;this.objective.replaceChildren();
    this.screen.querySelectorAll('.null-boss-directions button').forEach(button=>{button.disabled=true;});
    this.screen.querySelector('.null-boss-stability').textContent=`輪廓穩定度　0／${model?.profileMaxStability??0}`;
    this.screen.querySelector('.null-stability-meter').value=0;
    this.objects.querySelectorAll('img').forEach((node,index)=>{node.style.setProperty('--collapse-delay',`${index*70}ms`);node.classList.add('is-collapsing');});
    this.network.classList.add('is-collapsing');
  }
  completeCollapse(){
    this.updateTurn('COMPLETE');
    this.screen.classList.remove('is-collapsing');
    this.screen.classList.add('is-collapsed');
    this.screen.dataset.phase='COMPLETE';this.screen.querySelector('.null-node-hint').textContent='';
    this.screen.querySelector('.null-boss-phase').textContent='片刻安靜';
    this.screen.querySelector('.null-boss-response').textContent='碎片分開了，但仍留在資料之中。';
    this.screen.querySelector('.null-boss-instructions').textContent='準備好後返回資料世界。';
    this.action.hidden=false;
    this.action.textContent='回到資料世界';
  }
  close(){this.screen.hidden=true;this.objects.replaceChildren();this.network.replaceChildren();this.traces.replaceChildren();}
}

return {narrativePages,NullBossView};})();
modules["js/final/NullBossNarrative.js"]=(()=>{
const TYPE_LINES=Object.freeze({
  PHOTO:'一張照片。',
  TIME:'一個時間。',
  LOCATION:'一個位置。',
  TAG:'一個名字。',
  AUDIENCE:'一個分享範圍。',
  SOCIAL_CONNECTION:'人和人之間，也會留下連結。',
  MESSAGE:'一段訊息。',
  BACKGROUND_CLUE:'照片裡，還有別的東西。'
});

const CONNECTION_LINES=Object.freeze({
  PHOTO_TIME:'照片和時間，連起來了。',
  PHOTO_LOCATION:'照片和位置，連起來了。',
  PHOTO_TAG:'照片裡的人，也成了線索的一部分。',
  PHOTO_AUDIENCE:'同一張照片，能被誰看見，也是一部分。',
  PHOTO_BACKGROUND_CLUE:'照片和背景線索，連起來了。',
  TAG_SOCIAL_CONNECTION:'一個名字，也可能連到另一個人。'
});

const keyFor=(a,b)=>{
  const pair=new Set([a,b]);
  const pairs=[['PHOTO','TIME','PHOTO_TIME'],['PHOTO','LOCATION','PHOTO_LOCATION'],['PHOTO','TAG','PHOTO_TAG'],['PHOTO','AUDIENCE','PHOTO_AUDIENCE'],['PHOTO','BACKGROUND_CLUE','PHOTO_BACKGROUND_CLUE'],['TAG','SOCIAL_CONNECTION','TAG_SOCIAL_CONNECTION']];
  for(const [left,right,key] of pairs)if(pair.has(left)&&pair.has(right))return key;
  return[a,b].sort().join('_');
};
const unique=(values)=>[...new Set((values??[]).filter(Boolean))];

function createNullBossNarrativeState(existing={}){
  return{fired:unique(existing.fired),pending:existing.pending??null};
}

function supportedRoundOneLines(plan){
  const types=unique((plan?.round1??[]).filter(item=>item.state!=='UNRESOLVED').map(item=>item.type));
  return types.map(type=>TYPE_LINES[type]).filter(Boolean).slice(0,4);
}

function connectionEventId(pair){
  const state=String(pair?.state??'UNRESOLVED').toLowerCase();
  const semantic=keyFor(pair?.fromType??'',pair?.toType??'');
  return `connection_${state}_${semantic}_${pair?.relation??''}`;
}

function narrativeEventLines(event,plan,context={}){
  if(event==='round1_start'){
    const list=supportedRoundOneLines(plan);
    return['資料輪廓：\n「這些，看起來都只是分開的資訊。」','PLAYER：\n「我一路留下的東西……？」',...(list.length?['資料輪廓：\n'+list.join('\n')]:[])];
  }
  if(event==='round2_start')return['PLAYER：\n「等等……它們開始連起來了。」','資料輪廓：\n「一個資訊，可能看不出什麼。」','資料輪廓：\n「但它不一定會一直是單獨的。」'];
  if(event==='round3_start')return['PLAYER：\n「越來越多線索聚在一起了。」','靠近圓形連結節點，按 E 或「中斷連結」。依序中斷三個節點，再穿過最後的資料風暴。','中斷的是資訊之間的連結，不是刪除資訊。'];
  if(event==='first_contextual_connection')return['PLAYER：\n「照片背景也算資訊嗎？」','資料輪廓：\n「它可能只是背景，也可能成為另一條線索。」'];
  if(event==='background_without_location')return['PLAYER：\n「我明明沒有寫位置。」','資料輪廓：\n「沒有直接寫出來。」','資料輪廓：\n「不代表照片裡沒有其他線索。」','資料輪廓：\n「但線索，也不一定能得到答案。」'];
  if(event==='first_unresolved_connection')return['PLAYER：\n「這樣就能知道位置嗎？」','資料輪廓：\n「還不能。」','資料輪廓：\n「有線索，不代表有答案。」'];
  if(event==='stability_midpoint')return['資料輪廓：\n「連結斷開了。」','PLAYER：\n「輪廓開始變淡了。」'];
  if(event==='pre_resolution')return['PLAYER：\n「為什麼它越來越像一個人？」','資料輪廓：\n「因為這些資訊，都在描述某個人。」','資料輪廓：\n「不是每一條線都能得到答案。」'];
  if(event==='tag_audience')return['PLAYER：\n「標註一個人，不代表他就是分享對象。」'];
  if(event==='connection_explicit'&&context.pair){
    const key=keyFor(context.pair.fromType,context.pair.toType);
    const line=CONNECTION_LINES[key];
    return line?[`資料輪廓：\n「${line}」`]:[];
  }
  if(event==='fragment_reaction'&&context.type){
    const line=TYPE_LINES[context.type];
    return line?[`資料輪廓：\n「${line}」`]:[];
  }
  return[];
}

function hasNarrativeFired(state,event){return Boolean(state?.fired?.includes(event));}

return {createNullBossNarrativeState,supportedRoundOneLines,connectionEventId,narrativeEventLines,hasNarrativeFired};})();
modules["js/managers/NullBossManager.js"]=(()=>{
const {NullBossField}=modules["js/final/NullBossField.js"];
const {NullBossView}=modules["js/views/NullBossView.js"];
const {connectionEventId,createNullBossNarrativeState,hasNarrativeFired,narrativeEventLines}=modules["js/final/NullBossNarrative.js"];

const DIRECTIONS={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],KeyW:[0,-1],KeyS:[0,1],KeyA:[-1,0],KeyD:[1,0]};

class NullBossManager {
  constructor({root,state,saveManager,onExit}){
    Object.assign(this,{root,state,saveManager,onExit});this.view=new NullBossView(root);this.keys=new Set();this.pointers=new Map();this.phase='CLOSED';this.narrativePaused=false;this.collapseReady=false;
    this.view.link?.addEventListener?.('click',e=>{
      if(e?.detail>0&&(performance.now()<this.unlockLinkAt||e.detail>1))return;
      if(this.phase==='DODGE'&&!this.narrativePaused)this.openLinks();
    });
    this.view.action.addEventListener('click',()=>{
      if(this.narrativePaused){if(this.view.advanceNarrative?.()){this.flow.narrative.pending.page=this.view.narrativeIndex;this.persistBoundary();return;}return this.resumeNarrative();}if(this.phase==='COMPLETE')return this.exit();this.startDodge();});
    this.view.interact.addEventListener('click',()=>this.interactNode());
    this.keydown=e=>{
      if(this.linkPaused)return;
      if(e.code==='KeyQ'&&this.phase==='DODGE'&&!this.narrativePaused&&!e.repeat){e.preventDefault();this.openLinks();return;}
      if(e.code==='KeyE'&&this.phase==='DODGE'&&!this.narrativePaused){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)this.interactNode();return;}if(this.phase==='CLOSED'||this.narrativePaused)return;if(DIRECTIONS[e.code]){e.preventDefault();e.stopImmediatePropagation();if(this.phase==='DODGE'){this.keys.add(e.code);if(!e.repeat){let x=0,y=0;for(const key of this.keys){x+=DIRECTIONS[key][0];y+=DIRECTIONS[key][1];}this.field.move(Math.sign(x),Math.sign(y),.025);this.view.render(this.field);}}}};
    this.keyup=e=>this.keys.delete(e.code);document.addEventListener('keydown',this.keydown,true);document.addEventListener('keyup',this.keyup,true);
    this.release=()=>{this.keys.clear();this.pointers.clear();this.lastTime=null;};window.addEventListener('blur',this.release);document.addEventListener('visibilitychange',this.release);
    const controls=this.view.screen.querySelector('.null-boss-directions');
    controls.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b||this.phase!=='DODGE'||this.narrativePaused)return;e.preventDefault();b.setPointerCapture(e.pointerId);this.pointers.set(e.pointerId,[Number(b.dataset.dx),Number(b.dataset.dy)]);});
    for(const event of ['pointerup','pointercancel','lostpointercapture'])controls.addEventListener(event,e=>this.pointers.delete(e.pointerId));
    controls.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&this.phase==='DODGE'&&!this.narrativePaused){this.field.move(Number(b.dataset.dx),Number(b.dataset.dy),.12);this.view.render(this.field);}});
  }
  trace(event,extra={}){
    if(!new URLSearchParams(globalThis.location?.search??'').has('bossDebug'))return;
    const entry={event,phase:this.phase,round:this.flow?.round??null,elapsed:this.field?.time??0,profileStability:this.field?.profileStability??this.flow?.profileStability??null,narrativePaused:this.narrativePaused,pending:this.flow?.narrative?.pending?.event??null,inputEnabled:this.phase==='DODGE'&&!this.narrativePaused,collapseReady:this.collapseReady,...extra};
    globalThis.__CH2_BOSS_TRACE__??=[];globalThis.__CH2_BOSS_TRACE__.push(entry);console.debug('[CH2 BOSS]',entry);
  }
  assertInteractiveState(label){
    if(!new URLSearchParams(globalThis.location?.search??'').has('bossDebug'))return;
    const waitingForPlayer=this.phase==='PLAYER'||this.phase==='DODGE';const dialogueActive=this.narrativePaused;const actionAvailable=this.phase==='PLAYER'&&!this.view.action?.hidden;const movementAvailable=this.phase==='DODGE'&&!this.narrativePaused&&Boolean(this.frame);
    if(waitingForPlayer&&!dialogueActive&&!actionAvailable&&!movementAvailable)console.error('CH2_BOSS_INPUT_DEADLOCK',{label,phase:this.phase,round:this.flow?.round});
  }
  open(flow,background){
    this.stop();this.flow={...flow,narrative:createNullBossNarrativeState(flow.narrative)};this.phase=flow.phase==='COMPLETE'?'COMPLETE':'PLAYER';this.narrativePaused=false;this.collapseReady=this.phase==='COMPLETE'&&Boolean(this.state.get('flags.ch2NullProfileCollapsed'));
    this.state.set('mode','NULL_BOSS');this.state.set('playerMovementLocked',true);this.root.dataset.gameMode='null-boss';
    this.root.querySelector('#map-screen').hidden=true;this.root.querySelector('#title-screen').hidden=true;
    this.view.open(background);this.view.playerStatus?.(this.state.get('emotion'));this.setPhase(this.phase);this.trace('ENTER');
    if(this.phase==='COMPLETE'){
      // Older/interrupted saves could contain a completed flow without the later
      // collapse flag. Normalize that factual boundary instead of exposing a
      // visible return button whose click is rejected forever.
      this.state.set('flags.ch2NullProfileCollapsed',true);this.state.set('flags.ch2NullBossFoundationComplete',true);
      this.flow.phase='COMPLETE';this.collapseReady=true;this.state.set('activeFlow.nullBoss',{...this.flow});this.saveManager.save();
      this.view.completeCollapse?.();this.trace('COLLAPSE_RESTORED');return;
    }
    if(this.phase==='PLAYER'){
      if(this.flow.narrative.pending)this.restorePendingNarrative();
      else if(this.flow.round===1)this.presentNarrative('round1_start','startDodge');
      else if(this.flow.round===2)this.presentNarrative('round2_start','startDodge');
      else if(this.flow.round===3)this.presentNarrative('round3_start','startDodge');
    }
    this.assertInteractiveState('open');
  }
  setPhase(phase){
    this.stop();this.phase=phase;this.flow.phase=phase;this.flow.profileStability??=this.flow.plan?.profileMaxStability??80;this.state.set('activeFlow.nullBoss',{...this.flow});this.saveManager.save();
    this.field=new NullBossField(this.flow.round,{...this.flow.plan,profileStability:this.flow.profileStability},this.flow.progress);this.view.phase(phase,this.flow.round,this.field);this.view.render(this.field);

  }
  presentNarrative(event,next){
    if(!this.flow?.plan||hasNarrativeFired(this.flow.narrative,event))return false;const lines=narrativeEventLines(event,this.flow.plan);if(!lines.length)return false;
    this.flow.narrative.fired.push(event);this.flow.narrative.pending={event,next};this.narrativePaused=true;this.release();this.view.showNarrative?.(lines,event);this.persistBoundary();return true;
  }
  restorePendingNarrative(){const pending=this.flow.narrative.pending;if(!pending)return false;const lines=narrativeEventLines(pending.event,this.flow.plan);if(!lines.length){this.flow.narrative.pending=null;this.narrativePaused=false;this.persistBoundary();if(this.phase==='PLAYER')this.startDodge();return false;}this.narrativePaused=true;this.release();this.view.showNarrative?.(lines,pending.event,pending.page);this.trace('NARRATIVE_RESTORED',{event:pending.event});return true;}
  resumeNarrative(){if(!this.narrativePaused)return;const next=this.flow.narrative.pending?.next;this.flow.narrative.pending=null;this.narrativePaused=false;this.persistBoundary();this.trace('NARRATIVE_RESUME',{next});if(next==='startDodge'||this.phase==='PLAYER')this.startDodge();this.assertInteractiveState('resumeNarrative');}
  linkCards(){
    const f=this.state.get('flags')??{};
    const scope=({private:'僅自己',public:'公開',friends:'朋友',selected:'指定對象'})[f.act2Audience]??'你選的範圍';
    const live=f.act1LocationMode==='current'&&f.act1Timing==='now'&&f.ch2ConsequenceRoute==='high';
    const publicBefore=f.originalGroupAudience==='PUBLIC'||f.groupPreviousAudience==='PUBLIC';
    const changed=publicBefore&&(f.postDeleted||String(f.groupPhotoAudience).toUpperCase()!=='PUBLIC');
    return [
      {id:'place',name:'時間 × 地點',hint:live?'第一張標了目前位置，選擇立即發布。':'第一張沒有同時公開即時位置與時間。',
       answers:['比較容易猜到人現在在哪裡','少了一條即時線索，背景仍可能露出位置'],correct:live?0:1},
      {id:'copy',name:'合照 × 觀眾',hint:changed?'合照原本公開，後來已經調整。':publicBefore?'合照曾經公開。':'這張合照沒有公開給所有人。',
       answers:changed?['撤下後，舊截圖也會一起消失','原本看過的人可能保留副本']:['能看的人可能另存，分享前先問','只要事後刪除，就不用先問'],correct:changed?1:0},
      {id:'scene',name:'背景 × 身分',hint:'第二張的分享範圍是「'+scope+'」。攤位後面也拍到了別人。',
       answers:['只要主角同意，就能代替路人決定','放大看背景，辨認得出的人也要考慮'],correct:1}
    ].filter(c=>!this.flow.links?.includes(c.id));
  }
  openLinks(){
    if(this.linkPaused||this.field.storm||!this.linkCards().length)return;
    this.release();this.linkPaused=true;
    this.view.chooseLink(this.linkCards(),id=>{
      this.linkPaused=false;this.release();
      if(id)this.breakLink(id);
    });
  }
  breakLink(id){
    if(this.phase!=='DODGE'||!this.linkCards().some(c=>c.id===id))return;
    this.flow.links=[...(this.flow.links??[]),id];this.view.linkCount?.(this.linkCards().length,false);
    const f=this.field;
    f.time=Math.min(f.duration,f.time+[0,18,24,18][this.flow.round]);
    f.network=[];f.objects=[];
    this.view.showReaction?.(['拆掉一條推論，資料場縮短了。原本的照片仍在。'],'link');
    this.persistBoundary();
  }
  interactNode(){if(this.phase!=='DODGE'||this.narrativePaused||this.linkPaused||!this.field.interact())return false;
    this.field.time=Math.max(this.field.time,[0,27,45,60][this.field.resolvedNodes.length]);this.flow.profileStability=this.field.profileStability;this.view.showReaction?.(['連結鬆開了。資訊仍然存在。'],'node_break');this.persistBoundary();this.view.render(this.field);this.trace('NODE_BROKEN',{node:this.field.resolvedNodes.length});return true;}
  persistBoundary(){if(this.phase==='DODGE'&&this.field)this.flow.progress=this.field.checkpoint();this.state.set('activeFlow.nullBoss',{...this.flow,phase:'PLAYER'});this.saveManager.save();}
  emitReaction(event,context={}){
    if(!this.flow?.plan)return false;this.flow.narrative??=createNullBossNarrativeState();
    const onceKey=context.onceKey??event;if(hasNarrativeFired(this.flow.narrative,onceKey))return false;const lines=narrativeEventLines(event,this.flow.plan,context);if(!lines.length)return false;this.flow.narrative.fired.push(onceKey);this.view.showReaction?.(lines,event);this.persistBoundary();return true;
  }
  processFieldNarrative(){
    if(!this.flow?.plan||this.phase!=='DODGE')return;
    const contact=this.field.lastContact;
    if(contact&&contact.sourceId&&contact.state!=='UNRESOLVED')this.emitReaction('fragment_reaction',{type:contact.semantic,onceKey:`fragment_${contact.sourceId}`});
    for(const pair of this.field.network??[]){
      if(!pair.relation)continue;const eventId=connectionEventId(pair);if(pair.state==='EXPLICIT')this.emitReaction('connection_explicit',{pair,onceKey:eventId});
      else if(pair.state==='CONTEXTUAL')this.emitReaction('first_contextual_connection',{pair});
      else this.emitReaction('first_unresolved_connection',{pair});
      if(pair.state==='EXPLICIT'&&((pair.fromType==='TAG'&&pair.toType==='AUDIENCE')||(pair.fromType==='AUDIENCE'&&pair.toType==='TAG')))this.emitReaction('tag_audience');
    }
    const types=new Set((this.flow.plan.round2??[]).map(item=>item.type));
    if(this.flow.round>=2&&types.has('TAG')&&types.has('AUDIENCE'))this.emitReaction('tag_audience');
    if(this.flow.round>=2&&this.field.time>=1){
      const planned=this.flow.plan.connections??this.flow.plan.pairs??[];
      if(planned.some(pair=>pair.state==='CONTEXTUAL'))this.emitReaction('contextual_connection');
      const hasBackground=(this.flow.plan.round2??[]).some(item=>item.type==='BACKGROUND_CLUE'&&item.state==='CONTEXTUAL');
      const missingLocation=(this.flow.plan.unresolvedNodes??[]).some(id=>id.includes('location'));
      if(this.field.time>=1.8&&hasBackground&&missingLocation)this.emitReaction('background_without_location');
      if(this.field.time>=2.5&&planned.some(pair=>pair.state==='UNRESOLVED'))this.emitReaction('unresolved_connection');
    }
    if(this.flow.round===3&&this.field.profileStability<this.field.profileMaxStability&&!hasNarrativeFired(this.flow.narrative,'stability_midpoint'))this.emitReaction('stability_midpoint');
    if(this.flow.round===3&&this.field.storm)this.emitReaction('pre_resolution');
  }
  startDodge(){
    if(this.phase!=='PLAYER'||this.narrativePaused)return;this.unlockLinkAt=performance.now()+550;this.phase='DODGE';this.flow.phase='DODGE';this.field=new NullBossField(this.flow.round,{...this.flow.plan,profileStability:this.flow.profileStability},this.flow.progress);this.view.phase('DODGE',this.flow.round,this.field);this.trace(`ROUND_${this.flow.round}_START`);this.stormTraced=this.field.storm;this.view.linkCount?.(this.linkCards().length,this.field.storm);
    // Save the stable PLAYER boundary. Moving objects and held inputs are never serialized.
    this.state.set('activeFlow.nullBoss',{...this.flow,phase:'PLAYER'});this.saveManager.save();this.lastTime=null;this.lastPersistAt=0;const tick=now=>{
      this.diagnostics?.frame('callback',now);
      if(this.phase!=='DODGE')return;
      if(this.linkPaused||this.narrativePaused){this.frame=requestAnimationFrame(tick);this.diagnostics?.queued();return;}
      const dt=this.lastTime===null||document.hidden?0:Math.min(.04,(now-this.lastTime)/1000);this.lastTime=now;
      let x=0,y=0;for(const key of this.keys){const d=DIRECTIONS[key];x+=d[0];y+=d[1];}for(const d of this.pointers.values()){x+=d[0];y+=d[1];}
      const done=this.field.step(dt,Math.sign(x),Math.sign(y));this.diagnostics?.frame('step',now,done);if(this.field.storm)this.view.linkCount?.(0,true);this.flow.profileStability=this.field.profileStability;if(this.field.storm&&!this.stormTraced){this.stormTraced=true;this.trace('DATA_STORM_START');this.view.showReaction?.(['連結暫時鬆開，資訊仍在流動。穿過最後一波資料風暴。'],'data_storm');}this.processFieldNarrative();this.view.render(this.field);if(now-this.lastPersistAt>500){this.lastPersistAt=now;this.persistBoundary();}
      if(done){this.lastContacts=this.field.contactsThisPhase;this.flow.profileStability=this.field.profileStability;this.trace(`ROUND_${this.flow.round}_END`);if(this.flow.round<3){this.flow.round++;this.flow.progress=null;this.setPhase('PLAYER');if(!this.presentNarrative(`round${this.flow.round}_start`,'startDodge'))this.assertInteractiveState('round2Transition');}else{this.trace('DATA_STORM_END');this.emitReaction('pre_resolution');this.beginCollapse();}return;}
      this.frame=requestAnimationFrame(tick);this.diagnostics?.queued();
    };this.frame=requestAnimationFrame(tick);this.diagnostics?.queued();this.assertInteractiveState('startDodge');
  }
  stop(){if(this.frame)cancelAnimationFrame(this.frame);this.frame=null;this.keys.clear();this.pointers.clear();this.lastTime=null;}
  finishCollapse(){
    if(this.collapseReady)return;this.collapseReady=true;if(this.collapseFrame)cancelAnimationFrame(this.collapseFrame);this.collapseFrame=null;clearTimeout(this.collapseTimer);this.collapseTimer=null;this.view.completeCollapse?.();this.saveManager.save();this.trace('COLLAPSE_END');
  }
  beginCollapse(){
    if(this.phase==='COMPLETE'&&this.collapseReady)return;
    this.stop();this.phase='COMPLETE';this.collapseReady=false;this.flow.phase='COMPLETE';this.flow.profileStability=0;this.trace('COLLAPSE_START');
    this.state.set('flags.ch2NullProfileCollapsed',true);this.state.set('flags.ch2NullBossFoundationComplete',true);
    this.state.set('activeFlow.nullBoss',{...this.flow});this.saveManager.save();
    if(typeof this.view.beginCollapse==='function')this.view.beginCollapse({profileMaxStability:this.flow.plan?.profileMaxStability??0});
    else this.view.phase?.('COMPLETE',this.flow.round,this.field);
    // The simulation is stopped at the collapse boundary; the view keeps a short-lived visual copy.
    if(this.field){this.field.objects=[];this.field.network=[];}
    clearTimeout(this.collapseTimer);if(this.collapseFrame)cancelAnimationFrame(this.collapseFrame);
    const started=performance.now();const advance=now=>{if(now-started>=1700)this.finishCollapse();else this.collapseFrame=requestAnimationFrame(advance);};
    this.collapseFrame=requestAnimationFrame(advance);this.collapseTimer=setTimeout(()=>this.finishCollapse(),2100);
  }
  exit(){const visualReady=this.collapseReady||this.view.screen?.classList?.contains('is-collapsed');if(this.phase!=='COMPLETE'||!visualReady)return;this.trace('RETURN_DATA_WORLD');this.stop();if(this.collapseFrame)cancelAnimationFrame(this.collapseFrame);this.collapseFrame=null;clearTimeout(this.collapseTimer);this.collapseTimer=null;this.phase='CLOSED';this.view.close();this.state.set('activeFlow.nullBoss',null);this.onExit(this.flow.returnContext,{collapsed:true});this.saveManager.save();}
}

return {NullBossManager};})();
modules["js/core/Game.js"]=(()=>{
const {compact}=modules["js/core/Compact.js"];
const {ChapterFour}=modules["js/ch4/ChapterFour.js"];
const {ChapterThree}=modules["js/ch3/ChapterThree.js"];
const { GameState }=modules["js/core/GameState.js"];
const { GAME_MODE }=modules["js/core/GameMode.js"];
const { canCharacterSeePost }=modules["js/echo/EchoVisibility.js"];
const { evaluateGroupPhotoConflict }=modules["js/echo/EchoConsent.js"];
const { DATA_MANIFEST, DataLoader }=modules["js/core/DataLoader.js"];
const { SaveManager }=modules["js/managers/SaveManager.js"];
const { ChoiceManager }=modules["js/managers/ChoiceManager.js"];
const { DialogueManager }=modules["js/managers/DialogueManager.js"];
const { InputManager }=modules["js/managers/InputManager.js"];
const { SceneManager }=modules["js/managers/SceneManager.js"];
const { DialogueView }=modules["js/views/DialogueView.js"];
const { MapManager }=modules["js/managers/MapManager.js"];
const { MapView }=modules["js/views/MapView.js"];
const { BattleManager }=modules["js/managers/BattleManager.js"];
const { BattleView }=modules["js/views/BattleView.js"];
const { PuzzleManager }=modules["js/managers/PuzzleManager.js"];
const { PuzzleView }=modules["js/views/PuzzleView.js"];
const { ReflectionManager }=modules["js/managers/ReflectionManager.js"];
const { ReflectionView }=modules["js/views/ReflectionView.js"];
const { QuestManager }=modules["js/managers/QuestManager.js"];
const { MemoryInvestigationManager }=modules["js/managers/MemoryInvestigationManager.js"];
const { MemoryInvestigationView }=modules["js/views/MemoryInvestigationView.js"];
const { AudioManager }=modules["js/audio/AudioManager.js"];
const { GuidanceManager }=modules["js/managers/GuidanceManager.js"];
const { GuidanceView }=modules["js/views/GuidanceView.js"];
const { ChapterSummaryManager }=modules["js/managers/ChapterSummaryManager.js"];
const { ChapterSummaryView }=modules["js/views/ChapterSummaryView.js"];
const { EchoManager }=modules["js/managers/EchoManager.js"];
const { EchoView }=modules["js/views/EchoView.js"];
const { PhoneManager }=modules["js/managers/PhoneManager.js"];
const { PhoneView }=modules["js/views/PhoneView.js"];
const { buildCh2FinalSnapshot }=modules["js/final/Ch2FinalSnapshot.js"];
const { fragmentEntity, resolveCh2InformationFragments }=modules["js/final/Ch2InformationFragments.js"];
const { buildNullFirstDialogue }=modules["js/final/Ch2NullEncounter.js"];
const { NullBossManager }=modules["js/managers/NullBossManager.js"];
const { buildNullBossSemanticPlan }=modules["js/final/NullBossSemantics.js"];

class Game {
  constructor(root) {
    this.root = root;
    this.state = new GameState();
    this.saveManager = new SaveManager(this.state);
    this.audioManager = new AudioManager();
    this.dataLoader = new DataLoader();
    this.data = null;
  }
  async initialize() {
    if (!this.root) throw new Error('找不到遊戲根節點。');
    this.ready=false;
    this.root.querySelector('#retry-load')?.addEventListener('click',()=>location.reload());
    this.saveManager.onConflict=()=>{
      let dialog=this.root.querySelector('#save-conflict');
      if(dialog)return;
      dialog=document.createElement('dialog');dialog.id='save-conflict';dialog.className='link-lab';
      dialog.innerHTML='<h2>另一個分頁已更新進度</h2><p>已停止本頁寫入，保留另一頁的進度。請先關閉另一頁，再重新載入並選「繼續遊戲」。</p><button type="button">重新載入</button>';
      dialog.oncancel=e=>e.preventDefault();dialog.querySelector('button').onclick=()=>location.reload();
      this.root.append(dialog);dialog.showModal();
    };
    this.syncSaveUi();
    this.root.addEventListener('click', (event) => {
      const button = event.target.closest('[data-action]');
      if (!this.ready||!button || button.disabled) return;
      const status = this.root.querySelector('#save-status');
      try {
        const message = this.handleAction(button.dataset.action);
        if (status && message) status.textContent = message;
      } catch (error) {
        if (status) status.textContent = error.message;
      }
    });
    await this.initializeData();
  }

  async initializeData() {
    const status = this.root.querySelector('#data-status');
    try {
      const data = await this.dataLoader.loadAll(n=>{if(status)status.textContent='正在準備遊戲 '+n+' / '+Object.keys(DATA_MANIFEST).length});
      data.scenes=JSON.parse(JSON.stringify(data.scenes),(_,v)=>typeof v==='string'?compact(v):v);
      this.data = data;
      this.setupStep4();
      const total = Object.keys(DATA_MANIFEST).length;
      if (status) status.textContent = `資料層已載入 ${Object.keys(data).length}/${total}`;
      this.ready=true;
      for(const name of ['start','settings']){const btn=this.root.querySelector('[data-action="'+name+'"]');if(btn)btn.disabled=false}
      this.syncSaveUi();document.documentElement.dataset.gameReady = 'true';
    } catch (error) {
      const retry=this.root.querySelector('#retry-load');if(retry)retry.hidden=false;if (status) status.textContent = '資料載入失敗，請檢查連線再試一次。';
      this.showDevelopmentError(error.message);
      throw error;
    }
  }

  setupStep4() {
    this.data.dialogues=[...this.data.dialogues,...(this.data.bossDialogues??[]),...(this.data.act3Dialogues??[]),...(this.data.environmentDialogues??[])];
    this.guidanceManager=new GuidanceManager({gameState:this.state,saveManager:this.saveManager,view:new GuidanceView(this.root),getMode:()=>this.state.get('mode'),onIntroComplete:()=>this.startOpeningDialogue(),scenes:this.data.scenes});
    const view = new DialogueView(this.root);this.dialogueView=view;
    const choiceManager = new ChoiceManager(this.state);
    this.questManager=new QuestManager({definitions:this.data.quests,gameState:this.state,saveManager:this.saveManager});
    this.reflectionManager=new ReflectionManager({definitions:this.data.reflections,gameState:this.state,view:new ReflectionView(this.root),saveManager:this.saveManager,onStart:(definition)=>this.beginReflection(definition),onExit:()=>this.finishReflection()});
    this.summaryManager=new ChapterSummaryManager({gameState:this.state,saveManager:this.saveManager,view:new ChapterSummaryView(this.root),audioManager:this.audioManager,onMenu:()=>this.beginCh2Opening()});
    this.audioManager.bindSettings(this.root);
    this.echoManager=new EchoManager({gameState:this.state,saveManager:this.saveManager,view:new EchoView(this.root),onOpen:()=>{this.state.set('mode',GAME_MODE.ECHO);this.state.set('playerMovementLocked',true);this.root.dataset.gameMode='echo';},onCommit:(record,session)=>this.handleEchoCommit(record,session),onClose:()=>{if(this.state.get('flags.bonusSecondRewardPending')){this.openSecondRewardSelection();return;}if(this.state.get('flags.ch2Photo01PostDialoguePending')){this.openPhoto01PostDialogue();return;}if(this.state.get('flags.ch2Photo02PostDialoguePending')){this.openPhoto02PostDialogue();return;}if(this.state.get('flags.ch2GroupPhotoReactionPending')){this.openGroupPhotoReaction();return;}if(this.state.get('flags.ch2GroupPhotoRepairResultPending')){this.openGroupPhotoRepairResult();return;}const sceneId=this.state.get('sceneId');if(this.data.scenes.find((scene)=>scene.id===sceneId)?.type==='map')this.mapManager.enter(sceneId);}});
    this.phoneManager=new PhoneManager({gameState:this.state,saveManager:this.saveManager,view:new PhoneView(this.root),onOpen:()=>{this.state.set('mode',GAME_MODE.MENU);this.state.set('playerMovementLocked',true);this.root.dataset.gameMode='phone';},onComplete:()=>this.completeOpeningPing(),onClose:()=>this.closeOpeningPhone(),onEchoReaction:()=>this.openCh2EchoReaction()});
    const battleView=new BattleView(this.root,this.data.characters,this.audioManager);
    this.battleManager = new BattleManager({ gameState:this.state, enemies:this.data.enemies, bosses:this.data.bosses, view:battleView, saveManager:this.saveManager, onStart:(context,enemy)=>this.beginBattle(context,enemy),onExit:(battle,context)=>this.finishBattle(battle,context) });
    this.puzzleManager = new PuzzleManager({puzzles:this.data.puzzles,gameState:this.state,view:new PuzzleView(this.root),saveManager:this.saveManager,onStart:(context,puzzle)=>this.beginPuzzle(context,puzzle),onComplete:(puzzle,context)=>this.completePuzzle(puzzle,context),onExit:(puzzle,context,completed)=>this.finishPuzzle(puzzle,context,completed)});
    this.memoryView=new MemoryInvestigationView(this.root);
    this.memoryManager=new MemoryInvestigationManager({definitions:this.data.memories,gameState:this.state,view:this.memoryView,saveManager:this.saveManager,onStart:(context,memory)=>this.beginMemory(context,memory),onComplete:(memory,context)=>this.completeMemory(memory,context),onExit:(memory,context)=>this.finishMemory(memory,context)});
    this.mapManager = new MapManager({ scenes: this.data.scenes, gameState: this.state, view: new MapView(this.root,this.state), saveManager:this.saveManager, onEncounter:(enemyId,context)=>this.startBattleFromMap(enemyId,context),onPuzzle:(id)=>this.startPuzzleFromMap(id),onInteract:(target)=>this.handleMapInteraction(target),onExit:(target,scene)=>this.handleMapExit(target,scene),onEnter:(scene)=>this.handleMapEnter(scene),onMove:()=>{this.recordCh2PostPhotoExplorationStep();this.recordCh2Act3ExplorationStep();},onNpcApproach:(entity,config)=>this.startMaleNpcApproachDialogue(entity,config) });
    this.dialogueManager = new DialogueManager({ data: this.data, view, choiceManager, saveManager: this.saveManager, onStart:(context,dialogue)=>this.beginDialogue(context,dialogue),onComplete: () => this.syncSaveUi(),onFinish:(context,dialogue,choice)=>this.finishDialogue(context,dialogue,choice) });
    this.sceneManager = new SceneManager({ gameState: this.state, dialogueManager: this.dialogueManager });
    this.inputManager = new InputManager({ root: this.root, dialogueManager: this.dialogueManager, getMapManager: () => this.mapManager,onControls:()=>this.guidanceManager.openControls(),onJournal:()=>this.guidanceManager.openJournal(),isModalOpen:()=>this.guidanceManager.modalOpen });
    this.chapterThree=new ChapterThree(this);this.chapterFour=new ChapterFour(this);
    this.inputManager.start();
    this.root.querySelector('#dialogue-advance')?.addEventListener('click', () => this.dialogueManager.next());
    this.root.querySelector('#dialogue-close')?.addEventListener('click', () => {
      this.dialogueManager.finish();
    });
    this.root.querySelector('#battle-commands')?.addEventListener('click',(event)=>{ const button=event.target.closest('[data-battle-action]'); if(button){
      if(button.dataset.battleAction==='EMOTION'){
        const dlg=this.root.querySelector('#stance-picker');
        if(dlg?.showModal){
          const b=this.battleManager.battle;
          dlg.querySelectorAll('[value^="SET_"]').forEach(el=>el.disabled=b.player.sp<5||b.tactics?.cooldown);
          dlg.returnValue='';dlg.onclose=()=>{if(dlg.returnValue.startsWith('SET_'))this.battleManager.act(dlg.returnValue)};
          dlg.showModal();return;
        }
      }
      battleView.playUiSound('ui_confirm');this.battleManager.act(button.dataset.battleAction);} });
    this.root.querySelector('#battle-commands')?.addEventListener('focusin',(event)=>{if(event.target.closest('button:not(:disabled)'))battleView.playUiSound('ui_cursor');});
    this.root.querySelector('#battle-exit')?.addEventListener('click',()=>{battleView.playUiSound('ui_cancel');this.battleManager.exit();});
    this.root.querySelector('#puzzle-submit')?.addEventListener('click',()=>this.puzzleManager.submit());
    this.root.querySelector('#puzzle-retry')?.addEventListener('click',()=>this.puzzleManager.retry());
    this.root.querySelector('#puzzle-exit')?.addEventListener('click',()=>this.puzzleManager.exit());
    this.root.querySelector('#reflection-submit')?.addEventListener('click',()=>this.reflectionManager.submit());
    this.root.querySelector('#reflection-complete')?.addEventListener('click',()=>this.reflectionManager.exit());
    this.root.querySelector('#memory-room')?.addEventListener('click',()=>{
      const room=this.root.querySelector('#evidence-room'), f=this.state.get('flags');
      const cards=[
        ['KAI · 第一張照片',({current:'即時定位',general:'大略區域',none:'未標位置'})[f.act1LocationMode]||'缺少紀錄','地點標籤能縮小範圍，背景也可能透露地點。'],
        ['MIO · 發布紀錄',({now:'立即分享',later:'稍後分享'})[f.act1Timing]||'缺少紀錄','照片的時間和現在可能不同。'],
        ['RIN · 第二張照片',({public:'公開',friends:'朋友',selected:'指定對象',private:'私人'})[f.act2Audience]||'缺少紀錄','能看到照片，仍要先問過才能轉傳。']
      ];
      room.innerHTML='<h2>回憶修復室</h2><p>選兩張紀錄，看看能推測什麼。</p>'+cards.map(([a,b],i)=>'<p><label><input type="checkbox" value="'+i+'"> '+a+' ｜ '+b+'</label></p>').join('')+'<p role="status"></p><button>回到章末</button>';
      room.onchange=()=>{
        const picks=[...room.querySelectorAll(':checked')],out=room.querySelector('[role=status]');
        out.textContent=picks.map(p=>cards[p.value][2]).join(' ');
        if(picks.length>=2){
          out.textContent+=' 仍無法確定本人現在在哪裡，或誰已經看過。已解鎖第四章接力提示。';
          this.state.set('flags.repairedClue',true);this.saveManager.save();
        }
      };
      room.querySelector('button').onclick=()=>room.close();room.showModal();
    });
    this.root.querySelector('#ch2-complete-menu')?.addEventListener('click',()=>this.returnToMainMenu());
    this.root.querySelector('#survey-form')?.addEventListener('submit',(event)=>{event.preventDefault();this.submitSurveyForm();});
    this.root.querySelector('#survey-skip')?.addEventListener('click',()=>this.submitSurveyForm({skip:true}));
    this.root.querySelector('#survey-cancel')?.addEventListener('click',()=>this.closeSurveyForm({cancelled:true}));
    this.root.querySelector('#environment-closeup-actions')?.addEventListener('click',(event)=>{const action=event.target.closest('[data-closeup-action]')?.dataset.closeupAction;if(action)this.handleCloseupAction(action);});
    this.root.querySelector('.guide-menu')?.addEventListener('click',(event)=>{const action=event.target.closest('[data-guide-action]')?.dataset.guideAction;if(action==='controls')this.guidanceManager.openControls();if(action==='journal')this.guidanceManager.openJournal();
      if(this.state.get('mode')!==GAME_MODE.EXPLORATION||this.state.get('playerMovementLocked'))return;
      if(action==='phone')this.phoneManager.open();
      if(action==='leave'&&window.confirm('儲存目前探索進度並回到標題？下次可選「繼續遊戲」。')){
        try{
          if(!this.saveManager.save())return this.mapManager.view.showMessage('無法儲存，請確認其他分頁是否仍在遊玩。');
          this.returnToMainMenu();
        }catch{this.mapManager.view.showMessage('儲存失敗，請先確認瀏覽器有可用空間。')}
      }});
  }

  showDevelopmentError(message) {
    const panel = this.root.querySelector('#development-error');
    const detail = panel?.querySelector('[data-error-message]');
    if (detail) detail.textContent = message;
    if (panel) panel.hidden = false;
  }

  handleMapInteraction(target) {
    if(target.interaction?.kind==='ch4'){this.chapterFour.act(target.interaction.role);return '';}
    if(target.interaction?.kind==='ch3')return this.chapterThree.interact(target.interaction.role);
      if(target.interaction?.kind==='ch2_final_fragment'){
        const model=this.ch2FinalFragmentModel??this.prepareCh2FinalInformationWorld();const fragment=model?.fragments.find((item)=>item.id===target.interaction.fragmentId);if(!fragment)return '';
        const viewed=new Set(this.state.get('flags.ch2FinalViewedFragmentIds')??[]),wasReady=Boolean(this.state.get('flags.ch2FinalNorthConvergenceReady'));viewed.add(fragment.id);this.state.set('flags.ch2FinalViewedFragmentIds',[...viewed]);const ready=model.requiredIds.every((id)=>viewed.has(id));this.state.set('flags.ch2FinalNorthConvergenceReady',ready);this.syncCh2FinalGuidance();if(ready&&!wasReady)this.guidanceManager?.queueNotice('前方似乎有什麼變化。');this.saveManager.save();
        const dialogueId=`ch2_fragment_${fragment.id.replaceAll('.','_')}`;const previous=this.data.dialogues.find(item=>item.id===dialogueId);if(previous)previous.lines[0].text=fragment.text;else this.data.dialogues.push({id:dialogueId,label:`資訊碎片 · ${fragment.title}`,participants:[{characterId:'player',position:'right',expression:'neutral'}],lines:[{speakerId:'player',expression:'neutral',text:fragment.text}],endText:'返回資料世界。'});
        const returnContext={mode:'EXPLORATION',sceneId:this.mapManager.scene.id,position:{...this.mapManager.position},facing:this.state.get('exploration.facing'),sourceId:target.id};this.dialogueManager.start(dialogueId,this.mapManager.scene.displayName,{kind:'ch2_final_fragment',overlay:true,returnContext});return '';
      }
      if(target.interaction?.kind==='ch2_final_convergence'){this.startCh2NullEncounter();return '';}
      if(target.interaction?.kind==='ch2_null_talk'){return this.startNullBossFoundation()?'':'面前的身影安靜地留在資料之中。';}
    if(target.interaction?.kind==='ch2_story'){
      const eventId=target.interaction.eventId;
      if(eventId==='ch2_act2_photo_post'&&this.state.get('flags.ch2Act2PostCompleted'))return '這張活動照片已經分享過了。';
      if(eventId==='ch2_act3_group_photo'&&this.state.get('flags.ch2GroupPhotoPostCompleted'))return '團體照已經處理完成。';
      const dialogueId=eventId==='ch2_act2_photo_post'?'ch2_act2_activity_arrival':eventId==='ch2_consent_foreshadow'?'ch2_consent_foreshadow':eventId==='ch2_act3_group_photo'?'ch2_act3_group_photo_staging':'';
      if(dialogueId){
        if(eventId==='ch2_act2_photo_post')this.questManager.advance('ch2_explore_event','act2_photo');
        if(eventId==='ch2_act3_group_photo')this.state.set('flags.ch2GroupPhotoStarted',true);
        const returnContext={mode:'EXPLORATION',sceneId:this.mapManager.scene.id,position:{...this.mapManager.position},facing:this.state.get('exploration.facing'),sourceId:target.id};
        this.dialogueManager.start(dialogueId,this.mapManager.scene.displayName,{kind:'ch2_story',overlay:true,returnContext});
      }
      return '';
    }
    if(target.interaction?.kind==='ch2_optional'){
      let dialogueId='';
      if(target.interaction.eventId==='game_reward_survey'){
        this.state.set('flags.surveyDiscovered',true);
        this.recordCh2PostPhotoWorldAction('reward-booth');
        this.openRewardBooth();this.saveManager.save();return '';
      }
      if(target.interaction.eventId==='looking_for_mio'){
        dialogueId=this.state.get('flags.mioFollowerEncountered')?'ch2_optional_follower_done':'ch2_optional_follower_current_now';
      }
      if(dialogueId){
        const returnContext={mode:'EXPLORATION',sceneId:this.mapManager.scene.id,position:{...this.mapManager.position},facing:this.state.get('exploration.facing'),sourceId:target.id,characterId:target.characterId};
        this.dialogueManager.start(dialogueId,this.mapManager.scene.displayName,{kind:'ch2_optional',overlay:true,returnContext});
      }
      this.saveManager.save();return '';
    }
    if(target.interaction?.kind==='ch2_landmark'){
      if(target.interaction.flag)this.state.set(`flags.${target.interaction.flag}`,true);
      if(target.id==='ch2_event_board'){
        this.state.set('flags.ch2PendingWorldActionSource',`landmark:${target.id}`);
        this.openEventBoard();this.saveManager.save();return '';
      }
      const reactionMessage=this.recordCh2PostPhotoWorldAction(`landmark:${target.id}`);
      const dialogue=this.data.dialogues.find((item)=>item.id===target.interaction.dialogueId);
      if(dialogue){
        const returnContext={mode:'EXPLORATION',sceneId:this.mapManager.scene.id,position:{...this.mapManager.position},facing:this.state.get('exploration.facing'),sourceId:target.id};
        this.dialogueManager.start(dialogue.id,this.mapManager.scene.displayName,{kind:'ch2_landmark',environment:true,overlay:true,returnContext,questMessage:reactionMessage});
      }
      this.saveManager.save();
      return dialogue?'':(target.interaction.message??'已記下這個會場地標。');
    }
    if(target.interaction?.kind==='ch2_photo_spot_entry'){
      if(!this.state.get('flags.ch2Act1MioMet'))return '先去找 MIO 聊聊。';
      this.mapManager.view.transition(()=>this.mapManager.enter('ch2_photo_spot',{resetToSpawn:true}));
      return '';
    }
    if(target.interaction?.kind==='ch2_photo_capture'){
      if(this.state.get('flags.ch2Act1EchoDecided'))return '照片已經拍好了。';
      const returnContext={mode:'EXPLORATION',sceneId:'ch2_photo_spot',position:{...this.mapManager.position},facing:this.state.get('exploration.facing'),sourceId:target.id,characterId:'mio'};
      this.dialogueManager.start('ch2_photo_spot_mio_request','拍照區',{kind:'ch2_photo_capture',overlay:true,returnContext});
      return '';
    }
    if(target.interaction?.kind==='echo'&&target.interaction.eventId==='ch2_act1_mio_story'){
      if(this.state.get('flags.ch2Act1EchoDecided'))return '這張限時內容已經處理過了。';
      this.questManager.advance('ch2_explore_event','share_echo_story');
      this.openPhoto01Echo();
      return '';
    }
    if(target.interaction?.kind==='act_event'&&target.interaction.eventId==='ch2_act1_fast_consequence')return '';
    if(target.interaction?.kind==='act_event'&&target.interaction.eventId==='ch2_survey_delayed_consequence'){
      if(this.state.get('flags.surveyThirdPartyContact'))return '';
      const shared=this.state.get('flags.surveyDataShared')??[];
      const basis=shared.includes('school')?'school':shared.includes('email')?'email':shared.includes('phone')?'phone':shared.includes('gameId')||shared.includes('account')?'account':'generic';
      const dialogueId=`ch2_optional_survey_contact_${basis}`;
      this.state.set('flags.surveyThirdPartyContact',{received:true,basedOn:basis});
      const returnContext={mode:'EXPLORATION',sceneId:this.mapManager.scene.id,position:{...this.mapManager.position},facing:this.state.get('exploration.facing'),sourceId:target.id};
      this.dialogueManager.start(dialogueId,this.mapManager.scene.displayName,{kind:'ch2_optional_consequence',overlay:true,returnContext});
      return '';
    }
    if(target.interaction?.kind==='act_event'&&target.interaction.eventId==='ch2_act2_consequence'){
      if(this.state.get('flags.ch2Act2ConsequenceSeen'))return '';
      const audience=this.state.get('flags.act2Audience')??'private';
      this.state.set('flags.ch2Act2ConsequenceSeen',true);
      this.questManager.advance('ch2_explore_event','act2_consequence');
      const returnContext={mode:'EXPLORATION',sceneId:this.mapManager.scene.id,position:{...this.mapManager.position},facing:this.state.get('exploration.facing'),sourceId:target.id};
      this.dialogueManager.start(`ch2_act2_consequence_${audience}`,this.mapManager.scene.displayName,{kind:'ch2_act2_consequence',overlay:true,returnContext});
      return '';
    }
    if(target.interaction?.kind==='act_event'&&target.interaction.eventId==='ch2_act3_consequence'){
      if(this.state.get('flags.ch2Act3ConsequenceSeen'))return '';
      const conflict=Boolean(this.state.get('flags.consentConflict'));
      this.state.set('flags.ch2Act3ConsequenceSeen',true);
      this.questManager.advance('ch2_explore_event','act3_repair');
      const returnContext={mode:'EXPLORATION',sceneId:this.mapManager.scene.id,position:{...this.mapManager.position},facing:this.state.get('exploration.facing'),sourceId:target.id};
      const conflictId=this.state.get('flags.consentAsked')?'ch2_act3_consent_conflict_public':'ch2_act3_consent_conflict_no_ask';
      this.dialogueManager.start(conflict?conflictId:'ch2_act3_no_conflict',this.mapManager.scene.displayName,{kind:'ch2_act3_consequence',overlay:true,returnContext});
      return '';
    }
    if(target.interaction?.kind==='quest'){this.questManager.start(target.questId);if(target.stageId)this.questManager.advance(target.questId,target.stageId);return target.interaction.message??'任務已更新。';}
    if(target.interaction?.kind==='memory'){
      const returnContext={mode:'EXPLORATION',sceneId:this.mapManager.scene.id,position:{...this.mapManager.position},facing:this.state.get('exploration.facing'),sourceId:target.id};
      this.memoryManager.start(target.interaction.memoryId,{kind:'exploration',returnContext});
      return '';
    }
    if(target.interaction?.kind==='environment'){
      const observed=Boolean(this.state.get(`flags.${target.interaction.observedFlag}`));
      const dialogueId=observed?target.interaction.repeatDialogueId:target.interaction.dialogueId;
      const dialogue=this.data.dialogues.find((item)=>item.id===dialogueId);
      if(dialogue){
        const returnContext={mode:'EXPLORATION',sceneId:this.mapManager.scene.id,position:{...this.mapManager.position},facing:this.state.get('exploration.facing'),sourceId:target.id};
        const noticeBoardCount=(this.mapManager.scene.entities??[]).filter((entity)=>entity.interaction?.noticeBoard).length;
        this.dialogueManager.start(dialogue.id,this.mapManager.scene.displayName,{kind:'environment',environment:true,overlay:true,returnContext,observedFlag:target.interaction.observedFlag,setFlag:target.interaction.setFlag??null,noticeBoardId:target.interaction.noticeBoard?target.id:null,noticeBoardMapId:target.interaction.noticeBoard?this.mapManager.scene.id:null,noticeBoardCount});
      }
      return '';
    }
    if(target.interaction?.kind==='talk'){
      if(target.characterId==='photo_keeper'&&this.state.get('flags.ch2NullProfileCollapsed')&&!this.state.get('flags.ch2PostBossReflectionComplete')){
        this.ensureCh2FinalDialogues();
        const returnContext={mode:'EXPLORATION',sceneId:this.mapManager.scene.id,position:{...this.mapManager.position},facing:this.state.get('exploration.facing'),sourceId:target.id,characterId:'photo_keeper'};
        this.dialogueManager.start('ch2_post_boss_photo_keeper','資料世界',{kind:'ch2_post_boss_reflection',overlay:true,returnContext});
        return '';
      }
      const readyAll=(target.interaction.dialogueWhenAllFlags??[]).length>0&&(target.interaction.dialogueWhenAllFlags??[]).every((flag)=>this.state.get(`flags.${flag}`));
      const ready=readyAll||(target.interaction.requiredFlag&&this.state.get(`flags.${target.interaction.requiredFlag}`))||(target.interaction.requiredAnyFlags??[]).some((flag)=>this.state.get(`flags.${flag}`));
      const albumQuest=this.state.get('quests.ch1_album_path')??{};
      const albumParentPending=target.characterId==='parent'&&!this.state.get('flags.albumParentPostBattleComplete')&&Boolean(this.state.get('flags.albumAwaitingParent')||this.state.get('flags.albumPhase3Complete')||this.state.get('flags.albumBattleComplete')||(this.state.get('defeatedBosses')??[]).includes('album')||(albumQuest.completedStages??[]).includes('complete_album_profile_phase')||albumQuest.stageId==='complete_album_profile_phase');
      const mioReportPending=target.characterId==='mio'&&Boolean(this.state.get('flags.mioConsequenceReportPending'));
      const mioLowerPending=target.characterId==='mio'&&Boolean(this.state.get('flags.ch2LowerConsequencePending'));
      const conditional=target.characterId==='parent'?albumParentPending:Boolean((target.interaction.conditionalFlag&&this.state.get(`flags.${target.interaction.conditionalFlag}`))||(target.interaction.conditionalAnyFlags??[]).some((flag)=>this.state.get(`flags.${flag}`)));
      const ambientRepeated=target.interaction.ambientTalkedFlag&&this.state.get(`flags.${target.interaction.ambientTalkedFlag}`);
      const ambientDialogueId=ambientRepeated&&target.interaction.ambientRepeatDialogueId?target.interaction.ambientRepeatDialogueId:target.interaction.dialogueId;
      const lowerDialogueId=this.state.get('flags.act1Timing')==='later'?'ch2_act1_lower_mio_draft':'ch2_act1_lower_mio';
      const ch2ParentReady=target.characterId==='parent'&&Boolean(this.state.get('flags.ch2PingCompleted')&&this.state.get('flags.ch2TravelToEventAvailable'));
      const ch2ParentDialogueId=this.state.get('flags.ch2HomeParentEventTalked')?'ch2_home_parent_event_repeat':'ch2_home_parent_event_first';
      const dialogueId=ch2ParentReady?ch2ParentDialogueId:(mioReportPending?'ch2_report_to_mio':(mioLowerPending?lowerDialogueId:(conditional&&target.interaction.dialogueWhenFlagId?target.interaction.dialogueWhenFlagId:(ready&&target.interaction.dialogueWhenReadyId?target.interaction.dialogueWhenReadyId:ambientDialogueId))));
      const dialogue=this.data.dialogues.find((item)=>item.id===dialogueId);
      if(dialogue){
        const returnContext={mode:'EXPLORATION',sceneId:this.mapManager.scene.id,position:{...this.mapManager.position},facing:this.state.get('exploration.facing'),sourceId:target.id,characterId:target.characterId};
        this.dialogueManager.start(dialogue.id,this.mapManager.scene.displayName,{kind:'interaction',overlay:true,returnContext,ambientTalkedFlag:ready?null:(target.interaction.ambientTalkedFlag??null)});
        return '';
      }
    }
    if(target.interaction?.kind==='clue'){
      const isNew=this.questManager.discoverClue(target.interaction.clueId);
      return isNew?(target.interaction.successMessage??'發現隱私線索。'):'你已經記錄過這項隱私線索。';
    }
    if(target.interaction?.kind==='side_quest'){this.questManager.start('ch1_album_path');return target.interaction.message??'發現支線入口。';}
    if (target.interaction?.message) return target.interaction.message;
    if (target.interaction?.successMessage) return target.interaction.successMessage;
    const character = this.data.characters[target.characterId];
    return character ? `${character.displayName} 注意到了你。` : '你發現了一個可互動物件。';
  }

  beginDialogue(context={},dialogue=null){
    if(context.returnContext)this.state.set('exploration.returnContext',context.returnContext);
    if(dialogue)this.state.set('activeFlow.dialogue',{id:dialogue.id,context});
    this.state.set('mode',GAME_MODE.DIALOGUE);if(this.root?.dataset)this.root.dataset.gameMode='dialogue';this.state.set('playerMovementLocked',true);this.saveManager.save();
    if(dialogue?.id==='ch1_gallery_keeper_ready'&&!this.state.get('flags.photoKeeperFinalDialogueComplete'))this.memoryView.playMontage(this.data.memories.map((memory)=>memory.image));
    if(dialogue?.id==='ch1_rin_photo_check')this.guidanceManager.discoverRin();
  }

  finishDialogue(context={},dialogue=null,choice=null){
    if(context.kind==='ch3')return this.chapterThree.finish(context.role);
    const returnContext=context.returnContext??this.state.get('exploration.returnContext');
    const sceneId=returnContext?.sceneId??'home_map';
    const galleryKeeperComplete=dialogue?.id==='ch1_gallery_keeper_ready';
    const galleryKeeperAlreadyComplete=this.state.get('flags.photoKeeperFinalDialogueComplete');
    if(dialogue?.id==='ch1_gallery_keeper_wait')this.state.set('flags.memoryInvestigationUnlocked',true);
    if(dialogue?.id==='ch1_album_phase3_complete')this.state.set('flags.albumAwaitingParent',true);
    if(context.kind==='environment'&&context.observedFlag)this.state.set(`flags.${context.observedFlag}`,true);
    if(context.kind==='environment'&&context.setFlag)this.state.set(`flags.${context.setFlag}`,true);
    if(context.kind==='interaction'&&context.ambientTalkedFlag)this.state.set(`flags.${context.ambientTalkedFlag}`,true);
    if(dialogue?.id==='ch2_final_photo_keeper_intro')this.state.set('flags.ch2FinalPhotoKeeperIntroComplete',true);
    if(context.kind==='ch2_null_encounter'){
      this.state.set('flags.ch2NullDialogueComplete',true);
      this.state.set('flags.ch2BossStageReady',true);
      this.mapManager.view.finishNullFormation();
      this.prepareCh2FinalInformationWorld();
    }
    if(context.kind==='ch2_profile_collapse'){
      this.state.set('flags.ch2ProfileCollapseDialogueComplete',true);
      this.state.set('flags.ch2PostBossReflectionPending',true);
      this.syncCh2FinalGuidance();
      this.state.set('activeFlow.dialogue',null);
      this.mapManager.enter(sceneId,{position:returnContext?.position??null,direction:returnContext?.facing??null});
      this.state.set('exploration.returnContext',null);this.saveManager.save();
      return;
    }
    if(context.kind==='ch2_post_boss_reflection'){
      this.state.set('flags.ch2PostBossReflectionComplete',true);
      this.state.set('flags.ch2PostBossReflectionPending',false);
      this.state.set('flags.ch2ReflectionStarted',true);
      this.state.set('activeFlow.dialogue',null);this.saveManager.save();
      this.startReflection('ch2_data_profile_reflection');
      return;
    }
    if(context.kind==='ch2_ending'){
      this.state.set('flags.ch2EndingStarted',false);
      this.state.set('flags.ch2Complete',true);
      this.state.set('chapter','CH2_COMPLETE');
      this.state.set('activeFlow.dialogue',null);this.state.set('exploration.returnContext',null);
      this.saveManager.save();this.showCh2Complete();return;
    }
    const noticeDiscovery=context.noticeBoardId?this.questManager.recordNoticeBoard?.(context.noticeBoardMapId??sceneId,context.noticeBoardId,context.noticeBoardCount??1):null;
    if(galleryKeeperComplete)this.state.set('flags.photoKeeperFinalDialogueComplete',true);
    const ch2Act1Dialogue=dialogue?.id?.startsWith('ch2_act1_');
    let questMessage=galleryKeeperComplete&&!galleryKeeperAlreadyComplete?this.questManager.completeGalleryKeeper():(context.kind==='interaction'&&returnContext?.characterId&&!ch2Act1Dialogue?this.questManager.recordNpcTalk(returnContext.characterId):(context.questMessage??''));
    if(dialogue?.id==='ch2_act1_mio_photo_plan'){
      this.state.set('flags.ch2Act1MioMet',true);
      this.questManager.advance('ch2_explore_event','meet_mio');
      this.questManager.advance('ch2_explore_event','go_photo_spot');
      this.mapManager.view.refreshEntityVisibility?.(this.mapManager.scene);
      this.mapManager.refreshInteraction?.();
      questMessage='主線任務已更新：和 MIO 去拍照區看看。';
    }
    if(dialogue?.id==='ch2_photo_spot_mio_request'){
      this.dialogueManager.start('ch2_photo_spot_photo_event','拍照區',{kind:'ch2_photo_capture_event',environment:true,overlay:true,returnContext});
      return;
    }
    if(dialogue?.id==='ch2_photo_spot_photo_event'){
      this.state.set('flags.ch2PhotoCaptured',true);
      this.audioManager.playSFX('photo_snap',{volume:.8});
      this.dialogueView?.playPhotoFlash();
      this.dialogueManager.start('ch2_photo_spot_photo_preview','拍照預覽',{kind:'ch2_photo_preview',environment:true,overlay:true,returnContext});
      return;
    }
    if(dialogue?.id==='ch2_photo_spot_photo_preview'){
      this.questManager.advance('ch2_explore_event','share_echo_story');
      this.openPhoto01Echo();
      return;
    }
    if(dialogue?.id==='ch2_photo01_post_dialogue'){
      this.state.set('flags.ch2Photo01PostDialoguePending',false);
      this.state.set('flags.ch2Photo01PostDialogueComplete',true);
      this.questManager.advance('ch2_explore_event','post_photo_explore');
      questMessage='主線任務已更新：繼續逛逛活動會場。';
    }
    if(dialogue?.id==='ch2_act2_bridge'){
      this.state.set('flags.ch2Act2BridgePending',false);
      this.state.set('flags.ch2Act2AnnouncementSeen',true);
      this.state.set('flags.ch2Act2BridgeComplete',true);
      this.questManager.advance('ch2_explore_event','act2_activity_area');
      this.prepareAct2CharacterMovement();
      questMessage='到會場右上方的活動拍照區找 MIO。';
    }
    if(dialogue?.id==='ch2_act2_activity_arrival'){
      this.state.set('flags.ch2Act2ActivityReached',true);
      this.audioManager.playSFX('photo_snap',{volume:.8});
      this.dialogueView?.playPhotoFlash();
      this.dialogueManager.start('ch2_act2_photo_preview','活動區',{kind:'ch2_photo02_preview',environment:true,overlay:true,returnContext});
      return;
    }
    if(dialogue?.id==='ch2_act2_photo_preview'){
      this.openAct2Echo();
      return;
    }
    if(dialogue?.id==='ch2_act2_post_photo'){
      this.state.set('flags.ch2Photo02PostDialoguePending',false);
      this.state.set('flags.ch2Photo02PostDialogueComplete',true);
      this.state.set('flags.ch2Act2ConsequenceSeen',true);
      const route=this.photo02RinDialogueId();
      this.state.set('flags.ch2Photo02RinRoute',route);
      this.dialogueManager.start(route,'活動區',{kind:'ch2_photo02_rin_reaction',overlay:true,returnContext});
      return;
    }
    if(['ch2_act2_rin_public','ch2_act2_rin_friends','ch2_act2_rin_selected_visible','ch2_act2_rin_selected_hidden','ch2_act2_rin_private'].includes(dialogue?.id)){
      this.state.set('flags.ch2Photo02BackgroundObserved',true);
      this.dialogueManager.start('ch2_act2_rin_reflection','活動區',{kind:'ch2_photo02_reflection',overlay:true,returnContext});
      return;
    }
    if(dialogue?.id==='ch2_act2_rin_reflection'){
      this.state.set('flags.ch2Act2ReflectionComplete',true);
      this.state.set('flags.ch2Act2Complete',true);
      this.state.set('flags.ch2Act3ExplorationActive',true);
      this.state.set('flags.ch2Act3ExplorationSteps',0);
      this.questManager.advance('ch2_explore_event','act2_reflection_complete');
      questMessage='往左上方的團體照區走，留意舞台廣播。';
    }
    if(dialogue?.id==='ch2_act3_announcement'){
      this.state.set('flags.ch2Act3AnnouncementReady',false);
      this.state.set('flags.ch2Act3AnnouncementComplete',true);
      this.state.set('flags.ch2Act3ExplorationActive',false);
      this.questManager.advance('ch2_explore_event','group_photo');
      this.prepareAct3CharacterMovement();
      this.mapManager.view.refreshEntityVisibility?.(this.mapManager.scene);
      this.mapManager.refreshInteraction?.();
      questMessage='主線任務已更新：和大家去拍合照。';
    }
    if(dialogue?.id==='ch2_act3_group_photo_staging'){
      this.state.set('flags.ch2GroupPhotoCompleted',true);
      this.audioManager.playSFX('photo_snap',{volume:.8});
      this.dialogueView?.playPhotoFlash();
      this.dialogueManager.start('ch2_act3_group_photo_preview','合照預覽',{kind:'ch2_group_photo_preview',environment:true,overlay:true,returnContext});
      return;
    }
    if(dialogue?.id==='ch2_act3_group_photo_preview'){
      this.state.set('flags.ch2GroupPhotoDecisionPending',true);
      this.dialogueManager.start('ch2_act3_group_photo_choice','團體拍照區',{kind:'ch2_group_photo_decision',overlay:true,returnContext});
      return;
    }
    if(dialogue?.id==='ch2_act3_group_photo_choice'&&choice?.id){
      const asked=choice.id==='ch2_consent_ask_first';
      this.state.set('flags.ch2GroupPhotoDecisionPending',false);
      this.state.set('flags.consentAsked',asked);
      this.state.set('flags.groupPhotoConsentDecision',asked?'ask_first':'direct_echo');
      this.state.set('flags.rinSharePreference',asked?'not_public':null);
      this.questManager.advance('ch2_explore_event','act3_share');
      this.state.set('activeFlow.dialogue',null);
      if(asked)this.dialogueManager.start('ch2_act3_consent_preferences','拍照區',{kind:'ch2_group_photo_consent',overlay:true,returnContext});
      else this.openAct3Echo();
      return;
    }
    if(dialogue?.id==='ch2_reask_result'){this.state.set('activeFlow.dialogue',null);this.openAct3AudienceRepair();return;}
    if(dialogue?.id==='ch2_act3_consent_preferences'){
      this.state.set('flags.rinSharePreference','not_public');
      this.state.set('flags.mioShareConsent','okay_to_share');
      this.state.set('flags.rinShareConsent','okay_if_not_public');
    }
    // Deprecated meeting-point KAI dialogue is retained for old saves, but no longer advances ACT 1.
    if(dialogue?.id==='ch2_consent_foreshadow'){
      this.state.set('flags.ch2ConsentForeshadowSeen',true);
    }
    if(dialogue?.id==='ch2_optional_survey_complete'&&!this.state.get('flags.surveyRewardReceived')){
      const fields=['name','email','phone','birthday','school','account'];
      const shared=fields.filter((field)=>this.state.get(`flags.surveyShare${field[0].toUpperCase()}${field.slice(1)}`));
      this.state.set('flags.surveyCompleted',true);
      this.state.set('flags.surveyDataShared',shared);
      this.state.set('flags.surveyOptionalFieldsSkipped',fields.some((field)=>!shared.includes(field)));
      this.state.set('flags.surveyRewardReceived',true);
      const reward=this.state.get('flags.surveyRewardType');
      if(reward==='coins')this.state.update('currency.gameCoins',(value=0)=>value+100);
      else if(reward){const rewardId=reward==='equipment'?'ch2_rare_equipment':'ch2_limited_skin';this.state.update('inventory',(items=[])=>items.includes(rewardId)?items:[...items,rewardId]);}
      questMessage='可選事件完成：限定遊戲獎勵已領取。';
    }
    if(dialogue?.id==='ch2_looking_for_mio_after_response'){
      this.state.set('flags.mioFollowerEncountered',true);
      this.state.set('flags.mioConsequenceReportPending',true);
      this.state.set('flags.mioFollowerConsequenceComplete',false);
      this.state.set('flags.ch2LookingForMioEligible',false);
      this.questManager.advance('ch2_explore_event','report_mio_consequence');
      this.mapManager.view.refreshEntityVisibility?.(this.mapManager.scene);
      this.mapManager.refreshInteraction?.();
      questMessage='主線任務已更新：回去告訴 MIO 剛才發生的事。';
    }
    if(dialogue?.id==='ch2_male_recognition_approach'){
      this.state.set('flags.mioFollowerEncountered',true);
      this.state.set('flags.mioConsequenceReportPending',true);
      this.state.set('flags.mioFollowerConsequenceComplete',false);
      this.state.set('flags.ch2LookingForMioEligible',false);
      this.state.set('flags.ch2MaleNpcApproachDialogueStarted',false);
      this.questManager.advance('ch2_explore_event','report_mio_consequence');
      this.mapManager.view.refreshEntityVisibility?.(this.mapManager.scene);
      this.mapManager.refreshInteraction?.();
      questMessage='主線任務已更新：回去找 MIO。';
    }
    if(dialogue?.id==='ch2_report_to_mio'){
      this.state.set('flags.mioConsequenceReportPending',false);
      this.state.set('flags.mioConsequenceReported',true);
      this.state.set('flags.mioFollowerConsequenceComplete',true);
      this.completeCh2Act1Consequence('high');
      questMessage='你和 MIO 談過照片帶來的現實反應。';
    }
    if(['ch2_act1_lower_mio','ch2_act1_lower_mio_draft'].includes(dialogue?.id)){
      this.state.set('flags.ch2LowerConsequencePending',false);
      this.state.set('flags.mioFollowerConsequenceComplete',true);
      this.completeCh2Act1Consequence('lower');
      questMessage='你和 MIO 回顧了照片分享後的反應。';
    }
    if(['ch2_act1_consequence_current_now','ch2_act1_consequence_general_now','ch2_act1_consequence_none_now','ch2_act1_consequence_later'].includes(dialogue?.id)){
      this.state.set('flags.ch2EchoReactionSeen',true);
      this.state.set('flags.ch2EchoReactionAvailable',false);
      this.phoneManager.hide();
      if(this.isCh2HighConsequence()){
        this.state.set('flags.ch2ConsequenceRoute','high');
        this.positionLookingForMioAtSafeEntrance();
        this.state.set('flags.ch2LookingForMioEligible',true);
        this.questManager.advance('ch2_explore_event','observe_consequence');
        questMessage='繼續逛逛會場，留意照片分享後出現的變化。';
      }else{
        this.state.set('flags.ch2ConsequenceRoute','lower');
        this.state.set('flags.ch2LowerConsequencePending',true);
        this.questManager.advance('ch2_explore_event','talk_mio_after_echo');
        questMessage='主線任務已更新：回去和 MIO 聊聊剛才的 ECHO 反應。';
      }
      this.mapManager.view.refreshEntityVisibility?.(this.mapManager.scene);
      this.mapManager.refreshInteraction?.();
    }
    if(dialogue?.id==='ch2_kai_reward_booth'){
      this.state.set('flags.ch2KaiRewardBoothMentioned',true);
      const reactionMessage=this.recordCh2PostPhotoWorldAction('kai-greeting');
      questMessage=reactionMessage||'KAI 提到旁邊有一個可以自由參加的遊戲獎勵活動。';
    }
    if(dialogue?.id==='ch2_optional_mio_exact_consequence'){
      this.state.set('flags.ch2MioExactConsequencePending',false);
      this.state.set('flags.mioFollowerConsequenceComplete',true);
    }
    if(dialogue?.id==='ch1_album_parent_post_battle'){
      this.state.set('flags.albumParentPostBattleComplete',true);
      this.state.set('flags.albumBattleComplete',true);
      this.state.set('flags.albumAwaitingParent',false);
      this.questManager.advance('ch1_album_path','speak_parent_after_album');
    }
    if(choice?.id==='rin_photo_inspection_accept'){this.state.set('sideQuests.rinPhotoInspection.status','ACTIVE');this.state.set('sideQuests.rinPhotoInspection.currentStage','inspect_photos');}
    if(choice?.id==='rin_photo_inspection_later'){this.state.set('sideQuests.rinPhotoInspection.status','AVAILABLE');this.state.set('sideQuests.rinPhotoInspection.currentStage','talk_to_rin');}
    if(dialogue?.id==='ch1_rin_photo_check_result'){
      const alreadyCompleted=Boolean(this.state.get('sideQuests.rinPhotoInspection.completed'));
      this.state.set('sideQuests.rinPhotoInspection.completed',true);this.state.set('sideQuests.rinPhotoInspection.status','COMPLETED');this.state.set('sideQuests.rinPhotoInspection.currentStage','completed');
      if(!alreadyCompleted){
        this.state.set('player.hp',this.state.get('player.maxHp'));
        this.state.set('sideQuests.rinPhotoInspection.hpRecoveryClaimed',true);
        questMessage=[questMessage,'支線任務完成：生命值已完全恢復。'].filter(Boolean).join('\n');
      }
    }
    this.state.set('activeFlow.dialogue',null);
    if(this.state.get('flags.ch2Act2BridgePending')&&['ch2_report_to_mio','ch2_act1_lower_mio','ch2_act1_lower_mio_draft'].includes(dialogue?.id)){
      this.dialogueManager.start('ch2_act2_bridge','社區活動會場',{kind:'ch2_act2_bridge',overlay:true,returnContext});
      return;
    }
    if(dialogue?.id==='ch2_home_parent_event_first')this.state.set('flags.ch2HomeParentEventTalked',true);
    if(dialogue?.id==='ch2_act2_photo_intro'){
      this.openAct2Echo();
      return;
    }
    if(dialogue?.id==='ch2_act3_consent_preferences'){
      this.openAct3Echo();
      return;
    }
    if(['ch2_act3_consent_conflict','ch2_act3_consent_conflict_public','ch2_act3_consent_conflict_no_ask'].includes(dialogue?.id)&&choice?.id){
      if(choice.id==='ch2_consent_reask'){
        this.state.set('flags.groupAskedAgain',true);
        this.state.set('flags.rinSharePreference','not_public');
        this.dialogueManager.start('ch2_reask_result','再確認分享範圍',{kind:'ch2_act3_repair',overlay:true,returnContext});return;
      }
      this.state.set('flags.ch2ConflictShown',true);
      this.state.set('flags.groupPhotoRepairChoice',choice.id==='ch2_consent_change_audience'?'change_audience':choice.id==='ch2_consent_delete_post'?'delete_post':'keep');
      this.state.set('activeFlow.dialogue',null);
      if(choice.id==='ch2_consent_change_audience'){this.openAct3AudienceRepair();return;}
      if(choice.id==='ch2_consent_delete_post'){
        this.echoManager.deletePost(this.state.get('flags.groupPhotoPostId'));
        this.state.set('flags.postDeleted',true);this.state.set('flags.groupPhotoExposed',false);
        this.state.set('flags.consentConflictUnresolved',false);
        this.dialogueManager.start('ch2_act3_repair_deleted','團體照反應',{kind:'ch2_act3_repair',overlay:true,returnContext});return;
      }
      this.state.set('flags.consentConflictUnresolved',true);
      this.dialogueManager.start('ch2_act3_repair_kept','團體照反應',{kind:'ch2_act3_repair',overlay:true,returnContext});return;
    }
    if(['ch2_act3_no_conflict','ch2_act3_repair_changed','ch2_act3_repair_deleted','ch2_act3_repair_kept'].includes(dialogue?.id)){
      this.state.set('flags.ch2Act3Complete',true);
      this.state.set('flags.ch2Act3RepairResolved',!this.state.get('flags.consentConflictUnresolved'));
      this.questManager.advance('ch2_explore_event','prepare_to_leave');
      questMessage=[questMessage,'主線任務已更新：準備離開。'].filter(Boolean).join('\n');
    }
    const next=choice?.next??dialogue?.next;
    if(next?.type==='puzzle'){
      this.puzzleManager.start(next.id,{kind:'dialogue',returnContext,afterDialogueId:next.afterDialogueId,questMessage});
      return;
    }
    if(next?.type==='battle'){
      const battleContext={kind:'dialogue',returnContext,afterDialogueId:next.afterDialogueId,phaseLimit:next.phaseLimit??null,questMessage};
      if(next.isBoss)this.battleManager.startBoss(next.id,battleContext);else this.battleManager.start(next.id,battleContext);
      return;
    }
    if(next?.type==='dialogue'){
      this.dialogueManager.start(next.id,this.data.scenes.find((item)=>item.id===sceneId)?.displayName??'探索場景',{kind:'dialogue_chain',overlay:true,returnContext,questMessage});
      return;
    }
    if(next?.type==='reflection'){
      this.startReflection(next.id);
      return;
    }
    if(context.kind==='ch2_final_fragment')this.prepareCh2FinalInformationWorld();
    this.mapManager.enter(sceneId,{position:returnContext?.position??null,direction:returnContext?.facing??null});
    this.state.set('exploration.returnContext',null);this.saveManager.save();
    if(dialogue?.id==='ch1_album_phase3_complete')this.mapManager.view.showMessage?.('ALBUM 的屏障已平靜。從相簿房間出口直接回家，找 PARENT 談談照片與分享的約定。');
    else if(noticeDiscovery?.message)this.mapManager.view.showMessage?.(noticeDiscovery.message);
    else if(questMessage)this.mapManager.view.showMessage?.(questMessage);
    if(noticeDiscovery?.isNew){const sideObjective=this.guidanceManager?.noticeBoardSideObjective(sceneId);if(sideObjective)this.guidanceManager?.queueNotice(`支線任務：${sideObjective}`);}
    this.guidanceManager?.flushNotice();
    this.flushCh2EchoReactionNotification();
  }

  isCh2FinalEntryEligible(){
    const quest=this.state.get('quests.ch2_explore_event')??{};
    return this.state.get('sceneId')==='ch2_community_event'
      && Boolean(this.state.get('flags.ch2Started'))
      && Boolean(this.state.get('flags.ch2Act3Complete'))
      && (this.state.get('flags.ch2Act3RepairResolved')||this.state.get('flags.groupPhotoRepairChoice')==='keep')
      && quest.stageId==='prepare_to_leave';
  }

  handleMapExit(target,scene){
    if(target?.id!=='ch2_community_to_neighborhood'||scene?.id!=='ch2_community_event')return false;
    if(this.state.get('flags.ch2FinalEntryStarted')){this.continueCh2FinalEntry();return true;}
    if(!this.isCh2FinalEntryEligible())return false;
    return this.startCh2FinalEntry(target.id);
  }

  startCh2FinalEntry(exitId='ch2_community_to_neighborhood'){
    if(this.state.get('flags.ch2FinalEntryStarted')){this.continueCh2FinalEntry();return true;}
    if(!this.isCh2FinalEntryEligible())return false;
    const quest=this.state.get('quests.ch2_explore_event')??{};
    this.state.set('flags.ch2FinalEntryStarted',true);
    this.state.set('activeFlow.finalEntry',{id:'ch2_final_entry',sourceSceneId:'ch2_community_event',exitId});
    this.state.set('quests.ch2_explore_event',{...quest,status:'complete',stageId:'prepare_to_leave'});
    this.state.set('exploration.interactionTargetId',null);
    this.showCh2FinalEntryCheckpoint();
    this.saveManager.save();
    this.transitionToCh2FinalDataWorld();
    return true;
  }

  continueCh2FinalEntry(){
    if(this.state.get('flags.ch2FinalDataWorldEntered')){this.enterCh2FinalDataWorld({resume:true});return;}
    this.showCh2FinalEntryCheckpoint();
    this.transitionToCh2FinalDataWorld();
  }

  transitionToCh2FinalDataWorld(){
    const enter=()=>this.enterCh2FinalDataWorld();
    if(this.mapManager?.view?.transition)this.mapManager.view.transition(enter);else enter();
  }

  enterCh2FinalDataWorld({resume=false}={}){
    if(!this.state.get('flags.ch2FinalEntryStarted'))return false;
    const alreadyEntered=Boolean(this.state.get('flags.ch2FinalDataWorldEntered'));
    this.state.set('flags.ch2FinalDataWorldEntered',true);
    this.state.set('activeFlow.finalEntry',{...(this.state.get('activeFlow.finalEntry')??{}),id:'ch2_final_entry',sceneId:'ch2_final_data_world',status:'entered'});
    const screen=this.root.querySelector('#final-entry-screen');if(screen)screen.hidden=true;
      this.prepareCh2FinalInformationWorld();
      const savedFragment=resume?this.state.get('activeFlow.dialogue'):null;
      this.mapManager.enter('ch2_final_data_world',{resetToSpawn:!(resume||alreadyEntered)});
      if(savedFragment?.context?.kind==='ch2_final_fragment'){
        const fragment=this.ch2FinalFragmentModel?.fragments.find(f=>'ch2_fragment_'+f.id.replaceAll('.','_')===savedFragment.id);
        if(fragment){
          this.handleMapInteraction({id:savedFragment.id,interaction:{kind:'ch2_final_fragment',fragmentId:fragment.id}});
          return true;
        }
      }
    if(resume&&this.state.get('flags.ch2FinalNorthConvergenceReady')&&this.ch2FinalFragmentModel?.requiredIds.length&&this.state.get('flags.ch2NullEncounterStarted')&&!this.state.get('flags.ch2NullDialogueComplete')){
      // Resume only at a stable, single-NULL reveal boundary; never replay a completed encounter.
      this.revealCh2Null();
      this.startCh2NullDialogue();
    }
    this.saveManager.save();
    return true;
  }

    buildCh2FinalSnapshot(){return buildCh2FinalSnapshot(this.state);}

    startCh2NullEncounter(){
      const model=this.ch2FinalFragmentModel,position=this.mapManager.position;
      const viewed=new Set(this.state.get('flags.ch2FinalViewedFragmentIds')??[]);
      if(this.state.get('sceneId')!=='ch2_final_data_world'||this.state.get('playerMovementLocked')
        ||this.state.get('flags.ch2NullEncounterStarted')||!this.state.get('flags.ch2FinalNorthConvergenceReady')
        ||!model?.requiredIds.length||!model.requiredIds.every((id)=>viewed.has(id))
        ||position?.x!==9||position?.y!==3)return false;
      this.state.set('flags.ch2NullEncounterStarted',true);
      this.state.set('playerMovementLocked',true);
      this.mapManager.view.beginNullFormation();this.saveManager.save();
      const active=()=>this.state.get('sceneId')==='ch2_final_data_world'&&this.state.get('mode')===GAME_MODE.EXPLORATION&&this.state.get('flags.ch2NullEncounterStarted')&&!this.state.get('flags.ch2NullDialogueComplete');
      // Narrative beats, not a map-loading delay. A reload resumes at the reveal boundary.
      const formationTimer=setTimeout(()=>{this.bossDiagnostics?.timerFired(formationTimer);if(!active())return;this.revealCh2Null();
        const dialogueTimer=setTimeout(()=>{this.bossDiagnostics?.timerFired(dialogueTimer);if(active())this.startCh2NullDialogue();},900);
        this.bossDiagnostics?.timerStarted(dialogueTimer);
      },1500);
      this.bossDiagnostics?.timerStarted(formationTimer);
      return true;
    }

    revealCh2Null(){
      this.state.set('flags.ch2NullFormationComplete',true);
      this.prepareCh2FinalInformationWorld();
      this.mapManager.view.refreshEntityVisibility();
      this.mapManager.view.revealNull();this.saveManager.save();
    }

    startCh2NullDialogue(){
      if(this.state.get('flags.ch2NullDialogueComplete')||(this.state.get('mode')===GAME_MODE.DIALOGUE&&this.dialogueManager.dialogue?.id==='ch2_null_first_encounter'))return;
      this.ensureCh2FinalDialogues();
      const dialogue=buildNullFirstDialogue(this.ch2FinalFragmentModel);
      const index=this.data.dialogues.findIndex((item)=>item.id===dialogue.id);
      if(index<0)this.data.dialogues.push(dialogue);else this.data.dialogues[index]=dialogue;
      this.mapManager.view.finishNullFormation();
      this.dialogueManager.start(dialogue.id,'資料世界',{kind:'ch2_null_encounter',overlay:true,
        returnContext:{sceneId:'ch2_final_data_world',position:{...this.mapManager.position},facing:'up'}});
    }

    prepareCh2FinalInformationWorld(){
      const scene=this.data?.scenes?.find((item)=>item.id==='ch2_final_data_world');if(!scene)return null;
      const model=resolveCh2InformationFragments(this.buildCh2FinalSnapshot());const viewed=new Set(this.state.get('flags.ch2FinalViewedFragmentIds')??[]);const ready=model.requiredIds.every((id)=>viewed.has(id));this.state.set('flags.ch2FinalNorthConvergenceReady',ready);
      const revealed=ready&&Boolean(this.state.get('flags.ch2NullFormationComplete'));
      scene.entities=(scene.entities??[]).filter((entity)=>!entity.generatedFinalFragment&&entity.id!=='ch2_final_convergence'&&entity.id!=='ch2_final_null');
      const nodes=model.fragments.map((fragment)=>({...fragment,viewed:viewed.has(fragment.id)}));
      scene.entities.push(...nodes.map((fragment)=>({...fragmentEntity(fragment),viewed:fragment.viewed,generatedFinalFragment:true})),{id:'ch2_final_convergence',type:'object',displayLabel:'聚合中的光',position:{x:9,y:2},nonBlocking:true,convergenceReady:ready,generatedFinalFragment:true,...(ready&&!revealed?{interaction:{kind:'ch2_final_convergence',prompt:'按 E 查看前方的變化',frontPositions:[{x:9,y:3,facing:'up'}]}}:{})});
      if(revealed&&!this.state.get('flags.ch2NullProfileCollapsed'))scene.entities.push({id:'ch2_final_null',type:'object',displayLabel:'資料輪廓',presentationClass:'temporary-null',position:{x:9,y:2},nonBlocking:true,generatedFinalFragment:true,interaction:{kind:'ch2_null_talk',prompt:'按 E 查看',frontPositions:[{x:9,y:3,facing:'up'}]}});
      scene.fragmentNodes=nodes;scene.fragmentConnections=model.connections;this.ch2FinalFragmentModel=model;return model;
    }

    syncCh2FinalGuidance(){
      const keeper=Boolean(this.state.get('flags.ch2FinalPhotoKeeperIntroComplete')),viewed=(this.state.get('flags.ch2FinalViewedFragmentIds')??[]).length,ready=Boolean(this.state.get('flags.ch2FinalNorthConvergenceReady'));const collapsed=Boolean(this.state.get('flags.ch2NullProfileCollapsed'));const objective=collapsed&&!this.state.get('flags.ch2PostBossReflectionComplete')?'和 PHOTO KEEPER 談談。':this.state.get('flags.ch2NullDialogueComplete')?'再靠近看看那個資料輪廓。':ready?'前方似乎有什麼變化。':viewed?'看看散落在這裡的資訊。':keeper?'沿著前方繼續探索。':'和入口附近的 PHOTO KEEPER 談談。';if(collapsed){const quest=this.state.get('quests.ch2_explore_event')??{};this.state.set('quests.ch2_explore_event',{...quest,status:'ACTIVE',stageId:'post_boss_reflection'});}this.state.set('quests.ch1_guidance',{discovered:true,status:'ACTIVE',currentStage:collapsed?'post_boss_reflection':ready?'final_data_convergence':keeper?'explore_final_data_world':'meet_final_photo_keeper',objective,progress:0,maxProgress:1,completed:false});const route=this.root.querySelector('#route48');if(route)route.textContent=objective;return objective;
    }

  showCh2FinalEntryCheckpoint(){
    ['#story-intro','#title-screen','#dialogue-scene','#map-screen','#battle-screen','#puzzle-screen','#memory-investigation-screen','#reflection-screen','#chapter-summary-screen','#echo-screen','#survey-screen','#environment-closeup-screen','#phone-screen','#guidance-modal','#quest-notification'].forEach((selector)=>{const node=this.root.querySelector(selector);if(node)node.hidden=true;});
    const screen=this.root.querySelector('#final-entry-screen');if(screen)screen.hidden=false;
    this.state.set('mode',GAME_MODE.MENU);this.state.set('playerMovementLocked',true);if(this.root?.dataset)this.root.dataset.gameMode='final-entry';
    this.audioManager.stopBGM({fade:500});
  }

  photo01TaggableCharacters(){
    return ['mio','rin','kai'].map((id)=>({id,label:this.data.characters?.[id]?.displayName??id.toUpperCase()}));
  }

  openPhoto01Echo(){
    return this.echoManager.open({id:'ch2-act1-mio-story',mode:'STORY',photo:'CH2-MIO-PHOTO-01',caption:'MIO 在社區活動拍照區留下的照片。',taggedCharacters:[],taggableCharacters:this.photo01TaggableCharacters(),location:{value:'GENERAL_AREA'},timing:{value:'SHARE_NOW'},audience:{value:'FRIENDS'},controls:{tag:{visible:true,enabled:true},location:{visible:true,enabled:true},timing:{visible:true,enabled:true},audience:{visible:true,enabled:false,locked:true}},sourceEventId:'ch2_act1_mio_story'});
  }

  openPhoto01PostDialogue(){
    const returnContext={mode:'EXPLORATION',sceneId:'ch2_community_event',position:{x:6,y:14},facing:'up',sourceId:'ch2_photo01_post_dialogue',characterId:'mio'};
    this.mapManager.enter('ch2_community_event',{position:returnContext.position,direction:returnContext.facing});
    this.dialogueManager.start('ch2_photo01_post_dialogue','社區活動會場',{kind:'ch2_photo01_post',overlay:true,returnContext});
  }

  handleEchoCommit(record,session){
    const audience={PUBLIC:'public',FRIENDS:'friends',SELECTED:'selected',PRIVATE:'private'};
    if(session?.sourceEventId==='ch2_reward_bonus_share'){
      this.state.set('flags.bonusShareChoice','share');
      this.state.set('flags.bonusShareAudience',audience[record.audience]??'private');
      this.state.set('flags.bonusShareSelectedAudience',[...(record.selectedAudience??[])]);
      this.state.set('flags.bonusShareCompleted',true);
      this.state.set('flags.bonusSecondRewardPending',true);
      return;
    }
    if(session?.sourceEventId==='ch2_act1_mio_story'){
      const locations={CURRENT_LOCATION:'current',GENERAL_AREA:'general',NO_LOCATION:'none'};
      this.state.set('flags.act1LocationMode',locations[record.location]??'none');
      this.state.set('flags.act1Timing',record.timing==='SHARE_LATER'?'later':'now');
      this.state.set('flags.act1Audience','friends');
      this.state.set('flags.ch2Act1EchoDecided',true);
      this.state.set('flags.ch2PostPhotoFreeExplore',true);
      this.state.set('flags.ch2PostPhotoWorldActions',0);
      this.state.set('flags.ch2PostPhotoActionSources',[]);
      this.state.set('flags.ch2EchoReaction1Seen',false);
      this.state.set('flags.ch2EchoReaction2Seen',false);
      this.state.set('flags.ch2EchoReactionAvailable',false);
      this.state.set('flags.ch2EchoReactionSeen',false);
      this.state.set('flags.ch2EchoReactionNotificationShown',false);
      this.state.set('flags.ch2PostPhotoExplorationSteps',0);
      this.state.set('flags.ch2Act1ConsequenceResolved',false);
      this.state.set('flags.ch2LowerConsequencePending',false);
      this.state.set('flags.ch2LookingForMioEligible',false);
      this.state.set('flags.ch2Photo01PostDialoguePending',true);
      this.state.set('sceneId','ch2_community_event');
      this.state.set('exploration.mapPositions.ch2_community_event',{x:6,y:14});
      this.state.set('exploration.facing','up');
      this.questManager.advance('ch2_explore_event','post_photo_explore');
      return;
    }
    if(session?.sourceEventId==='ch2_act2_mio_post'){
      this.state.set('flags.act2Audience',audience[record.audience]??'private');
      this.state.set('flags.act2SelectedAudience',[...(record.selectedAudience??[])]);
      this.state.set('flags.act2PostCompleted',true);
      this.state.set('flags.ch2Act2PostCompleted',true);
      this.state.set('flags.act2PostId',record.id);
      this.state.set('flags.ch2Photo02PostDialoguePending',true);
      return;
    }
    if(session?.sourceEventId==='ch2_act3_group_post'){
      const selected=[...(record.selectedAudience??[])];
      const groupAudience=audience[record.audience]??'private';
      const asked=Boolean(this.state.get('flags.consentAsked'));
      const published=record.status==='POSTED'&&!record.deleted;
      const conflictType=evaluateGroupPhotoConflict(record,asked);
      const conflict=Boolean(conflictType);
      this.state.set('flags.originalGroupAudience',record.audience);
      this.state.set('flags.groupPhotoAudience',groupAudience);
      this.state.set('flags.groupPhotoSelectedAudience',selected);
      this.state.set('flags.groupPhotoPostId',record.id);
      this.state.set('flags.groupPhotoExposed',record.audience==='PUBLIC');
      this.state.set('flags.postDeleted',false);
      this.state.set('flags.consentConflict',conflict);
      this.state.set('flags.consentConflictUnresolved',conflict);
      this.state.set('flags.groupPhotoConflictType',conflictType);
      this.state.set('flags.ch2GroupPhotoPostCompleted',true);
      this.state.set('flags.ch2GroupPhotoReactionPending',published);
      this.state.set('flags.ch2Act3ConsequenceSeen',true);
      this.questManager.advance('ch2_explore_event','act3_repair');
      return;
    }
    if(session?.sourceEventId==='ch2_act3_repair_audience'){
      const selected=[...(record.selectedAudience??[])];
      this.state.set('flags.groupPhotoAudience',audience[record.audience]??'private');
      this.state.set('flags.groupPhotoSelectedAudience',selected);
      this.state.set('flags.groupPhotoExposed',record.audience==='PUBLIC');
      const pending=Boolean(evaluateGroupPhotoConflict(record,this.state.get('flags.consentAsked')||this.state.get('flags.groupAskedAgain')));
      this.state.set('flags.consentConflictUnresolved',pending);
      this.state.set('flags.ch2GroupPhotoRepairResultPending',true);
      this.state.set('flags.ch2Act3RepairResolved',!pending);
    }
  }

  openAct2Echo(){
    this.echoManager.open({id:'ch2-act2-mio-post',mode:'POST',photo:'CH2-MIO-PHOTO-02',caption:'MIO 在活動會場拍下的照片。',taggedCharacters:[],taggableCharacters:this.photo01TaggableCharacters(),location:{value:'NO_LOCATION'},timing:{value:'SHARE_NOW'},audience:{value:'FRIENDS'},allowSave:false,controls:{tag:{visible:true,enabled:true},location:{visible:true,enabled:true},timing:{visible:false,enabled:false,locked:true},audience:{visible:true,enabled:true}},contacts:[{id:'mio',label:'MIO · Close Friend'},{id:'kai',label:'KAI · Classmate'},{id:'rin',label:'RIN · Club Member'},{id:'old_classmate',label:'舊同學 · Old Classmate'},{id:'event_contact',label:'活動聯絡人 · Event Contact'}],sourceEventId:'ch2_act2_mio_post'});
  }

  photo02EchoRecord(){
    const postId=this.state.get('flags.act2PostId');
    return (this.state.get('echo.posts')??[]).find((post)=>post.id===postId||post.sourceEventId==='ch2_act2_mio_post')??null;
  }

  photo02RinCanSee(){return canCharacterSeePost(this.photo02EchoRecord(),'rin',{friendIds:['mio','kai','rin']});}

  photo02RinDialogueId(){
    const post=this.photo02EchoRecord();
    if(!this.photo02RinCanSee())return post?.audience==='SELECTED'?'ch2_act2_rin_selected_hidden':'ch2_act2_rin_private';
    if(post.audience==='PUBLIC')return 'ch2_act2_rin_public';
    if(post.audience==='SELECTED')return 'ch2_act2_rin_selected_visible';
    return 'ch2_act2_rin_friends';
  }

  openPhoto02PostDialogue(){
    const sceneId='ch2_community_event';
    const position=this.state.get(`exploration.mapPositions.${sceneId}`)??{x:21,y:7};
    const returnContext={mode:'EXPLORATION',sceneId,position:{...position},facing:this.state.get('exploration.facing')??'left',sourceId:'ch2_photo02_post_dialogue',characterId:'mio'};
    this.mapManager.enter(sceneId,{position:returnContext.position,direction:returnContext.facing});
    this.dialogueManager.start('ch2_act2_post_photo','活動區',{kind:'ch2_photo02_post',overlay:true,returnContext});
  }

  prepareAct2CharacterMovement(){
    const scene=this.data.scenes.find((item)=>item.id==='ch2_community_event');
    const mio=scene?.entities?.find((item)=>item.id==='ch2_mio');
    if(!mio)return;
    this.placeFixedStoryNpc(mio,{x:19,y:10},'down');
  }

  openAct3Echo(){
    this.echoManager.open({id:'ch2-act3-group-post',mode:'POST',photo:'CH2-GROUP-PHOTO-01',caption:'大家在社區活動會場拍下的團體照。',taggedCharacters:[],taggableCharacters:this.photo01TaggableCharacters(),location:{value:'NO_LOCATION'},timing:{value:'SHARE_NOW'},audience:{value:'FRIENDS'},allowSave:false,controls:{tag:{visible:true,enabled:true},location:{visible:true,enabled:true},timing:{visible:false,enabled:false,locked:true},audience:{visible:true,enabled:true}},contacts:[{id:'player',label:'PLAYER · Close Friend'},{id:'mio',label:'MIO · Close Friend'},{id:'kai',label:'KAI · Classmate'},{id:'rin',label:'RIN · Club Member'}],sourceEventId:'ch2_act3_group_post'});
  }

  groupPhotoPost(){const postId=this.state.get('flags.groupPhotoPostId');return (this.state.get('echo.posts')??[]).find((post)=>post.id===postId)??null;}

  openGroupPhotoReaction(){
    this.state.set('flags.ch2GroupPhotoReactionPending',false);
    const post=this.groupPhotoPost();if(!post||post.status!=='POSTED'||post.deleted)return;
    const conflict=Boolean(this.state.get('flags.consentConflict'));
    const dialogueId=!conflict?'ch2_act3_no_conflict':this.state.get('flags.groupPhotoConflictType')==='public_preference'?'ch2_act3_consent_conflict_public':'ch2_act3_consent_conflict_no_ask';
    const sceneId='ch2_community_event';const position=this.state.get(`exploration.mapPositions.${sceneId}`)??{x:4,y:4};
    const returnContext={mode:'EXPLORATION',sceneId,position:{...position},facing:this.state.get('exploration.facing')??'up',sourceId:'ch2_group_photo_reaction'};
    this.mapManager.enter(sceneId,{position:returnContext.position,direction:returnContext.facing});
    this.dialogueManager.start(dialogueId,'團體照反應',{kind:'ch2_act3_consequence',overlay:true,returnContext});
  }

  openAct3AudienceRepair(){
    const post=this.groupPhotoPost();if(!post)return;
    this.state.set('flags.groupPreviousAudience',post.audience);
    this.echoManager.open({id:'ch2-act3-audience-repair',editPostId:post.id,mode:'POST',photo:'CH2-GROUP-PHOTO-01',caption:post.caption,taggedCharacters:[...(post.taggedCharacters??[])],taggableCharacters:this.photo01TaggableCharacters(),location:{value:post.location},timing:{value:post.timing},audience:{value:post.audience},selectedAudience:[...(post.selectedAudience??[])],allowSave:false,controls:{tag:{visible:false,enabled:false,locked:true},location:{visible:false,enabled:false,locked:true},timing:{visible:false,enabled:false,locked:true},audience:{visible:true,enabled:true}},contacts:[{id:'player',label:'PLAYER · Close Friend'},{id:'mio',label:'MIO · Close Friend'},{id:'kai',label:'KAI · Classmate'},{id:'rin',label:'RIN · Club Member'}],sourceEventId:'ch2_act3_repair_audience'});
  }

  openGroupPhotoRepairResult(){
    this.state.set('flags.ch2GroupPhotoRepairResultPending',false);
    const sceneId='ch2_community_event';const position=this.state.get(`exploration.mapPositions.${sceneId}`)??{x:4,y:4};
    const returnContext={mode:'EXPLORATION',sceneId,position:{...position},facing:this.state.get('exploration.facing')??'up',sourceId:'ch2_group_photo_repair'};
    this.mapManager.enter(sceneId,{position:returnContext.position,direction:returnContext.facing});
    const pending=this.state.get('flags.consentConflictUnresolved');
    this.dialogueManager.start(pending?'ch2_act3_consent_conflict':'ch2_act3_repair_changed','團體照反應',{kind:'ch2_act3_repair',overlay:true,returnContext});
  }

  startPuzzleFromMap(id){
    const returnContext={mode:'EXPLORATION',sceneId:this.mapManager.scene.id,position:{...this.mapManager.position},facing:this.state.get('exploration.facing'),sourceId:id};
    this.puzzleManager.start(id,{kind:'exploration',returnContext});
  }

  beginMemory(context={},memory=null){
    if(context.returnContext)this.state.set('exploration.returnContext',context.returnContext);
    if(memory)this.state.set('activeFlow.memory',{id:memory.id,context});
    this.state.set('mode',GAME_MODE.PUZZLE);if(this.root?.dataset)this.root.dataset.gameMode='puzzle';this.state.set('playerMovementLocked',true);this.saveManager.save();
  }

  completeMemory(memory){
    this.questManager.recordMemory(memory.legacyMemoryId);
    this.saveManager.save();
  }

  finishMemory(memory,context={}){
    const returnContext=context.returnContext??this.state.get('exploration.returnContext');
    this.state.set('activeFlow.memory',null);
    this.mapManager.enter(returnContext?.sceneId??'memory_gallery',{position:returnContext?.position??null,direction:returnContext?.facing??null});
    this.state.set('exploration.returnContext',null);this.saveManager.save();
    if(this.state.get('flags.allMemoriesComplete'))this.mapManager.view.showMessage?.('三組回憶都已調查，請自行返回 PHOTO KEEPER。');
  }

  beginPuzzle(context={},puzzle=null){
    if(context.returnContext)this.state.set('exploration.returnContext',context.returnContext);
    if(puzzle)this.state.set('activeFlow.puzzle',{id:puzzle.id,context});
    this.state.set('mode',GAME_MODE.PUZZLE);if(this.root?.dataset)this.root.dataset.gameMode='puzzle';this.state.set('playerMovementLocked',true);this.saveManager.save();
  }

  completePuzzle(puzzle){
    this.state.set(`flags.puzzles.${puzzle.id}Completed`,true);
    if(puzzle.optionalSideQuest){
      this.state.set(`sideQuests.${puzzle.optionalSideQuest}.inspectionComplete`,true);
      this.state.set(`sideQuests.${puzzle.optionalSideQuest}.available`,false);
      this.state.set(`sideQuests.${puzzle.optionalSideQuest}.status`,'ACTIVE');
      this.state.set(`sideQuests.${puzzle.optionalSideQuest}.currentStage`,'return_to_rin');
      this.saveManager.save();
      return;
    }
    for(const clueId of puzzle.privacyClues??[])this.questManager.discoverClue(clueId);
    if(puzzle.questUpdate)this.questManager.advance(puzzle.questUpdate.questId,puzzle.questUpdate.stageId);
    this.questManager.refreshBossUnlock();
    this.saveManager.save();
  }

  finishPuzzle(puzzle,context={},completed=false){
    this.state.set('activeFlow.puzzle',null);
    const returnContext=context.returnContext??this.state.get('exploration.returnContext');
    if(completed&&context.afterDialogueId){
      this.dialogueManager.start(context.afterDialogueId,this.data.scenes.find((item)=>item.id===returnContext?.sceneId)?.displayName??'探索場景',{kind:'puzzle_result',overlay:true,returnContext,questMessage:context.questMessage});
      return;
    }
    this.mapManager.enter(returnContext?.sceneId??'album_town');
    this.state.set('exploration.returnContext',null);this.saveManager.save();
    if(completed)this.mapManager.view.showMessage?.(puzzle?.optionalSideQuest?'RIN 的照片檢查已完成。':'照片檢查完成，任務與隱私線索已更新。');
  }

  startBattleFromMap(enemyId,encounterContext={}){
    if(enemyId==='album'&&this.state.get('flags.albumPhase3Complete')){
      this.mapManager.view.showMessage?.('ALBUM 的三層屏障都已完成。');
      return;
    }
    const returnContext={mode:'EXPLORATION',sceneId:this.mapManager.scene.id,position:{...this.mapManager.position},facing:this.state.get('exploration.facing'),sourceId:encounterContext.roamingEnemyId??enemyId,roamingEnemyId:encounterContext.roamingEnemyId??null};
    const context={kind:'exploration',returnContext,enemyId};
    if(enemyId==='album'){
      if(!this.state.get('flags.albumRested')){
        const hp=this.state.get('player.hp');
        this.state.set('player.hp',Math.min(this.state.get('player.maxHp'),hp+30));
        this.state.set('flags.albumRested',true);
        this.state.set('flags.albumRestGain',this.state.get('player.hp')-hp);
      }else this.state.set('flags.albumRestGain',0);
      const dialogueId=this.state.get('flags.albumPhase2Complete')?'ch1_album_phase3_pre_battle':this.state.get('flags.albumPhase1Complete')?'ch1_album_phase2_pre_battle':'ch1_album_pre_battle';
      this.dialogueManager.start(dialogueId,this.mapManager.scene.displayName,{kind:'boss_event',overlay:true,returnContext});
      return;
    }
    this.battleManager.start(enemyId,context);
  }

  beginBattle(context={},enemy=null){
    if(context.returnContext)this.state.set('exploration.returnContext',context.returnContext);
    this.audioManager.playBGM(enemy?.phases?'ALBUM':'BATTLE',{fade:550});
    this.state.set('mode',GAME_MODE.BATTLE);if(this.root?.dataset)this.root.dataset.gameMode='battle';this.state.set('playerMovementLocked',true);this.saveManager.save();
    if(enemy&&!enemy.phases)this.guidanceManager.onBattle(enemy.id);
  }

  finishBattle(battle,context={}){
    const returnContext=context.returnContext??this.state.get('exploration.returnContext');
    if(returnContext?.roamingEnemyId&&battle?.phase==='VICTORY')this.mapManager.roamingEnemies.markDefeated(returnContext.roamingEnemyId);
    if(returnContext?.roamingEnemyId)this.state.set('flags.encounterImmunityUntil',Date.now()+1200);
    if(battle?.phase==='PHASE_COMPLETE'||battle?.phase==='SPECIAL_VICTORY'){
      const stageId=battle.phaseLimit==='phase_3_profile'?'complete_album_profile_phase':battle.phaseLimit==='phase_2_exposure'?'complete_album_exposure_phase':'complete_album_memory_phase';
      this.questManager.advance('ch1_album_path',stageId);
      if(battle.phaseLimit==='phase_3_profile')this.state.set('flags.albumAwaitingParent',true);
    }
    if(battle?.isBoss&&battle.phase==='DEFEAT'){
      this.mapManager.enter(returnContext?.sceneId??'album_town');this.state.set('exploration.returnContext',null);this.saveManager.save();this.mapManager.view.showMessage?.('已恢復生命。按 E 重試本階段，先觀察再使用對策。');return;
    }
    if(context.afterDialogueId){
      this.dialogueManager.start(context.afterDialogueId,this.data.scenes.find((item)=>item.id===returnContext?.sceneId)?.displayName??'探索場景',{kind:'battle_result',overlay:true,returnContext,questMessage:context.questMessage});
      return;
    }
    this.mapManager.enter(returnContext?.sceneId??'album_town');
    this.state.set('exploration.returnContext',null);this.saveManager.save();
    this.mapManager.view.showMessage?.(battle?.phase==='DEFEAT'?'你暫時撤退，已返回原本位置。':'戰鬥結束，已返回原本位置。');
  }

  startReflection(id){this.audioManager.playBGM('REFLECTION');this.reflectionManager.start(id);}
  beginReflection(definition){this.state.set('activeFlow.reflection',{id:definition.id});this.state.set('mode',GAME_MODE.REFLECTION);if(this.root?.dataset)this.root.dataset.gameMode='reflection';this.state.set('playerMovementLocked',true);this.saveManager.save();}
  finishReflection(){const definition=this.reflectionManager.definition;if(definition?.chapter==='CH4')return this.chapterFour.complete();if(definition?.chapter==='CH3')return this.chapterThree.complete();this.state.set('activeFlow.reflection',null);this.state.set('exploration.returnContext',null);if(definition?.chapter==='CH2'){this.state.set('flags.ch2ReflectionComplete',true);this.startCh2Ending();return;}this.saveManager.save();this.summaryManager.start();}

  ensureCh2FinalDialogues(){
    this.data.characters.null??={displayName:'資料輪廓',presentationClass:'data-profile',portraits:{}};
    const add=(dialogue)=>{const index=this.data.dialogues.findIndex((item)=>item.id===dialogue.id);if(index<0)this.data.dialogues.push(dialogue);else this.data.dialogues[index]=dialogue;};
    add({id:'ch2_profile_collapse',label:'資料輪廓',sceneId:'ch2_final_data_world',participants:[{characterId:'player',position:'right',expression:'thinking'},{characterId:'null',position:'left',expression:'neutral'}],lines:[{speakerId:'player',expression:'thinking',text:'連結……斷開了。'},{speakerId:'null',expression:'neutral',text:'……'},{speakerId:'player',expression:'thinking',text:'可是那些資訊還在。'},{speakerId:'null',expression:'neutral',text:'嗯。'},{speakerId:'null',expression:'neutral',text:'只是沒有再像剛才那樣連在一起。'},{speakerId:'null',expression:'thinking',text:'分開的資訊，看起來只是碎片。'},{speakerId:'null',expression:'thinking',text:'連在一起，就可能看見更多。'}],choices:[],endText:'資料輪廓淡出，碎片留在資料世界。'});
    add({id:'ch2_post_boss_photo_keeper',label:'第二章 · PHOTO KEEPER',sceneId:'ch2_final_data_world',participants:[{characterId:'photo_keeper',position:'left',expression:'thinking'},{characterId:'player',position:'right',expression:'thinking'}],lines:[{speakerId:'photo_keeper',expression:'thinking',text:'看見了嗎？'},{speakerId:'player',expression:'thinking',text:'那些資訊原本都是分開的。'},{speakerId:'player',expression:'thinking',text:'可是連起來之後，看起來就像知道了更多事情。'},{speakerId:'photo_keeper',expression:'neutral',text:'嗯。'},{speakerId:'photo_keeper',expression:'thinking',text:'但不是每一條線，都一定能得到答案。'},{speakerId:'player',expression:'thinking',text:'有些只是線索。'},{speakerId:'photo_keeper',expression:'neutral',text:'對。'},{speakerId:'photo_keeper',expression:'thinking',text:'真正重要的，是你有沒有注意自己留下了什麼，又讓誰能看見。'},{speakerId:'player',expression:'neutral',text:'……我好像懂了。'}],choices:[],endText:'PHOTO KEEPER 安靜地等你整理這次看見的線。'});
    add({id:'ch2_final_ending',label:'第二章 · 結束',sceneId:'ch2_final_data_world',participants:[{characterId:'player',position:'right',expression:'thinking'},{characterId:'photo_keeper',position:'left',expression:'neutral'}],lines:[{speakerId:'player',expression:'thinking',text:'所以剛才那個輪廓……'},{speakerId:'photo_keeper',expression:'neutral',text:'只是這一次連起來的樣子。'},{speakerId:'player',expression:'thinking',text:'這一次？'},{speakerId:'photo_keeper',expression:'thinking',text:'你之後還會留下新的東西。'},{speakerId:'player',expression:'neutral',text:'……'},{speakerId:'photo_keeper',expression:'neutral',text:'走吧。'}],choices:[],endText:'你和 PHOTO KEEPER 一起離開資料世界。'});
  }

  startCh2Ending(){this.ensureCh2FinalDialogues();this.state.set('flags.ch2EndingStarted',true);this.state.set('mode',GAME_MODE.DIALOGUE);this.saveManager.save();this.dialogueManager.start('ch2_final_ending','資料世界',{kind:'ch2_ending',overlay:true,returnContext:{sceneId:'ch2_final_data_world',position:{...this.mapManager.position},facing:this.state.get('exploration.facing')??'down'}});}

  showCh2Complete(){this.phoneManager?.hide();['#story-intro','#title-screen','#dialogue-scene','#map-screen','#battle-screen','#puzzle-screen','#memory-investigation-screen','#reflection-screen','#chapter-summary-screen','#echo-screen','#survey-screen','#environment-closeup-screen','#phone-screen','#final-entry-screen','#guidance-modal','#quest-notification'].forEach((selector)=>{const node=this.root.querySelector(selector);if(node)node.hidden=true;});const screen=this.root.querySelector('#ch2-complete-screen');if(screen)screen.hidden=false;this.state.set('mode',GAME_MODE.MENU);this.state.set('playerMovementLocked',true);if(this.root?.dataset)this.root.dataset.gameMode='ch2-complete';this.audioManager.stopBGM({fade:500});}

  beginCh2Opening({resume=false}={}){
    this.guidanceManager.startChapter2Opening({index:resume?this.state.get('flags.ch2OpeningIndex'):0,onComplete:()=>this.mapManager.view.transition(()=>this.startCh2OpeningScene())});
  }

  startCh2OpeningScene(){
    this.state.set('flags.ch2OpeningSeen',true);
    this.state.set('flags.ch2OpeningStarted',false);
    this.state.set('flags.ch2OpeningIndex',null);
    this.state.set('flags.ch2OpeningSceneActive',true);
    this.state.set('chapter','CH2_SHARE');
    this.state.set('activeFlow.summary',null);
    this.state.set('exploration.returnContext',null);
    const ch1Quest=this.state.get('quests.ch1_album_path');
    if(ch1Quest)this.state.set('quests.ch1_album_path',{...ch1Quest,status:'completed'});
    const eventScene=this.data.scenes.find((item)=>item.id==='ch2_community_event'&&item.type==='map');
    if(eventScene)this.mapManager.assetCache.preloadScene(eventScene);
    this.saveManager.save();
    this.mapManager.enter('home_map');
  }

  completeOpeningPing(){
    this.questManager.start('ch2_explore_event');
    this.questManager.advance('ch2_explore_event','travel_to_event');
    this.saveManager.save();
    this.guidanceManager.onExploration(this.state.get('sceneId'));
  }

  closeOpeningPhone(){
    this.state.set('mode',GAME_MODE.EXPLORATION);
    this.state.set('playerMovementLocked',false);
    this.root.dataset.gameMode='exploration';
    this.saveManager.save();
    if(this.state.get('flags.ch2PingCompleted'))this.mapManager.view.showMessage?.('主線任務：前往社區活動會場。');
  }

  handleMapEnter(scene){
    this.root.dataset.gameMode='exploration';
    for(const id of ['kai','mio','rin'])if(this.state.get(`flags.partyFollowers.${id}.active`))this.state.set(`flags.partyFollowers.${id}.active`,false);
    this.audioManager.playBGM(scene.bgmId??'DAILY_EXPLORATION');
    if(scene.id==='ch2_community_event'&&this.state.get('flags.ch2TravelToEventAvailable')&&!this.state.get('flags.ch2ArrivedAtEvent'))this.completeCh2Arrival();
    if(scene.id==='ch2_final_data_world'){
      const previous=this.state.get('quests.ch1_guidance.objective'),objective=this.syncCh2FinalGuidance();
      if(previous!==objective)this.guidanceManager.queueNotice(objective);
    }else this.guidanceManager.onExploration(scene.id);
    if(scene.id==='home_map'&&this.state.get('flags.ch2OpeningSceneActive')&&!this.state.get('flags.ch2PingCompleted'))this.phoneManager.presentNotification();
    if(scene.id==='ch2_community_event'&&this.state.get('flags.ch2Act2BridgeComplete')&&!this.state.get('flags.ch2Act2PostCompleted'))this.prepareAct2CharacterMovement();
    if(scene.id==='ch2_community_event'&&this.state.get('flags.ch2Act3AnnouncementComplete')&&!this.state.get('flags.ch2GroupPhotoCompleted'))this.prepareAct3CharacterMovement();
    if(scene.id==='ch2_community_event'&&this.state.get('flags.ch2Act2BridgePending')&&!this.state.get('flags.ch2Act2BridgeComplete'))queueMicrotask(()=>{if(this.state.get('mode')===GAME_MODE.EXPLORATION)this.dialogueManager.start('ch2_act2_bridge','社區活動會場',{kind:'ch2_act2_bridge',overlay:true,returnContext:{mode:'EXPLORATION',sceneId:scene.id,position:{...this.mapManager.position},facing:this.state.get('exploration.facing')??'down'}});});
    if(scene.id==='ch2_final_data_world'&&!this.state.get('flags.ch2FinalPhotoKeeperIntroComplete'))this.mapManager.view.showMessage?.('PHOTO KEEPER 就在附近，先和他談談。');
    this.flushCh2EchoReactionNotification();
    this.flushCh2Act3Announcement();
  }

  completeCh2Arrival(){
    const sceneId='ch2_community_event';
    const scene=this.data.scenes.find((item)=>item.id===sceneId&&item.type==='map');
    if(!scene)throw new Error('找不到第二章起始地圖。');
    this.state.set('flags.ch2Started',true);
    this.state.set('flags.ch2ArrivedAtEvent',true);
    this.state.set('flags.ch2OpeningSceneActive',false);
    this.state.set('flags.ch2OpeningSeen',true);
    this.state.set('flags.ch2OpeningStarted',false);
    this.state.set('flags.ch2OpeningIndex',null);
    this.state.set('chapter','CH2_SHARE');
    this.state.set('activeFlow.summary',null);
    this.state.set('exploration.returnContext',null);
    const ch1Quest=this.state.get('quests.ch1_album_path');
    if(ch1Quest)this.state.set('quests.ch1_album_path',{...ch1Quest,status:'completed'});
    this.questManager.start('ch2_explore_event');
    this.questManager.advance('ch2_explore_event','find_mio');
    this.saveManager.save();
    this.mapManager.view.showMessage?.('主線任務：找到 MIO。');
  }

  returnToMainMenu(){this.phoneManager?.hide();['#dialogue-scene','#map-screen','#battle-screen','#puzzle-screen','#memory-investigation-screen','#reflection-screen','#chapter-summary-screen','#echo-screen','#survey-screen','#environment-closeup-screen','#phone-screen','#final-entry-screen','#ch2-complete-screen'].forEach((selector)=>{const node=this.root.querySelector(selector);if(node)node.hidden=true;});this.root.querySelector('#title-screen').hidden=false;this.audioManager.stopBGM({fade:500});this.state.set('mode',GAME_MODE.MENU);if(this.root?.dataset)this.root.dataset.gameMode='menu';this.state.set('playerMovementLocked',true);this.saveManager.save();this.syncSaveUi();}

  handleAction(action) {
    if(action==='erase-learning'){
      const scope=this.root.querySelector('[data-action="erase-learning"]').textContent;
      if(!window.confirm(scope+'？本瀏覽器此版本的主存檔、備份、選擇和反思都會永久清除，無法還原。其他版本不受影響。'))return;
      this.saveManager.eraseLearning();this.syncSaveUi();return '已清除本版本的本機學習紀錄與備份。';
    }
    if(action==='restore'){
      if(!window.confirm('還原上次備份？現有進度會換到備份位置。'))return;
      this.saveManager.restoreBackup();this.syncSaveUi();return;
    }
    if(action==='start'&&this.saveManager.hasSave()){
      const box=document.querySelector('#save-choice');
      box.returnValue='cancel';
      box.onclose=()=>{
        try{
          if(box.returnValue==='continue')this.handleAction('continue');
          if(box.returnValue==='new'){this.saveManager.backup();this.handleAction('fresh');}
        }catch(error){this.root.querySelector('#save-status').textContent=error.message;}
      };
      box.showModal();return;
    }
    if (action === 'start'||action==='fresh') {
      this.saveManager.clockReset?.();
      this.state.reset();
      this.guidanceManager.startIntro();
      return '故事介紹已開始。';
    }
    if (action === 'continue') {
      const payload = this.saveManager.load();
      if(payload)this.resumeFromState();
      return payload ? `已讀取存檔：${this.state.get('chapter')}／${this.state.get('sceneId')}` : '找不到存檔。';
    }
    if (action === 'settings') {
      this.root.querySelector('#save-tools')?.toggleAttribute('hidden');
      this.syncSaveUi();return;
    }
    if (action === 'save') {
      if(this.saveManager.hasSave()){
        if(!window.confirm('以目前狀態取代存檔？舊進度將移到備份。'))return;
        this.saveManager.backup();
      }
      this.saveManager.save(); this.syncSaveUi(); return '進度已儲存。';
    }
    if (action === 'load') {
      const payload=this.saveManager.load();if(payload)this.resumeFromState();return payload?'進度已讀取。':'找不到存檔。';
    }
    if (action === 'reset') {
      if(!window.confirm('確定重設目前進度？目前存檔將取代上次本機備份。'))return;
      this.saveManager.reset(); this.syncSaveUi(); return '存檔已重設。';
    }
    return '';
  }

  startOpeningDialogue(){this.audioManager.playBGM('DAILY_EXPLORATION');const scene=this.data?.scenes.find((item)=>item.id==='home_intro');if(scene)this.sceneManager.enter(scene,{kind:'forced',overlay:false,returnContext:{mode:'EXPLORATION',sceneId:'home_map',position:null,facing:'down',sourceId:scene.id}});}

  showEnvironmentCloseup({kicker,title,image,alt,content,actions=[]}){
    const screen=this.root.querySelector('#environment-closeup-screen');
    const visual=this.root.querySelector('#environment-closeup-image');
    const contentNode=this.root.querySelector('#environment-closeup-content');
    const actionsNode=this.root.querySelector('#environment-closeup-actions');
    if(!screen||!visual||!contentNode||!actionsNode)return;
    this.root.querySelector('#environment-closeup-kicker').textContent=kicker;
    this.root.querySelector('#environment-closeup-title').textContent=title;
    visual.src=compact(image);visual.alt=alt;
    contentNode.innerHTML=content;
    actionsNode.replaceChildren(...actions.map(({action,label,secondary=false,disabled=false})=>{const button=document.createElement('button');button.type='button';button.dataset.closeupAction=action;button.textContent=label;button.disabled=disabled;if(secondary)button.className='secondary';return button;}));
    screen.hidden=false;this.state.set('mode',GAME_MODE.MENU);this.state.set('playerMovementLocked',true);this.root.dataset.gameMode='environment-closeup';
  }

  closeEnvironmentCloseup(){
    const screen=this.root.querySelector('#environment-closeup-screen');if(screen)screen.hidden=true;
    this.state.set('mode',GAME_MODE.EXPLORATION);this.state.set('playerMovementLocked',false);this.root.dataset.gameMode='exploration';this.saveManager.save();this.flushCh2EchoReactionNotification();
  }

  openEventBoard(){
    this.showEnvironmentCloseup({kicker:'社區活動區',title:'活動公布欄',image:'assets/images/ch2/environment/ch2_event_board_bg.png',alt:'社區活動公布欄近景，完整展示活動海報、會場地圖與活動照片。',content:'<p>公布欄整理了今天的活動資訊。</p><ul><li>主舞台：活動表演與成果發表</li><li>一般拍照區：左側花園入口</li><li>活動拍照區：右上方攤位</li><li>團體照區：左上方舞台旁</li><li>集合點：中央廣場的指標附近</li><li>活動攤位與休息區：沿主要步道分布</li></ul><p>旁邊也貼著活動地圖與幾張現場照片。</p>',actions:[{action:'close',label:'返回會場'}]});
  }

  openRewardBooth(){
    const completed=Boolean(this.state.get('flags.rewardEventCompleted'));
    const first=this.state.get('flags.firstReward')??this.state.get('flags.surveyRewardType');
    if(this.state.get('flags.surveyCompleted')&&first&&!this.state.get('flags.firstReward'))this.state.set('flags.firstReward',first);
    if(this.state.get('flags.bonusSecondRewardPending')){this.openSecondRewardSelection();return;}
    if(this.state.get('flags.surveyCompleted')&&!this.state.get('flags.bonusShareChoice')){this.openBonusShareOffer();return;}
    const rewardNames={coins:'遊戲點數',equipment:'稀有裝備',skin:'限定造型'};
    const status=completed?`<p>活動已完成。你已領取：${[first,this.state.get('flags.secondReward')].filter(Boolean).map((id)=>rewardNames[id]).join('、')}。</p>`:'<p>參加活動，即可選擇一項遊戲獎勵！</p><div class="environment-closeup-rewards"><div class="environment-closeup-reward"><strong>遊戲點數</strong>可在遊戲中使用的大量點數。</div><div class="environment-closeup-reward"><strong>稀有裝備</strong>帶有特殊邊框的幻想裝備。</div><div class="environment-closeup-reward"><strong>限定造型</strong>本次活動限定的角色外觀。</div></div><p>完成問卷後，還可以選擇是否參加額外分享活動。</p>';
    this.state.set('flags.rewardEventStarted',true);
    this.showEnvironmentCloseup({kicker:'活動攤位',title:'限定遊戲獎勵',image:'assets/images/ch2/environment/ch2_game_reward_booth_bg.png',alt:'社區活動中的遊戲獎勵攤位近景，完整展示遊戲點數、稀有裝備與限定造型。',content:status,actions:completed?[{action:'close',label:'返回會場'}]:[{action:'survey',label:'查看活動並參加'},{action:'close',label:'稍後再說',secondary:true}]});
  }

  openBonusShareOffer(){
    this.state.set('flags.bonusShareOffered',true);
    this.showEnvironmentCloseup({kicker:'額外獎勵',title:'想再多拿一項嗎？',image:'assets/images/ch2/environment/ch2_game_reward_booth_bg.png',alt:'限定遊戲獎勵攤位近景。',content:'<p>第一項獎勵已經保留。</p><p>分享這次活動，可以再從剩下的獎勵中選擇一項。分享對象由你決定；不分享也不會失去原本的獎勵。</p>',actions:[{action:'bonus-share',label:'分享活動，再選一項'},{action:'bonus-skip',label:'不分享，直接領取',secondary:true}]});
    this.saveManager.save();
  }

  openSecondRewardSelection(){
    const first=this.state.get('flags.firstReward');const rewardNames={coins:'遊戲點數',equipment:'稀有裝備',skin:'限定造型'};
    const choices=Object.entries(rewardNames).filter(([id])=>id!==first).map(([id,label])=>({action:`second-${id}`,label}));
    this.showEnvironmentCloseup({kicker:'分享完成',title:'選擇第二項獎勵',image:'assets/images/ch2/environment/ch2_game_reward_booth_bg.png',alt:'限定遊戲獎勵攤位近景。',content:`<p>第一項獎勵「${rewardNames[first]??'已領取'}」已保留。</p><p>請從另外兩項獎勵中選擇一項。相同獎勵不會重複發放。</p>`,actions:choices});
  }

  handleCloseupAction(action){
    if(action==='close'){
      const pendingSource=this.state.get('flags.ch2PendingWorldActionSource');
      this.state.set('flags.ch2PendingWorldActionSource',null);
      this.closeEnvironmentCloseup();
      const message=pendingSource?this.recordCh2PostPhotoWorldAction(pendingSource):'';
      if(message)this.mapManager.view.showMessage?.(message);
      return;
    }
    if(action==='survey'){this.root.querySelector('#environment-closeup-screen').hidden=true;this.openSurveyForm();return;}
    if(action==='bonus-skip'){this.state.set('flags.bonusShareChoice','skip');this.state.set('flags.rewardEventCompleted',true);this.closeEnvironmentCloseup();return;}
    if(action==='bonus-share'){
      this.root.querySelector('#environment-closeup-screen').hidden=true;
      this.echoManager.open({id:'ch2-reward-bonus-share',mode:'POST',photo:'CH2-GAME-REWARD-BOOTH-BG',caption:'社區活動的限定遊戲獎勵攤位。',location:{value:'NO_LOCATION'},timing:{value:'SHARE_NOW'},audience:{value:'FRIENDS'},allowSave:false,controls:{location:{visible:false,enabled:false,locked:true},timing:{visible:false,enabled:false,locked:true},audience:{visible:true,enabled:true}},contacts:[{id:'kai',label:'KAI · Friend'},{id:'mio',label:'MIO · Close Friend'},{id:'rin',label:'RIN · Friend'}],sourceEventId:'ch2_reward_bonus_share'});return;
    }
    if(action.startsWith('second-')){
      const reward=action.slice(7);const first=this.state.get('flags.firstReward');
      if(!['coins','equipment','skin'].includes(reward)||reward===first||this.state.get('flags.secondReward'))return;
      this.grantSurveyReward(reward);this.state.set('flags.secondReward',reward);this.state.set('flags.bonusSecondRewardPending',false);this.state.set('flags.rewardEventCompleted',true);this.closeEnvironmentCloseup();
    }
  }

  grantSurveyReward(reward){
    if(reward==='coins')this.state.update('currency.gameCoins',(value=0)=>value+100);
    else{const rewardId=reward==='equipment'?'ch2_rare_equipment':'ch2_limited_skin';this.state.update('inventory',(items=[])=>items.includes(rewardId)?items:[...items,rewardId]);}
  }

  openSurveyForm(){
    const screen=this.root.querySelector('#survey-screen');const form=this.root.querySelector('#survey-form');
    const image=screen?.querySelector?.('[data-reward]');if(image?.dataset?.reward&&!image.getAttribute('src'))image.src=compact(image.dataset.reward);
    form?.reset();if(screen)screen.hidden=false;
    this.state.set('flags.surveyStarted',true);this.state.set('mode',GAME_MODE.MENU);this.state.set('playerMovementLocked',true);if(this.root?.dataset)this.root.dataset.gameMode='survey';
  }

  closeSurveyForm({cancelled=false}={}){
    const screen=this.root.querySelector('#survey-screen');const form=this.root.querySelector('#survey-form');
    form?.reset();if(screen)screen.hidden=true;if(cancelled)this.state.set('flags.surveyCancelled',true);
    this.state.set('mode',GAME_MODE.EXPLORATION);this.state.set('playerMovementLocked',false);if(this.root?.dataset)this.root.dataset.gameMode='exploration';this.saveManager.save();this.flushCh2EchoReactionNotification();
  }

  submitSurveyForm({skip=false}={}){
    const form=this.root.querySelector('#survey-form');if(!form)return;
    const input=skip?null:new FormData(form);const fields=['nickname','ageRange','platform','email','phone','school','birthday','gameId'];
    const provided=fields.filter((field)=>Boolean(input?.get(field)?.toString().trim()));
    for(const field of fields){const suffix=field[0].toUpperCase()+field.slice(1);this.state.set(`flags.surveyShare${suffix}`,provided.includes(field));this.state.set(`flags.surveySkip${suffix}`,!provided.includes(field));}
    const reward=skip?(form.elements.reward?.value??'coins'):(input?.get('reward')?.toString()??'coins');
    this.state.set('flags.surveyRewardType',reward);this.state.set('flags.surveyCompleted',true);this.state.set('flags.surveyDataShared',provided);this.state.set('flags.surveyOptionalFieldsSkipped',provided.length<fields.length);
    if(!this.state.get('flags.surveyRewardReceived')){this.state.set('flags.surveyRewardReceived',true);this.state.set('flags.firstReward',reward);this.grantSurveyReward(reward);}
    const screen=this.root.querySelector('#survey-screen');if(screen)screen.hidden=true;form.reset();this.openBonusShareOffer();
  }

  isKaiMeetingReady(){return ['ch2PhotoCaptured','ch2Act1EchoDecided'].every((flag)=>Boolean(this.state.get(`flags.${flag}`)));}

  photo01EchoRecord(){
    const echo=this.state.get('echo')??{};
    return [...(echo.posts??[]),...(echo.drafts??[])].filter((record)=>record?.sourceEventId==='ch2_act1_mio_story').sort((a,b)=>(b.order??0)-(a.order??0))[0]??null;
  }

  isCh2HighConsequence(){
    const record=this.photo01EchoRecord();
    return record?.status==='POSTED'&&this.state.get('flags.act1LocationMode')==='current'&&this.state.get('flags.act1Timing')==='now';
  }

  recordCh2PostPhotoExplorationStep(){
    if(!this.state.get('flags.ch2PostPhotoFreeExplore')||this.state.get('flags.ch2Act1ConsequenceResolved')||this.state.get('flags.ch2EchoReactionAvailable')||this.state.get('flags.ch2EchoReactionSeen'))return;
    const steps=(this.state.get('flags.ch2PostPhotoExplorationSteps')??0)+1;
    this.state.set('flags.ch2PostPhotoExplorationSteps',steps);
    const {x,y}=this.mapManager.position;
    const near=Math.abs(x-9)+Math.abs(y-13)<=2;
    if(near||steps>=5)this.makeCh2EchoReactionAvailable(near?'reward-landmark':'exploration');
  }

  recordCh2Act3ExplorationStep(){
    if(!this.state.get('flags.ch2Act3ExplorationActive')||this.state.get('flags.ch2Act3AnnouncementComplete'))return;
    const steps=(this.state.get('flags.ch2Act3ExplorationSteps')??0)+1;
    this.state.set('flags.ch2Act3ExplorationSteps',steps);
    const {x,y}=this.mapManager.position;
    const landmark=this.mapManager.scene.entities.some(e=>['ch2_stage','ch2_public_screen','ch2_rin','ch2_group_photo_area','ch2_consent_foreshadow'].includes(e.id)&&Math.abs(e.position.x-x)+Math.abs(e.position.y-y)<=2);
    if(!landmark&&steps<4)return;
    this.state.set('flags.ch2Act3AnnouncementReady',true);
    this.saveManager.save();
    this.flushCh2Act3Announcement();
  }

  flushCh2Act3Announcement(){
    if(!this.state.get('flags.ch2Act3AnnouncementReady')||this.state.get('flags.ch2Act3AnnouncementComplete')||this.state.get('mode')!==GAME_MODE.EXPLORATION||this.guidanceManager?.modalOpen)return;
    const sceneId=this.mapManager.scene?.id??this.state.get('sceneId');if(sceneId!=='ch2_community_event')return;
    const returnContext={mode:'EXPLORATION',sceneId,position:{...this.mapManager.position},facing:this.state.get('exploration.facing')??'down',sourceId:'ch2_act3_announcement'};
    this.dialogueManager.start('ch2_act3_announcement','活動會場',{kind:'ch2_act3_announcement',overlay:true,returnContext});
  }

  prepareAct3CharacterMovement(){
    const scene=this.data.scenes.find((item)=>item.id==='ch2_community_event');
    const mio=scene?.entities?.find((item)=>item.id==='ch2_mio');const rin=scene?.entities?.find((item)=>item.id==='ch2_rin');const kai=scene?.entities?.find((item)=>item.id==='ch2_kai');
    this.placeFixedStoryNpc(mio,{x:5,y:5},'up');
    this.placeFixedStoryNpc(rin,{x:3,y:5},'up');
    this.placeFixedStoryNpc(kai,{x:6,y:5},'up');
  }

  placeFixedStoryNpc(entity,position,direction='down'){
    if(!entity)return;
    delete entity.roaming;entity.position={...position};entity.direction=direction;
    if(entity.interaction){const {x,y}=position;entity.interaction.frontPositions=[{x,y:y+1,facing:'up'},{x:x-1,y,facing:'right'},{x:x+1,y,facing:'left'},{x,y:y-1,facing:'down'}];entity.interaction.frontPosition=entity.interaction.frontPositions[0];}
    this.mapManager.view.updateRoamingNpc?.(entity,{state:'IDLE',frame:1,direction});
    this.mapManager.refreshInteraction?.();
  }

  recordCh2PostPhotoWorldAction(source){
    if(!this.state.get('flags.ch2PostPhotoFreeExplore')||this.state.get('flags.ch2Act1Complete')||this.state.get('flags.ch2Act1ConsequenceResolved'))return '';
    const sources=this.state.get('flags.ch2PostPhotoActionSources')??[];
    if(sources.includes(source))return '';
    this.state.set('flags.ch2PostPhotoActionSources',[...sources,source]);
    const count=(this.state.get('flags.ch2PostPhotoWorldActions')??0)+1;
    this.state.set('flags.ch2PostPhotoWorldActions',count);
    if(count===1)this.makeCh2EchoReactionAvailable(source);
    return '';
  }

  makeCh2EchoReactionAvailable(source){
    if(this.state.get('flags.ch2EchoReactionSeen')||this.state.get('flags.ch2EchoReactionAvailable')||this.state.get('flags.ch2Act1ConsequenceResolved'))return;
    this.state.set('flags.ch2EchoReactionEligible',true);
    this.state.set('flags.ch2EchoReactionAvailable',true);
    this.state.set('flags.ch2EchoReactionSource',source);
    this.questManager.advance('ch2_explore_event','review_echo_reaction');
    this.saveManager.save();
    this.flushCh2EchoReactionNotification();
  }

  flushCh2EchoReactionNotification(){
    if(!this.state.get('flags.ch2EchoReactionAvailable')||this.state.get('flags.ch2EchoReactionSeen')||this.state.get('mode')!==GAME_MODE.EXPLORATION||this.guidanceManager?.modalOpen)return;
    const draft=this.photo01EchoRecord()?.status==='DRAFT';
    this.phoneManager.presentEchoReactionNotification(draft?'草稿仍保留':'1 則新通知');
  }

  openCh2EchoReaction(){
    if(!this.state.get('flags.ch2EchoReactionAvailable')||this.state.get('flags.ch2EchoReactionSeen'))return;
    const timing=this.state.get('flags.act1Timing');
    const location=this.state.get('flags.act1LocationMode');
    const dialogueId=timing==='later'?'ch2_act1_consequence_later':location==='current'?'ch2_act1_consequence_current_now':location==='general'?'ch2_act1_consequence_general_now':'ch2_act1_consequence_none_now';
    const sceneId=this.mapManager.scene?.id??this.state.get('sceneId')??'ch2_community_event';
    const returnContext={mode:'EXPLORATION',sceneId,position:{...(this.mapManager.position??this.state.get(`exploration.mapPositions.${sceneId}`)??{x:6,y:14})},facing:this.state.get('exploration.facing')??'down',sourceId:'ch2_echo_reaction'};
    this.state.set('flags.ch2EchoReaction1Seen',true);
    this.phoneManager.hide();
    this.dialogueManager.start(dialogueId,'ECHO',{kind:'ch2_echo_reaction',overlay:true,returnContext});
  }

  positionLookingForMioAtSafeEntrance(){
    const entity=this.data.scenes.find((scene)=>scene.id==='ch2_community_event')?.entities?.find((item)=>item.id==='ch2_online_follower');
    if(!entity)return;
    const player=this.mapManager.position??{x:6,y:14};
    const candidates=[{x:14,y:21},{x:6,y:6}];
    const position=candidates.sort((a,b)=>(Math.abs(b.x-player.x)+Math.abs(b.y-player.y))-(Math.abs(a.x-player.x)+Math.abs(a.y-player.y)))[0];
    entity.position={...position};
    this.state.set('flags.roamingNpcs.ch2_online_follower',{...position,direction:'up'});
    this.state.set('flags.ch2LookingForMioSpawn',{...position});
  }

  startMaleNpcApproachDialogue(entity,config){
    if(config?.eventId!=='looking_for_mio_approach'||this.state.get('flags.mioFollowerEncountered'))return;
    const sceneId=this.mapManager.scene?.id??'ch2_community_event';
    const returnContext={mode:'EXPLORATION',sceneId,position:{...this.mapManager.position},facing:this.state.get('exploration.facing')??'up',sourceId:entity.id,characterId:entity.characterId};
    this.dialogueManager.start('ch2_male_recognition_approach','活動會場',{kind:'ch2_story_consequence',overlay:true,returnContext});
  }

  completeCh2Act1Consequence(route='lower'){
    if(this.state.get('flags.ch2Act1Complete'))return;
    this.state.set('flags.ch2Act1ConsequenceResolved',true);
    this.state.set('flags.ch2ConsequenceRoute',route);
    this.state.set('flags.ch2Act1Complete',true);
    this.state.set('flags.ch2PostPhotoFreeExplore',false);
    this.state.set('flags.ch2EchoReactionAvailable',false);
    this.state.set('flags.ch2Act2BridgePending',true);
    this.questManager.advance('ch2_explore_event','act1_complete');
    this.saveManager.save();
  }

  startNullBossFoundation(){
    if(this.state.get('sceneId')!=='ch2_final_data_world'||this.state.get('mode')!==GAME_MODE.EXPLORATION||!this.state.get('flags.ch2NullDialogueComplete')||!this.state.get('flags.ch2BossStageReady')||this.state.get('flags.ch2NullBossFoundationComplete'))return false;
    this.state.set('flags.ch2NullBossStarted',true);
    const snapshot=this.buildCh2FinalSnapshot();const plan=buildNullBossSemanticPlan(snapshot,resolveCh2InformationFragments(snapshot));
    this.openNullBossFoundation({id:'ch2_null_boss',round:1,phase:'PLAYER',plan,returnContext:{position:{...this.mapManager.position},facing:this.state.get('exploration.facing')}});return true;
  }

  openNullBossFoundation(flow){
    this.nullBossManager??=new NullBossManager({root:this.root,state:this.state,saveManager:this.saveManager,onExit:(context,result)=>{this.prepareCh2FinalInformationWorld();this.mapManager.enter('ch2_final_data_world',{position:context.position,direction:context.facing});if(result?.collapsed){this.ensureCh2FinalDialogues();this.dialogueManager.start('ch2_profile_collapse','資料世界',{kind:'ch2_profile_collapse',overlay:true,returnContext:{sceneId:'ch2_final_data_world',position:{...this.mapManager.position},facing:this.state.get('exploration.facing')??'up'}});}}});
    this.bossDiagnostics?.attachBoss(this.nullBossManager);
    this.nullBossManager.open(flow,this.data.scenes.find(s=>s.id==='ch2_final_data_world').mapArt.baseImage);
  }

  resumeFromState(){
    if(this.state.get('flags.ch1Complete')&&this.state.get('quests.ch1_album_path.status')==='active'){
      this.state.set('quests.ch1_album_path.status','completed');
      this.saveManager.save();
    }
    if(this.state.get('flags.ch3Complete')&&this.state.get('activeFlow.ch4'))return this.chapterFour.resume();
    if(this.state.get('flags.ch2Complete')&&this.state.get('activeFlow.ch3'))return this.chapterThree.resume();
    if(this.state.get('flags.ch2Complete')){this.showCh2Complete();return;}
    // Post-Boss flows outrank the persistent "entered data world" fallback.
    // ReflectionManager restores saved answers and the submitted confirmation.
    const postBossDialogue=this.state.get('activeFlow.dialogue');
    if(['ch2_profile_collapse','ch2_post_boss_photo_keeper','ch2_final_ending'].includes(postBossDialogue?.id)){
      this.ensureCh2FinalDialogues();
      this.dialogueManager.start(postBossDialogue.id,'資料世界',postBossDialogue.context??{});return;
    }
    const postBossReflection=this.state.get('activeFlow.reflection');
    if(postBossReflection?.id==='ch2_data_profile_reflection'){this.startReflection(postBossReflection.id);return;}
    if(this.state.get('flags.ch2ReflectionComplete')){this.startCh2Ending();return;}
    const nullBoss=this.state.get('activeFlow.nullBoss');
    if(nullBoss?.id==='ch2_null_boss'&&this.state.get('flags.ch2NullDialogueComplete')&&this.state.get('flags.ch2BossStageReady')){this.openNullBossFoundation(nullBoss);return;}
    if(this.state.get('flags.ch2FinalDataWorldEntered')){this.enterCh2FinalDataWorld({resume:true});return;}
    if(this.state.get('flags.ch2FinalEntryStarted')){this.continueCh2FinalEntry();return;}
    if(this.isKaiMeetingReady()&&!this.state.get('flags.ch2KaiCanMeet'))this.state.set('flags.ch2KaiCanMeet',true);
    if(this.state.get('flags.ch2Act1Complete')&&!this.state.get('flags.ch2Act2BridgeComplete')&&!this.state.get('flags.ch2Act2PostCompleted'))this.state.set('flags.ch2Act2BridgePending',true);
    if(this.state.get('flags.ch2Act2ReflectionComplete')&&!this.state.get('flags.ch2Act3AnnouncementComplete')&&!this.state.get('flags.ch2Act3AnnouncementReady'))this.state.set('flags.ch2Act3ExplorationActive',true);
    const activeBattle=this.state.get('flags.activeBattle');
    if(activeBattle){this.battleManager.restore(activeBattle);return;}
    const echoFlow=this.state.get('activeFlow.echo');
    if(echoFlow?.config){this.echoManager.open(echoFlow.config);return;}
    const dialogueFlow=this.state.get('activeFlow.dialogue');
    if(dialogueFlow?.id){if(dialogueFlow.id.startsWith('ch2_profile_')||dialogueFlow.id.startsWith('ch2_post_boss_')||dialogueFlow.id==='ch2_final_ending')this.ensureCh2FinalDialogues();const sceneName=this.data.scenes.find((item)=>item.id===dialogueFlow.context?.returnContext?.sceneId)?.displayName??'事件場景';this.dialogueManager.start(dialogueFlow.id,sceneName,dialogueFlow.context??{});return;}
    const puzzleFlow=this.state.get('activeFlow.puzzle');
    if(puzzleFlow?.id){this.puzzleManager.start(puzzleFlow.id,puzzleFlow.context??{});return;}
    const memoryFlow=this.state.get('activeFlow.memory');
    if(memoryFlow?.id){this.memoryManager.start(memoryFlow.id,memoryFlow.context??{});return;}
    const reflectionFlow=this.state.get('activeFlow.reflection');
    if(reflectionFlow?.id){this.startReflection(reflectionFlow.id);return;}
    if(this.state.get('flags.ch2ReflectionComplete')&&!this.state.get('flags.ch2Complete')){this.startCh2Ending();return;}
    const summaryFlow=this.state.get('activeFlow.summary');
    if(summaryFlow){this.summaryManager.start({index:summaryFlow.index??0});return;}
    if(this.state.get('flags.ch2Photo01PostDialoguePending')&&!this.state.get('flags.ch2Photo01PostDialogueComplete')){this.openPhoto01PostDialogue();return;}
    if(this.state.get('flags.ch2Photo02PostDialoguePending')&&!this.state.get('flags.ch2Photo02PostDialogueComplete')){this.openPhoto02PostDialogue();return;}
    if(this.state.get('flags.ch2GroupPhotoReactionPending')){this.openGroupPhotoReaction();return;}
    if(this.state.get('flags.ch2GroupPhotoRepairResultPending')){this.openGroupPhotoRepairResult();return;}
    if(this.state.get('flags.ch1Complete')&&!this.state.get('flags.ch2Started')){
      if(this.state.get('flags.ch2TravelToEventAvailable')){const savedScene=this.data.scenes.find((item)=>item.id===this.state.get('sceneId')&&item.type==='map');this.mapManager.enter(savedScene?.id??'home_map');return;}
      if(this.state.get('flags.ch2OpeningSceneActive')){this.mapManager.enter('home_map');return;}
      if(this.state.get('flags.ch2OpeningStarted'))this.beginCh2Opening({resume:true});else this.summaryManager.start({final:true});return;
    }
    if(this.state.get('flags.albumReflectionComplete')&&!this.state.get('flags.ch2Started')){this.summaryManager.start();return;}
    const albumQuest=this.state.get('quests.ch1_album_path')??{};
    const albumResolved=(this.state.get('defeatedBosses')??[]).includes('album');
    const albumParentPending=!this.state.get('flags.albumParentPostBattleComplete')&&Boolean(this.state.get('flags.albumAwaitingParent')||this.state.get('flags.albumPhase3Complete')||this.state.get('flags.albumBattleComplete')||albumResolved||(albumQuest.completedStages??[]).includes('complete_album_profile_phase')||albumQuest.stageId==='complete_album_profile_phase');
    if(albumParentPending)this.state.set('flags.albumAwaitingParent',true);
    if(albumResolved&&!albumParentPending&&!this.state.get('flags.albumReflectionComplete')){this.startReflection('album_reflection');return;}
    const sceneId=this.state.get('sceneId');
    const scene=this.data.scenes.find((item)=>item.id===sceneId);
    if(scene?.type==='map'){this.mapManager.enter(scene.id);return;}
    if(scene?.dialogueId){this.sceneManager.enter(scene,{kind:'forced',overlay:false,returnContext:{mode:'EXPLORATION',sceneId:'home_map',position:null,facing:'down',sourceId:scene.id}});return;}
    this.mapManager.enter('home_map');
  }

  syncSaveUi() {
    const time=this.root.querySelector('#play-times');
    if(time&&this.saveManager.storage)try{
      const ms=JSON.parse(this.saveManager.storage.getItem(this.saveManager.slot))?.state?.flags?.playMs;
      time.textContent=ms?'本機前景累計（含支線） '+[1,2,3,4].map(n=>{const t=Math.floor((ms['c'+n]||0)/1000);return n+'章 '+Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}).join(' ｜ '):'';
    }catch{}

    const hasSave = this.ready&&this.saveManager.hasSave();
    const restore=this.root.querySelector('[data-action="restore"]');
    if(restore)restore.hidden=!this.saveManager.hasBackup();
    const status=this.root.querySelector('#save-status'),stamp=this.saveManager.timestamp();
    if(status)status.textContent=stamp?'最近存檔 '+new Date(stamp).toLocaleString('zh-TW'):hasSave?'已有本機存檔':'尚未建立存檔';
    const continueButton = this.root.querySelector('[data-action="continue"]');
    if (continueButton) continueButton.disabled = !hasSave;
    const tools = this.root.querySelectorAll('[data-requires-save]');
    tools.forEach((button) => { button.disabled = !hasSave; });
  }
}

return {Game};})();
modules["js/final/Ch2BossDiagnostics.js"]=(()=>{
// TEMPORARY P0 observation only. Enable with ?bossDebug=1; no gameplay recovery.
function installCh2BossDiagnostics(game) {
  if (!new URLSearchParams(globalThis.location?.search ?? '').has('bossDebug')) return;
  const records = [], wrapped = new WeakMap();
  let active = false, timer = null, pending = [], lastProgress = performance.now();
  let lastField = null, lastTime = null, lastPhase = null, reported = new Set();
  let callbacks = 0, updates = 0, queued = false, lastCallback = null, lastSample = 0;
  const now = () => performance.now();
  const id = value => typeof value === 'number' ? value : null;
  const snapshot = () => {
    const b = game.nullBossManager, s = game.state, d = game.dialogueManager;
    const rect = b?.view.action?.getBoundingClientRect();
    const actionVisible = Boolean(b && !b.view.screen.hidden && !b.view.action.hidden);
    return {
      timestamp: new Date().toISOString(), monotonicMs: Math.round(now()),
      mode: s.get('mode'), sceneId: s.get('sceneId'), phase: b?.phase ?? 'NOT_ENTERED',
      visualPhase: b?.view.screen.dataset.phase ?? null, round: b?.flow?.round ?? null,
      inputLocked: s.get('playerMovementLocked'), dialogueActive: Boolean(d?.dialogue),
      dialogueId: d?.dialogue?.id ?? null, dialogueLine: d?.lineIndex ?? null,
      dialogueComplete: d?.complete ?? false, narrativePaused: b?.narrativePaused ?? false,
      dialogueTimerId: id(d?.view?.typeTimer),
      narrativePending: b?.flow?.narrative?.pending?.event ?? null,
      actionVisible, actionInViewport: actionVisible && Boolean(rect && rect.top >= 0 && rect.bottom <= innerHeight && rect.left >= 0 && rect.right <= innerWidth),
      actionBounds: actionVisible && rect ? {top:rect.top,bottom:rect.bottom,left:rect.left,right:rect.right} : null,
      viewport: {width:innerWidth,height:innerHeight},
      savedDialogueId: s.get('activeFlow.dialogue.id') ?? null,
      savedReflectionId: s.get('activeFlow.reflection.id') ?? null,
      reflectionId: game.reflectionManager?.definition?.id ?? null,
      dodgeActive: b?.phase === 'DODGE' && !b?.narrativePaused,
      fieldTime: b?.field?.time ?? null, rafId: id(b?.frame), rafPending: queued,
      rafCallbacks: callbacks, fieldUpdates: updates, lastCallbackMs: lastCallback,
      collapseRafId: id(b?.collapseFrame), collapseTimerId: id(b?.collapseTimer),
      collapseReady: b?.collapseReady ?? false, watchdogTimerId: id(timer),
      formationTimerIds: [...(api.formationTimers ?? [])],
      battleComplete: Boolean(s.get('flags.ch2NullBossFoundationComplete')),
      profileCollapsed: Boolean(s.get('flags.ch2NullProfileCollapsed')),
      reflectionComplete: Boolean(s.get('flags.ch2ReflectionComplete')),
      chapterComplete: Boolean(s.get('flags.ch2Complete')),
      pendingTransition: pending.at(-1) ?? null, pageHidden: document.hidden,
      mapVisible: !game.root.querySelector('#map-screen')?.hidden,
      dialogueVisible: !game.root.querySelector('#dialogue-scene')?.hidden
    };
  };
  const record = (event, requestedNext = null, detail = {}) => {
    const row = {event, requestedNext, ...snapshot(), ...detail};
    records.push(row); if (records.length > 1500) records.shift();
    console.debug(event === 'WATCHDOG' ? '[CH2-BOSS-WATCHDOG]' : '[CH2-BOSS-DIAGNOSTIC]', row);
    return row;
  };
  const report = reason => {
    if (reported.has(reason)) return;
    reported.add(reason); record('WATCHDOG', null, {reason, stalledMs: Math.round(now() - lastProgress)});
  };
  const check = () => {
    if (!active) return;
    const b = game.nullBossManager, s = snapshot();
    const phaseKey = `${s.mode}/${s.phase}/${s.round}/${s.visualPhase}`;
    if (document.hidden || lastPhase !== phaseKey || lastField !== b?.field || lastTime !== s.fieldTime) {
      lastProgress = now(); reported.clear();
    }
    lastPhase = phaseKey; lastField = b?.field; lastTime = s.fieldTime;
    if (document.hidden) return;
    if (s.phase === 'PLAYER' && s.actionVisible && !s.actionInViewport) report('PENDING_ACTION_OUTSIDE_VIEWPORT');
    if (s.dodgeActive && now() - lastProgress > 3000) report('FIELD_TIME_NOT_ADVANCING');
    if (s.phase === 'COMPLETE' && !s.collapseReady && now() - lastProgress > 5000) report('COLLAPSE_NOT_COMPLETING');
    if (s.inputLocked && s.mode === 'EXPLORATION' && !s.dialogueActive && now() - lastProgress > 5000) report('LOCKED_WITHOUT_PLAYER_ACTION');
    if (s.mode === 'EXPLORATION' && (s.savedReflectionId === 'ch2_data_profile_reflection' || /^ch2_(profile_|post_boss_|final_ending)/.test(s.savedDialogueId ?? ''))) report('SAVED_FINAL_FLOW_NOT_RESTORED');
    // PLAYER, visible dialogue/reflection, and ready-to-return COMPLETE legitimately wait.
  };
  const activate = () => {active = true; if (!timer) timer = setInterval(check, 500);};
  const exception = (stage, error) => {
    // Never include exception messages, arguments, state dumps, posts, or form values.
    record('EXCEPTION', null, {stage, errorName: error?.name ?? 'Error',
      stackLocations: String(error?.stack ?? '').split('\n').slice(1, 7).map(line => line.replace(/\?.*?(?=:\d+:\d+)/g, ''))});
  };
  const wrap = (target, method, next, should = () => active) => {
    if (!target || typeof target[method] !== 'function') return;
    let methods = wrapped.get(target); if (!methods) wrapped.set(target, methods = new Set());
    if (methods.has(method)) return; methods.add(method);
    const original = target[method];
    target[method] = function (...args) {
      if (!should(...args)) return original.apply(this, args);
      const requested = typeof next === 'function' ? next(...args) : next;
      activate(); pending.push(method); record(`${method}:REQUEST`, requested);
      try {const result = original.apply(this, args); record(`${method}:RETURN`, requested, {returnedFalse: result === false}); return result;}
      catch (error) {exception(method, error); throw error;}
      finally {pending.pop(); if (method === 'showCh2Complete' && game.state.get('flags.ch2Complete')) {active = false; clearInterval(timer); timer = null;}}
    };
  };
  const api = {
    records, snapshot, record, check, formationTimers: new Set(),
    timerStarted(timerId) {api.formationTimers.add(timerId); record('FORMATION_TIMER_SCHEDULED', 'FORMATION_BEAT');},
    timerFired(timerId) {api.formationTimers.delete(timerId); record('FORMATION_TIMER_FIRED', 'FORMATION_BEAT');},
    frame(stage, timestamp, done = false) {
      if (stage === 'callback') {queued = false; callbacks++; lastCallback = timestamp;}
      else {updates++; if (timestamp - lastSample >= 1000 || done) {lastSample = timestamp; record(done ? 'FIELD_COMPLETE' : 'FIELD_PROGRESS', done ? 'ROUND_BOUNDARY' : 'DODGE');}}
    },
    queued() {queued = true;},
    attachBoss(b) {
      if (b.diagnostics === api) return; b.diagnostics = api;
      for (const [method, next] of Object.entries({open:flow=>flow.phase==='COMPLETE'?'COMPLETE':'PLAYER',setPhase:phase=>phase,presentNarrative:'PLAYER_INPUT',resumeNarrative:'DODGE',startDodge:'DODGE',beginCollapse:'COLLAPSE',finishCollapse:'RETURN_INPUT',exit:'COLLAPSE_DIALOGUE'})) wrap(b, method, next, () => true);
      const stop = b.stop; b.stop = function (...args) {queued = false; return stop.apply(this, args);};
    }
  };
  game.bossDiagnostics = api; globalThis.__CH2_BOSS_DIAGNOSTICS__ = api;
  for (const [method, next] of Object.entries({startCh2NullEncounter:'FORMATION',revealCh2Null:'REVEAL',startCh2NullDialogue:'ENCOUNTER_DIALOGUE',startNullBossFoundation:'BOSS_ENTRY',openNullBossFoundation:'BOSS_ENTRY',enterCh2FinalDataWorld:'DATA_WORLD',resumeFromState:'RESTORE'})) wrap(game, method, next, () => game.state.get('sceneId') === 'ch2_final_data_world' || game.state.get('flags.ch2FinalDataWorldEntered'));
  for (const [method, next] of Object.entries({beginDialogue:'DIALOGUE',finishDialogue:'DIALOGUE_COMPLETION',startReflection:'REFLECTION',beginReflection:'REFLECTION',finishReflection:'ENDING',startCh2Ending:'ENDING',showCh2Complete:'CH2_COMPLETE'})) wrap(game, method, next);
  const setup = game.setupStep4;
  game.setupStep4 = function (...args) {
    const result = setup.apply(this, args); wrap(game.reflectionManager, 'submit', 'REFLECTION_SUBMITTED'); return result;
  };
  const save = game.saveManager.save;
  game.saveManager.save = function (...args) {
    try {return save.apply(this, args);} catch (error) {if (active) exception('save', error); throw error;}
  };
  window.addEventListener('error', event => {if (active) exception('window.error', event.error);});
  window.addEventListener('unhandledrejection', event => {if (active) exception('unhandledrejection', event.reason);});
  document.addEventListener('visibilitychange', () => {lastProgress = now(); if (active) record('VISIBILITY');});
  window.addEventListener('pagehide', () => {clearInterval(timer); timer = null;});
  window.addEventListener('pageshow', () => {if (active) activate();});
  return api;
}

return {installCh2BossDiagnostics};})();
modules["js/main.js"]=(()=>{
const { Game }=modules["js/core/Game.js"];
const { installCh2BossDiagnostics }=modules["js/final/Ch2BossDiagnostics.js"];

const game = new Game(document.querySelector('#app'));
installCh2BossDiagnostics(game);
if(new URLSearchParams(location.search).has('bossDebug'))globalThis.__CH2_BOSS_DEBUG_GAME__=game;
function launch(){
  game.saveManager.beginTiming(game.root);
  game.initialize().catch(error=>console.error(error));
}
if(navigator.locks?.request){
  importLock();
}else launch();
function importLock(){
  navigator.locks.request('NULL:'+game.saveManager.slot,{ifAvailable:true},lock=>{
    if(!lock){
      document.querySelector('#data-status').textContent='此遊戲已在另一分頁開啟，請先關閉另一頁再重試。';
      const retry=document.querySelector('#retry-load');retry.hidden=false;retry.onclick=()=>location.reload();return;
    }
    launch();
    return new Promise(resolve=>window.addEventListener('pagehide',()=>resolve(),{once:true}));
  }).catch(()=>{if(!game.saveManager.guarded)launch()});
  window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
}

return {};})();
