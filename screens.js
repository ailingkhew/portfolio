// Navigation uses plain hash links so the current chapter can be opened directly.
const pages = [...document.querySelectorAll('main>section')]
const position = {projects:0,activities:0,details:0}
let current,scheduled=0,lastCategory=0,lastChapter=0
const labels = (en,jp)=>document.documentElement.lang==='ja'?jp:en
const chapterMenu=document.createElement('select')
chapterMenu.id='activityMenu'
$('#activities h2').after(chapterMenu)
chapterMenu.onchange=()=>{ $('#chapters').children[chapterMenu.selectedIndex].click();chapterMenu.focus() }

function pager(section){
 const box=document.createElement('div')
 box.className='pager'
 box.innerHTML='<button class="prev"></button><select></select><button class="next"></button><span role="status"></span>'
 section.append(box)
 return box
}
const decks={}
for(const key of ['projects','activities','details'])decks[key]=pager($('#'+key))

// Education opens first. On narrow displays, the profile shares the same tab strip.
const aboutTabs=$('.aboutTabs'), profileTab=$('#profileTab'), profilePanel=$('#aboutProfile')
const stackAbout=matchMedia('(max-width:819px), (max-height:530px)')
function showAboutTab(active){
 for(const tab of aboutTabs.querySelectorAll('button:not([hidden])')){
  const selected=tab===active
  tab.setAttribute('aria-selected',String(selected))
  tab.tabIndex=selected?0:-1
  document.getElementById(tab.getAttribute('aria-controls')).hidden=!selected
 }
}
function arrangeAbout(){
 const compact=stackAbout.matches
 if(!compact&&profileTab.getAttribute('aria-selected')==='true')showAboutTab($('#educationTab'))
 profileTab.hidden=!compact
 if(compact){
  profilePanel.setAttribute('role','tabpanel')
  profilePanel.setAttribute('aria-labelledby','profileTab')
  profilePanel.tabIndex=0
  $('.historyCard').append(profilePanel)
  showAboutTab(aboutTabs.querySelector('[aria-selected="true"]'))
 }else{
  profilePanel.hidden=false
  for(const attr of ['role','aria-labelledby','tabindex'])profilePanel.removeAttribute(attr)
  $('.aboutInfo').append(profilePanel)
 }
}
aboutTabs.onclick=e=>{
 const tab=e.target.closest('[role=tab]')
 if(tab)showAboutTab(tab)
}
aboutTabs.onkeydown=e=>{
 const tabs=[...aboutTabs.querySelectorAll('button:not([hidden])')]
 const i=tabs.indexOf(e.target)
 const target=({ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:tabs.length-1})[e.key]
 if(target===undefined)return
 e.preventDefault()
 const tab=tabs[(target+tabs.length)%tabs.length]
 showAboutTab(tab)
 tab.focus({preventScroll:true})
}
stackAbout.addEventListener('change',arrangeAbout)
arrangeAbout()
function splitDetails(){
 if(!modal.open||!$('article #name'))return
 const article=$('article'), text=article.firstElementChild, photo=text.nextElementSibling
 let heading=$('#projectTitle')
 if(!heading){heading=document.createElement('div');heading.id='projectTitle';article.before(heading)}
 heading.replaceChildren(text.querySelector('.meta'),text.querySelector('h2'))
 if(text.querySelector('.sample')){
   const jump=document.createElement('button')
   jump.className='jumpSample'
   jump.textContent=labels('Try example →','例を見る →')
   jump.onclick=()=>{
     const sample=$('#facts .sample')
     const pieces=[...$('#facts').children]
     position.details=pieces.indexOf(sample.closest('.piece'))
     layout()
     sample.querySelector('[aria-pressed=true]').focus({preventScroll:true})
   }
   heading.append(jump)
 }
 const parts=[]
 let piece
 for(const node of [...text.children]){
  if(node.tagName==='H3'||node.classList.contains('actions')||node.id==='jump'||!piece){
   if(node.classList.contains('actions')&&!node.children.length)continue
   piece=document.createElement('div');piece.className='piece'
   parts.push(piece)
  }
  piece.append(node)
 }
 const summary=document.createElement('div')
 summary.id='facts'
 summary.append(...parts)
 article.replaceChildren(summary)
 if(photo) article.append(photo)
}
function adaptDetail(){
 const art=$('article'),facts=$('#facts')
 if(!facts)return
 const visual=art.querySelector('.evidence,.keepsake')
 if(visual){
  if(innerWidth<760||innerHeight<470){
   if(visual.parentNode!==facts)facts.append(visual)
  }else if(visual.parentNode!==art){visual.hidden=false;art.append(visual)}
 }
}
function itemTitle(node){
 const label=node.querySelector('h4,strong,h3,a')||node
 return label.textContent.trim().slice(0,80)
}
function paginate(key,container,cols=1){
 const deck=decks[key],nodes=[...container.children].filter(n=>n.tagName!=='H3')
 if(!nodes.length)return
 const [prev,menu,next,status]=deck.children
 deck.hidden=false
 const gap=parseFloat(getComputedStyle(container).rowGap)||0
 const count=nodes.length
 const point=Math.min(position[key],count-1)
 // Measure each row in its final column size. A very tall record remains readable at large zoom.
 const measure=()=>{
  nodes.forEach(n=>n.hidden=false)
  const available=container.clientHeight - parseFloat(getComputedStyle(container).paddingBlockStart) - parseFloat(getComputedStyle(container).paddingBlockEnd)
  const heights=nodes.map(n=>Math.ceil(n.getBoundingClientRect().height))
  const groups=[]
  let used=0,row=[]
  for(let i=0;i<count;i+=cols){
   const size=Math.max(...heights.slice(i,i+cols))
   if(row.length && used+gap+size>available){groups.push(row);row=[];used=0}
   if(row.length)used+=gap
   used+=size
   for(let j=i;j<Math.min(i+cols,count);j++)row.push(j)
  }
  if(row.length)groups.push(row)
  return groups
 }
 deck.hidden=true
 let groups=measure()
 if(groups.length>1){deck.hidden=false;groups=measure()}
 const at=Math.max(0,groups.findIndex(g=>g.includes(point)))
 const visible=groups[at]
 nodes.forEach((n,i)=>n.hidden=!visible.includes(i))
 position[key]=point
 prev.textContent=labels('← Prev','← 前へ')
 next.textContent=labels('Next →','次へ →')
 const jump=labels('Jump to','選択')
 const title=key==='projects'?labels('Find project','作品を選ぶ'):key==='activities'?labels('Find activity','活動を選ぶ'):labels('Jump to','項目を選ぶ')
 const names=nodes.map(n=>n.id==='jump'?n.textContent:n.classList.contains('evidence')?labels('Photo','写真'):n.classList.contains('keepsake')?labels('Miniature','ミニチュア'):itemTitle(n))
 menu.replaceChildren(new Option(title,'',true,true),...names.map((s,i)=>new Option(s||jump,i)))
 menu.options[0].disabled=true
 menu.setAttribute('aria-label',title)
 const show=(p,focus=false)=>{
  position[key]=p
  paginate(key,container,cols)
  container.scrollTop=0
  if(focus&&nodes[p].matches('button,a'))nodes[p].focus({preventScroll:true})
  if(!reduced.matches)container.animate([{opacity:.46,transform:'translateX(6px)'},{opacity:1,transform:'none'}],{duration:190,easing:'ease-out'})
 }
 menu.onchange=()=>show(Number(menu.value),true)
 prev.onclick=()=>show(groups[(at+groups.length-1)%groups.length][0])
 next.onclick=()=>show(groups[(at+1)%groups.length][0])
 prev.disabled=next.disabled=groups.length<2
 status.textContent=visible.map(i=>names[i]).join(' · ')
}
function layout(){
 if(!current)return
 if(lastCategory!==category){position.projects=0;lastCategory=category}
 if(lastChapter!==chapter){position.activities=0;lastChapter=chapter}
 if(current.id==='projects')paginate('projects',$('#grid'),innerHeight<=530&&innerWidth>=480?2:innerWidth>=950?3:innerWidth>=751?2:1)
 if(current.id==='activities'){
  chapterMenu.setAttribute('aria-label',labels('Activity category','活動カテゴリー'))
  chapterMenu.replaceChildren(...chapters().map(([label,items],i)=>new Option(label+' ('+items.length+')',i,i===chapter,i===chapter)))
  paginate('activities',$('#log'))
 }
 if(modal.open){
  splitDetails();adaptDetail()
  if($('#facts'))paginate('details',$('#facts'))
 }
}
function relayout(){
 cancelAnimationFrame(scheduled)
 scheduled=requestAnimationFrame(layout)
}
function go(focus=true){
 const match=/^#projects\/(tako|aletheia)$/.exec(location.hash)
 const activity=/^#activities\/(research|hackathons|achievements|community|press)$/.exec(location.hash)
 if(activity){
   chapter=({research:0,hackathons:1,community:3,achievements:5,press:6})[activity[1]]
   position.activities=0
   renderActivities()
 }
 const outside=outsideRoute()
 changeAlbum(!!outside,false,outside?.[1])
 const next=outside?$('#photos'):activity?$('#activities'):match?$('#projects'):pages.find(s=>s.id===location.hash.slice(1))||hero
 if(!match&&modal.open&&current===next&&next.id==='projects')modal.close()
 if(current!==next){
  if(modal.open)modal.close()
  if(viewer.open)viewer.close()
  current=next
  for(const page of pages)page.hidden=page!==current
  for(const a of $$('header a')){
   if(a.hash==='#'+current.id)a.setAttribute('aria-current','page')
   else a.removeAttribute('aria-current')
  }
  if(focus&&!reduced.matches)current.animate([{opacity:.4,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:265,easing:'ease-out'})
 }
 layout()
 if(match){
   const id=work[ja].findIndex(p=>p.id===match[1])
   if(category!==0){category=0;list()}
   position.projects=records().findIndex(item=>item[0]===id)
   lastCategory=category
   layout()
   const button=document.querySelector('[data-id="'+id+'"]')
   if(!modal.open||selected!==id){
    position.details=0
    if(!modal.open)button.focus({preventScroll:true})
    openProject(id,button)
   }
   return
 }
 if(focus)current.focus({preventScroll:true})
}
window.addEventListener('hashchange',()=>go())
window.addEventListener('resize',relayout)
window.visualViewport?.addEventListener('resize',relayout)
document.fonts.ready.then(relayout)
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"]')
 if(link&&link.hash===location.hash)go()
 if(e.target.closest('button,select'))relayout()
})
document.addEventListener('keydown',e=>{
 if(viewer.open||e.defaultPrevented||e.target.matches('select,input,#lever'))return
 if(!['ArrowLeft','ArrowRight'].includes(e.key))return
 const dir=e.key==='ArrowLeft'?'prev':'next'
 const deck=decks[modal.open?'details':current.id]
 if(deck&&!deck.hidden){e.preventDefault();deck.querySelector('.'+dir).click()}
 else if(!modal.open&&current.id==='photos'){e.preventDefault();$('#'+dir+'Photo').click()}
})
const dialogUpdates=new MutationObserver(()=>{if(modal.open){splitDetails();layout()}})
dialogUpdates.observe(modal,{attributes:true,attributeFilter:['open']})
const textUpdates=new MutationObserver(()=>{if(modal.open&&$('article #name'))layout()})
textUpdates.observe($('article'),{childList:true})
modal.addEventListener('close',()=>{
 if(!modal.open&&/^#projects\/(tako|aletheia)$/.test(location.hash))history.replaceState(null,'','#projects')
 position.details=0;relayout()
})
go(!!location.hash)
