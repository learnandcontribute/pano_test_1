/* ============================================================
   PANO arhitektura — shared data + behaviour
   ============================================================ */

/* Podaci iz WEB_PANO-tab.xlsx. Projekt se prikazuje na webu tek kad je ready:true
   (kad stignu slike i tekst za tu šifru). */

const PROJEKTI = [
 {
  "id": "01",
  "t": "DVOJNA KUĆA U TRIBUNJU",
  "t_en": "DOUBLE VILLA TRIBUNJ",
  "sub": "kuća za odmor za dva prijatelja",
  "sub_en": "two unit summer lifestyle villa",
  "lok": "Tribunj, Croatia",
  "god": "2022-2027",
  "tip": "stanovanje",
  "tip_en": "residential",
  "sta": "u realizaciji",
  "sta_en": "on going",
  "aut": "Marko Vitković, Ivana Koci",
  "foto": "GYF-3D",
  "ready": true,
  "img": "assets/01-1.jpg",
  "gallery": [
   "assets/01-1.jpg",
   "assets/01-2.jpg",
   "assets/01-3.jpg",
   "assets/01-4.jpg"
  ],
  "opis": [
   "1 kuća - 2 investitora 2 stana 2 bazena 2 krovne terase",
   "Kako postići maksimalnu autonomiju i privatnost sa dvije jedinice na uskoj parceli, a da obje imaju i prizemlje i krov i bazen i pogled?",
   "Naše rješenje je bilo dvojni objekt sa stambenim sadržajima na dvije etaže i trećom bonus etažom krovne terase na kojoj su vanjski lifestyle sadržaji – sauna, jacuzzi, vanjska kuhinja, lounge sa pergolom i pogledom na more.",
   "Prvi kat sa spavaćim sobama je razrahljen pa na taj način razdvaja dva vlasnika.",
   "Prizemlje je zaklonjeni dnevni boravak, maksimalno je povezan terenom kliznim velikim staklenim stijenama. Mali bazeni reflektiraju titravu svjetlost i stvaraju atmosferu."
  ],
  "opis_en": [
   "1 House – 2 Owners 2 Apartments 2 Pools 2 Rooftop terraces",
   "How can two residential units on a narrow plot achieve maximum privacy and independence, while both enjoying direct access to the ground floor, a rooftop terrace, a private pool and sea views?",
   "Our solution is a semi-detached building with two residential levels and a third, bonus level dedicated to rooftop living. Each rooftop terrace features outdoor lifestyle amenities, including a sauna, jacuzzi, outdoor kitchen and a pergola-shaded lounge area overlooking the sea.",
   "The first-floor bedroom areas are deliberately fragmented, creating a spatial separation between the two owners and enhancing their privacy.",
   "At ground level, the sheltered living spaces open directly onto the surrounding landscape through large sliding glass walls. Small pools reflect the shimmering light, adding a sense of movement and atmosphere to the indoor spaces."
  ]
 },
 {
  "id": "02",
  "t": "KUĆA U JADRANSKOJ",
  "t_en": "JADRANSKA HOUSE",
  "sub": "obiteljska kuća u Zagrebu",
  "sub_en": "family house in Zagreb",
  "lok": "Zagreb, Croatia",
  "god": "2024-2026",
  "tip": "stanovanje",
  "tip_en": "residential",
  "sta": "u realizaciji",
  "sta_en": "on going",
  "aut": "Marko Vitković, Ivana Koci",
  "foto": "GYF-3D",
  "ready": true,
  "img": "assets/02-1.jpg",
  "gallery": [
   "assets/02-1.jpg",
   "assets/02-2.jpg"
  ],
  "opis": [
   "Obiteljska kuća u Jadranskoj ulici primjer je promišljenog uklapanja višeetažnog programa u gabarite male parcele.",
   "Tri nadzemne etaže i podrum organizirane su vertikalno: prizemlje objedinjuje garažu, radnu ili gostinjsku sobu te komunikacijsku jezgru sa stubištem i dizalom, kat sadrži tri spavaće sobe s kupaonicama, a potkrovlje dnevni boravak, kuhinju i blagovanje s krovnom terasom i pogledom na grad.",
   "Dvostrešni krov s izdvojenom, većom krovnom kućicom daje kući prepoznatljiv karakter. Dvomaterijalno pročelje, bijela fasadna cigla na gornjim etažama i betonske ploče u prizemlju i suterenu, vizualno ublažava volumen zgrade i smiruje njezinu pojavnost u ulici."
  ],
  "opis_en": [
   "This family house on Jadranska Street is a considered example of fitting a multi-storey programme onto a small plot.",
   "Three above-ground levels and a basement are organised vertically: the ground floor combines a garage, a study or guest room, and a circulation core with stairs and a lift; the first floor holds three bedrooms with bathrooms; and the attic level houses the living room, kitchen and dining area, along with a roof terrace offering views over the city.",
   "A gabled roof with a distinctive, oversized dormer gives the house its recognisable character. The two-material façade, white facing brick on the upper floors and concrete panels at ground and basement level, visually softens the building's mass and calms its presence in the street."
  ]
 },
 {
  "id": "03",
  "t": "KUĆA U KRALJEVOM VRHU",
  "t_en": "KRALJEV VRH FAMILY HOUSE",
  "sub": "obiteljska kuća u PP Medvednica",
  "sub_en": "village family home in nature park",
  "lok": "Kraljev vrh, Croatia",
  "god": "2026",
  "tip": "stanovanje",
  "tip_en": "residential",
  "sta": "glavni projekt",
  "sta_en": "building permit",
  "aut": "Marko Vitković, Ivana Koci",
  "foto": "ARBOL -3D",
  "ready": true,
  "img": "assets/03-1.jpg",
  "gallery": [
   "assets/03-1.jpg",
   "assets/03-2.jpg",
   "assets/03-3.gif"
  ],
  "opis": [
   "Na prostranoj parceli u ruralnoj okolici Zagreba obiteljska kuća nastaje iz jednostavnog, a uvjerljivog poteza: sadržaj je podijeljen u dva dvostrešna volumena koja se međusobno razmiču. Taj razmak nije ostatak, nego središnja tema projekta. Iz njega proizlaze međuodnosi volumena, ritam vanjskih prostora i čitava organizacija parcele.",
   "Prvi volumen okuplja dnevnu, zajedničku zonu: garažu, ulazni prostor, garderobu te kuhinju s blagovanjem. Drugi je rezerviran za mirniji, privatni dio, radne i spavaće sobe s dvije kupaonice. Između njih, kao kontaktni prostor pokriven ravnim krovom, smješten je veliki dnevni boravak. Taj lagani, gotovo prozirni spoj funkcionira kao jezgra kuće: povezuje dva tradicijska oblika, a istodobno ih jasno čita kao zasebne cjeline. Kontrast ravnog krova i strmih zabata dodatno naglašava njihovu autonomiju.",
   "Razmicanje volumena oblikuje i vanjski prostor. Nastaju dvije terase različita karaktera: otvorenija južna, okrenuta danju i zajedničkom životu, te intimnija sjeverozapadna, s koje se otvara pogled na krajolik i crkvu na obližnjem brežuljku.",
   "Prema kontekstu kuća je suzdržana. Tradicijska tipologija dvostrešnog krova, svedena na čiste volumene, tamna krovna ploha i mirna žbukana fasada utapaju je u ruralni pejzaž bez nametanja. Tek kad se uđe, otkriva se njezina druga strana: prostrana, svijetla i atraktivna unutrašnjost, s staklenim stijenama koje dom otvaraju prema vrtu. Skromnost izvana i velikodušnost iznutra tako čine okosnicu ovog projekta."
  ],
  "opis_en": [
   "On a spacious plot in the rural surroundings of Zagreb, this family house emerges from a simple yet convincing move: the programme is divided into two gabled volumes that are drawn apart. The gap is not a leftover but the central theme of the project. From it follow the relationships between the volumes, the rhythm of the outdoor spaces and the organisation of the entire plot.",
   "The first volume gathers the day-to-day, communal zone: the garage, entrance area, wardrobe, and the kitchen with dining. The second is reserved for the quieter, private part, with studies and bedrooms and two bathrooms. Between them, under a flat roof, sits the large living room as a point of contact. This light, almost transparent link works as the heart of the house: it joins two traditional forms while allowing each to be read as a distinct whole. The contrast between the flat roof and the steep gables further underlines their autonomy.",
   "The separation of the volumes also shapes the exterior. Two terraces of different character are created: a more open southern one, turned towards daytime and communal life, and a more intimate north-western one, from which the view opens onto the landscape and the church on the nearby hill.",
   "Towards its context the house is restrained. The traditional gabled typology, reduced to pure volumes, the dark roof plane and the calm rendered façades allow it to settle into the rural landscape without imposing itself. Only on entering does its other side reveal itself: a spacious, bright and attractive interior, with glazed walls that open the home to the garden. Modesty on the outside and generosity within form the backbone of the project."
  ]
 },
 {
  "id": "04",
  "t": "DRVENA KUĆA LAĐEVAC",
  "t_en": "LAĐEVAC LODGE",
  "sub": "vikendica na Kordunu",
  "sub_en": "Kordun getaway home",
  "lok": "Lađevac, Croatia",
  "god": "2025",
  "tip": "stanovanje",
  "tip_en": "residential",
  "sta": "project",
  "sta_en": "project",
  "aut": "Marko Vitković, Ivana Koci",
  "foto": "GYF-3D",
  "ready": true,
  "img": "assets/04-1.jpg",
  "gallery": [
   "assets/04-1.jpg",
   "assets/04-2.jpg",
   "assets/04-3.jpg",
   "assets/04-4.jpg",
   "assets/04-5.jpg",
   "assets/04-6.jpg"
  ],
  "opis": [
   "Na temu kuće za slobodno vrijeme izvan naselja, odgovorili smo sa objektom sa dva ravnopravna, funkcionalno opremljena prostora za boravak, kuhanje i objedovanje.",
   "Kuća tako ima zatvoreni „zimski“ boravak i poluotvoreni, natkriveni vanjski boravak gdje se život odvija u ljepšem dijelu godine.",
   "Taj vanjski dio funkcionira kao lođa, ima drvene škure kojima kontroliramo pristup i štitimo prostor kuće od vremenskih uvjeta i divljih životinja."
  ],
  "opis_en": [
   "In response to the brief for a leisure house located outside the settlement, we proposed a building with two complementary living environments, each designed for socialising, gathering, food preparation and dining.",
   "The house therefore features two living areas, two kitchens and two dining areas: one fully enclosed indoor space for use during the colder months, and one semi-open, covered outdoor space that becomes the main living area during the warmer part of the year.",
   "The outdoor space functions as a loggia, fitted with wooden shutters that allow us to control access and protect the house from weather conditions and wildlife."
  ]
 },
 {
  "id": "05",
  "t": "VILA NA ŠOLTI 02",
  "t_en": "LUXURY ISLAND VILLA 2",
  "sub": "kuća za odmor s bazenom",
  "sub_en": "holiday villa with pool",
  "lok": "Gornje selo, Šolta, Croatia",
  "god": "2023-2025",
  "tip": "stanovanje",
  "tip_en": "residential",
  "sta": "realizacija",
  "sta_en": "built",
  "aut": "Marko Vitković, Ivana Koci",
  "foto": "GYF-3D",
  "ready": true,
  "img": "assets/05-1.jpg",
  "gallery": [
   "assets/05-1.jpg",
   "assets/05-2.jpg"
  ],
  "opis": [
   "Smještena u unutrašnjosti otoka Šolte, vila za odmor osmišljena je kao jednostavan, jasno čitljiv sklop: prizemno krilo L tlocrta nad kojim lebdi pravokutni volumen kata. Donja, tektonska masa izvedena je u slojevitom kamenom zidu tople, pjeskovite boje, dok se gornji, glatko žbukani volumen konzolno nadvija nad prizemljem i svojom odmjerenom težinom nadzire krajolik.",
   "Kuća se pitomo stapa s terenom. L tlocrt zatvara privatno dvorište u kojem se odvija život na otvorenom: bazen, mediteranski vrt, nenatkrivene terase i sunčališta te prostrana natkrivena terasa. Njezin perforirani zid prema susjedu filtrira jaku sunčevu svjetlost, stvara igru svjetla i sjene i istodobno štiti intimu parcele. Staklene stijene velikih raspona dokidaju granicu između unutarnjeg i vanjskog prostora, a maslinici, trave i kamenjar u okruženju daju sklopu prepoznatljiv otočni kontekst.",
   "Ovo nije obična obiteljska kuća, nego prava vila: raskošan ulazni hol i prostrani dnevni boravak pozivaju na druženje i okupljanje. Središnji akcent interijera su zavojite čelične stepenice koje vode na galeriju, skulpturalan element koji prostoru daje dramatičnost i ekskluzivnost."
  ],
  "opis_en": [
   "Set in the interior of the island of Šolta, this holiday villa is conceived as a simple, clearly legible composition: an L-shaped ground-floor wing beneath a rectangular upper volume that appears to hover above it. The lower, tectonic mass is built in layered stone walling in a warm, sandy tone, while the smooth, rendered upper volume cantilevers over the ground floor and surveys the landscape with measured weight.",
   "The house settles gently into the terrain. The L-shaped plan encloses a private courtyard where outdoor life unfolds: a swimming pool, a Mediterranean garden, uncovered terraces and sun decks, and a generous covered terrace. Its perforated wall, facing the neighbouring plot, filters the strong sunlight, creates an interplay of light and shadow, and safeguards the privacy of the site. Large-span glazing dissolves the boundary between interior and exterior, while the surrounding olive trees, grasses and rockscape give the composition a distinctly island context.",
   "This is no ordinary family house but a true villa: a lavish entrance hall and a spacious living area invite gathering and socialising. The focal point of the interior is a sweeping spiral steel staircase leading to the gallery, a sculptural element that lends the space drama and exclusivity."
  ]
 },
 {
  "id": "06",
  "t": "VILA NA ŠOLTI 01",
  "t_en": "LUXURY ISLAND VILLA 1",
  "sub": "kuća za odmor s bazenom",
  "sub_en": "holiday villa with pool",
  "lok": "Gornje selo, Šolta, Croatia",
  "god": "2022-2025",
  "tip": "stanovanje",
  "tip_en": "residential",
  "sta": "glavni projekt",
  "sta_en": "building permit",
  "aut": "Marko Vitković, Ivana Koci",
  "foto": "foto",
  "ready": false,
  "img": "",
  "gallery": [],
  "opis": [],
  "opis_en": []
 },
 {
  "id": "07",
  "t": "RANČ PEHARDOVAC",
  "t_en": "FAMILY RANCH",
  "sub": "smještaj na obiteljskom gospodarstvu",
  "sub_en": "farmhouse stay",
  "lok": "Vrbovečka Dubrava, Croatia",
  "god": "2024",
  "tip": "stanovanje",
  "tip_en": "residential",
  "sta": "glavni projekt",
  "sta_en": "building permit",
  "aut": "Marko Vitković, Ivana Koci",
  "foto": "GYF-3D",
  "ready": true,
  "img": "assets/07-1.jpg",
  "gallery": [
   "assets/07-1.jpg",
   "assets/07-2.jpg",
   "assets/07-3.jpg"
  ],
  "opis": [
   "Ladanjska kuća na obiteljskom gospodarstvu okružena njivama.",
   "Kao i u svim našim projektima kuća za slobodno vrijeme, fokus se stavlja na prostor tranzicije otvorenog u zatvoreni prostor. To je prostor okupljanja i druženja. Veliki open space boravak sadrži upušteni lounge uz kamin, servisni volumen sa toaletom i vinotekom odjeljuje prostor kuhinje sa otokom i blagovanjem. Taj sklop se velikim ostakljenim stijenama otvara prema jednako velikoj terasi koja je djelomično natkrivena.",
   "Niz tankih stupova na terasi osim konstruktivne uloge ima i oblikovnu, uspostavljajući ritam i uokvirujući poglede prema linearnom razvučenom horizontu.",
   "Sa terase se pristupa vidikovcu. On postaje vertikalni orijentir sa kojega puca pogled u prostranstvo obiteljskog poljoprivrednog gospodarstva, a interpretacija je tradicionalnih lovačkih čeka."
  ],
  "opis_en": [
   "A country house set within a family-owned agricultural estate, surrounded by cultivated fields.",
   "As in all our holiday house projects, the focus is on the transitional space between indoors and outdoors — a place for gathering and socialising. The generous open-plan living area features a sunken lounge with a fireplace, while a service box containing a toilet and wine storage separates the living space from the kitchen island and dining area. Large glazed openings connect the interior to an equally generous terrace, partially covered.",
   "Beyond its structural purpose, a sequence of slender columns gives the terrace its architectural rhythm, framing views towards the distant, linear horizon.",
   "An elevated lookout is accessed from the terrace, conceived as a vertical landmark offering expansive views across the family estate, it is an interpretation of traditional hunting stands in the area."
  ]
 },
 {
  "id": "08",
  "t": "KUĆA NA MLJETU",
  "t_en": "MLJET VILLA",
  "sub": "kuća za odmor u nacionalnom parku Mljet",
  "sub_en": "Holiday house on Mljet island",
  "lok": "Goveđari,Mljet, Croatia",
  "god": "2025",
  "tip": "stanovanje",
  "tip_en": "residential",
  "sta": "project",
  "sta_en": "project",
  "aut": "Marko Vitković, Ivana Koci",
  "foto": "ARBOL -3D",
  "ready": false,
  "img": "",
  "gallery": [],
  "opis": [],
  "opis_en": []
 },
 {
  "id": "09",
  "t": "STANCIJA ŠUMBER",
  "t_en": "STONE VILLA IN ISTRIA",
  "sub": "rekonstrukcija istarske kamene kuće",
  "sub_en": "istrian farmhouse reconstruction and design",
  "lok": "Šumber, Istra, Croatia",
  "god": "2022-2024",
  "tip": "stanovanje",
  "tip_en": "residential",
  "sta": "realizacija",
  "sta_en": "built",
  "aut": "Marko Vitković, Ivana Koci",
  "foto": "foto",
  "ready": true,
  "img": "assets/09-1.jpg",
  "gallery": [
   "assets/09-1.jpg",
   "assets/09-2.jpg",
   "assets/09-3.jpg",
   "assets/09-4.jpg",
   "assets/09-5.jpg",
   "assets/09-6.jpg",
   "assets/09-7.jpg",
   "assets/09-8.jpg",
   "assets/09-9.jpg",
   "assets/09-10.jpg"
  ],
  "opis": [
   "Rekonstruiran je postojeći sklop stare kamene istarske kuće i gospodarskih objekata koji su dograđivani kroz stoljeće. potpuno su reorganizirani prostori rušenjem svih stropnih konstrukcija.",
   "U oblikovanju smo željeli istaknuti glavni objekt u odnosu na anekse -tako je on ostao u vidljivom kamenu kojeg smo uredili i ponovo fugirali dok smo iznutra ojačali i izolirali. U interijeru su samo poprečni unutarnji zidovi ostali kameni. Ulazni dio je ostao prazan prostor u kojem pogled seže u visinu do vidljive krovne konstrukcije. Tu je novo Corten čelično stubište sa kojim se pristupa u spavaće suiteve.",
   "Atraktivan bazen dizajniran je kao tanka pločka polegnuta u okoliš uređen šljunkom i hortikulturom. Na glavni objekt se nastavlja bivša štala koja je postala zaseban apartman. Zadnji u nizu dio koji je služio kao spremište uređen je u wellness prostor sa ofuro kadom i saunom."
  ],
  "opis_en": [
   "The reconstruction preserves the existing ensemble of an old Istrian stone house and its outbuildings, added to over the course of a century. After removing all ceiling structures, the spaces were completely reorganised.",
   "In the design, we wanted to emphasise the main building in relation to the annexes, so it remains in exposed stone, which we restored and repointed, while reinforcing and insulating it from the inside. In the interior, only the transverse walls have remained stone. The entrance area is left as an open space, with views rising to the exposed roof structure. Here stands a new Corten steel staircase, which leads to the bedroom suites.",
   "The striking pool is designed as a thin slab laid into the surroundings, landscaped with gravel and planting. The former stable adjoins the main building and has become a separate apartment. The last part in the row, once used as a storeroom, has been converted into a wellness area with an ofuro tub and a sauna."
  ]
 },
 {
  "id": "10",
  "t": "QELO PUNIONICE ZA EV",
  "t_en": "QELO EV CHARGING STATIONS",
  "sub": "koncept, dizajn i projekt prototipa tipske nadstrešnice za punjenje el. vozila",
  "sub_en": "concept and design of EV charging stations",
  "lok": "Istarski Ipsilon, Croatia",
  "god": "2024",
  "tip": "dizajn prototipa",
  "tip_en": "prototype design",
  "sta": "prototip",
  "sta_en": "prototype",
  "aut": "Marko Vitković, Ana Kunst, Ivana Koci",
  "foto": "GYF-3D",
  "ready": true,
  "img": "assets/10-1.jpg",
  "gallery": [
   "assets/10-1.jpg",
   "assets/10-2.jpg",
   "assets/10-3.jpg",
   "assets/10-4.jpg",
   "assets/10-5.jpg",
   "assets/10-6.jpg",
   "assets/10-7.jpg"
  ],
  "opis": [
   "Prizemljeni oblak",
   "Nadstrešnica za punionicu električnih vozila rijetko se promatra kao arhitektonski problem. Ovaj projekt ga tako postavlja: zaštitu od sunca i oborina rješava kao izlaznu točku za znatno ambiciozniji zadatak, stvaranje prepoznatljivog znaka koji istodobno brendira kompaniju i označava mjesto na kojem se putnik zaustavlja.",
   "Odgovor je struktura koja svjesno referira na modularne sustave, industrijski dizajn i likovnu kulturu sedamdesetih i osamdesetih. Pocinčani čelični stupovi granaju se poput stabala i nose heksagonsku rešetku, saćastu matricu koja je po naravi iterativna, prilagodljiva i spremna za sastavljanje u različitim konfiguracijama. Sustav se tako može umnožavati i prilagođavati lokaciji, a da pritom ne gubi identitet. Upravo ta ponovljivost čini ga prikladnim za mrežu punionica.",
   "Rešetku ispunjavaju translucentni akrilni baloni, koji nadstrešnicu pretvaraju u svjetleću plohu. Kad se spusti sumrak, krov postaje lebdeći oblak, \"prizemljeni\" oblak koji se čita izdaleka. Takvo je čitanje programski opravdano: lokacije uz autoceste traže objekt koji vozač uočava na velikoj udaljenosti, gotovo kao fatamorganu na rubu prometnice. Sirova, utilitarna čelična konstrukcija i meka, difuzna svjetlost balona stvaraju produktivnu napetost između tehničkog i poetskog.",
   "Rezultat je infrastruktura koja ne želi biti anonimna. Nadstrešnica je istodobno zaklon, svjetionik i logotip, dokaz da se i najbanalniji program može pretvoriti u prepoznatljiv javni prostor."
  ],
  "opis_en": [
   "Grounded Cloud",
   "The canopy over an electric-vehicle charging station is rarely approached as an architectural problem. This project does exactly that: it treats protection from sun and weather as the starting point for a far more ambitious task, creating a recognisable sign that brands the company and marks the place where the traveller stops.",
   "The response is a structure that deliberately draws on modular systems, industrial design and the visual culture of the 1970s and 1980s. Galvanised steel columns branch out like trees to carry a hexagonal grid, a honeycomb matrix that is iterative by nature, adaptable and ready to be assembled in different configurations. The system can thus be multiplied and adjusted to each site without losing its identity, which is precisely what makes it suited to a network of charging stations.",
   "The grid is filled with translucent acrylic balloons, turning the canopy into a luminous surface. At dusk the roof becomes a floating cloud, a \"grounded\" cloud legible from afar. This reading is programmatically justified: motorway-side locations call for an object the driver can spot from a great distance, almost like a mirage at the edge of the road. The raw, utilitarian steel structure and the soft, diffuse light of the balloons create a productive tension between the technical and the poetic.",
   "The result is infrastructure that refuses to be anonymous. The canopy is at once shelter, beacon and logotype, proof that even the most banal programme can become a distinctive public space."
  ]
 },
 {
  "id": "11",
  "t": "URED COMSYSTO-REPLY",
  "t_en": "COMSYSTO -REPLY ZAGREB OFFICE",
  "sub": "projekt interijera ureda u poslovnom neboderu",
  "sub_en": "IT company office interior design",
  "lok": "Zagreb, Croatia",
  "god": "2024",
  "tip": "interijer",
  "tip_en": "interior design",
  "sta": "realizacija",
  "sta_en": "built",
  "aut": "Marko Vitković, Ivana Koci",
  "foto": "bosnicdorotic photo",
  "ready": false,
  "img": "",
  "gallery": [],
  "opis": [],
  "opis_en": []
 },
 {
  "id": "12",
  "t": "BISON RANCH RESTAURANT",
  "t_en": "BISON RANCH RESTAURANT",
  "sub": "projekt restorana u turističkom naselju",
  "sub_en": "restaurant near Slunj",
  "lok": "Primišlje, Croatia",
  "god": "",
  "tip": "ugostiteljstvo",
  "tip_en": "hospitality",
  "sta": "project",
  "sta_en": "project",
  "aut": "Marko Vitković, Ivana Koci",
  "foto": "GYF-3D",
  "ready": true,
  "img": "assets/12-1.jpg",
  "gallery": [
   "assets/12-1.jpg",
   "assets/12-2.jpg",
   "assets/12-3.jpg",
   "assets/12-4.jpg",
   "assets/12-5.jpg"
  ],
  "opis": [
   "BISON RANCH",
   "Za potrebe gospodarstva za uzgoj bizona kod mjesta Primišlje osmislili smo centralni objekt recepcije i restorana, te dva tipa smještajnih jedinica.",
   "Restoran farme bizona zamišljen je kao dugačak, nizak volumen koji se pritajeno upisuje u otvoreni krajolik. Dominira široka jednostrešna krovna ploha, ozelenjena autohtonim biljem, koja se konzolno nadvija nad pročeljima i objekt stapa s okolnim livadama. Materijalna paleta svedena je na tamno obrađeno drvo, toplu opeku i vidljivu drvenu konstrukciju. Glavna dvorana otvara se prema pašnjacima visokim ostakljenim pročeljima, a navečer objekt svjetluca poput lanterne u krajoliku, pozivajući goste na druženje.",
   "Smještaj farme bizona čine dva tipa jedinica, razasutih među stablima i kamenjem, čiji arhetipski dvostrešni oblik referira na tradicijsku ruralnu kuću i gospodarske objekte. Svaka jedinica zadržava intimu i neposredan odnos s pašnjacima na kojima slobodno borave bizoni.\nKomfornije dvoetažne jedinice su zidane i obložene svijetlom opekom i limenim krovom. Prizemni ostakljeni aneks, obložen tamnim metalnim panelima, otvara prostor dnevnog boravka prema terasi, dok njegov ravni krov služi kao terasa za promatranje.\nDrugi tip su jednostavne montažne kućice u tamno obrađenoj drvenoj oblozi. Nad njima se na vitkim čeličnim stupovima uzdiže limeni dvostrešni krov koji kućicu štiti od snijega i obilnih padalina, a istodobno oblikuje natkriveni trijem i natkrivenu površinu za sušenje sijena, zimske hrane bizona."
  ],
  "opis_en": [
   "BISON RANCH",
   "For the needs of a bison breeding farm near Primišlje, we designed a central reception and restaurant building and two types of accommodation units.",
   "The bison farm restaurant is conceived as a long, low volume that settles discreetly into the open landscape. It is dominated by a broad mono-pitched roof, planted with native vegetation, which cantilevers over the facades and merges the building with the surrounding meadows. The material palette is reduced to dark treated timber, warm brick and an exposed timber structure. The main hall opens towards the pastures through tall glazed facades, and by night the building glows like a lantern in the landscape, inviting guests to gather.",
   "The accommodation at the bison farm comprises two types of units, scattered among trees and rocks, whose archetypal gabled form refers to the traditional rural house and farm buildings. Each unit retains its privacy and a direct relationship with the pastures where the bison roam freely.",
   "The more comfortable two-storey units are built of masonry, clad in light-coloured brick and topped with a metal roof. A glazed ground-floor annex, clad in dark metal panels, opens the living area towards the terrace, while its flat roof serves as an observation deck.",
   "The second type consists of simple prefabricated cabins in dark treated timber. Above them, on slender steel columns, rises a gabled metal roof that shelters the cabin from snow and heavy rainfall while also forming a covered porch and a covered area for drying hay, the bison's winter feed."
  ]
 },
 {
  "id": "13",
  "t": "KUŠAONICA VINARIJE U ZAGORJU",
  "t_en": "WINE TASTING PAVILLION",
  "sub": "projekt za vinariju Prekratić",
  "sub_en": "winery project in Zagorje county",
  "lok": "Kumrovec, Croatia",
  "god": "2020",
  "tip": "ugostiteljstvo",
  "tip_en": "hospitality",
  "sta": "project",
  "sta_en": "project",
  "aut": "Marko Vitković, Ivana Koci, Helena Noršić-Patrčević",
  "foto": "ARBOL -3D",
  "ready": true,
  "img": "assets/13-1.jpg",
  "gallery": [
   "assets/13-1.jpg",
   "assets/13-2.jpg",
   "assets/13-3.jpg"
  ],
  "opis": [
   "Kušaonica vinarije",
   "U Hrvatskom zagorju, nedaleko Kumrovca, vinarija Prekratić gradi kušaonicu kao atraktivan mali paviljon. Objekt podiže razinu usluge i prezentacije proizvoda te se uključuje u širi razvoj turističke ponude županije.",
   "Paviljon se smješta na kosi teren s pogledom na razvedene brežuljke i vinograde. Pristupa mu se sa zaravnatog platoa, a unutrašnjost je organizirana kao jedinstven prostor otvoren na obje strane velikim ostakljenim stijenama. U njemu se smještaju multifunkcionalni dio s kaminom, šank i sanitarije. Karakterističan oblik čine kosi krovovi sa sljemenom na uglovima volumena, koji tlocrtnu jednostavnost pretvaraju u dinamičnu siluetu.",
   "Ideja je bila uklopiti objekt tradicionalnim materijalima, prije svega tamno obrađenim drvenim pročeljem, a suvremenim izričajem istaknuti ga među okolnim kućicama kao javni sadržaj vrijedan posjeta. Drvene grede stropa i topla svjetlost kaminom naglašavaju gostoljubivost prostora. Poluukopani betonski suteren prima skladište butelja i pomoćne prostore, a ujedno paviljon čvrsto sidri u padinu."
  ],
  "opis_en": [
   "Winery Tasting Room",
   "In the Hrvatsko Zagorje region, not far from Kumrovec, the Prekratić winery is building a tasting room conceived as an attractive small pavilion. The building raises the standard of service and product presentation and forms part of the county's wider tourism development.",
   "The pavilion sits on a sloping site with views over rolling hills and vineyards. It is approached from a levelled plateau, and its interior is organised as a single space, opened on both sides by large glazed walls. It houses a multifunctional area with a fireplace, a bar and sanitary facilities. Its distinctive form is defined by pitched roofs with ridges meeting at the corners of the volume, turning a simple plan into a dynamic silhouette.",
   "The idea was to blend the building into its setting through traditional materials, above all a dark, treated timber facade, while a contemporary expression sets it apart from the surrounding cottages as a public facility worth visiting. The timber ceiling beams and the warm glow of the fireplace underline the hospitality of the space. The semi-buried concrete basement houses the bottle storage and ancillary spaces, while anchoring the pavilion firmly into the slope."
  ]
 },
 {
  "id": "14",
  "t": "VILLA VALLE HOTEL",
  "t_en": "VILLA VALLE HOTEL",
  "sub": "hotel u Balama",
  "sub_en": "luxury hotel in Istria",
  "lok": "Bale/Valle, Istria, Croatia",
  "god": "2018-2019",
  "tip": "ugostiteljstvo",
  "tip_en": "hospitality",
  "sta": "glavni projekt",
  "sta_en": "main project",
  "aut": "Mira Tadej, Marko Vitković, Ivana Koci",
  "foto": "Janko Velnić-3D",
  "ready": false,
  "img": "",
  "gallery": [],
  "opis": [],
  "opis_en": []
 },
 {
  "id": "15",
  "t": "KUĆA U RAKOVICI",
  "t_en": "SAMOBOR HILLS HOUSE 02",
  "sub": "obiteljska kuća u Samoboru",
  "sub_en": "family house in Samobor",
  "lok": "Samobor, Croatia",
  "god": "2025",
  "tip": "stanovanje",
  "tip_en": "residential",
  "sta": "glavni projekt",
  "sta_en": "main project",
  "aut": "Marko Vitković, Ivana Koci, Helena Noršić-Patrčević",
  "foto": "Adriaticarchitecture",
  "ready": false,
  "img": "",
  "gallery": [],
  "opis": [],
  "opis_en": []
 },
 {
  "id": "16",
  "t": "KUĆA U Sv.ANI",
  "t_en": "SAMOBOR HILLS HOUSE 01",
  "sub": "obiteljska kuća u Samoboru",
  "sub_en": "family house in Samobor",
  "lok": "Samobor, Croatia",
  "god": "2024-2026",
  "tip": "stanovanje",
  "tip_en": "residential",
  "sta": "realizacija",
  "sta_en": "in progress",
  "aut": "Marko Vitković, Ivana Koci, Helena Noršić-Patrčević",
  "foto": "GYF-3D",
  "ready": false,
  "img": "",
  "gallery": [],
  "opis": [],
  "opis_en": []
 },
 {
  "id": "17",
  "t": "VILA BOŠKARI",
  "t_en": "VILLA BOŠKARI ISTRIA",
  "sub": "kuća za odmor s bazenom",
  "sub_en": "holiday villa with pool",
  "lok": "Boškari, Istria, Croatia",
  "god": "2024",
  "tip": "stanovanje",
  "tip_en": "residential",
  "sta": "project",
  "sta_en": "project",
  "aut": "Marko Vitković, Ivana Koci, Morana Manger",
  "foto": "Giovanelli",
  "ready": true,
  "img": "assets/17-1.jpg",
  "gallery": [
   "assets/17-1.jpg",
   "assets/17-2.jpg",
   "assets/17-3.jpg",
   "assets/17-4.jpg",
   "assets/17-5.jpg",
   "assets/17-6.jpg"
  ],
  "opis": [
   "Nakon što smo staru istarsku kamenu kuću preobrazili u vilu, povjeren nam je zadatak nove obiteljske kuće na lijepoj, prostranoj parceli okruženoj visokim stablima.",
   "Projekt predstavlja naš odgovor na pitanje kako bi trebala izgledati nova istarska kuća. Riječ je o širokoj, prizemnoj kući s jednostrešnim krovom i dugim, južno orijentiranim trijemom koji povezuje sve dnevne prostore i postaje prostorna okosnica kuće.",
   "Nenametljiva u svojoj pojavnosti, kuća je čvrsto ukorijenjena u kontekst, oslanjajući se na tradicionalne materijale i jednostavnost vernakularne arhitekture.",
   "Vanjske prostore omeđuje izduženi pomoćni objekt uz bazen, koji zaklanja parkiralište od glavnih stambenih i boravišnih prostora kuće."
  ],
  "opis_en": [
   "After converting an old Istrian farmhouse into a villa, we were commissioned to design a new family house on a nice big plot full of mature trees.",
   "The project is our response to the question what a new Istrian farmhouse should look like. It is wide, single-storey house with a mono-pitched roof and a long, south-facing porch that connects all the living areas and becomes the backbone of the house.",
   "Modest in its appearance, house is rooted in the surroundings, drawing on traditional materials and the simplicity of vernacular architecture.",
   "The outside areas are flanked by a slender pool house, which discreetly screens the parking area from the main living and leisure areas of the house."
  ]
 },
 {
  "id": "18",
  "t": "BLATO STAMBENA ZGRADA",
  "t_en": "BLATO HOUSING",
  "sub": "Manja višestambena zgrada u predgrađu",
  "sub_en": "Small apartment building in suburbs",
  "lok": "Zagreb, Croatia",
  "god": "2025",
  "tip": "stanovanje",
  "tip_en": "residential",
  "sta": "project",
  "sta_en": "project",
  "aut": "Marko Vitković, Ivana Koci",
  "foto": "GYF-3D",
  "ready": false,
  "img": "",
  "gallery": [],
  "opis": [],
  "opis_en": []
 },
 {
  "id": "19",
  "t": "KUĆA MATUS",
  "t_en": "HOUSE",
  "sub": "obiteljska kuća",
  "sub_en": "family house",
  "lok": "Vurnovec, Sesvete, Croatia",
  "god": "2024",
  "tip": "stanovanje",
  "tip_en": "residential",
  "sta": "realizacija",
  "sta_en": "built",
  "aut": "Marko Vitković, Ivana Koci",
  "foto": "foto",
  "ready": false,
  "img": "",
  "gallery": [],
  "opis": [],
  "opis_en": []
 },
 {
  "id": "20",
  "t": "TERRADALMATICA",
  "t_en": "TERRADALMATICA",
  "sub": "interijer ureda u Šibeniku",
  "sub_en": "office interior design project",
  "lok": "Šibenik, Croatia",
  "god": "2026",
  "tip": "interijer",
  "tip_en": "interior design",
  "sta": "realizacija",
  "sta_en": "built",
  "aut": "Marko Vitković, Ivana Koci",
  "foto": "foto",
  "ready": false,
  "img": "",
  "gallery": [],
  "opis": [],
  "opis_en": []
 }
];

const OBJEKTI = [];

const NEWS = [
  { d:"2026", h:"TERRADALMATICA — realiziran interijer ureda u Šibeniku", h_en:"TERRADALMATICA — office interior in Šibenik completed", p:"Dovršen interijer ureda za Terradalmatica u Šibeniku.", p_en:"The office interior for Terradalmatica in Šibenik is complete." },
  { d:"2025", h:"Vila na Šolti 02 — realizacija", h_en:"Luxury Island Villa 2 — built", p:"Kuća za odmor s bazenom na Šolti je dovršena.", p_en:"The holiday villa with pool on Šolta is complete." },
  { d:"2024", h:"Ured Comsysto-Reply — realiziran interijer", h_en:"Comsysto-Reply office — interior completed", p:"Projekt interijera ureda u Zagrebu je realiziran.", p_en:"The office interior in Zagreb has been built." }
];

/* ---------------- jezik HR / EN ---------------- */
let LANG = "hr";
try { LANG = sessionStorage.getItem("pano-lang") || "hr"; } catch(e) {}
const isEN = () => LANG === "en";
const L = (item, key) => (isEN() && item[key + "_en"]) ? item[key + "_en"] : (item[key] || "");

const UI = {
  back_projects: ["← natrag na Projekte", "← back to Projects"],
  back_objects:  ["← natrag na Objekte", "← back to Objects"],
  empty:         ["Uskoro.", "Coming soon."]
};
const T = k => UI[k][isEN() ? 1 : 0];

/* statični tekst: element s data-en dobiva EN verziju, HR se pamti u data-hr */
function applyStaticLang(){
  document.documentElement.lang = LANG;
  document.querySelectorAll("[data-en]").forEach(el => {
    if(el.dataset.hr === undefined) el.dataset.hr = el.textContent;
    el.textContent = isEN() ? el.dataset.en : el.dataset.hr;
  });
  document.querySelectorAll(".lang-switch button").forEach(b =>
    b.classList.toggle("on", b.dataset.lang === LANG));
}

/* prekidač se ubacuje u svako zaglavlje s + izbornikom */
function initLangSwitch(){
  document.querySelectorAll(".pp-right, .menu-lang").forEach(host => {
    const sw = document.createElement("div");
    sw.className = "lang-switch";
    sw.innerHTML = '<button type="button" data-lang="hr">HR</button><span>/</span><button type="button" data-lang="en">EN</button>';
    host.insertBefore(sw, host.querySelector(".pp-plus"));
    sw.addEventListener("click", e => {
      const b = e.target.closest("button"); if(!b) return;
      LANG = b.dataset.lang;
      try { sessionStorage.setItem("pano-lang", LANG); } catch(err) {}
      renderAll();
    });
  });
}

/* ---------------- podaci ---------------- */
const readyProjects = () => PROJEKTI.filter(x => x.ready);
function findItem(id){
  return PROJEKTI.concat(OBJEKTI).find(x => x.id === id && x.ready);
}

/* mala verzija slike (1000 px) za grid i sličice; velika samo kad treba */
const small = src => src.replace(/\.jpg$/, "-s.jpg");

/* ---------------- render helpers ---------------- */
function photoCard(item, backTo){
  const name = L(item, "t");
  const media = item.img
    ? `<div class="thumb"><img src="${small(item.img)}" alt="${name}" loading="lazy"></div>`
    : `<div class="thumb"><div class="ph" style="width:100%;height:100%"><span>${name}</span></div></div>`;
  return `<a class="pcard" href="izdvojeno.html?id=${item.id}${backTo ? `&from=${backTo}` : ""}">
    ${media}
    <div class="cap"><span>${name}</span><span class="sub mono">${item.god}</span></div>
  </a>`;
}

function renderGrid(targetId, data, backTo){
  const el = document.getElementById(targetId);
  if(!el) return;
  const list = data.filter(x => x.ready);
  el.innerHTML = list.length
    ? list.map(x => photoCard(x, backTo)).join("")
    : `<p class="lede">${T("empty")}</p>`;
}

function renderNews(targetId){
  const el = document.getElementById(targetId);
  if(!el) return;
  el.innerHTML = NEWS.map(n =>
    `<a class="news-row" href="news.html">
       <div class="date mono">${n.d}</div>
       <div><h3>${L(n, "h")}</h3><p>${L(n, "p")}</p></div>
     </a>`).join("");
}

/* ---------------- "+" izbornik ---------------- */
function hideCurrentPageLink(){
  const links = document.getElementById("pp-links");
  if(!links) return;
  let page = location.pathname.split("/").pop() || "index.html";
  if(page === "izdvojeno.html"){
    page = new URLSearchParams(location.search).get("from") === "objekti" ? "objects.html" : "projects.html";
  }
  links.querySelectorAll("a").forEach(a => {
    if(a.getAttribute("href") === page) a.remove();
  });
}

function initPlusToggle(){
  const plus = document.getElementById("pp-plus");
  const links = document.getElementById("pp-links");
  if(!plus || !links) return;
  plus.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    plus.classList.toggle("open", open);
    links.setAttribute("aria-hidden", open ? "false" : "true");
    plus.setAttribute("aria-label", open ? "Zatvori izbornik" : "Prikaži izbornik");
  });
}

/* ---------------- stranica projekta ---------------- */
let slideN = 0, slides = [], projectItem = null;

function renderProjectPage(){
  if(!document.getElementById("slide-img")) return;
  const params = new URLSearchParams(location.search);
  const from = params.get("from");
  if(!projectItem) projectItem = findItem(params.get("id")) || readyProjects()[0];
  const item = projectItem;
  if(!item) return;

  document.title = L(item, "t") + " — PANO arhitektura";
  document.getElementById("proj-title").textContent = L(item, "t");
  document.getElementById("proj-sub").textContent = L(item, "sub");

  const hero = document.getElementById("proj-hero-img");
  if(item.img){ hero.src = item.img; hero.alt = L(item, "t"); }

  const opis = isEN() ? item.opis_en : item.opis;
  /* kratak redak bez točke (npr. "Prizemljeni oblak") prikazuje se kao podnaslov */
  const isHeading = t => t.length < 70 && !/[.!?:]$/.test(t.trim());
  document.getElementById("proj-opis").innerHTML = (opis || []).map(p =>
    isHeading(p) ? `<h3 class="opis-naslov">${p}</h3>` : `<p>${p}</p>`).join("");

  const meta = [
    ["m-god", item.god], ["m-lok", item.lok], ["m-tip", L(item, "tip")],
    ["m-sta", L(item, "sta")], ["m-aut", item.aut], ["m-foto", item.foto]
  ];
  meta.forEach(([id, val]) => {
    const dd = document.getElementById(id);
    if(!dd) return;
    dd.textContent = val || "";
    const show = !!val;
    dd.style.display = show ? "" : "none";
    dd.previousElementSibling.style.display = show ? "" : "none";
  });

  const back = document.getElementById("proj-back");
  if(from === "objekti"){ back.href = "objects.html"; back.textContent = T("back_objects"); }
  else { back.href = "projects.html"; back.textContent = T("back_projects"); }
}

function initProjectSlideshow(){
  if(!document.getElementById("slide-img") || !projectItem) return;
  const item = projectItem;
  slides = (item.gallery && item.gallery.length) ? item.gallery : (item.img ? [item.img] : []);
  slideN = 0;
  buildThumbs();
  updateSlide();
  document.getElementById("slide-prev").addEventListener("click", () => slide(-1));
  document.getElementById("slide-next").addEventListener("click", () => slide(1));
  document.addEventListener("keydown", e => {
    if(e.key === "ArrowLeft") slide(-1);
    if(e.key === "ArrowRight") slide(1);
  });
}

function buildThumbs(){
  const wrap = document.getElementById("thumbs");
  if(!wrap) return;
  wrap.innerHTML = slides.map((src,k) =>
    `<div class="t ${k===0?"act":""}" data-k="${k}"><img src="${small(src)}" alt="" loading="lazy"></div>`).join("");
  wrap.querySelectorAll(".t").forEach(t =>
    t.addEventListener("click", () => { slideN = +t.dataset.k; updateSlide(); }));
}

function updateSlide(){
  const img = document.getElementById("slide-img");
  if(!img || !slides.length) return;
  img.src = slides[slideN];
  const pad = String(slideN+1).padStart(2,"0");
  document.getElementById("slide-count").textContent = pad + " / " + String(slides.length).padStart(2,"0");
  document.querySelectorAll("#thumbs .t").forEach((t,k) => t.classList.toggle("act", k===slideN));
}

function slide(d){
  if(!slides.length) return;
  slideN = (slideN + d + slides.length) % slides.length;
  updateSlide();
}

/* ---------------- boot ---------------- */
function renderAll(){
  applyStaticLang();
  renderGrid("grid-projekti", PROJEKTI, "projekti");
  renderGrid("grid-objekti", OBJEKTI, "objekti");
  renderNews("news-list");
  renderProjectPage();
  if(typeof window.onLangChange === "function") window.onLangChange();
}

document.addEventListener("DOMContentLoaded", () => {
  initLangSwitch();
  hideCurrentPageLink();
  initPlusToggle();
  renderAll();
  initProjectSlideshow();
});
