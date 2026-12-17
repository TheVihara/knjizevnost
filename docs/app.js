import {stories} from './stories.js'
import {setting,introduction,ribbon,fullStory,bindGuide,explain} from './learn.js'
import {storyboard,mountStory,discussion} from './player.js'
import {poems,notes} from './poems.js'
import {motifs,verse} from './motifs.js'
import {works,eras} from './data.js'
import {topics,schemes,prompts} from './guide.js'
const $=q=>document.querySelector(q),main=$('main'),dialog=$('dialog')
const paths={
 play:'M6 4v16l14-8Z',
 book:'M12 7c-3-3-7-3-10-2v14q5-2 10 1 5-3 10-1V5q-5-2-10 2v13',
 time:'M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v5l3 2',
 dict:'M4 20V5q0-2 2-2h14v15H6a2 2 0 0 0 0 4h14M9 14l3-7 3 7m-5-2h4',
 quiz:'M9 3h6v4H9zM9 5H6a2 2 0 0 0-2 2v13q0 2 2 2h12q2 0 2-2V7q0-2-2-2h-3M8 14l3 3 5-6',
 save:'M6 3h12q1 0 1 1v17l-7-4.5L5 21V4q0-1 1-1z',
 right:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',
 random:'M3 6h2q3 0 5 3m4 6q2 3 5 3h2m-3-3 3 3-3 3M3 18h2q3 0 6-5l2-3q3-4 6-4h2m-3-3 3 3-3 3',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
 check:'M4 12l5 5L20 6', close:'M6 6l12 12M6 18 18 6', down:'M6 9l6 6 6-6',
 cube:'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10',
 external:'M14 4h6v6M20 4 9 15M10 5H4v15h15v-6',
 mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 10v2a7 7 0 0 0 14 0v-2m-7 9v3',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'
}
function icon(n,s=19){return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[n]}"/></svg>`}
const nav=[['domov','Knjižnica','book'],['obdobja','Obdobja','time'],['pojmovnik','Pojmovnik','dict'],['kviz','Kviz','quiz']]
let route,sub,storyController,controller,filter=-1,query='',quiz
const get=k=>{try{return new Set(JSON.parse(localStorage['listaj-'+k]))}catch{return new Set()}}
const done=get('done'),saved=get('saved')
function toggle(set,id,key){
 if(set.has(id))set.delete(id);else set.add(id)
 try{localStorage['listaj-'+key]=JSON.stringify([...set])}catch{}
 header()
}
function header(){
 $('header').innerHTML=`<div class="wrap bar"><a class="brand" href="#domov"><img src="list.svg" alt="">Listaj</a>
 <nav>${nav.map(([r,n,i])=>`<a href="#${r}" ${route===r||route==='delo'&&r==='domov'?'aria-current="page"':''}>${icon(i)}${n}</a>`).join('')}</nav>
 <div class="user"><a aria-label="Shranjena dela" class="${route==='shranjeno'?'selected':''}" href="#shranjeno">${icon('save',20)}<span>Shranjeno</span>${saved.size?`<small>${saved.size}</small>`:''}</a>
 <button data-progress aria-label="Napredek, ${done.size} od 13 del"><i style="--pct:${done.size/13*360}deg"></i>${done.size} / 13</button></div></div>`
}
const num=n=>String(n).padStart(2,'0')
const label=t=>`<div class="label">${t}</div>`
const link=(w,t='')=>`<a class="btn" href="#delo/${w.id}">${t||w.title}${icon('right')}</a>`
const go=()=>works.find(w=>!done.has(w.id))||works[0]
const tag=w=>`<span class="tag e${w.era}">${['Realizem','Moderna','Evropski modernizem',w.style.split(' • ')[0].replace('Književnost med drugo svetovno vojno','Vojna književnost'),'Sodobna književnost'][w.era]}</span>`
const source=w=>`<a class="external" target="_blank" rel="noopener" href="${w.source}">${({6:'Izvirnik v nemščini',12:'O noveli na Wikipediji',13:'Pesem in zvočni posnetek'})[w.id]||'Besedilo na Wikiviru'} ${icon('external',16)}</a>`
function art(id){
 const i=id>6?id-7:id-1,n=id>6?4:3
 return `<div class="art a${id}" style="--ratio:${n===3?1.5:1.6};--sprite:url(${n===3?'a':'b'}.webp);--n:${n};--x:${i%2*100}%;--y:${Math.floor(i/2)/(n-1)*100}%"></div>`
}
const mark=w=>`<button data-save="${w.id}" class="save" aria-pressed="${saved.has(w.id)}" aria-label="${saved.has(w.id)?'Odstrani iz shranjenih':'Shrani'} • ${w.title}">${icon('save',18)}</button>`
function cards(list){
 return list.map(w=>`<article><a class="card" href="#delo/${w.id}"><div class="cover">${art(w.id)}${stories[w.id]?`<span class="film">${icon("play",13)} ${stories[w.id].frames.length} ${w.id===11?"prizori":"prizorov"}</span>`:''}${done.has(w.id)?`<span class="checked">${icon('check',15)} Predelano</span>`:''}</div>
 <div class="info">${tag(w)}<h3>${w.title}</h3><span>${w.author}</span><b>${icon('right',18)}</b></div></a>${mark(w)}</article>`).join('')
}
const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()
function repaint(){
 const list=works.filter(w=>(route!=='shranjeno'||saved.has(w.id))&&(filter===-2?stories[w.id]:filter<0||w.era===filter)&&clean([w.title,w.author,w.style,w.kind,eras[w.era][1]].join(' ')).includes(clean(query)))
 $('.cards').innerHTML=cards(list)
 $('.counter').textContent=list.length
 $('[data-random]').parentElement.style.display=list.length?'':'none'
 const empty=route==='shranjeno'&&!saved.size
 $('.empty').innerHTML=list.length?'':empty?`<h3>Še nič ni shranjeno.</h3><p>Z ikono zaznamka na ilustraciji shrani delo za pozneje.</p><a class="btn" href="#domov">V knjižnico</a>`:'<h3>Ni zadetkov.</h3><button data-clear>Ponastavi iskanje in filtre</button>'
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.filter===filter))
}
function library(home){
 main.innerHTML=`${home?`<section class="hero"><div class="wrap intro"><div>
 ${label('Ustno ocenjevanje &nbsp; · &nbsp; 2026/27')}
 <h1>Književnost<br><em>v slikah</em></h1>
 <p>Pri vsakem od 13 del najprej spoznaj osebe, njihove razloge in težje besede. Nato sledi zgodbi korak za korakom.</p>
 <div class="actions">${link(go(),done.size===13?'Ponovi snov':done.size?'Nadaljuj učenje':'Začni z učenjem')}<a class="btn outline" href="#animacije">${icon('play')} Animirane zgodbe</a></div></div>
 <img src="hero.webp" alt="Iz odprte knjige se dviga gorska pokrajina z reko in vasjo." fetchpriority="high"></div></section>`:''}
 <section class="wrap library"><div class="row"><h2>${home?'Literarna dela':'Shranjena dela'} <span class="counter" aria-live="polite"></span></h2>
 <label class="search">${icon('search')}<input type="search" aria-label="Išči delo ali avtorja" placeholder="Išči delo ali avtorja …"></label></div>
 <div class="filters"><button data-filter="-1">${icon("grid",15)} Vsa dela</button><button data-filter="-2">${icon("play",14)} Animacije</button>${eras.map((e,i)=>`<button data-filter="${i}">${e[0]}</button>`).join("")}</div>
 <div class="cards"></div><div class="actions"><button class="external" data-random>${icon("random")} Naključno delo</button></div><div class="empty"></div></section>`
 $('input').value=query
 $('input').oninput=e=>{query=e.target.value;repaint()}
 repaint()
}
const back='<a class="back" href="#domov">'+icon('back',17)+' Knjižnica</a>'
function period(i){
 const e=eras[i]
 return `<div class="period"><strong>${e[2]}</strong><h2>${e[1]}</h2><h3>${e[3]}</h3><p>${e[4]}</p><div class="tri">${e.slice(5).map(str=>{const [a,b]=str.split('|');return `<div><h4>${a}</h4>${b}</div>`}).join('')}</div>
 <div class="chips">${works.filter(w=>w.era===i).map(w=>`<a href="#delo/${w.id}">${w.title} ${icon('right',15)}</a>`).join('')}</div></div>`
}
function page(title,desc,body){
 main.innerHTML=`<section class="wrap page">${back}<h1>${title}</h1><p class="lead">${desc}</p>${body}</section>`
}
function rhyme(pattern){
 return `<div class="rhyme">${pattern.split(' ').map(g=>`<div>${[...g].map(a=>`<b class="r${a}">${a}</b>`).join('')}</div>`).join('')}</div>`
}
const tabs=['Vsebina','Avtor in obdobje','Jezik in slog','Ustna vaja']
function workshop(w){
 const [lines,refs,abc]=verse[w.id]
 return `<div class="workshop"><div>${label('Izberi verz')}${lines.split('|').map((l,i)=>`<button data-line="${i}" aria-pressed="${i===0}">${abc?`<b class="r${abc[i]}">${abc[i]}</b>`:''}${l}</button>`).join('')}</div><div id="reading" aria-live="polite">${readLine(w,0)}</div></div>`
}
function readLine(w,i){
 const [n,ex,desc]=w.devices[verse[w.id][1][i]]
 return `<strong>${n}</strong><h3>${ex}</h3><p>${desc}</p>`
}
let currentStep=0
function lesson(w){
 currentStep=0
 const id=w.id
 main.innerHTML=`<section class="wrap page lesson"><div class="row">${back}${stories[id]?`<a href="#animacije">${icon('play',16)} Animirane zgodbe</a>`:`<span>Delo ${num(id)} / 13</span>`}</div>
 <div class="lessonTop"><div>${tag(w)}<h1>${w.title}</h1><p class="by">${w.author} · ${w.life}</p><div class="facts"><span>${w.poem?'Lirika':'Epika'}</span><span>${w.kind}</span><span>${w.date}</span></div>
 <blockquote>${w.idea}</blockquote><div class="actions">${mark(w)}${source(w)}</div></div>
 <div class="model"><div id="view"><div class="cover">${art(id)}</div><span>Nalagam 3D-prizor …</span></div><div class="controls"><button aria-label="Obrni levo" data-rotate="-.55">${icon('back')}</button><span>${icon('cube')} Povleci in zavrti</span><button aria-label="Obrni desno" data-rotate=".55">${icon('right')}</button></div></div></div>
 <div class="motives"><div class="chips"><b>Razišči motive</b>${motifs[id-1].map(([n],j)=>`<button data-spot="${j}" aria-pressed="false">${n}</button>`).join('')}</div><p id="meaning" aria-live="polite"></p></div>
 <div class="tabs">${tabs.map((t,i)=>`<button data-tab="${i}"><span class="tabFull">${i===3?icon('mic',17):''}${i===2&&w.poem?'Pesniška sredstva':t}</span><span class="tabShort">${['Vsebina','Avtor in čas','Slog','Ustno'][i]}</span></button>`).join('')}</div>
 <div id="content"></div><div class="row bottom"><button class="btn outline" data-done="${id}"></button><button class="btn" id="next"></button></div></section>`
 {
   const top=$('.lessonTop'),model=$('.model'),extra=document.createElement('section')
   top.classList.add('withStory')
   extra.className='explore'
   const topic=document.createElement('div')
   topic.innerHTML='<div class="label">Interaktivni model</div><h2>Razišči motive</h2>'
   $('.motives b').remove()
   topic.append($('blockquote'),$('.motives'))
   extra.append(model,topic)
   $('.bottom').after(extra)
   top.firstElementChild.insertAdjacentHTML('beforeend',setting(id))
   top.insertAdjacentHTML('beforeend',`<div class="cover landscape">${art(id)}</div>`)
   top.append($('.lessonTop .actions'))
   explain($('.withStory .facts'),id)
   explain($('.withStory .tag'),id)
   explain($('.explore blockquote'),id)
 }
 const view=$('#view'),signal=controller.signal
 import('./scene.js').then(m=>!signal.aborted&&m.show(view,id,signal)).catch(()=>{if(!signal.aborted)view.querySelector('span').textContent='Ilustracija'})
 complete(w)
 tab(w,0)
}
function complete(w){
 const b=$('[data-done]'),checked=done.has(w.id)
 b.innerHTML=icon('check')+(checked?'Predelano':'Označi kot predelano')
 b.setAttribute('aria-pressed',checked)
}
function tab(w,i){
 storyController?.abort()
 const story=stories[w.id]
 document.querySelectorAll('[data-tab]').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 const scheme=schemes[w.id]
 const content=[
 ()=>`${introduction(w)}${ribbon(w)}${story?storyboard(w):fullStory(w)}
 <div class="note"><h3>${w.poem?'Glas, ritem in zgradba':'Pripovedovalec in zgradba'}</h3>${w.form}${scheme?rhyme(scheme[0])+scheme[1]:''}</div>${poem(w)}`,
 ()=>`<div class="bio"><div class="monogram">${w.author.split(' ').filter(x=>x!=='-').map(x=>x[0]).join('')}</div><div>${label(w.life)}<h2>${w.author}</h2><strong>${w.style}</strong><p>${w.bio}</p><b>Za širši pregled</b> · ${w.more}</div></div>${period(w.era)}`,
 ()=>`<div class="row"><h2>${w.poem?'Pesniška sredstva':'Slog in pripovedni postopki'}</h2><a class="external" href="#pojmovnik">Pojmovnik ${icon('right',17)}</a></div>
 ${w.poem?workshop(w):''}<div class="devices">${w.devices.map(([name,ex,desc])=>`<div><strong>${name}</strong><h3>${ex}</h3>${desc}</div>`).join('')}</div>
 ${w.poem?`<div class="note">${w.form}${scheme?rhyme(scheme[0])+scheme[1]:''}</div>`:''}`,
 ()=>`<section class="practice">${label('Povej na glas')}<h2>${w.question}</h2><p>Začni z avtorjem, obdobjem in vrsto dela. Izberi en prizor ali verz in pojasni, kako podpira tvoj odgovor.</p>
 <div class="chips">${w.steps.map(([a])=>`<span>${a}</span>`).join('')}</div>
 <details><summary>Primer odgovora ${icon('down')}</summary><p>${w.answer}</p></details>
 <details><summary>Še eno vprašanje za ponovitev ${icon('down')}</summary><p>${prompts[w.id-1][0]}</p><details><summary>Rešitev ${icon('down')}</summary><p>${prompts[w.id-1][1]}</p></details></details>${story?discussion(w.id):""}</section>`
 ]
 $('#content').innerHTML=content[i]()
 if(i!==0)$('#content').insertAdjacentHTML('afterbegin','<div class="tools"><button data-who="1">'+(w.poem?'Glas in podobe':'Kdo je kdo?')+'</button><button data-dict>Slovarček</button></div>')
 bindGuide(w,$('#content'))
 if(i===2&&w.poem&&matchMedia('(max-width:760px)').matches)$('[data-line]').after($('#reading'))
 if(story&&i===0){
   storyController=new AbortController()
   mountStory(w.id,$('.story'),storyController.signal,currentStep,i=>currentStep=i)
 }
 $('#next').innerHTML=(i<3?tabs[i+1]:w.id===13?'Preveri znanje':'Naslednje delo')+icon('right')
 $('#next').onclick=()=>{if(i<3){tab(w,i+1);$('.tabs').scrollIntoView()}else location.hash=w.id===13?'kviz':'delo/'+(w.id+1)}
}
function glossary(){
 page('Pojmovnik','Izberi pojem za razlago in primer.',`<div class="chips">${Object.keys(topics).map((t,i)=>`<button data-section="${i}">${t}</button>`).join('')}</div>`+Object.entries(topics).map(([title,items],j)=>`<div class="gloss" id="s${j}"><h2>${title}</h2>${items.map(([a,b])=>`<details><summary>${a} ${icon('down')}</summary><p>${b}</p>${a==='Rima'?rhyme('AABB ABAB ABBA')+'Zaporedna, prestopna in oklepajoča rima.':''}</details>`).join('')}</div>`).join(''))
}
function shuffle(a){
 const b=[...a]
 for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}
 return b
}
function start(mode,again){
 let list=works.map((w,i)=>{
  const choices=field=>[w[field],...shuffle(works.filter(v=>v[field]!==w[field])).slice(0,2).map(v=>v[field])]
  const [q,...answers]=prompts[i]
  return mode===1?{w,q:'Kdo je avtor dela '+w.title+'?',answers:choices('author'),ex:w.bio}:mode===2?{w,q:'Katero delo predstavlja ta ilustracija?',answers:choices('title'),ex:w.idea}:{w,q,answers,ex:w.answer}
 })
 quiz={mode,list:shuffle(again||list),pos:0,wrong:[],lock:false}
 question()
}
function question(){
 const {list,pos,mode,wrong}=quiz
 if(pos===list.length){
  page('Rezultat '+(pos-wrong.length)+' / '+pos,wrong.length?'Ponovi vprašanja, pri katerih odgovor ni bil pravilen.':'Odlično! Vsi odgovori so pravilni.',`<div class="actions">${wrong.length?'<button class="btn" data-retry>Ponovi napake</button>':''}<button class="btn outline" data-modes>Izberi kviz</button></div><div class="cards">${cards(wrong.map(x=>x.w))}</div>`)
  return
 }
 const {w,q,answers}=list[pos]
 quiz.lock=false
 main.innerHTML=`<div class="wrap page"><div class="test"><div class="row"><button data-modes>${icon('close')} Končaj</button> ${pos+1} / ${list.length}</div><progress max="${list.length}" value="${pos+1}"></progress><div class="cover">${art(w.id)}</div>
 ${mode===0?label(w.title):''}<h2>${q}</h2>${shuffle(answers).map(a=>`<button data-answer="${answers.indexOf(a)}">${a}</button>`).join('')}<div id="feedback" aria-live="polite"></div></div></div>`
 window.scrollTo(0,0)
}
function modes(){
 page('Preveri znanje','Vsak kviz ima 13 vprašanj. Na koncu lahko posebej ponoviš napačne odgovore.',`<div class="cards modes">${['Vsebina in slog','Avtorji','Prepoznaj ilustracijo'].map((t,i)=>`<button data-start="${i}"><div class="cover">${art([3,14,13][i])}</div><h3>${t}${icon('right')}</h3></button>`).join('')}</div>`)
 window.scrollTo(0,0)
}
function films(){
 const covers={2:'kitchen',7:'trade',8:'bells',9:'children',11:'walk'}
 const list=works.filter(w=>stories[w.id])
 page('Animirane zgodbe','Najprej si oglej, kdo nastopa in zakaj se zgodba začne. Pod slikami lahko ob vsakem prizoru preveriš pomen besed in povezave med osebami.',
   `<div class="cards films">${list.map(w=>`<article><a class="card" href="#delo/${w.id}"><div class="cover"><img alt="" src="posters/${covers[w.id]}.jpg"><span class="film">${icon('play',14)} ${stories[w.id].frames.length} ${w.id===11?'prizori':'prizorov'}</span></div><div class="info">${tag(w)}<h3>${w.title}</h3><span>${w.author}</span><b>${icon('right',18)}</b></div></a></article>`).join('')}</div>`)
}
function progress(){
 dialog.innerHTML=`<div class="row"><h2>Moj napredek</h2><button aria-label="Zapri" data-close>${icon('close')}</button></div><p>${done.size} od 13 del je predelanih. Napredek se shrani v tem brskalniku.</p><progress max="13" value="${done.size}"></progress>${works.map(w=>`<a href="#delo/${w.id}">${done.has(w.id)?icon('check',17):num(w.id)} ${w.title}</a>`).join('')}`
 dialog.showModal()
}
function render(){
 dialog.close()
 storyController?.abort()
 controller?.abort()
 controller=new AbortController()
 const prev=route
 ;[route,sub]=location.hash.slice(1).split('/')
 if(!route||route==='delo'&&!works[+sub-1])route='domov'
 if(prev!=='delo'){filter=-1;query=''}
 header()
 switch(route){
 case 'animacije':films();break
 case 'delo':lesson(works[+sub-1]);break
 case 'obdobja':page('Literarna obdobja','Od realizma do sodobnosti. Časovne meje so okvirne, smeri se pogosto prekrivajo.',`<div class="timeline">${eras.map((_,i)=>period(i)).join('')}</div>`);break
 case 'pojmovnik':glossary();break
 case 'kviz':modes();break
 case 'viri':page('Viri in podatki','Povezave vodijo k besedilom in dodatnemu gradivu za branje.',`<div class="sources">${works.map(w=>`<div class="row"><b>${w.title}</b>${source(w)}</div>`).join('')}<p>Za dodatno preverjanje avtorjev uporabi <a href="https://www.slovenska-biografija.si/">Slovensko biografijo</a>, za literarno zgodovino pa <a href="https://eucbeniki.sio.si/slo9/index.html">e-učbenik Slovenščina 9</a> in Pregled slovenskega slovstva Janka Kosa.</p><p>Pet animiranih obnov sledi šolskim zapiskom. Pri podrobnostih dogajanja, razlagi in zapisu znakov se lahko razlikujejo od povezanih izdaj. Razlage so učni povzetki. Ilustracije so ustvarjene z umetno inteligenco, modeli pa v Blenderju. Prizori simbolično predstavljajo motive. Zaznamki in napredek se hranijo samo v tem brskalniku.</p></div>`);break
 case 'shranjeno':library(false);break
 default:library(true)
 }
 document.title=($('h1')?.textContent.replace('Književnostv','Književnost v')||'Kviz')+' • Listaj'
 window.scrollTo(0,0)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(!b)return
 if(b.tagName==='A'){dialog.close();return}
 const d=b.dataset,w=works[+sub-1]
 if('random'in d){
   const cards=document.querySelectorAll('.card')
   if(cards.length)location.hash=cards[Math.floor(Math.random()*cards.length)].hash
 }
 if('progress'in d)progress()
 if('close'in d)dialog.close()
 if('clear'in d){query=$('input').value='';filter=-1;repaint()}
 if('filter'in d){filter=+d.filter;repaint()}
 if('save'in d){
  toggle(saved,+d.save,'saved')
  if(route==='shranjeno')repaint()
  else{b.setAttribute('aria-pressed',saved.has(+d.save));b.setAttribute('aria-label',(saved.has(+d.save)?'Odstrani iz shranjenih':'Shrani')+' • '+works[d.save-1].title)}
 }
 if('tab'in d)tab(w,+d.tab)
 if('line'in d){
   document.querySelectorAll('[data-line]').forEach(x=>x.setAttribute('aria-pressed',x===b))
   $('#reading').innerHTML=readLine(w,+d.line)
   explain($('#reading'),w.id)
   if(matchMedia('(max-width:760px)').matches){
     b.after($('#reading'))
     $('#reading').scrollIntoView({block:'nearest'})
   }
 }
 if('spot'in d){
   const active=b.getAttribute('aria-pressed')!=='true'
   document.querySelectorAll('[data-spot]').forEach(x=>x.setAttribute('aria-pressed',active&&x===b))
   const point=active?motifs[w.id-1][+d.spot]:null
   $('#meaning').textContent=point?point[1]:''
   explain($('#meaning'),w.id)
   $('#view').dispatchEvent(new CustomEvent('spot',{detail:point}))
 }
 if('done'in d){toggle(done,w.id,'done');complete(w)}
 if('section'in d)$('#s'+d.section).scrollIntoView()
 if('start'in d)start(+d.start)
 if('modes'in d)modes()
 if('retry'in d)start(quiz.mode,quiz.wrong)
 if('nextq'in d){quiz.pos++;question()}
 if('answer'in d&&!quiz.lock){
   quiz.lock=true
   const item=quiz.list[quiz.pos],fail=d.answer!=='0'
   if(fail){quiz.wrong.push(item);b.classList.add('bad')}
   document.querySelectorAll('[data-answer]').forEach(x=>x.disabled=true)
   $('[data-answer="0"]').classList.add('good')
   $('#feedback').innerHTML=`<h3>${fail?'Pravilno • '+item.answers[0]:'Pravilno!'}</h3><p>${item.ex}</p><button class="btn" data-nextq>${quiz.pos+1===quiz.list.length?'Rezultat':'Naprej'}${icon('right')}</button>`
   $('#feedback').scrollIntoView({block:'nearest'})
 }
})
window.addEventListener('hashchange',render)
render()
function poem(w){
 if(!poems[w.id])return w.poem?`<p>${source(w)}</p>`:''
 return `<details class="reader"><summary>Preberi pesem z opombami ${icon('down')}</summary>
 ${poems[w.id].map((verse,j)=>`<div class="stanza"><div>${verse}</div><aside><b>${num(j+1)} &nbsp; / &nbsp; Namig za branje</b>${notes[w.id][j]}</aside></div>`).join('')}
 <p>${w.id===7?"Zapis po šolskih zapiskih.":"Prepis po Wikiviru."} Razdelitev in ločila se v izdajah lahko razlikujejo.</p>${source(w)}</details>`
}
