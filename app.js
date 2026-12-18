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
let chapter=0,paid=false,paying=false
const albumPosition={work:0,outside:0}
let currentHobby=outsideRoute()?.[1]||'kpop'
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
 if(document.activeElement===document.body||document.activeElement===opener||document.activeElement===target?.closest("section")||modal.contains(document.activeElement))target?.focus({preventScroll:true})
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
 updateThemeLabel()
 document.documentElement.lang=ja?'ja':'en'
 for(const link of document.querySelectorAll('header nav a'))link.setAttribute('aria-label',t(link.dataset.label,link.dataset.labelJa))
 document.title=t('Khew Ai Ling | Mechanical Engineering & Applied AI','Khew Ai Ling（きゅう　あい　りん）| 機械工学・応用AI')
 for(const [el,en] of translation)el.innerHTML=t(en,el.dataset.ja)
 for(const b of $$('.lang')){b.textContent=t('日本語','EN');b.lang=t('ja','en')}
 for(const [el,label] of [[$('#close'),t('Close image','画像を閉じる')],[$('#portrait'),t('Enlarge portrait of Khew Ai Ling','きゅう　あい　りんの写真を拡大')],[lever,t('Turn handle to open a project','ハンドルを回してプロジェクトを表示')],[$('nav'),t('Portfolio navigation','サイト内案内')]])el.setAttribute('aria-label',label)
 list()
 paintProfile()
 changeAlbum(!!outsideRoute(),true)
 renderActivities();updateProgress();coinState()
 if(modal.open)detail()
}
$$('.lang').forEach(b=>b.onclick=()=>{ja=1-ja;save('lang',ja?'ja':'en');translate()})
function updateThemeLabel(){
 const label=document.documentElement.classList.contains('dark')
  ? t('Switch to light mode','ライトモードに切り替える')
  : t('Switch to dark mode','ダークモードに切り替える')
 theme.setAttribute('aria-label',label)
 theme.title=label
}
theme.onclick=()=>{
 save('theme',String(document.documentElement.classList.toggle('dark')))
 updateThemeLabel()
}
translate()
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
function refreshDrawControls(){
 // The 3D machine recedes during the reveal. Its fixed dial target must recede too.
 lever.hidden=busy
 $('.play').classList.toggle('readyDial',paid&&!busy)
 $('.draw span').textContent=busy?t('Skip reveal','演出をスキップ'):paid?t('Turn the dial','ハンドルを回す'):t('Open a capsule to explore my projects','カプセルを開けてプロジェクトを見る')
}
function dispense(source,offset=0){
 if(busy){finish?.();return}
 if(modal.open||viewer.open)return
 cancelAnimationFrame(hoverFrame)
 paid=false;chosen=nextId()
 busy=true;drag=null
 const now=performance.now(),duration=1940
 const y0=yaw,p0=pitch
 let frame
 const reveal=()=>{
  cancelAnimationFrame(frame)
  busy=false;yaw=0;pitch=0;coinState()
  finish=null
  if(animate)animate(0)
  if(machineActive(source)){
   source.focus({preventScroll:true})
   openProject(chosen,source,true)
  }
 }
 finish=reveal
 refreshDrawControls()
 if(animate&&!reduced.matches)draw.focus({preventScroll:true})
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

// Both albums use the same stack and remember their place independently.
function outsideRoute(){
 const hash=location.hash==='#photos/outside/aespa'?'#photos/outside/kpop':location.hash
 return /^#photos\/outside(?:\/(kpop|makeup|calligraphy|dance))?$/.exec(hash)
}
function galleryCards(outside){
 if(outside){
  const date=t('Tokyo Dome · April 2026','東京ドーム · 2026年4月')
  const dance=t('Dance','ダンス'),festival=t('KOSEN festival','高専祭')
  const brush=t('Calligraphy','書道'),japan=t('Japan','日本')
  const modeling=t('Makeup modeling','メイクモデル'),malaysia=t('Malaysia','マレーシア')
  return {
   kpop:[
    {file:'aespa-stage',label:t('From my seat','客席から'),title:'KPOP',result:date,
     alt:t('Holding my light stick inside Tokyo Dome','東京ドームの客席でペンライトを持つ私'),
     text:t('I’m an aespa fan. Here I am at Tokyo Dome, light stick in hand.','aespaが好きです。ペンライトを手に、東京ドームでライブを楽しみました。')},
    {file:'aespa-dome',label:t('Outside the dome','会場の前で'),title:'KPOP',result:date,
     alt:t('Outside Tokyo Dome by the aespa tour sign','東京ドームのaespa公演の看板前で'),
     text:t('Outside Tokyo Dome with my light stick and the aespa tour poster.','東京ドームの外で、aespaのツアーポスターを背景に撮った一枚です。')}
   ],
   makeup:[
    {file:'makeup-studio',position:'46%',label:t('Behind the scenes','撮影の裏側'),title:modeling,result:malaysia,
     alt:t('Holding a camera in the studio mirror, wearing a green scarf','緑のスカーフを巻いて、スタジオの鏡の前でカメラを構える私'),
     text:t('A mirror selfie from the makeup chair, studio lights and all.','メイク台の鏡越しに、スタジオの照明も一緒に写してみました。')},
    {file:'makeup-portrait',position:'34%',label:t('The finished look','メイクの仕上がり'),title:modeling,result:malaysia,
     alt:t('Posing in white gloves with soft pink makeup','淡いピンクのメイクで、白い手袋を頬に添えた一枚'),
     text:t('When I’m back home, I sometimes model for makeup artists.','マレーシアに帰ると、メイクモデルをすることもあります。')}
   ],
   calligraphy:[
    {file:'calligraphy-practice',position:'32%',label:t('Brush practice','筆の練習'),title:brush,result:malaysia,
     alt:t('Writing with a brush on paper spread across the floor','床に広げた紙に筆で文字を書く私'),
     text:t('I first picked up a brush in primary school and have practiced calligraphy ever since.','マレーシアで小学生の頃に習い始めた書道を、今も続けています。')},
    {file:'calligraphy-display',position:'18%',label:t('On display','作品展示'),title:brush,result:malaysia,
     alt:t('Pointing to a large sheet of calligraphy at a school display','学校の展示で大きな書の作品を指さす私'),
     text:t('The piece I’m pointing to opens with “渭城朝雨浥輕塵”.','指さしている作品の書き出しは「渭城朝雨浥輕塵」です。')},
    {file:'calligraphy-japan',position:'37%',label:t('Shodō','日本の書道'),title:brush,result:japan,
     alt:t('Standing among mounted works of Japanese calligraphy','色とりどりの台紙に飾られた書道作品の前で'),
     text:t('I also studied shodō, Japanese calligraphy, for three years.','日本の書道も3年間習いました。')},
    {file:'calligraphy-scroll',position:'54%',label:t('At the exhibition','書道展で'),title:brush,result:japan,
     alt:t('Standing on the right of a red hanging scroll at a calligraphy exhibition','書道展で赤い掛け軸の右側に立つ私'),
     text:t('From practice sheets on the floor to a hanging scroll on the wall.','書道展で、赤い掛け軸を挟んで記念撮影をしました。')}
   ],
   dance:[
    {file:'dance-kosen',wide:true,label:t('On stage','ステージで'),title:dance,result:festival,
     alt:t('Five dancers in burgundy shirts performing on the outdoor stage','えんじ色のTシャツを着た5人が屋外ステージで踊る様子'),
     text:t('I love dancing. Here I am performing with my group at our KOSEN festival.','ダンスが好きで、高専祭では仲間と一緒にステージに立ちました。')},
    {file:'dance-stage',wide:true,label:t('In step','息を合わせて'),title:dance,result:festival,
     alt:t('Four dancers stepping together in front of a blue stage backdrop','青い背景の前でステップを合わせる4人'),
     text:t('We wore matching burgundy T-shirts for the performance.','おそろいのえんじ色のTシャツで踊りました。')}
   ]
  }[currentHobby]
 }
 return [[1,'STAPS 2026'],[4,'iCAN 2025'],[2,'Impact Kyoto 2026']].map(([id,label])=>{
  const [,,text,result,file,alt]=records().find(row=>row[0]===id)
  return {id,label,text,result,file,alt,title:work[ja][id].name}
 })
}
function changeAlbum(outside,refresh=false,topic){
 const stack=$('.sleeves'),album=outside?'outside':'work'
 if(!refresh&&!topic&&stack.dataset.album===album)return
 if(topic){
  currentHobby=topic
  albumPosition.outside=0
 }
 stack.dataset.album=album
 $('#photos').classList.toggle('outside',outside)
 $('.albumSwitcher').setAttribute('aria-label',t('Photo albums','アルバム'))
 for(const link of $$('.albumSwitcher a')){
  if(link.hash===(outside?'#photos/outside':'#photos'))link.setAttribute('aria-current','page')
  else link.removeAttribute('aria-current')
 }
 const cards=galleryCards(outside)
 const hobbies=$('.hobbies')
 hobbies.hidden=!outside
 hobbies.setAttribute('aria-label',t('Hobbies','趣味'))
 if(outside)for(const button of hobbies.children){
  button.setAttribute('aria-pressed',String(button.dataset.hobby===currentHobby))
  button.onclick=()=>{
   const next=button.dataset.hobby
   history.replaceState(null,'','#photos/outside/'+next)
   changeAlbum(true,false,next)
  }
 }
 const slides=cards.map(card=>{
  const win=document.createElement('button')
  win.className=card.wide?'slide wide':'slide'
  win.type='button'
  win.setAttribute('aria-haspopup','dialog')
  win.setAttribute('aria-label',card.title+' · '+card.alt)
  win.innerHTML='<span><i></i>'+card.label+'<b>'+openArrow+'</b></span>'+photo(card.file,card.alt)
  if(card.position)win.querySelector('img').style.objectPosition='center '+card.position
  win.onclick=()=>outside?view(card.file,card.alt):openProject(card.id,win)
  return win
 })
 stack.replaceChildren(...slides)
 function rotate(step){
  const total=cards.length
  const active=albumPosition[album]=(albumPosition[album]+step+total)%total
  const moveFocus=slides.includes(document.activeElement)
  slides.forEach((win,i)=>{
   const level=(i-active+total)%total
   win.dataset.level=level
   win.hidden=level>=3
   win.inert=i!==active
   win.tabIndex=i===active?0:-1
  })
  if(moveFocus)slides[active].focus({preventScroll:true})
  const {title,text,result}=cards[active]
  $('#legend').innerHTML='<h3>'+title+'</h3><p>'+text+'</p><strong>'+result+'</strong>'
  $('#counter').innerHTML=cards.map((_,i)=>'<i class="'+(i===active?'current':'')+'"></i>').join('')
  $('#counter').setAttribute('aria-label',t('Photo '+(active+1)+' of '+total,'写真 全'+total+'枚中'+(active+1)+'枚目'))
 }
 $('#prevPhoto').setAttribute('aria-label',t('Previous image','前の画像'))
 $('#nextPhoto').setAttribute('aria-label',t('Next image','次の画像'))
 $('#prevPhoto').onclick=()=>rotate(-1)
 $('#nextPhoto').onclick=()=>rotate(1)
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
 $('#log').innerHTML='<h3>'+title+'</h3>'+items.map(([when,what,copy,source,label,coverage])=>{
  if(coverage){
   const caption=t('Our Tako team at STAPS Summer 2026','STAPS Summer 2026でのTakoチーム')
   return '<div class="pressStory"><figure>'+photo('staps',caption)+'<figcaption>'+caption+'</figcaption></figure>'+
    '<div><small>'+when+'</small><h4>'+what+'</h4><p>'+copy+'</p>'+links(source,label)+'</div>'+
    '<div><small>'+coverage.date+'</small><h4>'+coverage.title+'</h4><p>'+coverage.text+'</p>'+links(coverage.url,coverage.label)+'</div></div>'
  }
  const go=typeof source==='number'?'<button class="line" data-activity="'+source+'">'+work[ja][source].name+openArrow+'</button>':source?links(source,label):''
  return '<div class="milestone"><small>'+when+'</small><div><h4>'+what+'</h4><p>'+copy+'</p>'+go+'</div></div>'
 }).join('')
}
$('#chapters').onclick=e=>{
 const button=e.target.closest('[data-chapter]');if(!button)return
 chapter=Number(button.dataset.chapter);renderActivities()
 const anchor=({0:'#activities/research',1:'#activities/hackathons',3:'#activities/community',5:'#activities/achievements',6:'#activities/press'})[chapter]||'#activities'
 if(location.hash!==anchor)history.replaceState(null,'',anchor)
 $('#chapters [aria-pressed=true]').focus({preventScroll:true})
}
$('#log').onclick=e=>{
 const link=e.target.closest('[data-activity]')
 if(link)openProject(+link.dataset.activity,link)
}
// Profile snapshots are local so opening a preview never contacts a social platform.
function paintProfile(){
 const card=$('#profileCard'),front=$('#cardFront'),back=$('#profileBack')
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
  github:['https://github.com/Airinggg',
   t('Explore the code for Tako and Fine, two of my TypeScript projects.','TypeScriptで開発したTakoとFineのソースコードを公開しています。'),
   t('7 public repositories','公開リポジトリ7件')],
  instagram:['https://www.instagram.com/q.eirene/',
   t('I share little moments from life in Japan and create content as a Sajuping ambassador.','日本での日常のひとコマや、サジュピンのアンバサダーとして制作したコンテンツを投稿しています。'),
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
$('#portfolioQR').onclick=()=>{
 const image=$('#viewer img')
 image.src=$('#portfolioQR img').src
 image.alt=t('QR code for Khew Ai Ling’s portfolio','きゅう あい りんのポートフォリオのQRコード')
 const url=document.createElement('a')
 url.className='qrLink'
 url.href='https://ailingkhew.vercel.app/'
 url.textContent='ailingkhew.vercel.app'
 $('#caption').replaceChildren(url)
 viewer.showModal()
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
// Compose locally. Nothing leaves the page until the visitor chooses an action.
const contactForm=$('#contactForm'),compose=$('#compose'),hint=$('#sendHint')
const draftHint=()=>t('Review and send your draft in your email app.','メールアプリで内容を確認して送信してください。')
$('#writeMe').onclick=()=>{hint.textContent=draftHint();compose.showModal()}
$('#closeCompose').onclick=()=>compose.close()
contactForm.oninput=e=>{e.target.setCustomValidity('');hint.textContent=draftHint()}
function contactDraft(){
 const fields=Array.from(contactForm.querySelectorAll('input,textarea'))
 for(const el of fields)el.setCustomValidity(el.value.trim()?'':t('Please fill in this field.','この項目を入力してください。'))
 if(!contactForm.reportValidity())return
 const [name,email,subject,message]=fields.map(el=>el.value.trim())
 const body=[message,'',name,email].join('\n').replace(/\r?\n/g,'\r\n')
 return {subject,body}
}
contactForm.onsubmit=e=>{
 e.preventDefault()
 const draft=contactDraft()
 if(!draft)return
 const link=$('#draftLink')
 link.href='mailto:ailingkhew@gmail.com?subject='+encodeURIComponent(draft.subject)+'&body='+encodeURIComponent(draft.body)
 link.click()
 link.removeAttribute('href')
 hint.textContent=t('If no draft opens, copy your message and contact me on LinkedIn.','下書きが開かない場合は、内容をコピーしてLinkedInでお送りください。')
}
$('#copyDraft').onclick=async()=>{
 const draft=contactDraft()
 if(!draft)return
 const text=t('Subject','件名')+' — '+draft.subject+'\n\n'+draft.body
 try{
  await navigator.clipboard.writeText(text)
  hint.textContent=t('Copied. Paste into your email app to send.','コピーしました。メールアプリに貼り付けて送信してください。')
 }catch{
  const copy=document.createElement('textarea')
  copy.value=text
  copy.className='visually-hidden'
  contactForm.append(copy)
  copy.select()
  let copied=false
  try{copied=document.execCommand('copy')}catch{}
  copy.remove()
  $('#copyDraft').focus()
  hint.textContent=copied?t('Message copied.','コピーしました。'):t('Select the text and copy it manually.','テキストを選択してコピーしてください。')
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
 $('.tray label').htmlFor=paid?'lever':'coin'
 $('.tray label').textContent=paid?t('Turn the dial','ハンドルを回す'):t('Insert a coin','コインを入れる')
 $('#message').textContent=paid?t('Turn the handle to reveal a project.','ハンドルを回すと作品が現れます。'):t('Tap or drag a coin to play for free.','タップするか、投入口へドラッグ。何度でも無料で回せます。')
 refreshDrawControls()
}
function turn(source,offset=0){
 if(paying)return
 if(!busy&&!paid&&!reduced.matches)return insert(source,true)
 dispense(source,offset)
}
const coin=$('#coin'),token=$('.token'),dish=$('.dish')
let holding=null
// A native button can clip moving children. Lift the real SVG above the machine
// so touch dragging and the flight use the same viewport coordinates.
function liftCoin(){
 const r=token.getBoundingClientRect()
 Object.assign(token.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'})
 token.classList.add('airborne')
 token.setAttribute('aria-hidden','true')
 document.body.append(token)
 return {x:r.left+r.width/2,y:r.top+r.height/2,width:r.width}
}
function parkCoin(){
 dish.append(token)
 token.classList.remove('airborne')
 token.removeAttribute('style')
 token.removeAttribute('aria-hidden')
}
function coinPose(x,y,w=1,h=1){
 return 'translate3d('+x+'px,'+y+'px,0) scale('+w+','+h+')'
}
function machineActive(source){
 const focused=document.activeElement
 return !hero.hidden&&!modal.open&&!viewer.open&&[source,hero,document.body,lever,draw].includes(focused)
}
function insert(source,auto=false,dragged=null){
 if(busy||paying||paid||modal.open||viewer.open||hero.hidden){
  if(dragged)parkCoin()
  return
 }
 paying=true
 source.focus({preventScroll:true})
 let flight
 const finishCoin=()=>{
  if(!paying)return
  paying=false
  if(token.classList.contains('airborne'))parkCoin()
  paid=true
  coinState()
  if(!machineActive(source))return
  if(auto)dispense(source)
  else lever.focus({preventScroll:true})
 }
 if(reduced.matches||!token.animate)return finishCoin()
 const origin=dragged?.origin||liftCoin()
 const to=stage.getBoundingClientRect()
 const dx=to.left+to.width*.66-origin.x,dy=to.top+to.height*.675-origin.y
 const x=dragged?.dx||0,y=dragged?.dy||0
 const arc=Math.min(92,Math.hypot(dx-x,dy-y)*.4)
 const size=to.height*.071/origin.width
 const pose=(f,w,h)=>coinPose(x+(dx-x)*f,y+(dy-y)*f-4*arc*f*(1-f),w,h)
 // Keep the paw visible through the arc, then turn it edge-on at the slot.
 try{
  flight=token.animate([
   {transform:pose(0,1,1)},
   {transform:pose(.23,.72,1.06),offset:.22},
   {transform:pose(.5,1.12,1.12),offset:.46},
   {transform:pose(.82,.76,.86),offset:.72},
   {transform:pose(1,.19*size,size),opacity:1,offset:.9},
   {transform:pose(1,.04*size,.56*size),opacity:0}
  ],{duration:auto?660:820,easing:'cubic-bezier(.28,.05,.3,1)'})
  flight.onfinish=flight.oncancel=finishCoin
 }catch{finishCoin()}
}
coin.onclick=()=>insert(coin)
coin.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0||busy||paying||paid||reduced.matches)return
 holding={id:e.pointerId,x:e.clientX,y:e.clientY}
 coin.setPointerCapture(e.pointerId)
}
coin.onpointermove=e=>{
 if(holding?.id!==e.pointerId)return
 const dx=e.clientX-holding.x,dy=e.clientY-holding.y
 if(!holding.origin&&Math.hypot(dx,dy)<6)return
 if(!holding.origin)holding.origin=liftCoin()
 holding.dx=dx
 holding.dy=dy
 token.style.transform=coinPose(dx,dy)
}
coin.onpointerup=e=>{
 if(holding?.id!==e.pointerId)return
 const gesture=holding
 holding=null
 if(gesture.origin)insert(coin,false,gesture)
}
coin.onpointercancel=coin.onlostpointercapture=e=>{
 if(holding?.id!==e.pointerId)return
 if(holding.origin)parkCoin()
 holding=null
}
$('#dog').onclick=()=>{
 $('#viewer img').src=figures[9];$('#viewer img').alt=t('Dachshund figurine','ダックスフントのフィギュア')
 $('#caption').textContent=t('Secret capsule · You found my little dachshund!','シークレット · 小さな相棒のダックスフントを見つけましたね！')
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
