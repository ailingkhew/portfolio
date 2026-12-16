const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const modal=$('#details'),viewer=$('#viewer'),lever=$('#lever'),draw=$('.draw'),theme=$('#theme')
const get=k=>{try{return localStorage.getItem('khew.portfolio.'+k)}catch{}}
const save=(k,v)=>{try{localStorage.setItem('khew.portfolio.'+k,v)}catch{}}
let ja=get('lang')==='ja'?1:0, category=0, selected=-1, fromMachine=false,opener,album=[],busy=false,animate
const t=(en,jp)=>ja?jp:en
const openArrow='<svg class="openArrow" aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16 16 4M5 4h11v11"/></svg>'
for(const link of document.querySelectorAll('#about a[target="_blank"]'))link.insertAdjacentHTML('beforeend',openArrow)
const links=(url,label)=>'<a class="line" target="_blank" rel="noopener" href="'+url+'">'+label+openArrow+'</a>'
let profileKey=''
let chapter=0,paid=false,paying=false,featured=1
const earned=new Set()
try{
 const ids=JSON.parse(sessionStorage.getItem('khew.portfolio.collection')||'[]')
 if(Array.isArray(ids))for(const id of ids)if(Number.isInteger(id)&&work[0][id])earned.add(id)
}catch{}
const translation=$$('[data-ja]').map(el=>[el,el.innerHTML])
function records(){
 return [
 [2,1,t('Co-built a mobile assistant for daily life in Japan with Abdul Ali.','Abdul Aliさんと、日本での暮らしを支えるアプリを共同開発。'),t('First prize · Impact Kyoto 2026','Impact Kyoto 2026 最優秀賞'),'impact-kyoto',t('Impact Kyoto poster naming Kurasu AI as champion','Kurasu AIの優勝を伝えるImpact Kyotoのポスター'),'https://www.cognisorai.com/hackathon/boards#impact-kyoto',t('Hackathon results','ハッカソン結果')],
 [1,1,t('I interviewed small businesses in Toyohashi and worked with my team on the product and business plan.','豊橋の中小企業にヒアリングを行い、チームで製品と事業計画に取り組みました。'),t('STAPS Special Prize · 2026','STAPS Special Prize · 2026'),'staps',t('Tako team holding the STAPS Special Prize sign','STAPS特別賞のパネルを持つTakoチーム'),'https://www.facebook.com/stationai.jp/posts/1433704382198536/',t('Award announcement','受賞発表')],
 [4,2,t('I helped Team Zenith build a calligraphy aid that uses a wrist sensor and foot pedal.','Team Zenithの一員として、手首のセンサーとペダルで操作する書道支援機器の開発に携わりました。'),t('Challenge Division Special Award · iCAN 2025 Japan preliminary round','iCAN 2025 日本予選 チャレンジ部門特別賞'),'ican',t('Team Zenith with a certificate at the iCAN Japan preliminary round','iCAN日本予選で賞状を持つTeam Zenith'),'https://www.mu-sic.tohoku.ac.jp/ican/ican2025/2025icanworld.html',t('Official iCAN results','iCAN公式結果')],
 [0,2,t('Five-person team submission comparing walking routes by time and heat exposure.','時間と暑さで徒歩ルートを比較するアプリを5人チームで応募。'),t('Official hackathon entry','ハッカソン公式応募ページ')],
 [3,2,t('I compared coulomb counting with an extended Kalman filter using voltage feedback.','電流積算と電圧で補正する拡張カルマンフィルタを比較しました。'),t('Simulation only · Measured data pending','シミュレーションのみ · 実測検証は今後の課題')],
 [6,3,t('When does translating a scan introduce unsupported detail?','スキャン画像の変換で根拠のない構造が生じる条件を検討。'),'Pix2Pix · Conditional GAN'],
 [7,3,t('My project paired food detection with calorie estimation.','食品検出とカロリー推定を組み合わせました。'),'YOLO · VGG16'],
 [8,3,t('I study solution-based electrodeposition of gallium oxide.','溶液からの電析で酸化ガリウム薄膜を作製する研究です。'),t('Materials research','材料研究')],
 [5,1,t('A family app concept for spotting how a suspicious message tries to influence a decision.','不審なメッセージがどんな行動を促しているかを家族で確認するアプリの構想。'),t('Semifinalist · Tongali Business Plan Contest 2026','Tongaliビジネスプランコンテスト2026 準決勝進出'),null,null,'https://tongali.net/biz-contest2026/',t('Contest overview','大会概要')]
 ]}
const photo=(file,alt)=>'<img class="'+(file==='impact-kyoto'?'poster':'')+'" src="assets/'+file+'.webp" alt="'+alt+'">'
function list(){
 const types=ja?['すべて','AI応用','工学','研究']:['All','Applied AI','Engineering','Research']
 $('.filters').innerHTML=types.map((x,i)=>'<button data-cat="'+i+'" aria-pressed="'+(i===category)+'">'+x+'</button>').join('')
 $('#grid').innerHTML='';$('#list').innerHTML=''
 for(const [id,type,summary,result,file,alt] of records()){
  if(category&&type!==category)continue
  const name=work[ja][id].name
  const intro=id===1?t('Ask about a company decision and check the original record before sharing an answer.','回答の根拠を原文で確認し、担当者が承認してから共有する社内知識台帳。'):summary
  const b=document.createElement('button')
  b.dataset.id=id;b.className='cabinetItem';b.classList.toggle('seen',earned.has(id))
  b.innerHTML='<div class="shelf"><em>'+String(records().findIndex(r=>r[0]===id)+1).padStart(2,'0')+'</em><img alt="" src="'+figures[id]+'"><i aria-hidden="true">✓</i></div><strong>'+name+openArrow+'</strong><span>'+intro+'</span><small>'+result+'</small>'
  $('#grid').append(b)
 }
}
function view(file,alt){
 $('#viewer img').src='assets/'+file+'.webp';$('#viewer img').alt=alt
 $('#caption').textContent=alt
 viewer.showModal()
}
$('#portrait').onclick=()=>view('about-portrait',t('Khew Ai Ling · Toyohashi University of Technology','きゅう　あい　りん · 豊橋技術科学大学'))
$('#close').onclick=()=>viewer.close()
let stepShown=0
function sampleBlock(ex){
 const buttons=ex.steps.map(([title],i)=>'<button type="button" data-step="'+i+'" aria-controls="sampleBody" aria-pressed="'+(i===stepShown)+'">'+title+'</button>').join('')
 return '<h3>'+ex.heading+'</h3><div class="sample"><blockquote>'+ex.question+'</blockquote><div class="stepRow" role="group" aria-label="'+ex.heading+'">'+buttons+'</div><p id="sampleBody" aria-live="polite">'+ex.steps[stepShown][1]+'</p></div>'
}
modal.addEventListener('click',e=>{
 const b=e.target.closest('[data-step]')
 if(!b)return
 stepShown=Number(b.dataset.step)
 for(const button of document.querySelectorAll('[data-step]'))button.setAttribute('aria-pressed',String(button===b))
 document.querySelector('#sampleBody').textContent=work[ja][selected].example.steps[stepShown][1]
 const pieces=[...document.querySelectorAll('#facts>.piece')]
 position.details=Math.max(0,pieces.indexOf(b.closest('.piece')))
})
function detail(){
 const p=work[ja][selected],r=records().find(x=>x[0]===selected), [id,type,summary,result,file,alt,url,link]=r
 $('#return').textContent='← '+(opener?.dataset.activity?t('Back to activities','活動歴に戻る'):opener?.classList.contains('slide')?t('Back to photos','写真に戻る'):fromMachine?t('Back to machine','マシンに戻る'):t('Back to projects','一覧に戻る'))
 let details='<div><p class="meta">'+p.category+'</p><h2 id="name">'+p.name+'</h2>'
 if([0,1,2,3,4].includes(id)){
  details+='<h3>'+([1,2,3,4].includes(id)?t('My contribution','私の担当'):t('Team project','チーム制作'))+'</h3><p>'+summary+'</p>'
 }
 if(p.role)details+='<h3>'+t('My contribution','私の担当')+'</h3><p>'+p.role+'</p>'
 if(id===6)details+='<h3>'+t('My contribution','私の担当')+'</h3><p>'+t('I compared Pix2Pix, U-Net and PatchGAN using SPring-8 scans collected by my lab.','研究室がSPring-8で測定した画像でPix2Pix、U-Net、PatchGANを比較しました。')+'</p>'
 if(id===3||id===5)details+='<h3 class="meta">'+result+'</h3>'
 details+='<h3>'+t('Project','概要')+'</h3><p>'+p.description+'</p>'
 if(id===5)details+='<h3>'+t('Project stage','開発段階')+'</h3><p>'+t('The proposal uses example risk scores. It reports no measured detection accuracy.','企画段階のアプリです。企画書のリスクスコアは例示で、判定精度の実測値ではありません。')+'</p>'
 if(file)details+='<h3>'+t('Team result','チームの成果')+'</h3><p>'+result+'</p>'
 if(id===1)details+='<p>'+t('We reached the final pitch. Evaluation on real customer data is still pending.','最終ピッチに進みました。顧客の実データによる評価は今後の課題です。')+'</p>'
 if(p.example)details+=sampleBlock(p.example)
 if(p.tools.length)details+='<h3>'+t('Tools & methods','使用技術')+'</h3><p>'+p.tools.join(' · ')+'</p>'
 details+='<div class="actions">'+(p.href?links(p.href,p.link):'')+(url?links(url,link):'')+'</div>'
 if(fromMachine)details+='<a href="#projects" id="jump" class="line">'+t('View all projects →','プロジェクト一覧 →')+'</a>'
 details+='</div>'
 if(!file)details+='<img class="keepsake" alt="" src="'+figures[id]+'">'
 if(file)details+='<button class="evidence">'+photo(file,alt)+t('View full image','画像を拡大')+openArrow+'</button>'
 $('article').innerHTML=details
 if(file)$('.evidence').onclick=()=>view(file,alt)
 if(fromMachine)$('#jump').onclick=()=>modal.close('projects')
}
function openProject(id,source,machine=false){
 stepShown=0
 earned.add(id)
 try{sessionStorage.setItem('khew.portfolio.collection',JSON.stringify([...earned]))}catch{}
 updateProgress();selected=id;fromMachine=machine;opener=source;detail()
 modal.classList.toggle('unboxed',fromMachine);modal.returnValue='';if(!modal.open)modal.showModal();modal.scrollTop=0;$('#return').focus({preventScroll:true})
}
// Keep dialog focus for screen readers. Only a keyboard action requests a visible ring.
document.addEventListener('pointerdown',()=>modal.classList.remove('keyboardNav'),true)
document.addEventListener('keydown',e=>{
 if(!e.metaKey&&!e.ctrlKey&&!e.altKey)modal.classList.add('keyboardNav')
},true)
$('#return').onclick=()=>modal.close()
modal.onclose=()=>{
 if(modal.open)return
 const target=modal.returnValue==='projects'?$('#projects'):opener?.dataset.activity?$('[data-activity="'+selected+'"]'):fromMachine||opener?.classList.contains('slide')?opener:$('[data-id="'+selected+'"]')
 // A queued close event must not steal focus from a newly selected project.
 if(document.activeElement===document.body||document.activeElement===opener||modal.contains(document.activeElement))target?.focus({preventScroll:true})
 selected=-1
}
for(const d of [modal,viewer])d.addEventListener('click',e=>{
 const b=d.getBoundingClientRect()
 if(e.target===d&&(e.clientY<b.top||e.clientY>b.bottom||e.clientX<b.left||e.clientX>b.right))d.close()
})
$('#projects').onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.dataset.cat!==undefined){category=+b.dataset.cat;list();$('[data-cat="'+category+'"]').focus({preventScroll:true})}
 else if(b.dataset.id!==undefined)openProject(+b.dataset.id,b)
}
function translate(){
 document.documentElement.lang=ja?'ja':'en'
 for(const link of document.querySelectorAll('header nav a'))link.setAttribute('aria-label',t(link.dataset.label,link.dataset.labelJa))
 document.title=t('Khew Ai Ling · Portfolio','きゅう　あい　りん · ポートフォリオ')
 for(const [el,en] of translation)el.innerHTML=t(en,el.dataset.ja)
 for(const b of $$('.lang')){b.textContent=t('日本語','EN');b.lang=t('ja','en')}
 for(const [el,label] of [[theme,t('Dark theme','ダークテーマ')],[$('#close'),t('Close image','画像を閉じる')],[$('#portrait'),t('Enlarge portrait of Khew Ai Ling','きゅう　あい　りんの写真を拡大')],[lever,t('Turn handle to open a project','ハンドルを回してプロジェクトを表示')],[$('nav'),t('Portfolio navigation','サイト内案内')]])el.setAttribute('aria-label',label)
 list()
 refreshGallery()
 paintProfile();changeAlbum(location.hash==='#photos/outside')
 renderActivities();updateProgress();coinState();if(busy)refreshMotionLabel()
 if(modal.open)detail()
}
$$('.lang').forEach(b=>b.onclick=()=>{ja=1-ja;save('lang',ja?'ja':'en');translate()})
function dark(isDark){document.documentElement.classList.toggle('dark',isDark);theme.setAttribute('aria-pressed',isDark)}
theme.onclick=()=>{dark(!document.documentElement.classList.contains('dark'));save('theme',theme.getAttribute('aria-pressed'))}
dark(get('theme')==='true');translate()
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function nextId(){
 if(!album.length)album=records().map(r=>r[0])
 if(earned.size<work[0].length)album=album.filter(id=>!earned.has(id))
 if(!album.length)album=records().map(r=>r[0]).filter(id=>!earned.has(id))
 const i=Math.floor(Math.random()*album.length)
 return album.splice(i,1)[0]
}
let start=null,chosen=null,finish=null,hoverFrame=0,yaw=0,pitch=0,drag=null
const stage=$('.machine'),face=stage.querySelector('canvas')
const textButton=$('.draw span')
function refreshMotionLabel(){
 textButton.textContent=busy?t('Skip reveal','演出をスキップ'):t('Open a capsule','カプセルを開ける')
}
function dispense(source,offset=0){
 if(busy){finish?.();return}
 if(modal.open||viewer.open)return
 cancelAnimationFrame(hoverFrame)
 paid=false;chosen=nextId()
 busy=true;drag=null
 source.focus({preventScroll:true})
 const now=performance.now(),duration=1940
 const y0=yaw,p0=pitch
 let frame
 const reveal=()=>{
  cancelAnimationFrame(frame)
  busy=false;yaw=0;pitch=0;coinState()
  finish=null
  if(animate)animate(0)
  if(!modal.open&&!viewer.open&&[source,lever,draw].includes(document.activeElement))openProject(chosen,source,true)
 }
 finish=reveal
 refreshMotionLabel()
 const tick=time=>{
  const a=Math.max(0,(time-now)/duration)
  if(a>=1||reduced.matches||!animate||modal.open||viewer.open){reveal();return}
  const f=Math.min(1,offset+(1-offset)*a*1.13)
  animate(f,chosen,y0*(1-f),p0*(1-f))
  frame=requestAnimationFrame(tick)
 }
 tick(now)
}
draw.onclick=()=>turn(draw)
lever.onclick=()=>{if(!busy)turn(lever)}
lever.onpointerdown=e=>{
 if(busy||!animate||reduced.matches||e.button!==0)return
 cancelAnimationFrame(hoverFrame)
 lever.setPointerCapture(e.pointerId)
 start={x:e.clientX,y:e.clientY,p:0}
}
lever.onpointermove=e=>{
 if(start&&!busy&&animate){
  start.p=Math.min(.392,Math.hypot(e.clientX-start.x,e.clientY-start.y)/180)
  animate(start.p,1,yaw,pitch)
 }
}
lever.onpointerup=()=>{if(start&&start.p>.025)turn(lever,start.p);start=null}
lever.onpointercancel=()=>{start=null;if(!busy)animate?.(0)}
function tilt(y,p,slow=false){
 if(!animate||busy||reduced.matches||start)return
 cancelAnimationFrame(hoverFrame)
 const fromY=yaw,fromP=pitch,stamp=performance.now()
 function step(time){
  if(!animate||busy||reduced.matches||start)return
  const w=slow?1-Math.pow(1-Math.min(1,Math.max(0,(time-stamp)/560)),3):1
  yaw=fromY+(y-fromY)*w;pitch=fromP+(p-fromP)*w
  animate(0,1,yaw,pitch)
  if(w<1)hoverFrame=requestAnimationFrame(step)
 }
 hoverFrame=requestAnimationFrame(step)
}
face.onpointerdown=e=>{
 if(busy||e.button!==0||reduced.matches)return
 face.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY}
}
face.onpointermove=e=>{
 const r=face.getBoundingClientRect()
 if(drag)tilt(Math.max(-1.03,Math.min(1.03,(e.clientX-drag.x)*2.4/r.width)),Math.max(-.14,Math.min(.14,(drag.y-e.clientY)/r.height)))
 else if(e.pointerType==='mouse')tilt(((e.clientX-r.left)/r.width-.5)*.38,(.5-(e.clientY-r.top)/r.height)*.14)
}
face.onpointerup=face.onpointercancel=()=>{drag=null;tilt(0,0,true)}
face.onpointerleave=()=>{if(!drag)tilt(0,0,true)}
lever.onkeydown=e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();tilt(e.key==='ArrowLeft'?-.61:.61,0,true)
 }
}
lever.onkeyup=()=>tilt(0,0,true)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&busy){e.preventDefault();finish?.()}})
window.addEventListener('load',()=>{
 const c=$('canvas')
 function init(){
 if(animate||reduced.matches||typeof THREE==='undefined')return
 try{animate=createMachine(c);c.hidden=false;$('#fallback').hidden=true;stage.classList.add('ready');if(!busy&&!location.hash){yaw=-.45;pitch=-.07;tilt(0,0,true)}}
 catch{c.hidden=true;$('#fallback').hidden=false}
 }
 c.addEventListener('webglcontextlost',()=>{c.hidden=true;$('#fallback').hidden=false;animate=null})
 if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){init();observer.disconnect()}})
 observer.observe(lever)
 }else init()
 reduced.addEventListener('change',()=>{if(reduced.matches){finish?.();yaw=0;pitch=0;animate?.(0)}else init()})
})

// Three real photographs/poster windows move through the same foreground plane.
function refreshGallery(){
 const deck=$('.sleeves')
 if(!deck.children.length){
  for(const [i,id] of [1,4,2].entries()){
   const win=document.createElement('button')
   win.className='slide';win.dataset.level=i;win.dataset.key=id
   win.addEventListener('click',()=>openProject(id,win))
   deck.append(win)
  }
 }
 for(const win of deck.children){
  const i=Number(win.dataset.key),r=records().find(e=>e[0]===i)
  win.innerHTML='<span><i></i>'+({1:'STAPS 2026',4:'iCAN 2025',2:'Impact Kyoto 2026'})[i]+'<b>'+openArrow+'</b></span>'+photo(r[4],r[5])
  win.setAttribute('aria-label',work[ja][i].name+' · '+r[5])
 }
 $('#prevPhoto').setAttribute('aria-label',t('Previous image','前の画像'))
 $('#nextPhoto').setAttribute('aria-label',t('Next image','次の画像'))
 function rotate(step){
  for(const w of deck.children){
   const pos=(Number(w.dataset.level)+step+3)%3
   w.dataset.level=pos
   w.tabIndex=pos===0?0:-1
   w.inert=pos!==0
   if(!pos){featured=Number(w.dataset.key);captionPhoto();
    const active=[1,4,2].indexOf(featured)
    $('#counter').innerHTML=[0,1,2].map(i=>'<i class="'+(i===active?'current':'')+'"></i>').join('')
    $('#counter').setAttribute('aria-label',t('Photo '+(active+1)+' of 3','写真 全3枚中'+(active+1)+'枚目'))
   }
  }
 }
 $('#prevPhoto').onclick=()=>rotate(1)
 $('#nextPhoto').onclick=()=>rotate(-1)
 rotate(0)
}
const hero=$('#home')
let parallaxFrame
hero.addEventListener('pointermove',e=>{
 if(reduced.matches||e.pointerType!=='mouse'||innerWidth<900)return
 cancelAnimationFrame(parallaxFrame)
 parallaxFrame=requestAnimationFrame(()=>{
  hero.style.setProperty('--pan',((e.clientX/innerWidth-.5)*26)+'px')
  hero.style.setProperty('--rise',((e.clientY/innerHeight-.5)*19)+'px')
 })
})
hero.addEventListener('pointerleave',()=>{
 cancelAnimationFrame(parallaxFrame);hero.style.setProperty('--pan','0px');hero.style.setProperty('--rise','0px')
})
const bar=$('header')
function headerTone(){bar.classList.toggle('floating',scrollY>40)}
window.addEventListener('scroll',headerTone,{passive:true});headerTone()
function renderActivities(){
 const rows=chapters()
 $('#chapters').innerHTML=rows.map(([title,items],i)=>'<button aria-controls="log" data-chapter="'+i+'" aria-pressed="'+(chapter===i)+'"><span>'+title+'</span><small>'+String(items.length).padStart(2,'0')+'</small></button>').join('')
 const [title,items]=rows[chapter]
 $('#log').innerHTML='<h3>'+title+'</h3>'+items.map(([when,what,copy,source,label])=>{
  const go=typeof source==='number'?'<button class="line" data-activity="'+source+'">'+work[ja][source].name+openArrow+'</button>':source?links(source,label):''
  return '<div class="milestone"><small>'+when+'</small><div><h4>'+what+'</h4><p>'+copy+'</p>'+go+'</div></div>'
 }).join('')
}
$('#chapters').onclick=e=>{
 const button=e.target.closest('[data-chapter]');if(!button)return
 chapter=Number(button.dataset.chapter);renderActivities()
 const anchor=chapter===3?'#activities/community':chapter===5?'#activities/achievements':'#activities'
 if(location.hash!==anchor)history.replaceState(null,'',anchor)
 $('#chapters [aria-pressed=true]').focus({preventScroll:true})
}
$('#log').onclick=e=>{
 const link=e.target.closest('[data-activity]')
 if(link)openProject(+link.dataset.activity,link)
}
function captionPhoto(){
 const r=records().find(entry=>entry[0]===featured)
 $('#legend').innerHTML='<h3>'+work[ja][featured].name+'</h3><p>'+r[2]+'</p><strong>'+r[3]+'</strong>'
}
$('#expand').onclick=()=>{const r=records().find(entry=>entry[0]===featured);view(r[4],r[5])}
// Profile snapshots are local so opening a preview never contacts a social platform.
function paintProfile(){
 const card=$('#profileCard'),front=$('#flip'),back=$('#profileBack')
 const active=Boolean(profileKey)
 card.classList.toggle('flipped',active)
 front.inert=active
 back.inert=!active
 front.setAttribute('aria-hidden',String(active))
 back.setAttribute('aria-hidden',String(!active))
 const controls=$$('.channels button')
 for(const button of controls)button.setAttribute('aria-pressed',String(button.dataset.profile===profileKey))
 const picker=$('.channels')
 picker.setAttribute('aria-label',t(picker.dataset.enLabel,picker.dataset.jpLabel))
 if(!active)return
 const chosen=controls.find(b=>b.dataset.profile===profileKey)
 const platform=chosen.querySelector('span').textContent
 const [url,bio,count]={
  linkedin:['https://www.linkedin.com/in/khew-ai-ling-b094833b4/',
   t('Mechanical engineering, applied AI and semiconductor thin films in Japan.','日本で機械工学を学び、応用AIと半導体薄膜の研究に取り組んでいます。'),
   t('1,018 followers','フォロワー1,018人')],
  github:['https://github.com/ailingkhew',
   t('The source code behind this bilingual portfolio and its capsule machine.','この日英ポートフォリオとカプセルトイのソースコードを公開しています。'),
   t('1 public repository','公開リポジトリ1件')],
  instagram:['https://www.instagram.com/q.eirene/',
   t('From Malaysia to Japan. I’m an aespa fan and a first-cohort Sajuping ambassador.','マレーシアから日本へ。aespaが好きです。サジュピン第1期アンバサダー。'),
   t('806 followers','フォロワー806人')]
 }[profileKey]
 card.dataset.network=profileKey
 $('#profilePhoto').src=chosen.querySelector('img').src
 $('#networkName').textContent=platform
 $('#profileName').textContent=chosen.querySelector('small').textContent
 $('#profileBio').textContent=bio
 $('#profileCount').textContent=count
 const go=$('#profileLink')
 go.href=url
 go.innerHTML=t('Open '+platform,platform+'を開く')+openArrow
}
function chooseProfile(key){
 const switched=profileKey&&key&&profileKey!==key
 profileKey=key
 paintProfile()
 if(switched&&!reduced.matches) $('.profileInfo').animate([{opacity:.35,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:200})
}
for(const btn of $$('.channels button')){
 btn.onclick=()=>chooseProfile(btn.dataset.profile)
}
$('#flip').onclick=()=>{chooseProfile('linkedin');$('#profileLink').focus({preventScroll:true})}
$('#flipBack').onclick=()=>{
 const source=$('.channels [aria-pressed="true"]')
 chooseProfile('')
 source?.focus({preventScroll:true})
}
$('#contact').addEventListener('keydown',e=>{
 if(e.key==='Escape'&&profileKey){e.preventDefault();$('#flipBack').click()}
})
function changeAlbum(outside){
 $('#photos').classList.toggle('outside',outside)
 $('#personalNote').hidden=$('#concert').hidden=!outside
 $('#legend').hidden=$('#expand').hidden=$('.gallery').hidden=outside
 $('.albumSwitcher').setAttribute('aria-label',t('Photo albums','アルバム'))
 for(const link of $$('.albumSwitcher a')){
  if(link.hash===(outside?'#photos/outside':'#photos'))link.setAttribute('aria-current','page')
  else link.removeAttribute('aria-current')
 }
 for(const shot of $$('.snapshot')){
  const caption=t(shot.dataset.enLabel,shot.dataset.jaLabel)
  shot.setAttribute('aria-label',caption)
  shot.querySelector('img').alt=caption
 }
}
for(const shot of $$('.snapshot')){
 shot.onclick=()=>{
  const image=shot.querySelector('img')
  $('#viewer img').src=image.src
  $('#viewer img').alt=image.alt
  $('#caption').textContent=image.alt
  viewer.showModal()
 }
}
function updateProgress(){
 const total=work[ja].length
 $('#collected').textContent=earned.size
  ? t('Viewed '+earned.size+' of '+total,'閲覧済み '+earned.size+' / '+total)
  : t('Open any project. No coin needed.','コインなしで、どの作品も見られます。')
 $('#progress').textContent=t('Skip to projects →','ガチャをスキップして作品へ →')
 $('#postcard').hidden=!earned.size
 $$('[data-id]').forEach(b=>b.classList.toggle('seen',earned.has(+b.dataset.id)))
}
function coinState(){
 const coin=$('#coin')
 coin.setAttribute('aria-label',t('Insert a free coin','無料コインを入れる'))
 $('#dog').setAttribute('aria-label',t('Open the secret dachshund capsule','ダックスフントのシークレットを開く'))
 $('.tray').classList.toggle('paid',paid)
 $('.play').classList.toggle('readyDial',paid)
 $('.tray label').htmlFor=paid?'lever':'coin'
 $('.tray label').textContent=paid?t('Turn the dial','ハンドルを回す'):t('Insert a coin','コインを入れる')
 $('#message').textContent=paid?t('Turn the handle to reveal a project.','ハンドルを回すと作品が現れます。'):t('Tap or drag a coin to play for free.','タップするか、投入口へドラッグ。何度でも無料で回せます。')
 $('.draw span').textContent=busy?t('Skip reveal','演出をスキップ'):paid?t('Turn the dial','ハンドルを回す'):t('Open a capsule','カプセルを開ける')
}
function turn(source,offset=0){
 if(paying)return
 if(!busy&&!paid&&!reduced.matches)return insert(source,true)
 dispense(source,offset)
}
function insert(source,auto=false,x,y){
 if(busy||paying||modal.open||viewer.open)return
 if(paid){lever.focus();return}
 source.focus({preventScroll:true});paying=true
 const token=$('.token'),r=token.getBoundingClientRect(),to=stage.getBoundingClientRect()
 const dx=to.left+to.width*.66-r.left-r.width/2,dy=to.top+to.height*.68-r.top-r.height/2
 const move=(a,b)=>'translate('+a+'px,'+b+'px)'
 const finishCoin=()=>{
  paying=false;paid=true;coinState()
  if(document.activeElement!==source||modal.open||viewer.open)return
  if(auto)dispense(source)
  else lever.focus({preventScroll:true})
 }
 if(reduced.matches||!token.animate)return finishCoin()
 const dx0=x===undefined?0:x-r.left-r.width/2,dy0=y===undefined?0:y-r.top-r.height/2
 const a=token.animate([{transform:move(dx0,dy0)},{transform:move((dx+dx0)/2,(dy+dy0)/2-54)+' rotateY(340deg) scale(1.16)',offset:.54},{transform:move(dx,dy)+' rotateY(445deg) scale(.64)',opacity:1,offset:.9},{transform:move(dx,dy)+' rotateY(450deg) scale(.25)',opacity:0}],{duration:auto?455:620,easing:'ease-in-out'})
 a.onfinish=finishCoin
}
const coin=$('#coin')
coin.onclick=()=>insert(coin)
let holding=null
coin.onpointerdown=e=>{
 if(e.button!==0||busy||paying||paid||reduced.matches)return
 const r=$('.token').getBoundingClientRect();holding={x:r.x+r.width/2,y:r.y+r.height/2}
 coin.setPointerCapture(e.pointerId)
}
coin.onpointermove=e=>{
 if(!holding)return
 $('.token').style.transform='translate('+(e.clientX-holding.x)+'px,'+(e.clientY-holding.y)+'px)'
}
coin.onpointerup=e=>{
 if(!holding)return
 holding=null;$('.token').style.transform=''
 insert(coin,false,e.clientX,e.clientY)
}
coin.onpointercancel=()=>{holding=null;$('.token').style.transform=''}
$('#dog').onclick=()=>{
 $('#viewer img').src=figures[9];$('#viewer img').alt=t('Dachshund figurine','ダックスフントのフィギュア')
 $('#caption').textContent=t('Secret capsule · You found my little dachshund! Outside the lab, I love going to aespa concerts.','シークレット · 小さな相棒のダックスフントを見つけましたね！研究の合間にはaespaのライブに行くのが楽しみです。')
 viewer.showModal()
}
$('#postcard').onclick=async()=>{
 const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=1080
 const c=canvas.getContext('2d'),bg=c.createLinearGradient(0,0,1200,1080)
 bg.addColorStop(0,'#ffffff');bg.addColorStop(1,'#ead7fc');c.fillStyle=bg;c.fillRect(0,0,1200,1080)
 c.fillStyle='#764689';c.font='bold 68px Caveat';c.fillText('Khew Ai Ling',60,90)
 c.font='bold 24px Nunito';c.fillText('きゅう　あい　りん',832,82)
 c.strokeStyle='#b197bc';c.strokeRect(35,26,1130,1020);c.textAlign='center'
 const ids=records().map(r=>r[0])
 for(let i=0;i<9;i++){
  const id=ids[i],x=226+374*(i%3),y=132+277*Math.floor(i/3)
  c.fillStyle='#ffffff9f';c.fillRect(x-177,y,354,255)
  if(earned.has(id)){
   const image=new Image();image.src=figures[id];await image.decode();c.drawImage(image,x-110,y,220,199)
  }else{c.fillStyle='#b88fc1';c.font='42px Nunito';c.fillText('0'+(i+1),x,y+120)}
  c.font='bold 22px Nunito';c.fillStyle='#453354';c.fillText(work[ja][id].name,x,y+226,322)
 }
 c.fillText(t('Capsule collection','カプセルコレクション')+'     /     '+earned.size+' / '+work[ja].length,600,1010)
 const a=document.createElement('a');a.download='Khew-Ai-Ling-Collection.png';a.href=canvas.toDataURL();a.click()
}
const exhibit=$('#photos')
exhibit.onpointermove=e=>{
 if(reduced.matches||e.pointerType!=='mouse')return
 const r=exhibit.getBoundingClientRect()
 exhibit.style.setProperty('--pan',((e.clientX-r.left)/r.width-.5)*26+'px')
 exhibit.style.setProperty('--rise',((e.clientY-r.top)/r.height-.5)*18+'px')
}

for(const panel of $$('header,.draw,.shelf,#contact .primary')){
 panel.addEventListener('pointermove',e=>{
  if(reduced.matches||e.pointerType!=='mouse')return
  const r=panel.getBoundingClientRect()
  panel.style.setProperty('--light',Math.round((e.clientX-r.left)/r.width*100)+'%')
 })
 panel.addEventListener('pointerleave',()=>panel.style.removeProperty('--light'))
}
