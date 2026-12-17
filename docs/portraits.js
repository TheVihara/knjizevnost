// Small vector portraits use the same clothing colours as the stage figures.
const suits={
  father:['#80452e','#f2d8ab','hat grey moustache'],elder:['#495861','#dde2d8','grey moustache'],
  tilka:['#4c7243','#f7e5be','hat'],ozbej:['#275e4e','#dbebcf','hat'],farmer:['#795037','#edd3b2','hat moustache'],
  tina:['#336f8c','#cee7ef','scarf'],mary:['#6999bd','#f5e1ab','scarf'],meta:['#b44832','#f6d7bd','bun'],
  nana:['#31665b','#d3e6db','grey kerchief'],marjeta:['#745483','#e7dced','kerchief'],cook:['#986344','#eee2cc','grey kerchief'],
  maid:['#377963','#d8e6cc','bun blonde'],flowergirl:['#9e4861','#f5dbe2','bun rose'],
  officer:['#203d56','#d5e5ea','cap grey moustache'],guard:['#b34025','#f1d0ab','cap'],
  boy:['#437692','#d3e5e9',''],janez:['#9b5531','#f5dfb8','moustache'],traveller:['#334e69','#d2e3ed','hat'],
  gregor:['#35516a','#d2e4e9','tie'],official:['#4e4b59','#e8dcd7','moustache tie glasses'],priest:['#364144','#e0e4dd','grey glasses']
}
const symbols={
  drop:'<path d="M50 10C44 26 23 43 23 61a27 27 0 0 0 54 0C77 43 56 26 50 10" fill="#4187a6"/><path d="M34 59Q32 69 44 75" stroke="white" fill="none" stroke-width="5"/>',
  moon:'<path d="M64 13A38 38 0 1 0 84 70A38 38 0 0 1 64 13" fill="#ffda91"/><path d="M71 23l4 11 11 4-11 4-4 11-4-11-11-4 11-4Z" fill="#fff3cd"/>',
  tree:'<path d="M45 87L46 44H55L57 87" fill="#84492c"/><g fill="#367358"><circle cx="32" cy="48" r="20"/><circle cx="69" cy="48" r="20"/><circle cx="50" cy="33" r="24"/></g><circle cx="35" cy="35" r="16" fill="#639856"/>',
  heart:'<path d="M50 86Q-7 39 22 22Q38 12 50 32Q62 12 78 22Q107 39 50 86" fill="#c64c38"/>',
  home:'<path d="M19 48H80V81H19" fill="#fff7de"/><path d="M8 50L50 15L92 50" fill="#b95335"/><path d="M43 81V58H57V81M25 67V56H35V67M65 67V56H75V67" fill="#305b54"/>',
  sprout:'<path d="M51 71Q43 48 64 30M49 58L26 40" fill="none" stroke="#396447" stroke-width="4"/><path d="M51 45Q49 13 83 16Q81 47 51 45M42 54Q40 26 15 31Q15 60 42 54" fill="#578743"/><path d="M10 80Q49 41 90 80" fill="#8d5130"/>',
  wheat:'<path d="M50 84V27" stroke="#916438" stroke-width="4"/><g fill="#d8912c">'+[0,1,2].map(n=>`<path transform="translate(0 ${16*n})" d="M48 43Q24 42 25 22Q46 22 48 43M52 43Q76 42 75 22Q54 22 52 43"/>`).join('')+'<ellipse cx="50" cy="21" rx="7" ry="13"/></g>',
  gold:'<circle cx="50" cy="50" r="35" fill="#db8e26"/><circle cx="50" cy="47" r="29" fill="#ffcf59"/><path d="M50 22L57 40L74 47L57 54L50 72L43 54L26 47L43 40Z" fill="#ffefac"/>',
  book:'<path d="M12 25Q30 19 50 32Q70 19 88 25V76Q70 70 50 83Q30 70 12 76Z" fill="#fffaf0" stroke="#2c5c4d" stroke-width="5"/><path d="M50 32V83" stroke="#2c5c4d" stroke-width="4"/>',
  voice:'<path d="M14 21Q14 15 22 15H78Q86 15 86 23V62Q86 70 78 70H48L26 86L29 70H22Q14 70 14 62Z" fill="#35685f"/><path d="M29 40V48M39 32V55M49 25V61M59 35V53M69 40V48" stroke="#fff3cf" stroke-width="5"/>',
  beetle:'<path d="M19 31L80 74M19 74L80 31M16 53H84M39 32L32 16M61 32L68 16" stroke="#673b26" stroke-width="5"/><circle cx="50" cy="32" r="13" fill="#865131"/><ellipse cx="50" cy="57" rx="23" ry="27" fill="#e69f29"/><path d="M50 32V83" stroke="#96592b" stroke-width="4"/><ellipse cx="39" cy="51" rx="5" ry="9" fill="#ffe698"/>',
  train:'<path fill="#283f43" d="M12 68V46H24V31H20V23H39V31H35V46H52V20H83V68Z"/><path fill="#c15534" d="M48 17H87V24H48ZM10 61H85V69H10Z"/><path fill="#f3dc99" d="M59 30H77V47H59Z"/><circle cx="31" cy="72" r="11"/><circle cx="66" cy="70" r="15"/>',
  baby:'<ellipse cx="50" cy="53" rx="30" ry="43" fill="#fff8e6"/><circle cx="50" cy="37" r="19" fill="#f5ba88"/><path d="M40 38q3 4 6 0m8 0q3 4 6 0M22 51L72 80M78 52L50 68" stroke="#996449" fill="none" stroke-width="3"/>',
  flower:'<path d="M28 89L56 38M42 68Q60 47 86 56Q72 80 42 68" stroke="#387152" fill="#387152" stroke-width="4"/>'+[0,72,144,216,288].map(d=>`<ellipse cx="46" cy="21" rx="12" ry="17" fill="#fffaf2" transform="rotate(${d} 46 36)"/>`).join('')+'<circle cx="46" cy="36" r="9" fill="#f8ac52"/>',
  island:'<circle cx="71" cy="28" r="14" fill="#e69246"/><path d="M0 64H100V100H0" fill="#4187a6"/><path d="M7 67L40 26L56 48L67 41L93 67" fill="#386e56"/><path d="M15 68H88" stroke="#ffda90" stroke-width="5"/>',
  wave:'<path d="M0 69Q22 65 34 39T87 29Q54 30 65 50T100 48V100H0" fill="#327998"/><path d="M15 76Q32 77 41 59Q53 81 87 70" stroke="#addce3" stroke-width="5" fill="none"/>',
  boat:'<path d="M10 61H90L72 79H29" fill="#894324"/><path d="M49 60V11" stroke="#724024" stroke-width="4"/><path d="M45 17L14 56H45M54 23L81 56H54" fill="#fff9e8"/>'
}
function face(type){
  const [coat,,look]=suits[type],has=s=>look.includes(s)
  const hair=has('grey')?'#b8ada0':has('blonde')?'#bd762c':'#512f25'
  const scarf=has('scarf')?coat:has('kerchief')?'#fff5dc':null
  return `${has('bun')?`<circle cx="72" cy="34" r="17" fill="${hair}"/>`:''}
    ${scarf?`<path d="M14 85L19 39C20 -3 80 -3 81 39L88 86Z" fill="${scarf}"/>`:''}
    <path d="M8 102Q10 72 50 71Q90 72 92 102Z" fill="${coat}"/>
    <path d="M34 74L50 93L66 74Z" fill="#fff2d6"/>
    ${has('tie')?'<path d="M45 76H55L52 82L56 99H44L48 82Z" fill="#ad432f"/>':''}
    <ellipse cx="50" cy="43" rx="29" ry="31" fill="${hair}"/>
    <path d="M26 41Q43 38 54 27Q61 37 74 40V54C74 85 26 85 26 54Z" fill="#f6bc89"/>
    <path d="M33 44L42 45M58 45L67 44" stroke="${hair}" stroke-width="3"/>
    <path d="M38 51V54M62 51V54" stroke="#38271f" stroke-width="5"/>
    <path d="M31 59h5m28 0h5" stroke="#e88f6d" stroke-width="5"/>
    <path d="M46 65Q50 67 54 65" fill="none" stroke="#904738" stroke-width="2"/>
    ${has('moustache')?`<path d="M50 61Q41 58 34 68Q44 70 50 65Q56 70 66 68Q59 58 50 61" fill="${hair}"/>`:''}
    ${has('hat')?'<path fill="#5a3629" d="M22 30L29 8Q50 3 71 8L78 30Z"/><path d="M25 23H75" stroke="#a8643d" stroke-width="6"/><path d="M12 29H88" stroke="#412d24" stroke-width="8"/>':''}
    ${has('cap')?`<path d="M20 31L14 13Q50 -2 86 13L80 31Z" fill="${coat}"/><path d="M22 31H78" stroke="#202832" stroke-width="8"/><path d="M20 26H80" stroke="#f8b948" stroke-width="4"/><circle cx="50" cy="16" r="5" fill="#f8b948"/>`:''}
    ${has('glasses')?'<g fill="none" stroke="#473a34" stroke-width="2"><circle cx="38" cy="52" r="9"/><circle cx="62" cy="52" r="9"/><path d="M47 51h6"/></g>':''}
    ${has('rose')?'<circle cx="73" cy="31" r="8" fill="#c4554d"/><circle cx="73" cy="31" r="4" fill="#fcd27b"/>':''}`
}
export function portrait(type){
  const group={pair:['boy','ozbej'],parents:['father','nana'],group:['official','traveller'],children:['meta','tilka']}[type]
  const bg=suits[type]?.[1]||({moon:'#274056',island:'#badde3',wave:'#c2e6ee',boat:'#a7cdd7',flower:'#efc8b7'}[type]||'#f5e5c4')
  const body=group?group.map((x,i)=>`<g transform="translate(${i*40-6} ${18+i*9}) scale(.72)">${face(x)}</g>`).join(''):symbols[type]||face(type)
  return `<svg class="portrait" viewBox="0 0 100 100" aria-hidden="true" style="background:${bg}" stroke-linecap="round">${body}</svg>`
}
