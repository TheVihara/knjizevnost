# Listaj • Književnost v slikah

[Odpri knjižnico](https://thevihara.github.io/knjizevnost/)

Slovenska učna stran s 13 literarnimi deli, interaktivnimi 3D-prizori, razlagami, vajami za ustno ocenjevanje in kvizi. Za uporabo ni potrebna prijava. Zaznamki in napredek se shranjujejo v lokalno shrambo brskalnika.

## Lokalni ogled

V korenski mapi poženi `python3 -m http.server 8000 --directory docs` in odpri http://localhost:8000/. GitHub Pages uporablja mapo docs na veji main.

Vsebina je v datotekah data.js, guide.js, poems.js in motifs.js. Povezave do besedil so na strani Viri in podatki. Štirje prepisi pesmi v javni domeni so povzeti po Wikiviru. Ilustracije so ustvarjene z umetno inteligenco.

## Razlage ob branju

Vseh 13 uvodov, povezave med osebami in namigi za 60 korakov so v `docs/guides.js`. Vrstni red korakov sledi `works.steps`. Portreti so v `docs/portraits.js`. Slovarček v `docs/words.js` vsebuje izraze iz posameznih del in skupne književne pojme. Prve tri razlage posameznega dela so vidne pred obnovo. Dodatne oblike besede za iskanje v besedilu so ločene z znakom `|`.

## Modeli

Skript models.py je namenjen prazni seji Blenderja 5.3 v korenski mapi projekta. Ob zagonu odstrani predmete iz trenutne scene in znova izvozi modele v docs/models. Za prikaz se uporablja Three.js r180. Licence knjižnice in pisav DM Sans ter Lora so ob datotekah v mapi docs.

## Animirane zgodbe

[Pet obnov v 27 prizorih](https://thevihara.github.io/knjizevnost/#animacije) sledi šolskim zapiskom. Vsebina, razlage in vprašanja so v `docs/stories.js`. Predvajanje, upravljanje s tipkovnico in dotikom ter vajo razvrščanja slik ureja `docs/player.js`. Premike likov in postavitev prizorov določa `docs/theatre.js`.

Za izvoz likov in predmetov prek Blender MCP zaženi `story_models.py` v ločeni prazni seji Blenderja v korenu projekta. Uporablja funkcije iz `models.py` in prepiše datoteke v `docs/stage`. V `docs/posters` so posnetki posameznih prizorov v načinu z zmanjšanim gibanjem pri velikosti 800 × 450. Služijo tudi kot nadomestni prikaz brez WebGL.
