import * as T from './three.module.min.js'
export async function show(el,id,signal){
 let renderer
 try{
  const data=await fetch('models/'+id+'.json',{signal}).then(r=>r.json())
  if(signal.aborted)return
  renderer=new T.WebGLRenderer({alpha:true,antialias:true})
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-3,3,2,-2,.1,50),book=new T.Group()
  scene.add(book,new T.HemisphereLight(0xfff9ea,0xffdbcd,1.66))
  const sun=new T.DirectionalLight(0xfff5dd,2.38)
  sun.position.set(-4,7,3)
  scene.add(sun)
  for(const [color,[vertices,indices]] of Object.entries(data)){
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(vertices.map(x=>x/1000),3))
    geometry.setIndex(indices)
    const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({color:'#'+color,flatShading:true,roughness:.83}))
    book.add(mesh)
  }
  const canvas=renderer.domElement
  renderer.setPixelRatio(Math.min(2,window.devicePixelRatio))
  el.replaceChildren(canvas)
  const marker=document.createElement('i')
  marker.className='spot';el.append(marker)
  let yaw=-.38,angle=.41,start=null,point
  el.addEventListener('spot',e=>{
    point=e.detail
    yaw=point?point[5]:-.38
    angle=point?point[6]:.41
    render()
  })
  function render(){
    book.rotation.y=yaw
    camera.position.set(0,.84+10*Math.sin(angle),10*Math.cos(angle))
    camera.lookAt(0,.84,0)
    renderer.render(scene,camera)
    marker.hidden=!point
    if(point){
      const pos=book.localToWorld(new T.Vector3(point[2],point[4],-point[3])).project(camera)
      marker.style.left=50*(1+pos.x)+'%';marker.style.top=50*(1-pos.y)+'%'
    }
  }
  const resize=new ResizeObserver(()=>{
    const w=el.clientWidth,h=el.clientHeight
    if(!w||!h)return
    const a=w/h,scale=Math.max(2.42,2.93/a)
    Object.assign(camera,{top:scale,bottom:-scale,left:-scale*a,right:scale*a})
    camera.updateProjectionMatrix()
    renderer.setSize(w,h)
    render()
  })
  resize.observe(el)
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY,yaw,angle]}
  canvas.onpointermove=e=>{if(start){yaw=start[2]+(e.clientX-start[0])*.012;angle=Math.max(.06,Math.min(1.34,start[3]+(e.clientY-start[1])*.009));render()}}
  canvas.onlostpointercapture=()=>start=null
  el.parentNode.querySelectorAll('[data-rotate]').forEach(btn=>btn.onclick=()=>{yaw+=Number(btn.dataset.rotate);render()})
  signal.addEventListener('abort',()=>{
   resize.disconnect()
   for(const x of book.children){x.geometry.dispose();x.material.dispose()}
   renderer.dispose();renderer.forceContextLoss()
  },{once:true})
 }catch(e){
  if(!signal.aborted){el.nextElementSibling.hidden=true;el.lastElementChild.textContent='Ilustracija • 3D-prikaz potrebuje WebGL 2.'}
 }
}
