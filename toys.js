function makeToy(kind){
 const T=THREE,g=new T.Group(),c=0xb5682c,b=0x3b2421,p=0xf3a4c9,w=0xfff8e9,m=0xa379b4;
 function a(k,x,y,z,u,v=u,l=u,h=new T.SphereGeometry(1,22,14)){
  let o=new T.Mesh(h,new T.MeshStandardMaterial({color:k,roughness:.38}));
  o.position.set(x,y,z);o.scale.set(u,v,l);g.add(o);return o
 }
 function box(k,x,y,z,u,v,l){return a(k,x,y,z,u,v,l,new T.BoxGeometry(1,1,1))}
 if(kind==='dog'){
  a(c,0,-.04,0,.52,.18,.18);
  for(let i of [-1,1])for(let j of [-1,1])a(c,i*.32,-.222,j*.1,.088,.128,.075);
  a(c,-.411,.155,0,.215,.222,.203);
  a(c,-.605,.105,0,.16,.107,.132);
  a(b,-.747,.145,0,.055,.045,.077);
  for(let i of [-1,1]){
   a(0x844323,-.32,.098,i*.17,.119,.236,.056).rotation.z=.26;
   a(b,-.563,.207,i*.123,.029)
  }
  a(0xe58fb1,-.33,-.018,0,.068,.178,.185).rotation.z=.36;
  a(0xe8ad46,-.36,-.099,.178,.04);
  a(c,.531,.071,0,.038,.188,.04).rotation.z=-.68;
  g.rotation.y=.56
 }else if(kind==='house'){
  box(w,0,-.02,0,.8,.66,.62);
  a(m,0,.431,0,1,1,1,new T.ConeGeometry(.69,.31,4)).rotation.y=Math.PI/4;
  box(p,0,-.148,.32,.195,.404,.026);
  a(b,.06,-.16,.345,.021);
  for(let i of [-1,1])for(let j of [0,1]){
   box(0xdacff0,i*.251,j*.29-.137,.321,.175,.181,.028);
   box(w,i*.251,j*.29-.137,.34,.012,.18,.012)
  }
  box(0xd2986b,.232,-.27,.414,.185,.16,.17);
  box(w,.232,-.189,.414,.034,.005,.17)
 }else if(kind==='bento'){
  box(0x83588a,0,-.205,0,1.04,.29,.78);
  box(b,0,-.056,0,1,.024,.74);
  a(w,-.21,.027,0,.263,.175,.343);
  a(0xdf6154,-.21,.19,0,.072,.044,.072);
  for(let i of [-1,0,1]){
   a(m,.27,.064,i*.207,.177,.163,.135);
   a(0xffbd58,.18,.16,i*.207,.095,.08,.094)
  }
  g.rotation.x=.29;g.position.y=.09
 }else if(['battery','brush','route','scan','wafer','lens'].includes(kind)){
 const blue=0xb081c8,ice=0xfff1f9,s=0xddcbe4,f=0xfffcfa,n=0x72547d;
 function tube(k,x,y,z,r,h,t=r){
  return a(k,x,y,z,1,1,1,new T.CylinderGeometry(t,r,h,36))
 }
 function ring(k,x,y,z,r,d){
  return a(k,x,y,z,1,1,1,new T.TorusGeometry(r,d,12,48))
 }
 if(kind==='battery'){
  tube(blue,0,.042,0,.32,.69);
  for(let i of [-1,1])tube(s,0,.042+i*.351,0,.326,.08);
  tube(f,0,.464,0,.143,.07);
  box(n,0,.053,.309,.244,.482,.043);
  for(let i=0;i<4;i++)box(i===3?s:ice,0,i*.106-.112,.334,.182,.073,.021)
 }else if(kind==='brush'){
  tube(blue,0,.276,0,.079,.646,.058);
  a(s,0,.591,0,.063,.054,.063);
  tube(s,0,-.097,0,.128,.19,.092);
  for(let i of [-1,1])tube(f,0,-.1+i*.058,0,.129,.024);
  a(ice,0,-.256,0,.13,.16,.13);
  tube(n,0,-.414,0,.007,.245,.113);
  g.rotation.z=-.45;g.position.y=.147
 }else if(kind==='route'){
  box(ice,0,-.305,0,.97,.09,.71);
  for(let i of [-1,1])box(s,i*.266,-.249,0,.047,.023,.674).rotation.y=i*.37;
  ring(blue,0,.232,0,.224,.087);
  tube(blue,0,-.102,0,.012,.314,.187).scale.z=.66;
  a(f,0,.232,0,.113,.113,.09)
 }else if(kind==='scan'){
  for(let i=0;i<5;i++){
   let y=i*.145-.315;
   let v=box(ice,0,y,0,.797,.063,.65);
   v.material.transparent=true;v.material.opacity=.58;
   a(i===2?n:blue,0,y+.033,0,.267-i*.012,.021,.226);
   a(f,.077,y+.052,.036,.077,.011,.094)
  }
  g.rotation.y=-.36
 }else if(kind==='wafer'){
  let v=tube(s,0,.135,0,.476,.043);
  v.rotation.x=Math.PI/2;
  v.material=new T.MeshPhysicalMaterial({color:0xf6cfec,metalness:.45,roughness:.19,iridescence:1,iridescenceIOR:1.55,iridescenceThicknessRange:[140,640]});
  for(let i=-4;i<=4;i++){
   let d=i*.1,h=2*Math.sqrt(.217-d*d);
   box(ice,d,.135,.024,.008,h,.005);
   box(ice,0,.135+d,.024,h,.008,.005)
  }
  g.rotation.y=-.27
 }else{
  ring(s,-.126,.226,0,.316,.046);
  let v=a(ice,-.126,.226,0,.281,.281,.068);
  v.material.transparent=true;v.material.opacity=.58;
  a(f,-.244,.356,.06,.092,.022,.018).rotation.z=.55;
  tube(blue,.262,-.162,0,.077,.444,.064).rotation.z=.785;
  tube(s,.134,-.034,0,.076,.085).rotation.z=.785
 }
 }else{
  for(let i=0;i<8;i++){
   let t=i*Math.PI/4;
   a(p,.39*Math.sin(t),-.227,.39*Math.cos(t),.157,.123,.158)
  }
  a(p,0,.142,0,.455,.46,.433);
  for(let i of [-1,1]){
   a(b,i*.157,.157,.405,.04,.053,.026);
   a(w,i*.152,.177,.43,.011);
   a(0xf37189,i*.259,.077,.349,.06,.028,.023)
  }
  a(0xee6688,0,.059,.426,.093,.073,.046);
  a(b,0,.059,.461,.048,.033,.014)
 }
 return g
}
