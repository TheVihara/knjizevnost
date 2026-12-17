import * as T from './three.module.min.js'

// Blender assets share geometry and materials across cast members and chapters.
const sets = {
  2:'officer table cup roast youth cook cat pot maid',
  7:'soil gold heart',
  8:'fir father tina chapel guard baby cherry bell',
  9:'fir house nana father boy meta youth heart',
  11:'fir cherry sprig cross boy meta bare'
}
export async function theatre(el,id,signal){
  const models={}, materials=new Map(), shared=new Set()
  const paint=color=>{
    if(!materials.has(color)) materials.set(color,new T.MeshStandardMaterial({color,flatShading:true,roughness:.92}))
    return materials.get(color)
  }
  const names=(sets[id]+(id===7?'':' arm leg')).split(' ')
  const files=await Promise.all(names.map(async name=>{
    const r=await fetch('stage/'+name+'.json',{signal})
    if(!r.ok)throw Error(name)
    return r.json()
  }))
  if(signal.aborted)return
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
  const canvas=renderer.domElement
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.8))
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  const camera=new T.OrthographicCamera(-4.75,4.75,2.7,-2.7,.1,65)
  const scene=new T.Scene()
  const sun=new T.DirectionalLight(0xffebce,2.24)
  sun.position.set(-4,8,4)
  sun.castShadow=true
  Object.assign(sun.shadow.camera,{left:-7,right:7,bottom:-6,top:6,near:.1,far:23})
  sun.shadow.mapSize.set(1024,1024)
  sun.shadow.normalBias=.023
  sun.shadow.bias=-.00035
  const sky=new T.HemisphereLight(0xfff9f0,0xffd5bd,1.76)
  scene.add(sun,sky)
  names.forEach((name,i)=>{
    const group=models[name]=new T.Group()
    for(const [color,[vertices,indices]] of Object.entries(files[i])){
      const geo=new T.BufferGeometry()
      geo.setAttribute('position',new T.Float32BufferAttribute(vertices.map(x=>x/1000),3))
      geo.setIndex(indices)
      shared.add(geo)
      const mesh=new T.Mesh(geo,paint('#'+color))
      mesh.castShadow=mesh.receiveShadow=true
      group.add(mesh)
    }
  })
  let world,actions=[],frame,started,elapsed=0,paused=false,visible=false
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  const box=new T.BoxGeometry(), orb=new T.SphereGeometry(1,20,12)
  shared.add(box); shared.add(orb)
  function put(o,x,y,z,s=1,yaw=0,parent=world){
    o.position.set(x,y,z);o.scale.setScalar(s);o.rotation.y=yaw;parent.add(o);return o
  }
  function prop(n,...args){return put(models[n].clone(),...args)}
  function shape(geo,c,x,y,z,w,h,d){
    const o=put(new T.Mesh(geo,paint(c)),x,y,z)
    o.scale.set(w,h,d)
    o.receiveShadow=true
    return o
  }
  const block=(...args)=>shape(box,...args)
  const oval=(...args)=>shape(orb,...args)
  function type(str,x,y,z,size,color='#ffedbc'){
    const pad=document.createElement('canvas'),ctx=pad.getContext('2d')
    const font='bold 112px Georgia, serif'
    ctx.font=font
    pad.width=Math.ceil(ctx.measureText(str).width+44);pad.height=162
    ctx.font=font;ctx.fillStyle=color;ctx.fillText(str,22,116)
    const map=new T.CanvasTexture(pad)
    map.colorSpace=T.SRGBColorSpace
    const o=put(new T.Sprite(new T.SpriteMaterial({map,depthWrite:false})),x,y,z)
    o.scale.set(size*pad.width/162,size,1)
    return o
  }
  const move=fn=>actions.push(fn)
  const ramp=(t,a,b)=>{
    const k=T.MathUtils.clamp((t-a)/(b-a),0,1)
    return k*k*(3-2*k)
  }
  function actor(name,x,z,yaw=.4,s=1,from=x,bare=false){
    const root=put(new T.Group(),x,0,z,s,yaw)
    const body=prop(name,0,0,0,1,0,root)
    const arms=[],legs=[]
    for(const side of [-1,1]){
      const arm=prop('arm',side*.377,1.4,0,1,0,body)
      arm.rotation.z=side*.19
      arms.push(arm)
      legs.push(prop(bare?'bare':'leg',side*.173,.8,0,1,0,root))
    }
    move(t=>{
      const k=ramp(t,0,3.55)
      const stride=Math.sin(k*Math.PI*2*Math.max(1,Math.round(Math.abs(x-from)*1.12)))*(x===from?0:1)
      root.position.x=from+(x-from)*k
      body.position.y=.04*Math.abs(stride)+.013*Math.sin(3*t)
      for(let i=0;i<2;i++){
        legs[i].rotation.x=(i?1:-1)*stride*.55
        arms[i].rotation.x=(i?-1:1)*stride*.39-.12
      }
    })
    return {root,arms,body}
  }
  function outside(night=false){
    el.style.background=night?'linear-gradient(#364567,#d09179 77%)':'linear-gradient(#81c3ce,#ffe8b7 68%)'
    if(night){sun.color.setHex(0xfab189);sky.color.setHex(0xadc3ed)}
    oval(night?0xffebca:0xffe399,-2.93,2.07,-6,.62,.62,.62)
    for(let i=-3;i<=3;i++){
      oval(night?0x45566b:0x659387,i*2.35,.04,-6.8,2.6,1.08+.68*Math.cos(4*i+1),1.72)
      oval(night?0x284955:0x448372,i*2.1,-.67,-4.7,2.55,1.29+.48*Math.sin(i*2),1.4)
    }
    block(night?0x4b6860:0x98b65d,0,-.17,0,17,.32,7.7)
    for(const i of [-5,-4,-3,3,4,5])prop('fir',i,.01,-2.7+.23*Math.sin(i),.42+.18*Math.cos(3*i))
    for(let i=0;i<56;i++){
      const x=Math.sin(87*i)*4.84,z=-2+Math.cos(62*i)*4
      if(Math.abs(x)<3&&z<2)continue
      oval([0xffdb70,0xfff0ce,0x437951][i%3],x,0,z,.069,.085,.064)
    }
  }
  function room(dark){
    const wood=0x663827
    block(dark?0x684447:0xb17249,0,-.07,0,12,.14,9)
    for(let j=-3;j<=4;j++)block(wood,0,.001,j,11,.015,.025)
    block(dark?0x5b4748:0xe9b576,0,2.6,-2.8,12,5.2,.2)
    block(wood,0,.42,-2.66,11,.84,.12)
    block(0x995435,0,.88,-2.64,11,.11,.21)
    for(const x of [-4.33,0,4.33])block(wood,x,2.4,-2.58,.22,5,.25)
    for(const x of [-2.4,2.4]){
      block(wood,x,2.34,-2.58,1.91,2.23,.14)
      block(dark?0x424761:0xffdea1,x,2.34,-2.49,1.62,1.95,.07)
      block(wood,x,2.34,-2.43,.083,2,.07)
      block(wood,x,2.34,-2.43,1.66,.08,.07)
      block(wood,x,1.24,-2.33,2,.144,.49)
    }
    for(const x of [-3.75,3.75]){
      block(wood,x,3.82,-.7,.037,1.69,.037)
      oval(0xffdf77,x,3,-.7,.204,.297,.204)
      block(wood,x,3.27,-.7,.53,.095,.53)
    }
    if(dark)sky.color.setHex(0x9ca6c8)
  }
  function steam(x,y,z){
    for(let j=0;j<4;j++){
      const puff=oval(0xfff5df,x,y,z,.1,.1,.1)
      move(t=>{
        const f=(t*.45+j*.25)%1
        puff.position.set(x+.112*Math.sin(7*f+j),y+f*.9,z)
        puff.scale.setScalar(.084*Math.sin(f*Math.PI))
      })
    }
  }
  function dinner(key){
    room(key==='last')
    const officer=actor('officer',key==='refusal'?-2.3:-1.64,.06,.91,1.11,key==='quarrel'?.1:-2.76)
    if(key==='refusal'){
      block(0x7b4331,-.63,1.91,0,.18,3.82,3.16)
      block(0x59312c,-.63,3.85,0,.32,.19,3.26)
      const maid=actor('maid',.73,0,.88)
      actor('cook',2.93,0,-.93,1.05)
      move(t=>{maid.body.rotation.y=.27*Math.sin(8*t)*ramp(t,1,1.7);officer.body.rotation.x=.33*ramp(t,2,4)})
      return
    }
    prop('table',.56,0,.94,1.28)
    if(key==='stove'){
      prop('pot',.54,1.36,1,1.12);steam(.54,2.21,1)
      move(t=>officer.body.rotation.x=.35*ramp(t,2,4))
    }else if(key==='kitchen'){
      actor('cook',.16,-.21,0,1.13)
      prop('roast',.15,1.36,1.04)
      const cat=prop('cat',1,1.36,.74,1.04)
      move(t=>{
        const k=ramp(t,.1,3.9)
        cat.position.z=.42;cat.position.x=-.64+2.29*k;cat.position.y=1.36+.056*Math.abs(Math.sin(k*16))
        officer.root.rotation.y=.91-1.68*ramp(t,2.3,4.1)
      })
    }else{
      const glass=prop('cup',-.35,1.36,1)
      if(key!=='last'){prop('roast',.78,1.36,1);steam(.82,1.91,1)}
      if(key==='quarrel'){
        const young=actor('youth',2.64,.03,-.83,1.11)
        move(t=>{
          young.arms[0].rotation.x=-1.52+.37*Math.sin(t*7)
          officer.root.rotation.y=.91-2.17*ramp(t,.4,1.63)
          officer.root.position.x=-1.58-1.63*ramp(t,1.6,3.55)
        })
      }
      if(key==='last')move(t=>{
        glass.rotation.z=-1.57*ramp(t,2.25,2.89)
        glass.position.y=1.36+.195*ramp(t,2.25,2.89)
        officer.body.rotation.x=.66*ramp(t,1.5,4)
      })
    }
  }
  function kons(key){
    el.style.background='linear-gradient(145deg,#283f44,#14262e)'
    block(0x385250,0,-.13,0,12,.26,7)
    for(let i=-6;i<=6;i++){
      block(0x54716a,i,.002,0,.014,.006,7)
      block(0x54716a,0,.002,i,12,.006,.014)
    }
    const a=0xffd273
    if(key==='trade'||key==='soul'){
      const left=prop(key==='trade'?'soil':'heart',-2,.01,0,1.61)
      const right=prop('gold',2,.01,0,1.42,-.45)
      const first=type(key==='trade'?'gnoj':'duša',-2,2.64,0,1.05)
      const second=type('zlato',2,2.64,0,1.05,'#ffc549')
      type(key==='trade'?'=':'>',0,2.64,0,1.28)
      move(t=>{
        const k=ramp(t,.55,3.59)
        if(key==='trade'){
          left.position.x=first.position.x=-2+4*k
          right.position.x=second.position.x=2-4*k
          left.position.z=1.5*Math.sin(Math.PI*k);right.position.z=-left.position.z
          first.position.y=2.64+.94*Math.sin(Math.PI*k);second.position.y=2.64-.94*Math.sin(Math.PI*k)
        }else{
          left.scale.setScalar(1.32+.67*k+.07*Math.sin(t*5))
          right.scale.setScalar(1.58-k)
        }
      })
    }else if(key==='zero'){
      type('Oboje = 0',0,3.14,0,.86)
      const zero=type('0',-2,1.63,0,2.22),infinity=type('∞',2,1.63,0,2.61,'#ffc549')
      type('=',0,1.63,0,1.84)
      move(t=>{
        const k=ramp(t,1,3.45)
        zero.position.x=-2+4*k;infinity.position.x=2-4*k
        zero.position.y=1.63+1.22*Math.sin(Math.PI*k)
        infinity.position.y=1.63-1.22*Math.sin(Math.PI*k)
      })
    }else if(key==='letters'){
      type('A B',-2.5,2.99,0,1.39)
      type('1, 2, 3',2.4,2.99,0,1.35,'#ffc549')
      type('<',-.1,2.85,0,1.31)
      const bar=block(a,0,1.02,0,7,.089,.2)
      const art=type('umetnost',-2.5,1.6,0,.68)
      const cash=type('denar',2.5,1.6,0,.68,'#ffc549')
      move(t=>{
        const k=ramp(t,.43,3.51)
        bar.rotation.z=-k*.22;art.position.y=1.6+k*.55;cash.position.y=1.6-k*.55
      })
    }else{
      const l=type('I;',-1,2.14,0,2.65),r=type('A.',1,2.14,0,2.65,'#ffc549')
      for(let i=0;i<15;i++){
        const line=block(a,(i-7)*.38,.49,0,.11,.38,.1)
        move(t=>line.scale.y=.16+.64*Math.abs(Math.sin(i*2+t*6)))
      }
      move(t=>{l.position.y=2.14+.32*Math.sin(4*t);r.position.y=4.28-l.position.y})
    }
  }
  function tina(key){
    outside(['road','sleep','birth'].includes(key))
    block(0xcd9e71,0,0,.27,12,.022,1.77)
    if(key!=='birth')prop('chapel',2.84,0,-1.7,.79,-.32)
    const girl=actor('tina',key==='sleep'?1.87:-1.11,.49,.95,1.11,-3.87)
    if(key==='road')actor('father',1.03,.7,1.26,1.09,-.9)
    if(key==='bells'){
      const bell=prop('bell',1.28,3.73,.54,1.37)
      move(t=>{bell.rotation.z=.67*Math.sin(t*5);girl.body.rotation.x=.44*ramp(t,1.7,4)})
    }
    if(key==='sentry'){
      const guard=actor('guard',.96,.4,-.79,1.18)
      const pole=block(0x663c28,.82,1.57,1.16,.1,2.77,.1)
      move(t=>{
        guard.arms[0].rotation.x=-1.37*ramp(t,1,2.76)
        pole.rotation.z=1.46*ramp(t,1,2.76)
        girl.root.rotation.y=.95-2.2*ramp(t,3,4.8)
      })
    }
    if(key==='sleep')move(t=>girl.body.rotation.x=.39*ramp(t,2.54,4))
    if(key==='birth'){
      prop('cherry',-3,0,-1,.87)
      prop('chapel',3.24,0,-2.8,.47)
      const baby=prop('baby',1.04,.02,1.24,1.19,.33)
      move(t=>{
        girl.root.position.x=-.65
        girl.root.rotation.z=1.42*ramp(t,.57,3.2)
        girl.root.position.y=.4*ramp(t,.57,3.2)
        baby.scale.setScalar(1.36*ramp(t,1.21,3.4))
      })
    }
  }
  function farm(key){
    outside(key==='lake'||key==='nana')
    if(key==='lake'){
      block(0x367988,0,.003,1.54,12,.02,5)
      for(let j=1;j<=6;j++){
        const ring=put(new T.Mesh(new T.TorusGeometry(1,.018,6,56),paint(0x83ccd2)),0,.047,1)
        ring.rotation.x=Math.PI/2
        move(t=>ring.scale.setScalar(((t*.74+j*.67)%4)+.04))
      }
      const man=actor('boy',0,0,.31)
      move(t=>man.root.position.y=-3.13*ramp(t,.39,3.78))
      // Hide the submerged part below the surface.
      return
    }
    if(key!=='children')prop('house',2.48,0,-1.84,.94,-.49)
    if(key==='frame'||key==='nana'){
      const woman=actor('nana',1.42,.76,-.85,1.01)
      actor('boy',-1,.24,1,1.04,-3.13)
      actor('youth',-2.53,.61,1,.97,-4.6)
      move(t=>woman.arms[0].rotation.x=-.36-.89*ramp(t,1,3.6))
    }else if(key==='children'){
      for(let i=0;i<9;i++){
        const x=(i%5)*1.59-(i<5?3.18:2.38)
        const child=actor(i%2?'meta':'boy',x,i<5?-.4:1.55,-x*.1)
        const tree=prop('fir',x,0,i<5?-1.74:-2.42,1)
        move(t=>{
          child.root.scale.setScalar((i<5?.78:.54)*ramp(t,i*.26,i*.26+1.15))
          tree.scale.setScalar((.97+.21*Math.cos(i))*ramp(t,i*.26,i*.26+1.7))
        })
      }
    }else{
      if(['ban','army','return'].includes(key)){
        const father=actor('father',1.47,.36,-.87,1.16)
        move(t=>father.arms[0].rotation.x=-1.45*ramp(t,.12,1.65))
      }
      if(key==='army'){
        const boy=actor('boy',-3.09,.57,-1.31,1.12,-.28)
        move(t=>boy.body.rotation.x=.19)
      }else if(key==='love'){
        actor('meta',-.9,.53,.86,1,-3.62)
        actor('boy',.92,.36,-.86,1.07,2.6)
        const heart=prop('heart',0,2.9,.45)
        move(t=>heart.scale.setScalar(.73*ramp(t,1.67,3.82)))
      }else if(key==='ban'){
        actor('meta',-3.07,.58,-1.22,1,-.61)
        actor('boy',.16,-.27,-.61,1.07)
      }else{
        actor('meta',-.79,.34,.93,1,-3.7)
        type('50',.37,3.21,0,1.15,'#722926')
      }
    }
  }
  function cherry(key){
    outside(key==='graves')
    prop('cherry',-3.22,.01,-.83,1.04)
    if(key==='walk'){
      prop('cherry',3.47,0,-2,.94)
      const boy=actor('boy',-.63,.53,.66,1.09,-3.67,true)
      const girl=actor('meta',.63,.54,-.66,1.06,3.81,true)
      move(t=>{
        const k=ramp(t,2.46,4.2)
        girl.arms[0].rotation.x=boy.arms[1].rotation.x=-1.24*k
      })
    }else{
      for(let i=0;i<3;i++)prop('cross',.48+i*1.35,0,1-i*.84,1.1,.19)
      const branch=prop('sprig',-.33,1.33,1.5,1.14)
      if(key==='gift'){
        const girl=actor('meta',-.84,.99,.97,1.06,-3.42,true)
        move(t=>{
          const k=ramp(t,2.75,4.81)
          girl.body.rotation.x=.54*k
          girl.arms[1].rotation.x=-1.28+k*.79
          branch.position.set(girl.root.position.x+.44+.37*k,1.35-1.21*k,1.56)
          branch.rotation.x=-1.25*k
        })
      }else{
        branch.scale.setScalar(2.14);branch.position.set(-3.1,.68,1.67)
        for(let i=0;i<3;i++){
          const bird=put(new T.Group(),0,0,0)
          for(const j of [-1,1]){
            const wing=put(new T.Mesh(box,paint(0xfff8eb)),.21*j,0,0,1,0,bird)
            wing.scale.set(.49,.057,.14)
            move(t=>wing.rotation.z=j*(.34+.42*Math.sin(t*5+i)))
          }
          move(t=>bird.position.set(-2.87+.73*t+i*1.11,3.06+.34*Math.cos(i*4+t),-.9))
        }
      }
    }
    for(let i=0;i<32;i++){
      const p=oval(0xfff0ec,0,0,0,.074,.025,.048)
      move(t=>p.position.set(-4.36+(i*3.59%7)+.39*t+.24*Math.cos(i+t*2),4.4-((t*.85+i*.71)%4.4),i%4-1))
    }
  }
  function disposeWorld(){
    if(!world)return
    scene.remove(world)
    world.traverse(o=>{
      if(o.isSprite){o.material.map.dispose();o.material.dispose()}
      else if(o.geometry&&!shared.has(o.geometry))o.geometry.dispose()
    })
  }
  function render(){
    const t=reduce.matches?4.9:elapsed
    for(const fn of actions)fn(t)
    camera.position.set(.56*(1-ramp(t,0,5)),5.64,16)
    camera.lookAt(0,1.62,0)
    renderer.render(scene,camera)
  }
  function tick(now){
    elapsed=Math.min(5.2,(now-started)/1000)
    render()
    if(elapsed<5.2)frame=requestAnimationFrame(tick)
  }
  function sync(){
    cancelAnimationFrame(frame)
    if(visible&&!paused&&!reduce.matches&&elapsed<5.2){
      started=performance.now()-elapsed*1000
      frame=requestAnimationFrame(tick)
    }
  }
  const resize=new ResizeObserver(()=>{
    if(!el.clientWidth||!el.clientHeight)return
    const h=4.75*el.clientHeight/el.clientWidth
    camera.top=h;camera.bottom=-h;camera.updateProjectionMatrix()
    renderer.setSize(el.clientWidth,el.clientHeight)
    render()
  })
  const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()})
  signal.addEventListener('abort',()=>{
    cancelAnimationFrame(frame)
    observer.disconnect();resize.disconnect()
    disposeWorld()
    for(const g of shared)g.dispose()
    for(const m of materials.values())m.dispose()
    sun.shadow.dispose();renderer.dispose();renderer.forceContextLoss()
  },{once:true})
  el.replaceChildren(canvas)
  resize.observe(el);observer.observe(el)
  return {
    show(key){
      disposeWorld()
      actions=[];world=new T.Group();scene.add(world)
      sun.color.setHex(0xffebce);sky.color.setHex(0xfff9f0)
      ;({2:dinner,7:kons,8:tina,9:farm,11:cherry})[id](key)
      elapsed=0;paused=false
      render();sync()
    },
    pause(flag){paused=flag;sync()}
  }
}
