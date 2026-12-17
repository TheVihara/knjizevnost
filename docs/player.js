import {stories} from './stories.js'
import {guides} from './guides.js'
import {castKeys,fullStory,explain} from './learn.js'

const path={
  play:'M7 4v16l13-8Z',pause:'M8 5v14M16 5v14',
  prev:'M20 12H4m7-7-7 7 7 7',next:'M4 12h16m-7-7 7 7-7 7',
  repeat:'M3 11a9 9 0 1 1 2 7M3 4v7h7',more:'M6 9l6 6 6-6'
}
const icon=k=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="${k==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path[k]}"/></svg>`
const poster=key=>'posters/'+key+'.jpg'

function diagram(id){
  if(id===2)return `<div class="triangle">
    <svg viewBox="0 0 320 114" aria-hidden="true"><path fill="#f2e7d5" d="M22 104L160 14 298 104Z"/><path fill="none" stroke="#ad5232" stroke-width="2" d="M22 104L160 14 298 104"/>${[22,91,160,229,298].map(x=>`<circle cx="${x}" cy="${14+Math.abs(x-160)*90/138}" r="5" fill="#ad5232"/>`).join('')}</svg>
    ${['Zasnova','Zaplet','Vrh','Razplet','Konec'].map((t,j)=>`<button data-jump="${[0,1,2,3,5][j]}">${t}</button>`).join('')}</div>`
  if(id===9)return '<div class="frameMap"><button data-jump="0">Okvir · Obiskovalca in starka</button><button data-jump="1">Vložena zgodba<br>Meta in Ožbej → 9 otrok</button><button data-jump="7">Okvir · Razkritje imena</button></div>'
  if(id===11)return '<div class="contrast"><button data-jump="1">Beli cvetovi<span>ljubezen in življenje</span></button><button data-jump="1">Temni grobovi<span>trpljenje in smrt</span></button></div>'
  if(id===7)return '<div class="contrast"><button data-jump="0">gnoj → zlato<span>dragocen pridelek</span></button><button data-jump="0">zlato → gnoj<span>pohlep</span></button></div>'
  return '<div class="journey">'+['Pot','Zvon','Stražar','Cerkev','Porod'].map((t,i)=>`<button data-jump="${i}">${t}</button>`).join(' → ')+'</div>'
}

export function discussion(id){
  return `<div class="discussion"><div class="label">Aktualizacija · Poskusi odgovoriti sam</div>${stories[id].ask.map(([q,a])=>`<details><summary>${q} ${icon('more')}</summary><p>${a}</p></details>`).join('')}</div>`
}

export function storyboard(w){
  const {frames,map}=stories[w.id]
  return `<section class="story" tabindex="-1" aria-label="Animirana obnova">
    <div class="projection">
      <div class="screen" role="img"></div>
      <div class="caption" aria-live="polite" aria-atomic="true"></div>
      <div class="transport">
        <button data-auto></button>
        <button data-replay aria-label="Ponovi prizor" title="Ponovi prizor">${icon('repeat')}</button>
        <button data-prev aria-label="Prejšnji prizor">${icon('prev')}</button>
        <button data-next aria-label="Naslednji prizor">${icon('next')}</button>
      </div>
    </div>
    <div class="strip" aria-label="Izberi prizor">${frames.map(([key,title],i)=>`<button data-frame="${i}" aria-label="${i+1}. ${title}"><img alt="" src="${poster(key)}"><span>${i+1}</span><b>${title}</b></button>`).join('')}</div>
    <details class="transcript"><summary>Vsi prizori v slikah ${icon('more')}</summary>${fullStory(w)}</details>
    <details class="sequence"><summary>Sestavi ${w.poem?'pesem':'zgodbo'} po slikah ${icon('more')}</summary><p role="status"></p><div class="puzzle"></div></details>
    <section class="study"><div class="label">Po zapiskih</div><h2>${({2:'Dramski trikotnik',7:'Kako se spremeni vrednost?',8:'Tinina pot',9:'Zgodba v zgodbi',11:'Barvni kontrast'})[w.id]}</h2>${diagram(w.id)}
      <div class="studyGrid">${map.map(([title,text])=>`<div><h3>${title}</h3>${text}</div>`).join('')}</div>
    </section>
    ${discussion(w.id)}
  </section>`
}

function puzzle(el,frames){
  let order,pos
  const grid=el.querySelector('.puzzle'),msg=el.querySelector('p')
  function reset(){
    pos=0
    order=frames.map((_,i)=>i)
    for(let i=order.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1))
      ;[order[j],order[i]]=[order[i],order[j]]
    }
    if(order.every((x,i)=>x===i))order.reverse()
    grid.innerHTML=order.map(i=>`<button data-pick="${i}"><img src="${poster(frames[i][0])}" alt="">${frames[i][1]}</button>`).join('')
    msg.textContent='Izberi slike od prve do zadnje. Kaj se zgodi najprej?'
  }
  grid.onclick=e=>{
    const button=e.target.closest('button')
    if(!button)return
    if(!button.hasAttribute('data-pick'))return reset()
    if(+button.dataset.pick!==pos){
      msg.textContent='Poskusi znova. Namig za '+(pos+1)+'. sliko · '+frames[pos][3]
      return
    }
    button.disabled=true
    button.insertAdjacentHTML('beforeend','<b>✓ '+(++pos)+'</b>')
    msg.textContent=pos+' / '+frames.length+' · '+(pos===frames.length?'Odlično! Zdaj poskusi vsebino povedati na glas.':'Kaj sledi?')
    if(pos===frames.length)grid.insertAdjacentHTML('beforeend','<button class="btn">Ponovi vajo</button>')
  }
  reset()
}

export function mountStory(id,el,signal,initial,onStep){
  const {frames}=stories[id]
  const find=q=>el.querySelector(q),screen=find('.screen'),strip=find('.strip')
  const auto=find('[data-auto]'),next=find('[data-next]')
  const buttons=[...strip.children]
  let index=0,stage,timer,playing=false,remaining=0,deadline=0
  puzzle(find('.sequence'),frames)
  function schedule(){
    clearTimeout(timer)
    auto.innerHTML=icon(playing?'pause':'play')+(playing?'Premor':remaining?'Nadaljuj':'Predvajaj')
    if(!playing)return
    const ms=remaining||Math.max(8000,frames[index][2].split(' ').length*420)
    deadline=performance.now()+ms
    timer=setTimeout(()=>{
      if(index+1===frames.length){playing=false;remaining=0;schedule()}
      else show(index+1,true)
    },ms)
  }
  function show(i,run=false){
    const delta=i-index
    index=i;playing=run;remaining=0
    const [key,title,body,hint]=frames[i]
    if(stage)stage.show(key)
    else screen.innerHTML=`<img alt="" src="${poster(key)}">`
    screen.setAttribute('aria-label',title+'. '+body)
    onStep(i)
    const [where,why]=guides[id].beats[i]
    find('.caption').innerHTML=`<div class="label">Prizor ${i+1} / ${frames.length} · Po zapiskih</div><h2>${title}</h2><div class="where">${where}</div>${castKeys(id,i)}<p>${body}</p><aside>${why}</aside><div class="clue">${hint}</div>`
    explain(find('.caption'),id)
    if(delta&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      for(const node of [screen,find('.caption')]){
        node.animate([{opacity:.34,transform:'translateX('+Math.sign(delta)*23+'px)'},{opacity:1,transform:'translateX(0)'}],{duration:320,easing:'ease-out'})
      }
    }
    find('[data-prev]').disabled=i===0
    next.innerHTML=icon(i===frames.length-1?'repeat':'next')
    next.setAttribute('aria-label',i===frames.length-1?'Nazaj na začetek':'Naslednji prizor')
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
    const b=buttons[i]
    strip.scrollLeft=b.offsetLeft+b.offsetWidth/2-strip.clientWidth/2
    schedule()
  }
  function pause(){
    if(!playing)return
    playing=false
    stage?.pause(true)
    remaining=Math.max(1,deadline-performance.now())
    schedule()
  }
  auto.onclick=()=>{
    if(playing)return pause()
    if(!remaining)return show(index===frames.length-1?0:index,true)
    playing=true;stage?.pause(false);schedule()
  }
  const go=dir=>show((index+dir+frames.length)%frames.length)
  find('[data-prev]').onclick=()=>go(-1)
  next.onclick=()=>go(1)
  find('[data-replay]').onclick=()=>show(index)
  strip.onclick=e=>{
    const b=e.target.closest('button')
    if(b)show(+b.dataset.frame)
  }
  el.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>{
    show(+b.dataset.jump)
    el.scrollIntoView({block:'start'})
  })
  let start
  screen.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null}
  screen.ontouchend=e=>{
    if(!start)return
    const end=e.changedTouches[0],dx=end.clientX-start.clientX
    if(Math.abs(dx)>Math.max(38,Math.abs(end.clientY-start.clientY)*1.5))go(dx<0?1:-1)
    start=null
  }
  find('.projection').onkeydown=strip.onkeydown=e=>{
    if(['ArrowRight','ArrowLeft'].includes(e.key)){
      e.preventDefault();go(e.key==='ArrowRight'?1:-1)
      if(strip.contains(e.target))buttons[index].focus({preventScroll:true})
    }
  }
  const observer=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)pause()})
  observer.observe(screen)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()},{signal})
  signal.addEventListener('abort',()=>{clearTimeout(timer);observer.disconnect()},{once:true})
  el.addEventListener('reading',pause)
  el.addEventListener('select-step',e=>show(e.detail))
  find('.transcript').ontoggle=()=>{if(find('.transcript').open)pause()}
  show(initial)
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){
    find('[data-replay]').hidden=true
    return
  }
  import('./theatre.js').then(m=>!signal.aborted&&m.theatre(screen,id,signal)).then(t=>{
    if(signal.aborted)return
    stage=t
    stage.show(frames[index][0])
    if(remaining&&!playing)stage.pause(true)
  }).catch(()=>{
    if(signal.aborted)return
    stage=null
    find('[data-replay]').hidden=true
    screen.innerHTML=`<img alt="" src="${poster(frames[index][0])}">`
  })
}
