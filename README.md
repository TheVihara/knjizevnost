# Listaj • Književnost v slikah

[Odpri knjižnico](https://thevihara.github.io/knjizevnost/)

Slovenska učna stran s 13 literarnimi deli, interaktivnimi 3D-prizori, razlagami, vajami za ustno ocenjevanje in kvizi. Za uporabo ni potrebna prijava. Zaznamki in napredek se shranjujejo v lokalno shrambo brskalnika.

## Lokalni ogled

V korenski mapi poženi `python3 -m http.server 8000 --directory docs` in odpri http://localhost:8000/. GitHub Pages uporablja mapo docs na veji main.

Vsebina je v datotekah data.js, guide.js, poems.js in motifs.js. Povezave do besedil so na strani Viri in podatki. Štirje prepisi pesmi v javni domeni so povzeti po Wikiviru. Ilustracije so ustvarjene z umetno inteligenco.

## Modeli

Skript models.py je namenjen prazni seji Blenderja 5.3 v korenski mapi projekta. Ob zagonu odstrani predmete iz trenutne scene in znova izvozi modele v docs/models. Za prikaz se uporablja Three.js r180. Licence knjižnice in pisav DM Sans ter Lora so ob datotekah v mapi docs.
