// Procedural capsule dispenser. Render only on demand, including during a draw.
function createMachine(canvas) {
 const T=THREE, scene=new T.Scene(), cam=new T.OrthographicCamera(-3.102,3.102,3.568,-3.568,.01,60)
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true})
 renderer.setSize(960,1104,false)
 renderer.shadowMap.enabled=true; renderer.shadowMap.type=T.PCFSoftShadowMap
 cam.position.set(2.08,2.55,19);cam.lookAt(.028,0,0)
 const group=new T.Group();scene.add(group)
 const light=new T.DirectionalLight(0xfff4fa,1.76)
 light.position.set(-3,7,5);light.castShadow=true;light.shadow.mapSize.set(1024,1024)
 light.shadow.bias=-.00045;light.shadow.normalBias=.014
 scene.add(light,new T.HemisphereLight(0xfff5fb,0xe6deff,.956))
 // Window softboxes, reflected in the plastic and glass.
 const studio=new T.Scene()
 studio.background=new T.Color(0xa998b4)
 for(const [x,y,z,w,h,brightness] of [[-5,4,4,3,6,3.2],[4,2,4,1.6,5,2],[-1,7,-3,8,3,3.4],[1,-4,3,6,2,.12],[0,0,6,2,8,.1]]){
  const wall=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(brightness,brightness,brightness),side:T.DoubleSide}))
  wall.position.set(x,y,z);wall.lookAt(0,0,0);studio.add(wall)
 }
 const gen=new T.PMREMGenerator(renderer)
 scene.environment=gen.fromScene(studio,.025).texture
 gen.dispose()
 const material=(color,roughness=.31,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness,envMapIntensity:.8})
 const white=material(0xe4edfc),metal=material(0xf3d8ea,.25,.66),red=material(0xc878af,.14,.29),dark=material(0x554563),edge=material(0xba98bd),black=material(0x483654)
 const glass=new T.MeshPhysicalMaterial({color:0xdfedff,transparent:true,opacity:.042,roughness:.08,clearcoat:1,depthWrite:false,envMapIntensity:.8})
 const put=(geo,mat,x,y,z,parent=group)=>{
  const o=new T.Mesh(geo,mat);parent.add(o);o.position.set(x,y,z)
  o.receiveShadow=o.castShadow=!mat.transparent;return o
 }
 function panel(x,y,z,w,h,d,r,mat,parent=group,bevel=.035){
  const s=new T.Shape(),a=w/2-bevel,b=h/2-bevel
  r=Math.min(a,b,r)
  s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r)
  s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r)
  s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b)
  let geo=new T.ExtrudeGeometry(s,{depth:d,bevelThickness:bevel,bevelSize:bevel,bevelSegments:5,curveSegments:10})
  geo.center();return put(geo,mat,x,y,z,parent)
 }
 function disc(x,y,z,r,d,mat,parent=group){
  const o=put(new T.CylinderGeometry(r,r,d,64),mat,x,y,z,parent);o.rotation.x=Math.PI/2;return o
 }
 function ring(x,y,z,r,t,mat,parent=group){return put(new T.TorusGeometry(r,t,12,72),mat,x,y,z,parent)}
 function label(x,y,z,w,h,text,bg,fg,sz=75){
  const c=document.createElement('canvas');c.width=512;c.height=Math.round(h/w*512)
  const ctx=c.getContext('2d')
  ctx.fillStyle=bg;ctx.fillRect(0,0,512,c.height);ctx.fillStyle=fg
  ctx.font='bold '+sz+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.fillText(text,256,c.height*.52)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  put(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}),x,y,z).castShadow=false
 }
 // Curved pearl case and chrome trim.
 const blue=material(0xaa7adc,.14,.38)
 const chrome=material(0xf6edff,.105,.92)
 const pearl=new T.MeshPhysicalMaterial({color:0xf7dfec,metalness:.24,clearcoat:1,roughness:.2,envMapIntensity:.74})
 const led=new T.MeshBasicMaterial({color:0xffdef5})
 const pivot=new T.Group()
 scene.add(pivot);pivot.add(group)
 function lathe(points,mat){
   const path=new T.SplineCurve(points.map(([r,h])=>new T.Vector2(r,h)))
   return put(new T.LatheGeometry(path.getPoints(72),112),mat,0,0,0)
 }
 const line=(r,y,t,mat)=>{const b=ring(0,y,0,r,t,mat);b.rotation.x=Math.PI/2;return b}
 lathe([[0,-3.07],[1.65,-3.07],[1.85,-3.04],[1.93,-2.98],[1.94,-2.77],[1.91,-2.35],[1.84,-1.5],[1.72,-.68],[1.62,-.22],[1.57,-.13],[0,-.13]],pearl)
 line(1.86,-3,.099,chrome)
 line(1.925,-2.916,.036,blue)
 line(1.934,-2.865,.021,led)
 line(1.93,-2.804,.02,chrome)
 line(1.693,-.17,.10,chrome)
 line(1.721,-.093,.047,blue)
 line(1.726,-.04,.017,led)
 line(1.665,-.345,.02,chrome)
 lathe([[0,2.758],[1.45,2.758],[1.687,2.795],[1.74,2.876],[1.658,2.976],[1.303,3.129],[.72,3.236],[0,3.27]],pearl)
 line(1.691,2.81,.036,blue)
 line(1.685,2.774,.026,chrome)
 line(1.656,2.736,.019,led)
 // Recessed port, metallic coin slot and blue wing dial.
 panel(0,-2.274,1.764,1.97,.884,.285,.291,chrome)
 panel(0,-2.274,1.93,1.828,.779,.084,.255,black)
 panel(0,-2.287,1.982,1.699,.67,.053,.225,material(0x4b3559,.145,.51))
 panel(0,-2.551,2.04,1.428,.047,.05,.022,led,group,.012)
 label(0,-2.28,2.053,.576,.161,'P U S H','#493455','#fbeaff',78)
 const slot=new T.Group();group.add(slot);slot.position.set(1.115,-1.115,1.384);slot.rotation.y=.677;slot.rotation.x=-.154
 panel(0,0,0,.405,.993,.097,.185,chrome,slot)
 panel(0,.083,.098,.112,.53,.018,.053,black,slot,.008)
 disc(0,-.313,.102,.087,.086,metal,slot)
 const handle=new T.Group();group.add(handle);handle.position.set(0,-1.078,1.958)
 disc(0,-1.078,1.714,.705,.276,chrome)
 ring(0,-1.078,1.85,.696,.035,chrome)
 ring(0,-1.078,1.865,.637,.025,led)
 ring(0,-1.078,1.86,.594,.023,dark)
 disc(0,0,0,.55,.185,blue,handle)
 ring(0,0,.085,.503,.062,blue,handle)
 panel(0,0,.196,1.073,.355,.158,.143,blue,handle,.084)
 panel(0,0,.36,.789,.027,.01,.01,led,handle,.006)
 disc(0,0,.363,.1,.037,chrome,handle)
 for(let i=0;i<6;i++){
  let alpha=.4+i*1.92/5
  const tick=put(new T.TorusGeometry(.749,.014,8,14,.284),i===0?blue:metal,0,-1.078,1.739)
  tick.rotation.z=alpha
 }
 // Clear moulded acrylic, silhouette reflection and two softbox reflections.
 function acrylic(strength){
  return new T.ShaderMaterial({transparent:true,depthWrite:false,
   uniforms:{intensity:{value:strength}},
   vertexShader:"varying vec3 n;void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
   fragmentShader:`varying vec3 n;uniform float intensity;
    void main(){
     vec3 N=normalize(n);
     float f=pow(1.-abs(N.z),2.5);
     vec2 p=N.xy;
     float tilt=p.x-.31*p.y;
     float band=1.-smoothstep(.08,.096,abs(tilt+.74));
     band+=.7*(1.-smoothstep(.012,.02,abs(tilt+.618)));
     band*=smoothstep(.04,.08,p.y)*(1.-smoothstep(.41,.52,p.y));
     float side=smoothstep(.938,.99,dot(N,normalize(vec3(.82,.35,.43))));
     float shine=smoothstep(.979,.993,dot(N,normalize(vec3(-.41,.61,.57))));
     float rim=smoothstep(.912,.963,length(p))*(1.-smoothstep(.964,.98,length(p)));
     vec3 col=mix(mix(vec3(1.,.75,.87),vec3(.83,.72,1.),.5+.46*N.x),vec3(1.),min(1.,band+side+shine+rim+f));
     gl_FragColor=vec4(col,min(.96,.064+.74*f+.48*rim+intensity*(.54*band+.48*side+.33*shine)));
    }`})
 }
 const globe=put(new T.SphereGeometry(2.185,96,64,0,Math.PI*2,.833,1.489),acrylic(.63),0,1.42,0)
 globe.renderOrder=6
 const colors=[0xffbfd8,0xc9a8ef,0xef91bb,0xffeafa,0xd3b3ed]
 const clear=acrylic(.94)
 const kinds=['route','octopus','house','battery','brush','lens','scan','bento','wafer']
 function ball(x,y,z,r,color,kind,tilt=0,closed=true){
  const b=new T.Group();group.add(b);b.position.set(x,y,z);b.scale.setScalar(r);b.rotation.z=tilt
  const mat=new T.MeshPhysicalMaterial({color,metalness:.16,roughness:.22,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:.85})
  put(new T.SphereGeometry(1,40,22,0,Math.PI*2,Math.PI/2,Math.PI/2),mat,0,0,0,b)
  ring(0,0,0,.984,.028,mat,b).rotation.x=Math.PI/2
  const lid=new T.Group();b.add(lid);b.userData.lid=lid
  if(closed){
   const cap=put(new T.SphereGeometry(.99,40,22,0,Math.PI*2,0,Math.PI/2),clear,0,0,0,lid)
   cap.renderOrder=2
   ring(0,.048,0,.989,.018,metal,lid).rotation.x=Math.PI/2
  }
  if(kind){
   const fig=makeToy(kind);fig.position.y+=closed?.127:.341;fig.scale.setScalar(1.2)
   fig.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});b.add(fig);b.userData.figure=fig
  }else put(new T.SphereGeometry(.90,24,12),material(0xf2e2ff),0,0,0,b)
  return b
 }
 // Front and rear layers are arranged on distinct arcs inside the sphere.
 const balls=[]
 function fill(x,y,z,r,c,id,tilt){
   const b=ball(x,y,z,r,colors[c],kinds[id],tilt)
   b.userData.y=y;b.userData.tilt=tilt;balls.push(b)
 }
 for(let i=0;i<3;i++)fill((i-1)*1.069,.405,.96-Math.abs(i-1)*.36,.536,[3,2,0][i],[6,3,0][i],[-.22,.27,-.28][i])
 fill(-1.183,1.46,.881,.634,1,2,.16)
 fill(0,1.54,1.415,.661,3,1,-.07)
 fill(1.183,1.45,.88,.632,2,7,-.195)
 fill(-.727,2.432,.572,.492,2,5,-.28)
 fill(.367,2.433,.745,.513,0,4,.21)
 fill(1.199,2.285,-.11,.49,3,8,.45)
 for(let i=0;i<5;i++)fill((i-2)*.713,.905+(i%2)*.745,-.526,.56,i,-1,i*.72)
 fill(-.27,2.286,-.532,.58,0,-1,.36);fill(-1.328,2.063,-.3,.484,4,-1,-.48)
 const dog=ball(2.02,-2.546,1.222,.553,0xdfa4ca,'dog',0,false)
 const prizes=kinds.map((k,i)=>{const cap=ball(0,0,0,.4,colors[i%5],k);scene.add(cap);cap.visible=false;return cap})
 const render=()=>renderer.render(scene,cam)
 const smooth=x=>{x=Math.min(1,Math.max(x,0));return x*x*(3-2*x)}
 function pose(p=0,id=1,yaw=0,pitch=0){
   const spin=smooth(p/.53),zoom=smooth((p-.49)/.31),split=smooth((p-.75)/.22)
   handle.rotation.z=-2*Math.PI*spin
   pivot.rotation.y=yaw+.065*Math.sin(p*Math.PI*2)
   pivot.rotation.x=pitch
   group.scale.setScalar(1-.38*zoom)
   group.position.y=.07*zoom
   dog.userData.figure.rotation.y=.56+.36*Math.sin(spin*Math.PI*3)
   balls.forEach((b,i)=>{
    const a=Math.sin(spin*Math.PI),phase=i*2.2+spin*10
    b.rotation.x=.48*Math.sin(phase)*a;b.rotation.z=b.userData.tilt+a*Math.cos(phase)*.47
    b.position.y=b.userData.y+.128*Math.abs(Math.sin(phase))*a
   })
   prizes.forEach((prize,i)=>{
    prize.visible=i===id&&p>.423
    if(!prize.visible)return
    const f=smooth((p-.423)/.155)
    prize.position.set(.285+.41*Math.sin(f*Math.PI),-1.855-.49*f+2.376*zoom-.53*split,2.6+1.65*zoom)
    prize.scale.setScalar(.006+.432*f+1.039*zoom)
    prize.rotation.z=-Math.PI*2*zoom
    prize.userData.lid.position.set(1.015*split,1.34*split,-.24*split);prize.userData.lid.scale.setScalar(1-.17*split)
    prize.userData.lid.rotation.z=-1.05*split
    prize.userData.figure.position.y=.13+.59*split
    prize.userData.figure.rotation.y=split*Math.PI*2
   })
   render()
 }
 pose()
 return pose
}
