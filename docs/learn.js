import {guides} from './guides.js'
import {words,shared} from './words.js'
import {portrait} from './portraits.js'
import {stories} from './stories.js'

const cues={
  1:['home','father','tilka'],2:['officer','boy','maid'],3:['moon','drop','flowergirl'],
  4:['train','traveller','home'],5:['tree','beetle','marjeta'],6:['gregor','train','official'],
  7:['sprout','wheat','heart'],8:['janez','father','tina'],9:['pair','meta','father'],
  10:['farmer','official','wheat'],11:['ozbej','heart','flower'],12:['voice','tilka','priest'],13:['island','wave','boat']
}
const arrow='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h17m-6-6 6 6-6 6"/></svg>'
const pin='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12Z"/><circle cx="12" cy="10" r="2.5"/></svg>'
export const setting=id=>`<div class="setting">${pin}${guides[id].place}</div>`
const title=entry=>entry[0].split('|')[0]
const entryHtml=entry=>`<div><dt>${title(entry)}</dt><dd>${entry[1]}</dd></div>`
const castTitle=w=>w.poem?'Glas in podobe':'Kdo je kdo?'

function map(w,active){
  const {people,links}=guides[w.id]
  return `<div class="network">
    <div class="trio">${people.slice(0,3).map(([name,role,type],i)=>`
      ${i?`<div class="bond"><span>${links[i-1]}</span><i></i></div>`:''}
      <button data-person="${i}" aria-pressed="${i===active}">${portrait(type)}<b>${name}</b><small>${role}</small></button>`).join('')}</div>
    ${people.length>3?`<div class="others">${people.slice(3).map(([name,,type],j)=>`<button data-person="${j+3}" aria-pressed="${j+3===active}">${portrait(type)}${name}</button>`).join('')}</div>`:''}
    </div>`
}
function profile(w,i,jumps){
  const {people,beats}=guides[w.id]
  const [name,role,type,about]=people[i]
  return `<div class="identity">${portrait(type)}<div><h3>${name}</h3><span>${role}</span></div></div>
    <p>${about}</p>
    ${jumps?`<div class="visits"><span>${w.poem?'Poišči v pesmi':'Povezani prizori'}</span>${beats.map(([, ,ids],j)=>ids.includes(i)?`<button data-step="${j}" aria-label="${j+1}. ${w.steps[j][0]}">${j+1}</button>`:'').join('')}</div>`:''}`
}
export function introduction(w){
  const {id,poem}=w
  const active=id===9?0:id===7?3:1
  const vocab=words[id]
  return `<section class="start">
    <div class="row"><h2>${poem?'Kako brati pesem?':'Kaj se dogaja?'}</h2><button class="skip" data-step="0">${stories[id]?'Na prizore':'Na obnovo'}${arrow}</button></div>
    <div class="tip">Pritisni <span>podčrtano besedo</span> za razlago.</div>
    <div class="why">${guides[id].start.map(([q,a],i)=>`<div><h3><span class="cue">${portrait(cues[id][i])}<b>${i+1}</b></span>${q}</h3><p>${a}</p></div>`).join('')}</div>
    <div class="who"><div><h2>${castTitle(w)}</h2><span>Izberi sliko za razlago.</span>${map(w,active)}</div>
      <div class="profile" aria-live="polite">${profile(w,active,true)}</div></div>
    <section class="vocab"><div class="row"><h2>Besede pred branjem</h2><button class="skip" data-dict>Slovarček ${arrow}</button></div>
      <dl>${vocab.slice(0,3).map(entryHtml).join('')}</dl>
      <details><summary>Še več besed iz dela (${vocab.length-3}) <span aria-hidden="true">＋</span></summary><dl>${vocab.slice(3).map(entryHtml).join('')}</dl></details>
    </section>
  </section>`
}

export function castKeys(id,i){
  const {beats,people}=guides[id]
  return `<div class="castKeys">${beats[i][2].map(n=>`<button data-who="${n}">${portrait(people[n][2])}${people[n][0]}</button>`).join('')}</div>`
}
export function ribbon(w){
  return `<div class="ribbon"><b>${w.poem?'Pot skozi pesem':'Potek zgodbe'}</b><div><button data-who="${w.id===9?0:1}">${castTitle(w)}</button><button data-dict>Slovarček</button></div></div>`
}
export function fullStory(w){
  const {beats}=guides[w.id]
  const frames=stories[w.id]?.frames
  return `<div class="walkthrough">${w.steps.map(([heading,body],i)=>`
    <section class="moment" tabindex="-1">
      <div class="node">${i+1}</div>
      <div class="momentBody">
        ${frames?`<button data-jump="${i}" aria-label="Odpri prizor ${i+1}"><img alt="" src="posters/${frames[i][0]}.jpg"></button>`:''}
        <div><div class="where">${pin}${beats[i][0]}</div><h3>${heading.replace(/^\d · /,'')}</h3>
        ${castKeys(w.id,i)}<p>${body}</p><aside>${beats[i][1]}</aside></div>
      </div>
    </section>`).join('')}</div>`
}

// Match whole words, including accented Slovenian letters. Keep the original inflection in the text.
const dictionaries=new Map()
function dictionary(id){
  if(!dictionaries.has(id)){
    const entries=[...words[id],...shared]
    const forms=new Map()
    entries.forEach(([names],i)=>names.toLowerCase().split('|').forEach(n=>{
      if(!forms.has(n))forms.set(n,i)
    }))
    const variants=[...forms.keys()].sort((a,b)=>b.length-a.length).join('|')
    dictionaries.set(id,{entries,forms,pattern:new RegExp('(?<![\\p{L}\\p{M}])(?:'+variants+')(?![\\p{L}\\p{M}])','giu')})
  }
  return dictionaries.get(id)
}
export function explain(root,id){
  const {forms,pattern}=dictionary(id)
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
  const text=[]
  while(walker.nextNode()){
    const n=walker.currentNode
    if(!n.parentElement.closest('button,a,summary,svg,dialog,.vocab,.why h3,.tip,.ribbon,.where,.label,h2,.identity,.profile span,.visits'))text.push(n)
  }
  const seen=new WeakMap()
  for(const node of text){
    const block=node.parentElement.closest('.why>div,.moment,.stanza,.caption,.devices>div,.studyGrid>div,.period,.note,.bio,details,.profile,.practice')||root
    if(!seen.has(block))seen.set(block,new Set())
    let start=0
    const frag=document.createDocumentFragment()
    for(const match of node.data.matchAll(pattern)){
      const index=forms.get(match[0].toLowerCase())
      if(seen.get(block).has(index))continue
      seen.get(block).add(index)
      const b=document.createElement('button')
      b.className='term'
      b.dataset.word=index
      b.textContent=match[0]
      b.setAttribute('aria-haspopup','dialog')
      frag.append(node.data.slice(start,match.index),b)
      start=match.index+match[0].length
    }
    if(start){frag.append(node.data.slice(start));node.replaceWith(frag)}
  }
}
export function bindGuide(w,root){
  const {entries,forms}=dictionary(w.id)
  const popup=document.createElement('dialog')
  popup.className='quick'
  popup.setAttribute('aria-labelledby','quickTitle')
  root.append(popup)
  function open(heading,body){
    root.querySelector('.story')?.dispatchEvent(new Event('reading'))
    popup.innerHTML=`<div class="row"><h2 id="quickTitle">${heading}</h2><button data-dismiss aria-label="Zapri">×</button></div>${body}`
    popup.showModal()
    popup.scrollTop=0
  }
  root.closest('.lesson').onclick=e=>{
    const button=e.target.closest('button')
    if(!button)return
    const d=button.dataset
    if('dismiss'in d)popup.close()
    if('word'in d){
      const entry=entries[d.word]
      open(title(entry),`<p>${entry[1]}</p><button class="btn" data-dismiss>Nadaljuj branje</button>`)
    }
    if('who'in d){
      const i=+d.who
      open(castTitle(w),map(w,i)+`<div class="profile" aria-live="polite">${profile(w,i,false)}</div>`)
    }
    if('person'in d){
      const parent=button.closest('.who,dialog')
      parent.querySelectorAll('[data-person]').forEach(x=>x.setAttribute('aria-pressed',x===button))
      const panel=parent.querySelector('.profile')
      panel.innerHTML=profile(w,+d.person,parent!==popup)
      if(parent!==popup){
        explain(panel,w.id)
        if(panel.getBoundingClientRect().bottom>innerHeight)panel.scrollIntoView({block:'nearest'})
      }
    }
    if('step'in d){
      const i=+d.step,story=root.querySelector('.story')
      if(story)story.dispatchEvent(new CustomEvent('select-step',{detail:i}))
      const dest=story||root.querySelectorAll('.moment')[i]
      dest.focus({preventScroll:true})
      dest.scrollIntoView({block:'start'})
    }
    if('dict'in d){
      open('Slovarček',`<input type="search" aria-label="Poišči besedo" placeholder="Poišči besedo …"><dl></dl>`)
      const input=popup.querySelector('input')
      const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()
      input.oninput=()=>{
        const q=clean(input.value).replace(/^podkurist/,'prokurist')
        const found=new Set()
        for(const [form,index] of forms)if(clean(form).includes(q))found.add(index)
        popup.querySelector('dl').innerHTML=[...found].map(i=>entryHtml(entries[i])).join('')||'Ni zadetkov. Poskusi vpisati le začetek besede.'
      }
      input.oninput()
    }
  }
  explain(root,w.id)
}
