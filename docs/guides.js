// The first three entries form a left-to-right diagram. Each step links to its cast by index.
export const guides={
  1:{
    place:'Na podeželju · Od doma do Pahovčeve hiše',
    start:[
      ['Zakaj poroka?', 'Tilka je edini otrok v družini. Mati je pogosto bolna, oče pa bi mu rad predal malo kmetijo. Pri hiši bi potrebovali novo gospodinjo.'],
      ['Kam mora Tilka?', 'Oče izbere hčer svojega znanca Pahovca. Tilka mora naslednje jutro k njim prosit za njeno roko.'],
      ['Česa se boji?', 'Tilka še nikoli ni prosil dekleta, naj se poroči z njim. Ne ve, kako naj začne pogovor, in že misel na poglede vaščanov ga spravi v zadrego.']
    ],
    links:['pošlje','naj zasnubi'],
    people:[
      ['Oče','Gospodar','father','Odloča, kdaj bo sin prevzel kmetijo in s kom naj se poroči. Tilki celo pove, s katerimi besedami naj začne pogovor.'],
      ['Tilka','Sin, 25 let','tilka','Doma je vajen ubogati starše. Pri Pahovčevih bo moral prvič sam izpeljati tako pomemben pogovor. Že očetove prevelike hlače kažejo, kako težko stopi v njegovo vlogo.'],
      ['Pahovčeva hči','Izbrana nevesta','maid','Izbral jo je Tilkov oče. Ko ga dekle zagleda v širokih hlačah, se zasmeji njegovi opravi. Tilka se počuti osramočenega.'],
      ['Mati','Tilkova mati','nana','Ker je že v letih in pogosto bolna, oče meni, da potrebuje pomoč pri gospodinjstvu.'],
      ['Pahovec','Dekletov oče','elder','S Tilkovim očetom se bežno pogovorita o poroki. Do dogovora s Tilko mora šele priti.']
    ],
    beats:[
      ['Doma po večerji','Oče razmišlja o prihodnosti kmetije, zato ženitev postane Tilkova naloga.',[0,1,3]],
      ['Ponoči v postelji','Ker se boji prvega pogovora, ga v mislih vadi. Poroka se zgodi samo v njegovi domišljiji.',[1,2,4]],
      ['Naslednje jutro','Oče želi, da je sin videti praznično. Prevelike hlače pa pritegnejo ravno tiste poglede, ki se jih Tilka boji.',[1,0]],
      ['Pred Pahovčevo hišo','Smeh potrdi njegov največji strah. Zato zbeži, še preden dekle sploh vpraša za roko.',[1,2]]
    ]
  },
  2:{
    place:'V mestu · Gostilna in Bitičevo stanovanje pri mesarici',
    start:[
      ['Kdo vedno pride sem?', 'Gospod Bitič je nekoč vodil vojake. Zdaj je upokojen. Živi sam in vsak večer v isti gostilni naroči telečjo pečenko.'],
      ['Zakaj gre mimo kuhinje?', 'Z mladeničem se spre zaradi politike. Razjezi se in gre ven na zrak. Med potjo po naključju pogleda skozi odprta vrata.'],
      ['Kako pride do ženitve?', 'Ko vidi, kako mu pripravljajo meso, se mu jed zagnusi. Doma mu kuhanje ne gre, zato začne iskati ženo, ki bi mu kuhala.']
    ],
    links:['kuha za','želi za ženo'],
    people:[
      ['Kuharica','V gostilni','cook','Pripravlja pečenko, ki jo Bitič obožuje. Umazan predpasnik in mačka na delovni površini mu pokvarita ves užitek.'],
      ['Bitič','Upokojeni častnik','officer','Pri okoli petdesetih ima malo stikov z ljudmi. Večerja je njegov najlepši del dneva. Ko tega veselja ni več, se pokaže njegova osamljenost.'],
      ['Služkinja','Pri mesarici','maid','Dela v hiši, kjer Bitič stanuje. Rad bi se poročil z njo. Služkinja pove svoji gospodarici, kaj si misli o poroki z njim.'],
      ['Mladenič','Gost pri večerji','boy','Z Bitičem se ne strinjata glede politike. Njun prepir Bitiča spravi od mize in ga tako pripelje do kuhinje.'],
      ['Mesarica','Bitičeva stanodajalka','nana','Pri njej Bitič najema sobo. Zaposluje služkinjo, na katero Bitič misli kot na bodočo ženo.'],
      ['Znanci','Svetovalci','group','Ko Bitič potoži, da si s kuhanjem škodi, mu svetujejo poroko. Tako se iskanje dobre večerje spremeni v iskanje žene.']
    ],
    beats:[
      ['Gostilna · Vsak večer','Bitič se vrača, ker je to edini del dneva, ki se ga zares veseli.',[1,0]],
      ['Gostilna · Nekega večera','Brez prepira bi Bitič obsedel pri mizi in kuhinje sploh ne bi videl.',[1,3]],
      ['Pri gostilniški kuhinji','Pečenka je enaka kot prej. Spremeni se to, kar Bitič ve o njeni pripravi.',[0,1]],
      ['Doma pri mesarici','V gostilni se mu hrana gnusi, doma pa ga od lastne kuhe boli želodec. Kdo bi mu lahko kuhal?',[1,5]],
      ['V hiši, kjer stanuje','Služkinja dela pri njegovi stanodajalki. Zato Bitič lahko sliši njun pogovor, čeprav se ne pogovarjata z njim.',[1,2,4]],
      ['Nazaj v gostilni','Po zavrnitvi mu propade tudi načrt za življenje v dvoje. Vrne se tja, kjer je bil nekoč zadovoljen.',[1,2]]
    ]
  },
  3:{
    place:'Ponoči ob vodnjaku · Trg, ki ga povezujemo z Novim mestom',
    start:[
      ['Kdo je buden?', 'V pesmi govori zaljubljen fant. Ponoči opazuje trg. Angela, dekle, na katero misli, spi. V pesmi slišimo le njega.'],
      ['Kaj ima s tem voda?', 'Kaplje se dvignejo in padejo v vodnjak. Spet in spet. Prav tako se mu nenehno vračajo misli na Angelo.'],
      ['Zakaj pogleda k zvezdam?', 'Kaplje ne sežejo do zvezd. Ta razdalja mu pomaga povedati, kako nedosegljiva se mu zdi Angela.']
    ],
    links:['misli','ljubezen'],
    people:[
      ['Kaplje','Podoba misli','drop','Zven vode je resničen zvok na trgu. Govorec ga primerja s svojimi mislimi, ki se vedno znova vračajo k istemu dekletu.'],
      ['Govorec','Zaljubljeni jaz','voice','Skozi njegove oči in ušesa opazujemo noč. Iz opisa mesta počasi preidemo v njegovo doživljanje ljubezni.'],
      ['Angela','Speče dekle','flowergirl','Govorec hrepeni po njej. Medtem ko je sam nemiren, ona mirno spi. Pesem nam ne pove, kaj čuti do njega.'],
      ['Luna','Okvir pesmi','moon','Ista luna na začetku deluje sanjavo, na koncu pa moti govorčev mir. Zdaj poznamo njegovo stisko.']
    ],
    beats:[
      ['Pogled na trg','Zunaj je skoraj popolna tišina, zato sploh opazimo premikanje vode.',[1,3]],
      ['Ob vodnjaku','Ritem kapljanja nas iz opisa mesta prestavi v govorčeve misli.',[0,1]],
      ['Od vode k zvezdam','Kar so za kaplje nedosegljive zvezde, je za govorca Angela.',[0,1,2]],
      ['Spet na trgu','Prizor se ponovi, a zdaj vemo, zakaj govorec v tako mirni noči ne najde miru.',[3,1,2]]
    ]
  },
  4:{
    place:'Iz Ljubljane z vlakom v tujino · Od mraka do pričakovane zore',
    start:[
      ['Kdo odhaja?', 'Govorec sedi na vlaku, ki zapušča Ljubljano. Ve, da bo zjutraj v tujini. Zakaj potuje, pesem ne pove.'],
      ['Komu govori?', 'Najprej govori dekletu ob oknu. Ko mimo drsijo domači kraji, se obrne kar na domovino, kot bi bila njegova mati.'],
      ['Zakaj se zdi, da beži dom?', 'Premika se vlak, potnik pa skozi okno vidi, kako polja izginjajo. Tako občuti, da izgublja nekaj svojega.']
    ],
    links:['nagovor','slovo'],
    people:[
      ['Dekle','Ob oknu','maid','Potnik jo vpraša, ali tudi ona v žvižgu vlaka sliši slovo. Njegov odnos do nje ni pojasnjen.'],
      ['Potnik','Govorec pesmi','traveller','Iz vagona opazuje pokrajino. Šele ko se oddaljuje, dojame, kako močno je navezan na svoj dom.'],
      ['Domovina','Kakor mati','home','Potnik ji govori kot živi osebi in sebe doživlja kot njenega sina. Zato ga odhod boli kot slovo od bližnjega.'],
      ['Vlak','Sila odhoda','train','Potnika odnaša v tujino. Njegovo sopihanje v odpevu vedno znova prekine potnikove misli.']
    ],
    beats:[
      ['Ljubljana · Mrak','Žvižg napove odhod. Potniku zveni kot slovo, zato vpraša dekle, ali ga je slišala tudi ona.',[1,0,3]],
      ['Pogled iz vagona','Vlak se premika tako hitro, da se zdi, kot bi domača pokrajina bežala pred njim.',[1,3]],
      ['Nagovor domovini','Ko kraji izginjajo, bi jih rad zadržal. Zato prosi domovino, naj mu da roko.',[1,2]],
      ['Noč · Misel na jutro','Gore še vidi, toda v mislih je že v tujem kraju, kjer ga nihče ne pozna.',[1,2,3]]
    ]
  },
  5:{
    place:'Samoten kostanj zunaj mesta · V ozadju je prva svetovna vojna',
    start:[
      ['Kaj je tu čudnega?', 'En kostanj ozeleni pred drugimi in cveti dlje. Ljudje prihajajo pod njegovo krošnjo, ker se tam počutijo mlajše.'],
      ['Kaj sanja Marjeta?', 'Na kostanju vidi zlatega hrošča. V sanjah je drevo kmalu polno zlatnikov, zato Marjeta pomisli na skriti zaklad.'],
      ['Zakaj gre tja ponoči?', 'Prepričana je, da bo pod drevesom našla bogastvo. Z orodjem se odpravi h kostanju in začne kopati med koreninami.']
    ],
    links:['usmerijo','koplje pod njim'],
    people:[
      ['Sanje','Zlati hrošč','beetle','Marjeta si sanje razloži kot namig, kje je denar. Zlato ustvari pričakovanje, ki ga odkritje pod drevesom povsem spremeni.'],
      ['Marjeta','Iskalka zaklada','marjeta','Enooka ženska sanje vzame dobesedno. Prav zaradi njene želje po zakladu tudi drugi izvedo, kaj se skriva pod krošnjo.'],
      ['Kostanj','Čudežno drevo','tree','Nad zemljo vidimo izredno moč življenja. Ko pogledamo pod zemljo, se pokaže njegova povezava s smrtjo.'],
      ['Mož s čopom','Glas med opazovalci','elder','Razloži, od kod drevesu tolikšna moč. Z njegovo razlago se čudež preobrne v grozljivo spoznanje.'],
      ['Pripovedovalec','Sklepni glas','voice','Na koncu napove še več bujnih kostanjev. V času vojne to zveni kot napoved novih žrtev.']
    ],
    beats:[
      ['Zunaj mesta','Čudežno cvetenje sproži vprašanje, od kod drevesu toliko življenjske moči.',[2]],
      ['V Marjetinih sanjah','Hrošč je zlat, zato Marjeta njegovo barvo poveže z denarjem.',[1,0]],
      ['Pod kostanjem · Ponoči','Zaradi sanj išče zlatnike. Odkritje kosti zato še bolj pretrese njo in bralca.',[1,2]],
      ['Ob jami · Zjutraj','Če kosti hranijo drevo, kaj pomeni obet številnih novih cvetočih kostanjev med vojno?',[3,4,2]]
    ]
  },
  6:{
    place:'Stanovanje družine Samsa · Med Gregorjevo sobo in dnevno sobo',
    start:[
      ['Kdo preživlja družino?', 'Gregor Samsa z vlakom obiskuje stranke in jim prodaja blago. To je delo trgovskega potnika. Z zaslužkom preživlja starše in sestro ter odplačuje dolg staršev.'],
      ['Zakaj zamuja?', 'Nekega jutra se zbudi v telesu velikanskega mrčesa. Vzroka ne izvemo. S takšnim telesom se komaj spravi iz postelje.'],
      ['Zakaj vsi trkajo?', 'Gregor zamudi vlak. K njemu domov pride predstavnik podjetja, prokurist. Zahteva pojasnilo, a Gregorjevega glasu nihče več ne razume.']
    ],
    links:['skrbi zanj','preživlja'],
    people:[
      ['Grete','Gregorjeva sestra','maid','Rada igra violino. Gregor ji je želel plačati glasbeno šolanje. Sprva ga edina redno hrani, pozneje pa prav ona zahteva, da mora proč.'],
      ['Gregor','Trgovski potnik','gregor','Delo ga izčrpava, a zaradi dolga staršev ne more preprosto dati odpovedi. Po preobrazbi še razmišlja kot človek in razume družino, ona pa njega ne.'],
      ['Starša','Odvisna od sina','parents','Dokler Gregor dela, sta odvisna od njegove plače. Po preobrazbi morata tudi sama spet služiti denar.'],
      ['Oče','Gregorjev oče','father','Gregorja s silo potiska nazaj v sobo. Ko se prestraši za ženo, ga napade z jabolki.'],
      ['Mati','Gregorjeva mati','nana','Želi si videti sina, vendar jo njegova zunanjost prestraši. Skrbi jo, da bi s praznjenjem sobe izgubili upanje na njegovo vrnitev.'],
      ['Prokurist','Predstavnik podjetja','official','Pride preverit, zakaj Gregorja ni v službi. Njegov prihod poveča pritisk, da Gregor odpre vrata.'],
      ['Podnajemniki','Plačujejo za sobo','group','Družina jih sprejme zaradi denarne stiske. Ko zagledajo Gregorja, zagrozijo, da ne bodo plačali.'],
      ['Postrežnica','Pomoč v hiši','cook','Družini pomaga pri čiščenju. Zjutraj odkrije, da je Gregor umrl, in o tem obvesti domače.']
    ],
    beats:[
      ['Jutro · Za zaklenjenimi vrati','Ker vsi računajo na njegovo plačo, Gregorja celo v tem telesu najprej skrbi zamuda.',[1,5,3]],
      ['Gregorjeva soba','Grete bi mu rada dala prostor za plezanje. Gregor v odstranitvi pohištva občuti izgubo svojega človeškega življenja.',[0,1,4,3]],
      ['Iz sobe proti violini','Gregorja iz skrivališča privabi glasba, ki ga še povezuje s sestro. Tako ga zagledajo tudi podnajemniki.',[1,0,6]],
      ['Naslednje jutro','Ko ga zavrne še Grete, Gregor izgubi zadnjo oporo. Družina po njegovi smrti začne načrtovati drugačno prihodnost.',[1,7,2,0]]
    ]
  },
  7:{
    place:'Od pogovora o kmetovanju do vprašanja, koliko je vreden človek',
    start:[
      ['Od kod gnoj?', 'Kmet z gnojem pognoji zemljo, da več zraste. Kosovel in sestra sta slišala kmeta, ki je njunemu očetu pokazal knjižico Gnoj, ki je zlato.'],
      ['Zakaj bi bil gnoj zlato?', 'Na njivi je koristen, ker omogoči pridelek. Govorec nato besedi obrne. Tako se vprašaš, ali je tudi zlato lahko brez vrednosti.'],
      ['Kaj pomenijo enačbe?', 'Sledi primerjavam. Najprej se zamenjata gnoj in zlato, nato nič in neskončnost. Na koncu je na preizkušnji vrednost denarja v primerjavi z dušo.']
    ],
    links:['gnojenje','vrednost'],
    people:[
      ['Gnoj','Gnojilo za polje','sprout','Kmetu pomeni boljšo letino. Po zapiskih je bil še ena spodbuda za pesem verz o gnoju, ki ga je Kosovel našel v reviji.'],
      ['Pridelek','Kar kmet potrebuje','wheat','Pridelek pojasni prvo enačbo. Gnoj postane za kmeta dragocen šele, ko pomislimo, kaj lahko z njegovo pomočjo zraste.'],
      ['Zlato','Materialna vrednost','gold','Običajno pomeni bogastvo. Ko govorec obrne vrstni red besed, začneš dvomiti, da je zlato vedno najdragocenejše.'],
      ['Govorec','Kritični glas','voice','Ne pove svojega imena. Z enačbami in posmehljivim zaključkom izzove bralca, ki bi vse presojal po denarju.'],
      ['Duša','Notranje bogastvo','heart','Predstavlja, kar ima človek vrednega v sebi in česar ne moremo izmeriti z denarjem.'],
      ['AB','Umetnost','book','Črke po zapiskih predstavljajo umetnost, številke denar. Znak za manj pokaže, kaj družba manj ceni.']
    ],
    beats:[
      ['Gnoj in zlato','Vprašaj se, kaj bi na polju bolj pomagalo lačnemu človeku. Zato prva trditev lahko drži.',[0,1,2]],
      ['Nič in neskončnost','Če zlato lahko izgubi vso vrednost, lahko govorec zamenja tudi skrajnosti 0 in ∞. To je pesniški paradoks.',[2,3]],
      ['Črke in številke','Zdaj merila iz prvih vrstic uporabi za družbo. Komu daje prednost, umetniku ali tistemu z denarjem?',[5,2]],
      ['Od denarja k človeku','Ko se pojavi duša, postane jasno, zakaj navadne številke za merjenje človekove vrednosti ne zadoščajo.',[4,2]],
      ['Glasni zaključek','Po vseh navidezno resnih računih zaslišimo riganje. Tako govorec osmeši čaščenje denarja.',[3,2]]
    ]
  },
  8:{
    place:'Tolminska → Gorica · April 1714, leto po tolminskem uporu',
    start:[
      ['Kaj se je zgodilo prej?', 'Leta 1713 so se kmetje na Tolminskem uprli, ker so morali plačevati previsoke davke. Oblast je upor zatrla. Janeza Gradnika in druge upornike so obsodili na smrt.'],
      ['Zakaj gre Matko v Gorico?', 'Oblast ukaže možem s Tolminskega, naj v Gorici gledajo kaznovanje upornikov. Z njimi ponoči odide tudi Tinin oče Matko, ki doma vodi gostilno.'],
      ['Zakaj gre Tina za njim?', 'Tina pričakuje Janezovega otroka. Sama se odpravi za očetom, ker se želi še zadnjič posloviti od Janeza. Verjame, da bo potem otrok živel v miru.']
    ],
    links:['oče in hči','zaljubljenca'],
    people:[
      ['Matko','Tinin oče','father','Krčmar iz Volč je z drugimi možmi na poti v Gorico. Jezen je zaradi kaznovanja upornikov. Tina hodi za njim in v temi sliši njegovo petje.'],
      ['Tina','Noseča hči','tina','Matko je njen oče. Janez je njen zaročenec in oče otroka, ki ga nosi. Za očetom gre na lastno pobudo. Boji se, da bo za slovo prepozna.'],
      ['Janez Gradnik','Oče otroka','janez','Eden od voditeljev tolminskega upora je med obsojenci v Gorici. Tina hodi proti njemu. Z njo na poti je le v njenih mislih.'],
      ['Stražar','Pri Pevmi','guard','Varuje kraj, kjer je razstavljena Janezova glava. Tini prepreči, da bi se od ljubljenega poslovila s poljubom.'],
      ['Otrok','Tinin in Janezov','baby','Tina je v sedmem mesecu nosečnosti. Želi si, da bi imel otrok kljub očetovi usodi mirno življenje. Zaradi nosečnosti težko hodi.'],
      ['Marija','V Tininem videnju','mary','Med porodom se izčrpani Tini v videnju prikaže Marija. Tina v njej vidi mater, ki razume njeno bolečino.']
    ],
    beats:[
      ['S Tolminskega proti Gorici · Ponoči','Matko mora gledat kaznovanje. Tina mu sledi, da bi še videla Janeza. Vsak ima svoj razlog za isto pot.',[0,1,2]],
      ['Na poti proti Gorici','Tina zaradi nosečnosti težko hiti. Zvon, ki oznanja smrt, ji pove, da Janeza ne bo več videla živega.',[1,2,4]],
      ['Pevma pri Gorici','Tina izve, da je pri Pevmi razstavljena Janezova glava. Čeprav je za srečanje prepozna, se še vedno želi posloviti.',[1,2,3]],
      ['Gorica · Jezuitska cerkev','Stražar jo je odgnal. Po dolgi hoji in neuspelem slovesu je preutrujena, da bi se takoj vrnila domov.',[1,3]],
      ['Nazaj proti domu · Pri Ročinju','Po počitku se Tina sama vrača na Tolminsko. Do doma ji ne uspe priti, ker se že na poti začne porod.',[1,4,5]]
    ]
  },
  9:{
    place:'Karnice na Koroškem · Od obiska pri koči v preteklost kmetije',
    start:[
      ['Kdo pride do koče?', 'Voranc in prijatelj med sprehodom prideta do ostankov nekoč bogate kmetije. Zanima ju, kaj se je tu zgodilo. Starka jima začne pripovedovati.'],
      ['Zakaj je kmetija spet cela?', 'Zdaj smo v starkinem spominu. Na kmetijo pride služit sedemnajstletna Meta. Zaljubita se z dvajsetletnim Ožbejem, sinom gospodarja Karničnika.'],
      ['Kaj očeta tako moti?', 'Ožbej naj bi po očetovi smrti dobil kmetijo. Oče meni, da je revna služkinja preslaba za njegovega sina. Ko Meta zanosi, skuša par ločiti.']
    ],
    links:['par','sin in oče'],
    people:[
      ['Meta','Revna služkinja','meta','Hudabivška Meta prihaja iz revne družine. Na Karnicah služi za preživetje. Če bi se odpovedala Ožbeju, bi ustregla gospodarju, vendar pri ljubezni vztraja.'],
      ['Ožbej','Dedič kmetije','ozbej','Je najstarejši Karničnikov sin. Ljubi Meto, vendar je odvisen od očeta, ki mu namenja kmetijo. Pod pritiskom se pogosto umakne.'],
      ['Karničnik','Ožbejev oče','father','Kot gospodar odloča, kdo bo dobil posest. Boji se za ugled rodbine in skuša s kaznovanjem preprečiti zvezo sina z Meto.'],
      ['Starka','Pripoveduje ob koči','nana','Sprejme obiskovalca in ju s svojo pripovedjo popelje v preteklost. Kako je sama povezana z Meto, pojasni v zadnjem prizoru.'],
      ['Obiskovalca','Voranc in prijatelj','pair','Na Karnicah vidita razvaline. Njuna radovednost sproži starkino pripoved. Ko jo konča, se vrnemo k njima.'],
      ['Otroci','Meta in Ožbej sta starša','children','Karničniki jim ne dajo opore, zato se morajo že zgodaj sami znajti. Meta jih uči ponosa. Prav po njih ima delo naslov.']
    ],
    beats:[
      ['Okvir · Obisk pri koči','Obiskovalca vidita ostanke nekoč velike posesti. Njuno vprašanje o propadu kmetije sproži pripoved.',[4,3]],
      ['Skok v preteklost · Karnice','Starka pripoveduje o času, ko kmetija še stoji. Meta tu dobi delo in tako spozna gospodarevega sina.',[0,1,2]],
      ['Na kmetiji · Prva nosečnost','Nosečnost razkrije zvezo. Oče ima poroko dediča s služkinjo za sramoto, zato hoče oba kaznovati.',[2,0,1]],
      ['Čez dve leti · Vrnitev','Rojstvo drugega otroka pokaže, da prva kazen ni ločila para. Zato poskušajo Karničniki Meto znova prisiliti, da bi se Ožbeju odpovedala.',[0,1,2]],
      ['Od doma v vojsko','Ožbej se kazni izogne z begom. Ko se vrne pijan, oče odloči, da mora v vojsko.',[1,2]],
      ['Pozneje · Ob jezeru','Ožbejevo pitje se nadaljuje. Z njegovo smrtjo se pripoved od usode para preusmeri k Meti in otrokom.',[1,0,5]],
      ['Odraščanje otrok','Brez očeta in brez podpore njegove rodbine morajo otroci zgodaj zaslužiti za preživetje.',[5,0]],
      ['Nazaj v okvir · Pri koči','Starka konča pripoved. Zdaj izvemo, od kod tako dobro pozna usodo otrok in kaj je ostalo od obeh rodov.',[3,4,5]]
    ]
  },
  10:{
    place:'Prekmurje · Ob koncu prve svetovne vojne in v letih po njej',
    start:[
      ['Kdo se vrača domov?', 'Režonja se iz vojne vrne k ženi in otrokom. Revni so in nimajo svoje njive. Želi si, da bi lahko družino preživljal z delom na svoji zemlji.'],
      ['Zakaj pomaga sosedu?', 'Med nemiri ljudje ropajo trgovino. Sosed Bergmann je trgovec in njegova družina je v nevarnosti. Režonja pomaga zakoncema na varno in ve, kje je denar.'],
      ['Kako pride do zemlje?', 'Država razdeli zemljo in družina zakonito dobi njive. Zaplete se pri denarju za ureditev doma, saj Režonja obdrži tudi sosedov denar.']
    ],
    links:['zaupa mu','skrbi zanjo'],
    people:[
      ['Bergmann','Sosed in trgovec','official','Judovski trgovec med nemiri potrebuje pomoč. Režonja pozna skrivališče njegovega denarja. Kar o trgovcu pozneje trdi Režonja, je njegov poskus opravičiti krajo.'],
      ['Režonja','Vojak in kmet','farmer','Po letih vojne in revščine hoče končno sam odločati o svojem delu. Težko prizna, da je k družinski varnosti poleg njegovega dela pripomogel tudi ukradeni denar.'],
      ['Geta','Režonjeva žena','nana','Skrbi za družino in skupaj z možem in otroki dela na novi njivi. Želi si, da bi bila tudi hči preskrbljena.'],
      ['Katica','Režonjeva hči','flowergirl','Očetu pomaga pri poljskem delu. Z možem pozneje prevzameta večino posesti. Oče ji zamolči izvor denarja.'],
      ['Zet','Katičin mož','ozbej','Ko skupaj s Katico prevzame gospodarstvo, mora Režonja prepustiti odločanje mlajšima. Zadnjo njivo še vedno obdeluje sam.']
    ],
    beats:[
      ['Doma po vojni','Med povojnimi nemiri je sosedova trgovina tarča ropanja. Režonja pri skrivanju premoženja izve, kje je denar.',[1,0]],
      ['Pri apneni jami','Ker pozna skrivališče, lahko vzame zabojček. Spomini na vojno mu služijo kot izgovor za krajo.',[1,0]],
      ['Na novi zemlji','Zemljo dobi ob razdelitvi posesti. Prikriti denar porabi za izboljšanje življenja na tej zemlji.',[1,2,3]],
      ['Na starost','Ko večino posesti prevzameta mlajša, je zadnja njiva zanj še zadnji kraj, kjer je sam svoj gospodar.',[1,3,4]]
    ]
  },
  11:{
    place:'Med cvetočimi češnjami · Druga svetovna vojna',
    start:[
      ['Kdo vabi koga?', 'V pesmi zaljubljen fant vabi dekle, naj gresta bosa med češnje. »Obsorej« pomeni ob tem času. V mislih si predstavljaj pomlad.'],
      ['Zakaj hodita bosa?', 'Z rokami se lahko dotakneta drug drugega, z nogami pa čutita tla. Zemlja ju tako spomni na ljudi, ki med vojno trpijo.'],
      ['Čemu bi lomila veje?', 'Med vojno je tuja vojska ljudi zapirala kot talce, da bi ustrahovala druge. Dekle bo odneslo cvetje na grobove ubitih talcev.']
    ],
    links:['vabilo','spomin'],
    people:[
      ['Govorec','Zaljubljeni jaz','ozbej','Reče »pojdiva«. Govori v svojem imenu in vabi ljubljeno dekle, da bi nekaj storila skupaj.'],
      ['Dekle','Nagovorjena oseba','meta','Govorec jo prime za roke. Ob koncu izvemo, da bo prav ona nesla cvetje na grobove. Kajuh je po zapiskih pesem namenil Silvi Ponikvar.'],
      ['Talci','Padli za svobodo','flower','Med vojno je okupator ljudi zapiral in jih v povračilo za dejanja odpora tudi streljal. V pesmi na ubite spominjajo temni grobovi.'],
      ['Češnja','Vir cvetočih vej','tree','Najprej ustvarja nežno pomladno vzdušje. Ko zaljubljenca nabereta veje za grobove, postanejo cvetovi dar umrlim.']
    ],
    beats:[
      ['Prva kitica · Med češnjami','Beseda »pojdiva« pove, da sta dva. Že izraz »trpeča zemlja« pa namigne, da v njun svet sega vojna.',[0,1,3]],
      ['Druga kitica · Pogled na grobove','Temni grobovi pojasnijo, zakaj je bila zemlja že v prvi kitici opisana kot trpeča.',[2,3]],
      ['Tretja kitica · Od češenj do grobov','Šele zdaj izvemo namen sprehoda. Iz cvetočih vej bo nastal dar tistim, ki so umrli za svobodo.',[0,1,2]]
    ]
  },
  12:{
    place:'Primorska · Iz spomina na materino pripoved v vas in na pokopališče',
    start:[
      ['Čigavo zgodbo poslušamo?', 'Pripovedovalec se spominja zgodbe svoje matere. Govori o petih prijateljih, ki jih vaščani zaradi njihovega govora in vedenja vidijo kot posebneže.'],
      ['Kaj si želi Tantadruj?', 'Rad bi, da bi se trpljenje končalo. V svoji predstavi mir poveže s smrtjo. Svoje misli zaupa vaškemu duhovniku, župniku. Ta mu skuša načrte preprečiti.'],
      ['Kako pride do nesporazuma?', 'Župnik govori o trpljenju na poti do groba. Tantadruj to razume dobesedno, kot pot do pravega groba. Prijatelji mu zato sledijo na pokopališče.']
    ],
    links:['odvrača','prijatelja'],
    people:[
      ['Župnik','Vaški duhovnik','priest','Skuša preprečiti, da bi se Tantadruju kaj zgodilo. S slikovitimi besedami o trpljenju in grobu ga nehote zmede.'],
      ['Tantadruj','Zbira zvonce','tilka','Za druge zbira zvonce. Njegov vzdevek izvira iz začetka njegovih povedi, »ta in ta in drug«. Besede drugih jemlje dobesedno.'],
      ['Matic','Enaka palica','boy','Rad bi povsod enako ošilil palico. Na pokopališču prav on z zvonjenjem zbudi vas.'],
      ['Luka','Božorno-boserna','ozbej','Eden od petih prijateljev. Njegov vzdevek združuje italijanska pozdrava za dober dan in dober večer.'],
      ['Furlan','Rusepatacis','farmer','Član skupine, ki ga prepoznamo po ponavljanju besed o repi in krompirju.'],
      ['Žakaj','Rad sprašuje','traveller','Peti prijatelj. Njegovo ime si zapomniš po vprašanju »zakaj«, ki ga ves čas ponavlja.'],
      ['Stražnik','Predstavnik oblasti','guard','Ko zvonjenje prebudi vas, prijatelje razžene. Zanj je pomembno, da je v vasi spet red.'],
      ['Pripovedovalec','Materin poslušalec','voice','Kot otrok je slišal zgodbo od matere. Zdaj jo pripoveduje nam. To je zunanji del pripovedi.']
    ],
    beats:[
      ['Spominski okvir','Najprej izvemo, kako je zgodba prišla do pripovedovalca. Nato nas prestavi med prijatelje.',[7,1]],
      ['Med vaščani','Tantadruj želi drugim lajšati trpljenje. O svoji želji po miru se pogovarja z župnikom.',[1,0]],
      ['Na pokopališču','Prijatelji skušajo pomagati, ker Tantadruj župnikove besede razume kot navodilo. Zvonjenje jih izda.',[1,2,3,4,5]],
      ['Prebujena vas','Ko Matic zbudi ljudi, poseže stražnik. Prijatelji morajo vsak v svoj kraj in izgubijo bližino skupine.',[2,6,1]]
    ]
  },
  13:{
    place:'Neznano morje · Pogled od obzorja do dna in nazaj',
    start:[
      ['Kdo gleda proti otoku?', 'Neimenovani glas zatrjuje, da otok obstaja. Daleč na morju je skozi meglo vidna le pika. Predstavljaj si, da iščeš nekaj, kar si zelo želiš.'],
      ['Zakaj otok izginja?', 'Voda ga enkrat pokaže in drugič prekrije. Podobno se v govorcu izmenjujeta prepričanje, da je cilj dosegljiv, in dvom.'],
      ['Kaj naj spremljam?', 'Opazuj, kam se usmerja pogled. S pogledom proti dnu upanje slabi. Ko se pojavita zvezda in ladja, se vrne možnost iskanja.']
    ],
    links:['iskanje','valovi'],
    people:[
      ['Govorec','Glas pesmi','voice','Imena ne izvemo. Njegovo spreminjanje razberemo iz razlike med trdnim »je« in poznejšim dvomom.'],
      ['Otok','Oddaljeni cilj','island','Lahko pomeni srečo, smisel ali pesniški navdih. Pri razlagi si pomagaj s ciljem, ki se ti včasih zdi dosegljiv, drugič pa zelo daleč.'],
      ['Morje','Vir negotovosti','wave','Otok se v njem dvigne in potone. Valovanje lahko bereš kot podobo nihanja med vero in dvomom.'],
      ['Ladja','Nova možnost','boat','Pojavi se šele ob koncu. Z njo je iskanje spet mogoče, čeprav pesem ne opiše pristanka na otoku.']
    ],
    beats:[
      ['Prva kitica · Obzorje','Glas je prepričan, oči pa komaj kaj zaznajo. Že tu je razlog za dvom.',[0,1]],
      ['Druga kitica · Gladina','Ko se otok potopi, se zamaje tudi občutek, da bo vedno tam.',[1,2]],
      ['Tretja kitica · Negotovost','Ker se podoba izgublja, tudi glas podvomi o tem, kar je na začetku trdil.',[0,1]],
      ['Četrta kitica · Dno','Pogled seže le do stvari na dnu. Otoka ni videti in upanje je najšibkejše.',[2,1]],
      ['Peta kitica · Spet nad vodo','Zvezda lahko kaže smer, ladja pa omogoča pot. Zato lahko glas spet zatrdi, da otok je.',[3,0,1]]
    ]
  }
}
