// Elsewhere — curated places.
// Hand-written content. Photos live in data/photos.js (generated) and are joined by `id`.
// Rules for adding a place: see AGENTS.md → "Content rules". Every fact must be checkable;
// hedge legends ("legend says…", "the most-told story is…"). Keep `story` under ~75 words.
//
// Fields
//   id       stable slug, also the photo filename (never rename once shipped: saved lists use it)
//   name     what people search on Google Maps
//   region   "Region, Country" line shown under the name
//   country  correct answer for the guessing game
//   choices  3 options for the guessing game, including `country`
//   lat,lng  decimal degrees (used for the map pin and the Google Maps link)
//   hook     one curiosity line, written for the widget and for short videos
//   story    2–3 sentences, the "short story" shown when you tap
//   fact     one extra "wait, really?" line
//   best     when to go, one short line
//   tags     hidden | iconic, plus vibe tags used for filters and future packs

window.PLACES = [
  {
    id: "socotra", name: "Socotra", region: "Socotra Archipelago, Yemen", country: "Yemen",
    choices: ["Yemen", "Madagascar", "Oman"], lat: 12.51, lng: 53.99,
    hook: "Trees shaped like upside-down umbrellas, growing nowhere else on Earth.",
    story: "Socotra split from the Arabian mainland millions of years ago, and its plants evolved in isolation. The dragon's blood tree grows in a dense umbrella shape that catches mist and shades its own roots. Its deep red resin has been traded since ancient times as a dye, a varnish and a medicine.",
    fact: "Over a third of Socotra's plant species exist nowhere else on the planet.",
    best: "October to April, outside the monsoon winds. The US, UK and others advise against all travel to Yemen, Socotra included.",
    tags: ["hidden", "nature", "surreal"]
  },
  {
    id: "lake-hillier", name: "Lake Hillier", region: "Middle Island, Western Australia", country: "Australia",
    choices: ["Australia", "Senegal", "Mexico"], lat: -34.095, lng: 123.203,
    hook: "A bubblegum-pink lake right next to a deep blue ocean.",
    story: "Lake Hillier sits on Middle Island, separated from the Southern Ocean by a thin strip of sand and forest. Its color comes from salt-loving microalgae and bacteria that produce red pigments. Unlike most pink lakes, it stays pink all year, and the water even stays pink in a bottle.",
    fact: "The explorer Matthew Flinders recorded it in 1802 after climbing the island's highest peak.",
    best: "Any clear day, seen from a scenic flight out of Esperance.",
    tags: ["hidden", "water", "colorful"]
  },
  {
    id: "salar-de-uyuni", name: "Salar de Uyuni", region: "Potosí, Bolivia", country: "Bolivia",
    choices: ["Bolivia", "Chile", "Argentina"], lat: -20.13, lng: -67.49,
    hook: "The world's largest mirror, where the horizon disappears.",
    story: "Salar de Uyuni is the largest salt flat on Earth, more than 10,000 square kilometers left behind by prehistoric lakes. After rain, a thin sheet of water turns it into a mirror so perfect that sky and ground merge. It is so flat and reflective that scientists use it to calibrate satellites.",
    fact: "Beneath the salt crust lies one of the largest lithium deposits in the world.",
    best: "January to April for the mirror; May to November for the white hexagon crust.",
    tags: ["iconic", "surreal", "desert"]
  },
  {
    id: "zhangjiajie", name: "Zhangjiajie National Forest Park", region: "Hunan, China", country: "China",
    choices: ["China", "Vietnam", "Thailand"], lat: 29.32, lng: 110.43,
    hook: "Floating mountains that look like they came out of a movie.",
    story: "More than 3,000 sandstone pillars rise out of the forest here, many over 200 meters tall. Water, ice and plant roots carved them over millions of years. After the film Avatar came out, one of the pillars was officially renamed Avatar Hallelujah Mountain.",
    fact: "The Bailong Elevator climbs 326 meters up the outside of a cliff.",
    best: "April to October; misty mornings look the most unreal.",
    tags: ["iconic", "nature", "surreal"]
  },
  {
    id: "chefchaouen", name: "Chefchaouen", region: "Rif Mountains, Morocco", country: "Morocco",
    choices: ["Morocco", "Tunisia", "Greece"], lat: 35.171, lng: -5.269,
    hook: "An entire mountain town painted blue.",
    story: "Almost every wall, stair and doorway in Chefchaouen's old medina is washed in shades of blue. Nobody fully agrees why: some credit Jewish families who lived here and saw blue as the color of the sky and heaven, others say it keeps houses cool or mosquitoes away. Residents keep repainting it every year.",
    fact: "The town was founded in 1471 as a small mountain fortress.",
    best: "March to May or September to November.",
    tags: ["hidden", "town", "colorful"]
  },
  {
    id: "hallstatt", name: "Hallstatt", region: "Salzkammergut, Austria", country: "Austria",
    choices: ["Austria", "Switzerland", "Norway"], lat: 47.562, lng: 13.649,
    hook: "A village so pretty that China built a full-size copy.",
    story: "Hallstatt is squeezed between a lake and a mountain, with barely room for its few hundred residents. People have mined salt here for around 7,000 years, and an entire Iron Age culture is named after the village. In 2012, a replica of Hallstatt opened in Guangdong, China.",
    fact: "Space is so tight that old bones were moved to a 'Bone House' with painted skulls.",
    best: "May to October, or December for snow and quiet.",
    tags: ["iconic", "town", "water"]
  },
  {
    id: "sorvagsvatn", name: "Sørvágsvatn", region: "Vágar, Faroe Islands", country: "Faroe Islands",
    choices: ["Faroe Islands", "Iceland", "Norway"], lat: 62.04, lng: -7.25,
    hook: "A lake that seems to float high above the ocean.",
    story: "On the island of Vágar, the lake Sørvágsvatn ends at sea cliffs above the North Atlantic. From the Trælanípa cliff, a trick of perspective makes it look like the lake is hovering hundreds of meters over the waves. In reality it sits only about 30 meters above sea level; the cliffs do the rest.",
    fact: "At its far end, the lake pours straight into the ocean as the Bøsdalafossur waterfall.",
    best: "May to September, when the trail is greenest.",
    tags: ["hidden", "water", "surreal"]
  },
  {
    id: "cappadocia", name: "Cappadocia", region: "Göreme, Türkiye", country: "Türkiye",
    choices: ["Türkiye", "Jordan", "Iran"], lat: 38.643, lng: 34.828,
    hook: "A hundred hot-air balloons over a valley of stone chimneys.",
    story: "Volcanic ash hardened into soft rock here, and wind and rain carved it into cones locals call fairy chimneys. For centuries people hollowed out homes, churches and whole underground cities; Derinkuyu goes down about 85 meters and could shelter thousands. On calm mornings, more than a hundred balloons rise at sunrise.",
    fact: "Some cave churches still hold frescoes painted around a thousand years ago.",
    best: "April to June or September to October for calm balloon weather.",
    tags: ["iconic", "surreal", "ancient"]
  },
  {
    id: "pamukkale", name: "Pamukkale", region: "Denizli, Türkiye", country: "Türkiye",
    choices: ["Türkiye", "Iceland", "China"], lat: 37.92, lng: 29.12,
    hook: "Terraces that look like snow, in 35°C summer heat.",
    story: "Pamukkale means 'cotton castle' in Turkish. Hot springs full of calcium carbonate flow down the hillside and leave brilliant white travertine terraces and turquoise pools behind. The Romans built the spa city of Hierapolis right on top, and you can still swim among fallen ancient columns.",
    fact: "Visitors walk the terraces barefoot to protect them.",
    best: "April to June or September to October.",
    tags: ["iconic", "water", "ancient"]
  },
  {
    id: "antelope-canyon", name: "Antelope Canyon", region: "Navajo Nation, Arizona, USA", country: "USA",
    choices: ["USA", "Australia", "Jordan"], lat: 36.862, lng: -111.374,
    hook: "A canyon so narrow that sunlight falls in beams.",
    story: "Antelope Canyon is a slot canyon on Navajo land, carved by flash floods racing through sandstone for thousands of years. In places it is barely an arm's width across. Around midday in summer, sunlight drops straight through the cracks in glowing shafts of light.",
    fact: "It can only be visited on a tour with a Navajo guide.",
    best: "March to October; light beams peak around midday in summer.",
    tags: ["iconic", "desert", "surreal"]
  },
  {
    id: "vinicunca", name: "Vinicunca (Rainbow Mountain)", region: "Cusco, Peru", country: "Peru",
    choices: ["Peru", "China", "Bolivia"], lat: -13.869, lng: -71.303,
    hook: "A mountain striped like a rainbow, 5,000 meters up.",
    story: "Vinicunca rises above 5,000 meters in Peru's Andes. Its stripes of red, gold, turquoise and lavender come from layers of sediment rich in different minerals, such as iron oxide for the red. It only became a famous trek around the mid-2010s; before that, few outsiders had heard of it.",
    fact: "The trail starts higher than almost any mountain in Europe.",
    best: "April to November, the dry season.",
    tags: ["hidden", "colorful", "nature"]
  },
  {
    id: "zhangye-danxia", name: "Zhangye Danxia", region: "Gansu, China", country: "China",
    choices: ["China", "Peru", "USA"], lat: 38.97, lng: 100.08,
    hook: "Hills that look painted in stripes of candy.",
    story: "Layers of sandstone and minerals laid down over millions of years were pushed up by the same tectonic forces that raised the Himalayas, then sculpted by wind and rain. The result is ridges banded in red, orange, yellow and green. They glow most after rain and at sunset.",
    fact: "Visitors walk on boardwalks because the slopes are fragile.",
    best: "June to September, ideally just after rain.",
    tags: ["hidden", "colorful", "desert"]
  },
  {
    id: "giants-causeway", name: "Giant's Causeway", region: "County Antrim, Northern Ireland", country: "Northern Ireland",
    choices: ["Northern Ireland", "Iceland", "Norway"], lat: 55.2408, lng: -6.5116,
    hook: "40,000 stone columns that look man-made but aren't.",
    story: "Around 50 to 60 million years ago, lava cooled and cracked here into roughly 40,000 interlocking basalt columns, most of them hexagonal. Legend says the giant Finn McCool built the causeway to cross the sea and fight a Scottish rival. Similar columns really do appear across the water on Scotland's island of Staffa.",
    fact: "Most columns have six sides, but some have four, five, seven or eight.",
    best: "Year-round; early morning or evening to avoid crowds.",
    tags: ["iconic", "nature", "coast"]
  },
  {
    id: "matera", name: "Matera", region: "Basilicata, Italy", country: "Italy",
    choices: ["Italy", "Türkiye", "Spain"], lat: 40.6664, lng: 16.6104,
    hook: "A city of caves people have lived in for thousands of years.",
    story: "Matera's Sassi are neighborhoods carved into a limestone ravine, and some caves have been lived in since prehistoric times. By the 1950s poverty was so severe that Italy moved the residents out and called the district a national disgrace. Today the same caves are hotels and restaurants, and Matera was a European Capital of Culture in 2019.",
    fact: "It stood in for ancient Jerusalem in films such as The Passion of the Christ.",
    best: "April to June or September to October.",
    tags: ["hidden", "town", "ancient"]
  },
  {
    id: "petra", name: "Petra", region: "Ma'an, Jordan", country: "Jordan",
    choices: ["Jordan", "Egypt", "Saudi Arabia"], lat: 30.3222, lng: 35.4515,
    hook: "A temple carved straight into a pink cliff 2,000 years ago.",
    story: "The Nabataeans, desert traders who controlled the incense routes, carved Petra into rose-colored sandstone more than 2,000 years ago. You reach Al-Khazneh, the Treasury, through the Siq, a narrow gorge over a kilometer long. The bullet marks on its stone urn come from Bedouins who believed treasure was hidden inside.",
    fact: "Archaeologists estimate that most of the ancient city is still unexcavated.",
    best: "March to May or September to November.",
    tags: ["iconic", "ancient", "desert"]
  },
  {
    id: "bagan", name: "Bagan", region: "Mandalay Region, Myanmar", country: "Myanmar",
    choices: ["Myanmar", "Cambodia", "Thailand"], lat: 21.17, lng: 94.86,
    hook: "More than 2,000 ancient temples on a single plain.",
    story: "Between the 11th and 13th centuries, the kings of Pagan built over 10,000 Buddhist temples, pagodas and monasteries on the plains beside the Irrawaddy River. More than 2,000 still stand. At dawn, mist settles between them and the plain becomes a sea of spires.",
    fact: "Bagan became a UNESCO World Heritage Site in 2019.",
    best: "November to February. Check current travel advisories first.",
    tags: ["iconic", "ancient"]
  },
  {
    id: "ha-long-bay", name: "Ha Long Bay", region: "Quảng Ninh, Vietnam", country: "Vietnam",
    choices: ["Vietnam", "Thailand", "Philippines"], lat: 20.91, lng: 107.18,
    hook: "Nearly 2,000 limestone islands rising from emerald water.",
    story: "Ha Long means 'descending dragon.' Legend says dragons sent to protect Vietnam spat out jewels that became the bay's islands. Geologists tell a story almost as dramatic: about 20 million years of tropical weathering and changing sea levels sculpted nearly 2,000 limestone towers and islets, many hiding caves and lagoons.",
    fact: "Fishing communities lived in floating villages among the islands for generations.",
    best: "March to May or September to November.",
    tags: ["iconic", "water", "coast"]
  },
  {
    id: "son-doong", name: "Hang Sơn Đoòng", region: "Quảng Bình, Vietnam", country: "Vietnam",
    choices: ["Vietnam", "Laos", "Malaysia"], lat: 17.457, lng: 106.287,
    hook: "A cave so big it has its own jungle and clouds.",
    story: "Hang Sơn Đoòng is the largest known cave passage in the world. A local man, Hồ Khanh, found its entrance around 1990 while sheltering from a storm, then could not find it again for almost two decades. Explored in 2009, it has chambers tall enough for a 40-story building, its own river, a jungle and even its own weather.",
    fact: "Only a small number of expedition permits are issued each year.",
    best: "February to August, the only months expeditions run.",
    tags: ["hidden", "nature", "surreal"]
  },
  {
    id: "fly-geyser", name: "Fly Geyser", region: "Black Rock Desert, Nevada, USA", country: "USA",
    choices: ["USA", "Iceland", "New Zealand"], lat: 40.859, lng: -119.332,
    hook: "A rainbow-colored geyser created by accident.",
    story: "Fly Geyser exists because of a mistake. A well drilled here in 1964 was not properly sealed, and scalding water has escaped ever since. Dissolved minerals built up into a mound of terraces taller than a person, and heat-loving algae paint it red, orange and green.",
    fact: "It sits on private land owned by the nonprofit behind Burning Man, which runs small guided walks.",
    best: "Spring and fall, on a booked guided walk.",
    tags: ["hidden", "colorful", "surreal"]
  },
  {
    id: "lake-natron", name: "Lake Natron", region: "Arusha Region, Tanzania", country: "Tanzania",
    choices: ["Tanzania", "Kenya", "Bolivia"], lat: -2.42, lng: 36.05,
    hook: "A blood-red lake where flamingos are born.",
    story: "Lake Natron is so salty and alkaline that few animals can survive in it, and salt-loving microbes turn its shallows red and pink. That harshness is exactly why millions of lesser flamingos come here to breed, safe from predators. It is the most important breeding site for the species on Earth.",
    fact: "Its water can reach a pH above 10, close to household ammonia.",
    best: "June to October, the dry season.",
    tags: ["hidden", "water", "colorful"]
  },
  {
    id: "spotted-lake", name: "Spotted Lake (Kliluk)", region: "Okanagan, British Columbia, Canada", country: "Canada",
    choices: ["Canada", "USA", "Mongolia"], lat: 49.078, lng: -119.567,
    hook: "A lake covered in hundreds of colored polka dots.",
    story: "Each summer, most of the water in Spotted Lake evaporates, leaving hundreds of small pools rich in magnesium, calcium and sodium sulfates. Each pool's color shifts with its mix of minerals. The lake, called Kliluk, is sacred to the Syilx Okanagan Nation, and visitors view it from the roadside out of respect.",
    fact: "The Okanagan Nation acquired the land in 2001 to protect it.",
    best: "July and August, when the spots are clearest.",
    tags: ["hidden", "water", "surreal"]
  },
  {
    id: "great-blue-hole", name: "Great Blue Hole", region: "Lighthouse Reef, Belize", country: "Belize",
    choices: ["Belize", "Bahamas", "Maldives"], lat: 17.3157, lng: -87.5346,
    hook: "A perfect circle of deep blue in the middle of the sea.",
    story: "The Great Blue Hole is a giant marine sinkhole about 300 meters across and roughly 125 meters deep. It formed as a cave over several ice ages, when sea levels were far lower; as the ocean rose, the sea flooded in. Jacques Cousteau made it world-famous in 1971.",
    fact: "Divers find stalactites inside, proof that it was once dry land.",
    best: "April to June for calm seas and clear water.",
    tags: ["hidden", "water", "surreal"]
  },
  {
    id: "lencois", name: "Lençóis Maranhenses", region: "Maranhão, Brazil", country: "Brazil",
    choices: ["Brazil", "Namibia", "Egypt"], lat: -2.53, lng: -43.12,
    hook: "White desert dunes filled with blue lagoons.",
    story: "Lençóis Maranhenses looks like a desert but gets far too much rain to be one. In the first half of the year, rainwater collects between the white dunes and forms thousands of turquoise lagoons. Some even fill with fish, which survive the dry months buried in mud or arrive as eggs carried by birds.",
    fact: "The name means 'the bedsheets of Maranhão.'",
    best: "June to September, when the lagoons are fullest.",
    tags: ["hidden", "surreal", "water"]
  },
  {
    id: "wadi-rum", name: "Wadi Rum", region: "Aqaba, Jordan", country: "Jordan",
    choices: ["Jordan", "Morocco", "USA"], lat: 29.576, lng: 35.42,
    hook: "The desert Hollywood uses when it needs Mars.",
    story: "Wadi Rum, the Valley of the Moon, is a desert of red sand and towering sandstone mountains in southern Jordan. It is so otherworldly that it stood in for Mars in The Martian and for alien worlds in Star Wars and Dune. Bedouin communities still live here, and visitors sleep in desert camps under very dark skies.",
    fact: "T. E. Lawrence, 'Lawrence of Arabia,' passed through here during the Arab Revolt.",
    best: "March to May or September to November.",
    tags: ["hidden", "desert", "surreal"]
  },
  {
    id: "dallol", name: "Dallol", region: "Danakil Depression, Ethiopia", country: "Ethiopia",
    choices: ["Ethiopia", "Eritrea", "Iran"], lat: 14.24, lng: 40.30,
    hook: "Neon yellow and green pools that look like another planet.",
    story: "Dallol lies in the Danakil Depression, far below sea level and one of the hottest places on Earth. Hot springs push up salt, sulfur and iron, building acid pools and crusts in yellow, green and orange. Scientists study it because it is about as close to an alien environment as our planet gets.",
    fact: "It holds the record for the highest average yearly temperature of any inhabited place.",
    best: "November to March, the least extreme heat. Go only with a licensed tour.",
    tags: ["hidden", "colorful", "surreal"]
  },
  {
    id: "roraima", name: "Mount Roraima", region: "Venezuela, Brazil and Guyana", country: "Venezuela",
    choices: ["Venezuela", "Colombia", "Peru"], lat: 5.143, lng: -60.762,
    hook: "A table-top mountain that inspired a lost world.",
    story: "Mount Roraima is a tepui, a flat-topped plateau with sheer cliffs around 400 meters high, where Venezuela, Brazil and Guyana meet. Its rock is among the oldest on Earth, close to two billion years old. Its isolated summit, often wrapped in cloud, is said to have inspired Arthur Conan Doyle's The Lost World.",
    fact: "Its summit hosts plants found almost nowhere else, including tiny carnivorous pitcher plants.",
    best: "December to April, the drier months. Check current travel advisories for Venezuela first.",
    tags: ["hidden", "nature", "surreal"]
  },
  {
    id: "angel-falls", name: "Angel Falls", region: "Canaima National Park, Venezuela", country: "Venezuela",
    choices: ["Venezuela", "Brazil", "Colombia"], lat: 5.967, lng: -62.535,
    hook: "The tallest waterfall on Earth, named after a pilot.",
    story: "Angel Falls drops 979 meters off the edge of Auyán-tepui, the highest uninterrupted waterfall in the world and about 19 times the height of Niagara. It is named after Jimmie Angel, an American pilot who landed his plane on top in 1937. The Pemón people call it Kerepakupai Merú.",
    fact: "In the dry season, much of the water turns to mist before it reaches the bottom.",
    best: "June to November, when the falls are fullest. Check current travel advisories for Venezuela first.",
    tags: ["iconic", "water", "nature"]
  },
  {
    id: "plitvice", name: "Plitvice Lakes", region: "Lika-Senj, Croatia", country: "Croatia",
    choices: ["Croatia", "Slovenia", "Austria"], lat: 44.88, lng: 15.62,
    hook: "Sixteen lakes linked by a staircase of waterfalls.",
    story: "In Plitvice Lakes National Park, 16 terraced lakes spill into one another in a chain of waterfalls. Nature builds the dams itself: moss and algae trap minerals from the water and slowly grow travertine barriers between the lakes. The barriers are still growing, about a centimeter a year.",
    fact: "In 1979 it was among the first natural sites added to UNESCO's World Heritage list.",
    best: "May, June or September; October for autumn color.",
    tags: ["iconic", "water", "nature"]
  },
  {
    id: "hitachi", name: "Hitachi Seaside Park", region: "Ibaraki, Japan", country: "Japan",
    choices: ["Japan", "South Korea", "Netherlands"], lat: 36.402, lng: 140.595,
    hook: "A hill covered in millions of sky-blue flowers.",
    story: "Every spring, Miharashi Hill turns pale blue as about 4.5 million nemophila flowers, nicknamed baby blue eyes, bloom at once. In autumn the same hill flips to bright red as kochia bushes change color. It is about two hours from Tokyo.",
    fact: "The blue bloom peaks for only a couple of weeks, usually late April to early May.",
    best: "Late April to early May for blue; October for red.",
    tags: ["hidden", "colorful", "nature"]
  },
  {
    id: "fushimi-inari", name: "Fushimi Inari Taisha", region: "Kyoto, Japan", country: "Japan",
    choices: ["Japan", "China", "South Korea"], lat: 34.9671, lng: 135.7727,
    hook: "Thousands of orange gates winding up a mountain.",
    story: "Fushimi Inari Taisha is the head shrine of Inari, the Shinto kami of rice and prosperity. Thousands of vermilion torii gates wind up Mount Inari, each donated by a person or business whose name is carved on the back. The full hike takes two to three hours, and the crowds thin out the higher you go.",
    fact: "Foxes are Inari's messengers, and many fox statues hold a key to the rice granary in their mouths.",
    best: "Year-round; go at sunrise to have the gates to yourself.",
    tags: ["iconic", "ancient"]
  },
  {
    id: "shirakawa-go", name: "Shirakawa-gō", region: "Gifu, Japan", country: "Japan",
    choices: ["Japan", "Switzerland", "Austria"], lat: 36.2577, lng: 136.9063,
    hook: "A fairy-tale village under steep thatched roofs.",
    story: "The farmhouses of Shirakawa-gō have thatched roofs shaped like hands pressed together in prayer, a style called gasshō-zukuri. The steep angle sheds the region's heavy snow, and the big attics once housed silkworms. Neighbors still gather to rethatch a roof together, a job that can take a hundred people.",
    fact: "On select winter evenings, the snowy village is lit up after dark.",
    best: "January and February for snow; also lovely in autumn.",
    tags: ["hidden", "town", "cold"]
  },
  {
    id: "marble-caves", name: "Marble Caves", region: "General Carrera Lake, Chile", country: "Chile",
    choices: ["Chile", "Canada", "Norway"], lat: -46.649, lng: -72.616,
    hook: "Caves of swirling blue marble in a glacier lake.",
    story: "On General Carrera Lake in Chilean Patagonia, waves have carved caverns and tunnels into a peninsula of solid marble over some 6,000 years. The glacier-fed water reflects off the pale stone and turns the walls every shade of blue. The colors shift with the seasons and the water level.",
    fact: "The lake continues into Argentina, where it is called Lago Buenos Aires.",
    best: "October to March, the southern summer.",
    tags: ["hidden", "water", "surreal"]
  },
  {
    id: "moraine-lake", name: "Moraine Lake", region: "Banff National Park, Alberta, Canada", country: "Canada",
    choices: ["Canada", "Switzerland", "New Zealand"], lat: 51.3217, lng: -116.186,
    hook: "A lake so blue it was printed on Canada's money.",
    story: "Moraine Lake sits in the Valley of the Ten Peaks. Each summer, glaciers grind rock into a fine powder called rock flour, which hangs in the meltwater and scatters light into an unreal turquoise. The view appeared on the back of Canada's $20 bill in the 1969 and 1979 series.",
    fact: "Private cars are no longer allowed on the access road; you get there by shuttle or bus.",
    best: "Late June to early October, when the lake is thawed.",
    tags: ["iconic", "water", "cold"]
  },
  {
    id: "santorini", name: "Oia, Santorini", region: "Cyclades, Greece", country: "Greece",
    choices: ["Greece", "Italy", "Croatia"], lat: 36.4618, lng: 25.3753,
    hook: "White villages on the rim of a sunken volcano.",
    story: "Santorini's cliffside villages sit on the edge of a caldera, the crater left when a massive eruption about 3,600 years ago blew the island apart. The blast buried the Bronze Age town of Akrotiri in ash and preserved it like Pompeii. Some historians think it inspired the legend of Atlantis.",
    fact: "The volcano is still active; its last eruption was in 1950.",
    best: "May, June, September or October.",
    tags: ["iconic", "town", "coast"]
  },
  {
    id: "machu-picchu", name: "Machu Picchu", region: "Cusco Region, Peru", country: "Peru",
    choices: ["Peru", "Bolivia", "Ecuador"], lat: -13.1631, lng: -72.545,
    hook: "A stone city hidden on a mountain ridge for centuries.",
    story: "The Inca built Machu Picchu in the 1400s on a ridge about 2,430 meters up, cutting stones to fit so tightly that no mortar was needed. Abandoned about a century later, it was overgrown and unknown to the outside world, though local farmers knew it well, until Hiram Bingham publicized it in 1911.",
    fact: "Daily visitor numbers are capped, and entry tickets are timed.",
    best: "April to October, the dry season.",
    tags: ["iconic", "ancient"]
  },
  {
    id: "kawah-ijen", name: "Kawah Ijen", region: "East Java, Indonesia", country: "Indonesia",
    choices: ["Indonesia", "Philippines", "Iceland"], lat: -8.058, lng: 114.242,
    hook: "A volcano that burns with electric-blue fire at night.",
    story: "At night, Kawah Ijen's crater glows with blue flames from sulfuric gases that escape at high temperature and ignite as they meet the air. The crater also holds the largest highly acidic lake in the world, a milky turquoise pool. Miners still carry heavy loads of sulfur up the crater walls by hand.",
    fact: "Visitors start hiking around 1 or 2 a.m. to see the blue fire before sunrise.",
    best: "April to October, the dry season. Bring a gas mask.",
    tags: ["hidden", "surreal", "colorful"]
  },
  {
    id: "huacachina", name: "Huacachina", region: "Ica, Peru", country: "Peru",
    choices: ["Peru", "Egypt", "Morocco"], lat: -14.0875, lng: -75.7626,
    hook: "A tiny oasis town surrounded by giant dunes.",
    story: "Huacachina is a village built around a small natural lagoon in the desert of southern Peru, ringed by palm trees and dunes over 100 meters tall. Legend says the lagoon formed when a princess fled a hunter and the pool she had been bathing in became the oasis. Today it is a base for sandboarding and dune buggies.",
    fact: "As groundwater fell, the lagoon began to be topped up artificially to keep it alive.",
    best: "Year-round; late afternoon for golden dunes.",
    tags: ["hidden", "desert", "town"]
  },
  {
    id: "fjadrargljufur", name: "Fjaðrárgljúfur", region: "South Iceland", country: "Iceland",
    choices: ["Iceland", "Norway", "Faroe Islands"], lat: 63.771, lng: -18.172,
    hook: "A mossy canyon that one music video nearly loved to death.",
    story: "Fjaðrárgljúfur is a winding canyon up to about 100 meters deep, carved by glacial meltwater since the last ice age. Its mossy green walls became world-famous after Justin Bieber filmed his 2015 video 'I'll Show You' there. So many visitors followed that the canyon had to close for a while to let the moss recover.",
    fact: "The canyon is about two kilometers long, with viewing platforms along the rim.",
    best: "June to September.",
    tags: ["hidden", "nature", "cold"]
  },
  {
    id: "tsingy", name: "Tsingy de Bemaraha", region: "Melaky, Madagascar", country: "Madagascar",
    choices: ["Madagascar", "China", "Malaysia"], lat: -19.13, lng: 44.81,
    hook: "A forest made of razor-sharp stone.",
    story: "Tsingy de Bemaraha is a maze of limestone pinnacles in western Madagascar, some tens of meters tall, sharpened by rain into blades. In Malagasy, tsingy is often translated as 'where one cannot walk barefoot.' Lemurs, birds and plants found nowhere else live in the canyons and forests between the spires.",
    fact: "Visitors cross the pinnacles on suspension bridges and fixed cables.",
    best: "May to November; the park closes in the rainy season.",
    tags: ["hidden", "surreal", "nature"]
  },
  {
    id: "baobabs", name: "Avenue of the Baobabs", region: "Menabe, Madagascar", country: "Madagascar",
    choices: ["Madagascar", "Tanzania", "Australia"], lat: -20.2508, lng: 44.4183,
    hook: "A dirt road lined with trees that may be 800 years old.",
    story: "Along a dirt road near Morondava, giant Grandidier's baobabs rise about 30 meters into the sky. They are the survivors of a dense forest long since cleared for farming. Some are thought to be up to 800 years old, and locals call them renala, 'mother of the forest.'",
    fact: "Sunset turns the trunks orange, the most photographed hour of the day here.",
    best: "April to November, the dry season.",
    tags: ["hidden", "nature"]
  },
  {
    id: "waitomo", name: "Waitomo Glowworm Caves", region: "Waikato, New Zealand", country: "New Zealand",
    choices: ["New Zealand", "Australia", "Vietnam"], lat: -38.2609, lng: 175.1035,
    hook: "A cave ceiling lit by thousands of living stars.",
    story: "In the Waitomo Caves, the ceiling glows with thousands of tiny blue lights. They come from glowworms, the larvae of a fungus gnat found only in New Zealand, which shine to lure insects into sticky silk threads. Visitors drift beneath them in boats, in silence.",
    fact: "Māori chief Tane Tinorau and English surveyor Fred Mace explored the cave together in 1887.",
    best: "Year-round; the cave stays the same temperature.",
    tags: ["hidden", "surreal", "nature"]
  },
  {
    id: "trolltunga", name: "Trolltunga", region: "Vestland, Norway", country: "Norway",
    choices: ["Norway", "Sweden", "Canada"], lat: 60.124, lng: 6.740,
    hook: "A rock tongue sticking out over a 700-meter drop.",
    story: "Trolltunga, the 'troll's tongue,' is a slab of rock jutting out about 700 meters above Lake Ringedalsvatnet. It formed when glacial ice froze in the cracks and broke away chunks of the cliff, roughly 10,000 years ago. Reaching it is a long day: around 20 to 28 kilometers round trip, depending on where you start.",
    fact: "The main hiking season runs only from about June to September.",
    best: "Mid-June to mid-September, with a very early start.",
    tags: ["iconic", "nature", "cold"]
  },
  {
    id: "las-lajas", name: "Las Lajas Sanctuary", region: "Nariño, Colombia", country: "Colombia",
    choices: ["Colombia", "Ecuador", "Spain"], lat: 0.8052, lng: -77.5853,
    hook: "A Gothic church built across a canyon.",
    story: "Las Lajas Sanctuary spans the gorge of the Guáitara River in southern Colombia, a few kilometers from Ecuador. The Gothic Revival basilica, built between 1916 and 1949, rises about 100 meters from the canyon floor. Pilgrims come because of an 18th-century legend that an image of the Virgin Mary appeared on the rock here.",
    fact: "The church is attached to the rock face where the image is said to have appeared.",
    best: "Year-round; mornings are clearest.",
    tags: ["hidden", "surreal"]
  },
  {
    id: "mont-saint-michel", name: "Mont-Saint-Michel", region: "Normandy, France", country: "France",
    choices: ["France", "United Kingdom", "Ireland"], lat: 48.6361, lng: -1.5115,
    hook: "An abbey that becomes an island at high tide.",
    story: "Mont-Saint-Michel is a rocky islet crowned by a medieval abbey off the coast of Normandy. The bay has some of the strongest tides in Europe, with a range of up to about 14 meters, and at the highest tides the Mont becomes a true island. A footbridge opened in 2014 so the sea can flow freely around it again.",
    fact: "Only around 30 people actually live on the island.",
    best: "Spring or autumn; check the tide calendar for the big tides.",
    tags: ["iconic", "coast", "ancient"]
  },
  {
    id: "neuschwanstein", name: "Neuschwanstein Castle", region: "Bavaria, Germany", country: "Germany",
    choices: ["Germany", "Austria", "Switzerland"], lat: 47.5576, lng: 10.7498,
    hook: "The real castle behind a famous fairy tale.",
    story: "King Ludwig II of Bavaria began building Neuschwanstein in 1869 as a private retreat inspired by medieval legends and Wagner's operas. He lived there only a few months before his mysterious death in 1886, and the castle opened to visitors just weeks later. It is often named as an inspiration for Disney's Sleeping Beauty Castle.",
    fact: "Much of the interior was never finished.",
    best: "September and October for autumn color, or winter for snow.",
    tags: ["iconic"]
  },
  {
    id: "baikal", name: "Lake Baikal", region: "Siberia, Russia", country: "Russia",
    choices: ["Russia", "Mongolia", "Canada"], lat: 53.2, lng: 107.4,
    hook: "Ice so clear you can see deep into the lake.",
    story: "Lake Baikal is the oldest and deepest lake on Earth: about 25 million years old, more than 1,600 meters deep, and holding around a fifth of the world's unfrozen surface fresh water. In winter it freezes into turquoise ice so clear you can see down through it, laced with cracks and frozen bubbles.",
    fact: "It is home to the nerpa, a freshwater seal found nowhere else.",
    best: "February and March for clear ice. Check current travel advisories first.",
    tags: ["hidden", "cold", "water"]
  },
  {
    id: "white-desert", name: "White Desert", region: "Farafra, Egypt", country: "Egypt",
    choices: ["Egypt", "Libya", "Algeria"], lat: 27.30, lng: 28.03,
    hook: "Giant chalk mushrooms in the middle of the Sahara.",
    story: "Near the Farafra oasis, wind-blasted sand has carved chalk into enormous white formations shaped like mushrooms, chickens and icebergs. The chalk is made of the shells of tiny sea creatures, laid down when this desert was the floor of an ocean. Camping here under the stars is one of Egypt's great overnight trips.",
    fact: "Fossilized shells from that ancient sea can still be spotted in the rock.",
    best: "October to April, when nights are cool.",
    tags: ["hidden", "desert", "surreal"]
  },
  {
    id: "richat", name: "Eye of the Sahara", region: "Adrar, Mauritania", country: "Mauritania",
    choices: ["Mauritania", "Algeria", "Mali"], lat: 21.124, lng: -11.402,
    hook: "A giant eye in the Sahara, best seen from space.",
    story: "The Richat Structure is a set of rings about 40 kilometers across in the desert of Mauritania. It is hard to make out from the ground, and early astronauts used it as a landmark. Geologists think it is an eroded dome of uplifted rock, not the impact crater it was once taken for.",
    fact: "Some online theories claim it was Atlantis; geologists strongly disagree.",
    best: "November to February, the coolest months. Several governments advise against travel in this area; check current advice.",
    tags: ["hidden", "desert", "surreal"]
  },
  {
    id: "darvaza", name: "Darvaza Gas Crater", region: "Karakum Desert, Turkmenistan", country: "Turkmenistan",
    choices: ["Turkmenistan", "Uzbekistan", "Kazakhstan"], lat: 40.2525, lng: 58.4396,
    hook: "A crater that has been burning for more than 50 years.",
    story: "The Darvaza gas crater, nicknamed the Door to Hell, is a pit about 70 meters wide in Turkmenistan's Karakum Desert. The most-told story is that Soviet geologists hit a gas pocket in 1971, the ground collapsed, and they set the gas alight expecting it to burn out in weeks. It is still burning, though the government has said it wants to put it out.",
    fact: "The glow is brightest at night, visible from far across the desert.",
    best: "April to May or September to October.",
    tags: ["hidden", "desert", "surreal"]
  },
  {
    id: "deadvlei", name: "Deadvlei", region: "Sossusvlei, Namib-Naukluft, Namibia", country: "Namibia",
    choices: ["Namibia", "Australia", "Egypt"], lat: -24.7597, lng: 15.2919,
    hook: "A forest that died centuries ago and still hasn't fallen down.",
    story: "Camel thorn trees once grew in this white clay pan, fed by a river that flooded it now and then, until dunes crept in and cut the river off. The trees died roughly 600 to 900 years ago, yet the air is so dry that nothing rots them. They aren't petrified, just scorched black by the sun and still standing.",
    fact: "The Namib is often called the world's oldest desert, dry for something like 55 million years.",
    best: "Early morning, when the park gate opens around sunrise. Carry water; the midday heat is fierce.",
    tags: ["iconic", "desert", "surreal"]
  },
  {
    id: "lake-bled", name: "Lake Bled", region: "Gorenjska, Slovenia", country: "Slovenia",
    choices: ["Slovenia", "Austria", "Switzerland"], lat: 46.3623, lng: 14.09005,
    hook: "A tiny island church where grooms carry their brides up 99 stone steps.",
    story: "Bled's island church sits at the top of 99 stone steps, and tradition says a groom must carry his bride up every one to marry there. Most visitors arrive by pletna, a flat wooden boat rowed by an oarsman standing up with two long oars. The right to row has stayed in local families since Empress Maria Theresa's reign in the 18th century.",
    fact: "Bled's cream cake has been made since 1953, and more than 15 million slices have been sold.",
    best: "April to October; go early in the morning to beat the crowds.",
    tags: ["iconic", "water", "nature"]
  },
  {
    id: "paro-taktsang", name: "Paro Taktsang (Tiger's Nest)", region: "Paro, Bhutan", country: "Bhutan",
    choices: ["Bhutan", "Nepal", "China"], lat: 27.4923, lng: 89.3622,
    hook: "A monastery clinging to a sheer cliff, where legend says a flying tigress landed.",
    story: "Paro Taktsang clings to a cliff about 900 meters above the Paro valley. Legend says the Buddhist master Guru Rinpoche flew here on the back of a tigress in the 8th century, then meditated in a cave for three years, three months, three weeks, three days and three hours. The temple around that cave was built in 1692.",
    fact: "A fire gutted the main temple in 1998, and rebuilding it took until 2005.",
    best: "March to May or October to November. Expect a steep hike of a few hours, with a licensed guide.",
    tags: ["iconic", "ancient", "nature"]
  },
  {
    id: "hierve-el-agua", name: "Hierve el Agua", region: "Oaxaca, Mexico", country: "Mexico",
    choices: ["Mexico", "Türkiye", "USA"], lat: 16.8655, lng: -96.276,
    hook: "Waterfalls turned to stone, with a swimming pool perched on the cliff edge.",
    story: "Hierve el Agua's 'waterfalls' are not water at all. Springs at the cliff top are loaded with dissolved calcium carbonate, and over thousands of years the dripping minerals built white curtains of rock down the cliffs, the way stalactites grow in a cave. Centuries-old terraces and canals ring the springs, and archaeologists still argue whether they watered crops or made salt.",
    fact: "The name means 'the water boils', yet the springs aren't hot: the 'boiling' is bubbling gas.",
    best: "November to April, the dry season. Local disputes have closed it before; check it's open the day before.",
    tags: ["hidden", "surreal", "water"]
  },
  {
    id: "ilulissat-icefjord", name: "Ilulissat Icefjord", region: "Disko Bay, Greenland", country: "Greenland",
    choices: ["Greenland", "Iceland", "Canada"], lat: 69.2023, lng: -51.1253,
    hook: "Icebergs so tall they scrape the seabed and get stuck before reaching open water.",
    story: "This fjord is fed by Sermeq Kujalleq, one of the fastest-moving glaciers on Earth, which sheds about a tenth of all the icebergs Greenland makes. The biggest bergs are so tall that they run aground on a shallow bank at the fjord's mouth and sit there until they melt down or get shoved over by the ice behind. People have lived beside it for about 4,000 years.",
    fact: "The town's name, Ilulissat, simply means 'icebergs' in Greenlandic.",
    best: "June to September for hiking and boat trips among the icebergs.",
    tags: ["hidden", "cold", "water"]
  },
  {
    id: "ronda", name: "Puente Nuevo, Ronda", region: "Málaga, Andalusia, Spain", country: "Spain",
    choices: ["Spain", "Portugal", "Italy"], lat: 36.7407, lng: -5.1659,
    hook: "A stone bridge over a deep gorge, with a room above its arch that was once a prison.",
    story: "The Puente Nuevo joins the two halves of Ronda across El Tajo, a gorge roughly 100 meters deep cut by the Guadalevín River. An earlier bridge here was rushed and collapsed, killing around 50 people; its replacement took more than 30 years and was finished in 1793. The chamber above its central arch once served as a prison and now holds a small exhibition.",
    fact: "Orson Welles's ashes rest in a dry well on a bullfighter friend's ranch just outside Ronda, as he asked.",
    best: "Spring or autumn, to avoid the summer heat.",
    tags: ["iconic", "town"]
  },
  {
    id: "chocolate-hills", name: "Chocolate Hills", region: "Carmen, Bohol, Philippines", country: "Philippines",
    choices: ["Philippines", "Indonesia", "Thailand"], lat: 9.7982, lng: 124.1685,
    hook: "More than a thousand near-perfect grassy cones that turn brown every dry season.",
    story: "More than 1,200 grassy hills, the tallest about 120 meters high, are scattered across roughly 50 square kilometers of central Bohol, all limestone from ancient coral reefs that was lifted out of the sea and worn into cones by rain and streams. In the dry season the grass turns brown, which gave the hills their name. Legend says two giants made them by hurling boulders at each other for days.",
    fact: "A magnitude 7.2 earthquake in 2013 destroyed the main viewing deck and split some of the hills.",
    best: "Roughly March to May, when the dry season turns the grass brown.",
    tags: ["iconic", "surreal", "nature"]
  },
  {
    id: "rano-raraku", name: "Rano Raraku", region: "Rapa Nui (Easter Island), Chile", country: "Chile",
    choices: ["Chile", "Peru", "New Zealand"], lat: -27.1257, lng: -109.2881,
    hook: "Giant stone heads that turn out to have whole bodies buried underground.",
    story: "Rano Raraku is the volcanic quarry where the Rapa Nui people carved about 95 percent of the island's roughly 1,000 moai. Hundreds are still here, many buried by soil and quarry rubble so that only their heads show. Dig down and there's a full body, sometimes with carvings across its back.",
    fact: "Rapa Nui tradition says the moai walked; in 2012, 18 people 'walked' a 3-meter replica upright using three ropes.",
    best: "Any time of year. Buy the park ticket first and go with a licensed local guide.",
    tags: ["iconic", "ancient"]
  },
  {
    id: "benagil-cave", name: "Benagil Cave (Algar de Benagil)", region: "Lagoa, Algarve, Portugal", country: "Portugal",
    choices: ["Portugal", "Spain", "Greece"], lat: 37.0872, lng: -8.4237,
    hook: "A sea cave with a hole in its roof, spotlighting a beach that no one may step on.",
    story: "Waves wore this cave into soft limestone cliffs, eating away the weaker layers faster than the harder ones. Its domed roof has a round opening that drops a spotlight of sun onto a small beach inside. Since August 2024, landing on that beach and swimming in have been banned; visitors come on licensed boats or guided kayak tours, with only a few minutes inside.",
    fact: "The word algar comes from the Arabic al-ghar, meaning 'the cave'.",
    best: "May to September on calm days, by licensed boat or guided kayak; no landing or swimming in.",
    tags: ["iconic", "coast", "surreal"]
  },
  {
    id: "registan", name: "Registan Square", region: "Samarkand, Uzbekistan", country: "Uzbekistan",
    choices: ["Uzbekistan", "Iran", "Türkiye"], lat: 39.6538, lng: 66.976,
    hook: "A nearly 400-year-old Islamic college decorated with tigers carrying human-faced suns.",
    story: "Three madrasas, or Islamic colleges, stand around Registan Square. The oldest went up from 1417 to 1420 under Ulugh Beg, a ruler who was also a serious astronomer and brought scientists to study there. Across from it, the Sher-Dor, finished in 1636, shows lion-like tigers chasing deer with human-faced suns rising from their backs, an image rarely seen on an Islamic religious building.",
    fact: "In 1932, engineers straightened one of the Ulugh Beg madrasa's leaning minarets.",
    best: "April to early June or mid-September to late October, when it's warm but not scorching.",
    tags: ["iconic", "ancient", "colorful"]
  },
  {
    id: "perito-moreno", name: "Perito Moreno Glacier", region: "Los Glaciares, Santa Cruz, Argentina", country: "Argentina",
    choices: ["Argentina", "Iceland", "New Zealand"], lat: -50.4719, lng: -73.0333,
    hook: "A wall of ice you can watch crack and crash into a lake from a walkway.",
    story: "Perito Moreno ends in a wall of ice about 5 km wide, and chunks regularly break off into Lago Argentino. For about a century it barely retreated while most of its neighbors shrank, and every few years it pushed across the lake, sealing off one arm until the trapped water burst through. Since around 2019, scientists have measured it thinning fast and pulling back.",
    fact: "Before the ice dam burst in March 2004, the water trapped behind it had risen more than 9 meters.",
    best: "September to March, spring and summer. The walkways are open all year.",
    tags: ["iconic", "cold", "water"]
  },
  {
    id: "double-decker-root-bridge", name: "Double Decker Living Root Bridge", region: "East Khasi Hills, Meghalaya, India", country: "India",
    choices: ["India", "Bhutan", "Myanmar"], lat: 25.2513, lng: 91.6719,
    hook: "A bridge nobody built. It was grown, one root at a time.",
    story: "In the rainforests of Meghalaya, Khasi and Jaintia villagers grow their bridges, guiding the aerial roots of rubber fig trees across a stream on bamboo frames until the roots take hold on the far bank, a job that can take decades. Living roots thicken and fuse, so the bridge gets stronger with age. At Nongriat, one even has a second deck stacked above the first.",
    fact: "Researchers have mapped more than 70 of these bridges, and the longest known is over 50 meters.",
    best: "October to March. Thousands of steep steps each way, and a registered local guide is required.",
    tags: ["hidden", "nature", "water"]
  },
  {
    id: "gergeti-trinity-church", name: "Gergeti Trinity Church", region: "Kazbegi, Mtskheta-Mtianeti, Georgia", country: "Georgia",
    choices: ["Georgia", "Armenia", "Türkiye"], lat: 42.6624, lng: 44.6205,
    hook: "A lone stone church high on a mountain ridge, beneath a glacier-capped volcano.",
    story: "Gergeti Trinity Church has stood on its bare ridge above the village of Stepantsminda since the 14th century, at about 2,200 meters. In dangerous times it hid some of Georgia's holiest treasures, including the Cross of Saint Nino, the woman credited with bringing Christianity to the country. Behind it rises Mount Kazbek, a dormant volcano more than 5,000 meters high.",
    fact: "Tradition says Saint Nino's cross was made of grapevine bound with her own hair; it is now kept in Tbilisi's Sioni Cathedral.",
    best: "June to September. In winter the mountain road from Tbilisi often closes for avalanche risk.",
    tags: ["hidden", "ancient", "nature"]
  },
  {
    id: "angkor-wat", name: "Angkor Wat", region: "Siem Reap, Cambodia", country: "Cambodia",
    choices: ["Cambodia", "Thailand", "Myanmar"], lat: 13.4121, lng: 103.8642,
    hook: "The largest religious structure ever built, and it faces the 'wrong' way.",
    story: "Angkor Wat was built in the first half of the 1100s for the Khmer king Suryavarman II, as a temple to the Hindu god Vishnu. Over the next centuries it became Buddhist, and it has stayed a place of worship ever since. Unlike most temples of its time it faces west, toward the setting sun, and many scholars think the king meant it as his funerary temple.",
    fact: "It sits at the center of Cambodia's national flag.",
    best: "November to February, when it's drier and cooler. Come at dawn for the reflection.",
    tags: ["iconic", "ancient"]
  },
  {
    id: "milford-sound", name: "Milford Sound / Piopiotahi", region: "Fiordland, New Zealand", country: "New Zealand",
    choices: ["New Zealand", "Norway", "Chile"], lat: -44.6706, lng: 167.922,
    hook: "A mountain rises straight out of the sea, and rain makes waterfalls appear from nowhere.",
    story: "Ngāi Tahu, the iwi of this land, call the fiord Piopiotahi, 'one piopio', after a native thrush that has since vanished; legend links the name to the hero Māui. Rahotu, or Mitre Peak, rises nearly 1,700 meters almost straight out of the water. It rains on more than half the days of the year, and after a downpour dozens of temporary waterfalls spill off the cliffs.",
    fact: "Black coral, normally a deep-sea animal, grows here about 10 meters down, because a layer of tea-colored rainwater on top dims the light.",
    best: "Any time; a rainy day brings the most waterfalls. Check the Milford Road first, as snow, avalanches and rockfall can close it.",
    tags: ["iconic", "water", "nature"]
  },
  {
    id: "kotor", name: "Kotor Old Town", region: "Bay of Kotor, Montenegro", country: "Montenegro",
    choices: ["Montenegro", "Italy", "Greece"], lat: 42.4243, lng: 18.7733,
    hook: "This town's walls don't stop at the last house. They march straight up the mountain.",
    story: "Kotor's stone walls wrap around the old town, then climb the steep mountain behind it, zigzagging up to St John's Fortress high above the red roofs. Most of them went up under Venetian rule. When an earthquake badly damaged the walls and churches in 1979, UNESCO listed the town that same year and helped restore it.",
    fact: "Cats are such a local symbol that the old town has a small museum just for them.",
    best: "Spring or autumn; on hot days, start the climb early or go up in the evening.",
    tags: ["hidden", "town", "coast"]
  },
  {
    id: "tikal", name: "Tikal", region: "Petén, Guatemala", country: "Guatemala",
    choices: ["Guatemala", "Mexico", "Cambodia"], lat: 17.2237, lng: -89.6298,
    hook: "Stone towers poke out of an endless jungle, and a famous space saga was filmed here.",
    story: "From the top of Temple IV, about 65 meters up, the roof combs of other temples rise above the jungle like stone islands in a green sea. This Maya city may have held tens of thousands of people before it was abandoned around the 10th century and the forest closed over it. In 1977 George Lucas filmed this view for the first Star Wars film, as the jungle moon hiding the rebel base.",
    fact: "Tikal isn't the city's original name. Its people most likely called it Yax Mutal.",
    best: "Roughly January to April, outside the rains. The UK warns of crime in Petén: use reputable tours and travel by day.",
    tags: ["iconic", "ancient", "nature"]
  },
  {
    id: "wadi-shab", name: "Wadi Shab", region: "Al Sharqiyah South, Oman", country: "Oman",
    choices: ["Oman", "Jordan", "Morocco"], lat: 22.832, lng: 59.227,
    hook: "To see this waterfall, you have to swim through a gap in the rock into a cave.",
    story: "Wadi Shab is a gorge between towering cliffs, and getting in starts with a short boat ride across the water at its mouth. Then it's about an hour's walk past palms and boulders to a chain of green-blue pools. Swim to the far end, slip through a narrow opening in the rock, and you're in a cave with a waterfall inside.",
    fact: "In 2012 the world's top cliff divers held their season finale here, jumping from a platform about 27 meters up.",
    best: "September to May, early. Skip it if rain is forecast (flash floods), and check current Oman travel advice.",
    tags: ["hidden", "water", "nature"]
  },
  {
    id: "anse-source-d-argent", name: "Anse Source d'Argent", region: "La Digue, Seychelles", country: "Seychelles",
    choices: ["Seychelles", "Thailand", "Mauritius"], lat: -4.3715, lng: 55.8272,
    hook: "These beach boulders formed hundreds of millions of years before the first dinosaurs.",
    story: "On this stretch of La Digue, giant, smooth granite boulders rise out of white sand and clear, shallow water. The granite is about 750 million years old. These islands are a sliver of continent that broke away as the ancient supercontinent Gondwana split apart, and ended up on its own in the Indian Ocean.",
    fact: "The islands were once wedged between Madagascar and India, and finally split from India only a little over 60 million years ago.",
    best: "Early in the day, near high tide; at low tide the lagoon is too shallow to swim.",
    tags: ["iconic", "coast"]
  },
  {
    id: "lake-kaindy", name: "Lake Kaindy", region: "Almaty Region, Kazakhstan", country: "Kazakhstan",
    choices: ["Kazakhstan", "Kyrgyzstan", "Canada"], lat: 42.9846, lng: 78.466,
    hook: "A forest that drowned standing up, its bare trunks still poking out of the lake.",
    story: "More than a century ago, an earthquake set off a landslide that dammed this mountain gorge. The river backed up and drowned a forest of spruce, but the trees never fell over. Their bare, bleached trunks still stand upright in a turquoise lake about 400 metres long, 2,000 metres up in the mountains.",
    fact: "Locals long blamed a 1911 earthquake, but a 2025 tree-ring study points to one in 1889 instead.",
    best: "Late May to late September; the trip ends with a rough road and a short, steep walk.",
    tags: ["hidden", "surreal", "water"]
  },
  {
    id: "meteora", name: "Meteora", region: "Thessaly, Greece", country: "Greece",
    choices: ["Greece", "Bulgaria", "Georgia"], lat: 39.7217, lng: 21.6322,
    hook: "Monks built their homes on top of rock towers, then hauled guests up in a net.",
    story: "Hermits started living on these sandstone towers about a thousand years ago, and by the late 1400s there were 24 monasteries on top. For centuries the only ways up were long ladders or a rope net hauled by a winch. The most-told story: asked how often they changed the rope, the monks said, when the Lord lets it break.",
    fact: "The towers began as gravel, sand and mud dumped into a river delta about 60 million years ago.",
    best: "Spring or autumn. Each monastery has its own closing days, so check before you go.",
    tags: ["iconic", "ancient", "nature"]
  },
  {
    id: "le-morne-brabant", name: "Le Morne Brabant", region: "Black River, Mauritius", country: "Mauritius",
    choices: ["Mauritius", "Fiji", "Seychelles"], lat: -20.454, lng: 57.321,
    hook: "From the air, the sea here looks like it's pouring down an underwater waterfall.",
    story: "Off this corner of the island, sand and silt on the seabed form streaks that, from above, look like the ocean plunging into the deep, but it's an illusion. Behind it rises Le Morne Brabant, a cliff-walled rock over 550 meters tall where people who escaped slavery once hid. The most-told story says that when officials came in 1835 to announce that slavery had ended, some feared recapture and jumped.",
    fact: "Digs in caves on the mountain turned up ash from old fires, evidence that people really did live up there.",
    best: "June to September, cool and dry. The 'waterfall' only shows from the air; check which trails are open.",
    tags: ["hidden", "surreal", "coast"]
  },
  {
    id: "sigiriya", name: "Sigiriya (Lion Rock)", region: "Central Province, Sri Lanka", country: "Sri Lanka",
    choices: ["Sri Lanka", "India", "Thailand"], lat: 7.9569, lng: 80.7599,
    hook: "A king built his palace on top of this rock and had guests walk in through a lion.",
    story: "In the 5th century, King Kashyapa moved his capital to the top of this rock, about 180 metres tall. The last climb started inside a giant brick lion, and its huge paws still guard the stairs. Lower down, a polished wall collected more than a thousand poems scratched by visitors over the centuries, most of them addressed to the women painted on the rock.",
    fact: "Its 1,500-year-old garden fountains still spurt after heavy rain, fed by a moat that sits slightly higher.",
    best: "January to March, early in the morning. Wasp nests sometimes close the rock, so follow staff advice.",
    tags: ["iconic", "ancient"]
  },
  {
    id: "cano-cristales", name: "Caño Cristales", region: "Serranía de la Macarena, Meta, Colombia", country: "Colombia",
    choices: ["Colombia", "Brazil", "Venezuela"], lat: 2.2642, lng: -73.7944,
    hook: "For a few months a year, this river looks like someone spilled paint in it.",
    story: "Between the rainy and dry seasons, the bed of this clear, fast river turns crimson, streaked with yellow, green and black. The red isn't algae but a riverweed, Macarenia clavigera, found only in Colombia, which grips the rocks in the rapids and colors up in the sun. When the dry season drops the water, the river closes to visitors so the plant can recover.",
    fact: "Visitors can't wear sunscreen or insect repellent in the river, because the chemicals harm the plant.",
    best: "June to November. Fly in to La Macarena with an authorized local operator; the UK advises against travel in the surrounding region.",
    tags: ["hidden", "colorful", "water"]
  },
  {
    id: "galapagos-bartolome", name: "Bartolomé Island", region: "Galápagos Islands, Ecuador", country: "Ecuador",
    choices: ["Ecuador", "Chile", "Spain"], lat: -0.2837, lng: -90.5508,
    hook: "A lone spire of lava rock stands guard over two perfect beaches.",
    story: "From the summit of Bartolomé, up a long wooden staircase, you look down on Pinnacle Rock, a spire of layered volcanic rock between two curved beaches. In a cave at its foot lives a small colony of Galápagos penguins, the only penguins found north of the equator. Cold currents welling up from the deep keep these tropical waters cool enough for them.",
    fact: "Master and Commander (2003) filmed here and was the first non-documentary film shot on location in the Galápagos.",
    best: "Year-round, with a park-certified guide; December to May is warmer and calmer. If connecting in Guayaquil, the UK advises staying airside.",
    tags: ["iconic", "coast"]
  },
  {
    id: "wat-rong-khun", name: "Wat Rong Khun (White Temple)", region: "Chiang Rai, Thailand", country: "Thailand",
    choices: ["Thailand", "Laos", "Myanmar"], lat: 19.8239, lng: 99.7629,
    hook: "To enter this all-white temple, you walk past hundreds of hands reaching up from a pit.",
    story: "In 1997, Chiang Rai artist Chalermchai Kositpipat began rebuilding the run-down temple in his home village, all in white, which he felt showed the Buddha's purity better than the usual gold. Bits of mirrored glass in the plaster make it sparkle. The hands reaching up from the pit on the way in are his warning about greed and desire.",
    fact: "The ornate golden building on the grounds, meant to stand for worldly desire, is the public toilet.",
    best: "November to February, at opening time. March and early April often bring thick smoke haze.",
    tags: ["hidden", "surreal"]
  },
  {
    id: "ait-benhaddou", name: "Aït Benhaddou", region: "Ouarzazate, Morocco", country: "Morocco",
    choices: ["Morocco", "Tunisia", "Iran"], lat: 31.0472, lng: -7.1289,
    hook: "Hollywood keeps casting this mud-brick village as somewhere else.",
    story: "Aït Benhaddou is a ksar, a fortified village of earthen houses and towers piled up a hill above the Ounila River, on the old caravan route between the Sahara and Marrakech. It's built of rammed earth and mud brick, which need constant repair. Film crews keep coming back: it's in Lawrence of Arabia and Gladiator, and it appears in Game of Thrones.",
    fact: "The hill has been fortified since the 1000s, but most of the buildings standing today date from the 1600s or later.",
    best: "March to May or October to November; summers here are very hot.",
    tags: ["iconic", "town", "ancient"]
  },
  {
    id: "rock-islands-palau", name: "Rock Islands (Chelbacheb)", region: "Southern Lagoon, Koror, Palau", country: "Palau",
    choices: ["Palau", "Philippines", "Thailand"], lat: 7.265, lng: 134.4374,
    hook: "Hundreds of green mushrooms sprouting from a turquoise sea.",
    story: "The Rock Islands, Chelbacheb in Palauan, are hundreds of jungle-covered domes of ancient coral reef lifted out of the sea. At the waterline, a notch up to two meters deep has been worn into many of them, partly by snails, chitons, urchins and sponges grazing the rock, so they look like green mushrooms. Hidden among them are 52 marine lakes, more than at any other site on Earth.",
    fact: "Every visitor to Palau signs a pledge to the country's children, stamped right into their passport.",
    best: "Year-round by boat from Koror, driest roughly December to April. You need a Rock Islands permit, usually arranged by tour operators.",
    tags: ["hidden", "water", "coast"]
  },
  {
    id: "three-rondavels", name: "Three Rondavels", region: "Blyde River Canyon, Mpumalanga, South Africa", country: "South Africa",
    choices: ["South Africa", "Australia", "Brazil"], lat: -24.574, lng: 30.799,
    hook: "Three peaks shaped like round huts, and a story says they're a chief's three wives.",
    story: "From the viewpoint you look across a green canyon to three round, grass-topped peaks. They're named after rondavels, traditional round houses, and they formed as erosion wore away softer rock and left tougher quartzite standing. The most-told story names them after three wives of a 19th-century chief, Maripi Mashile, and says the flat-topped peak beside them is the chief himself.",
    fact: "A tiny flat gecko known only from the top of one of these peaks went unseen for over 30 years, until scientists dropped in by helicopter in 2025.",
    best: "Any time of year, early on a clear day. Watch your footing near the cliff edge.",
    tags: ["hidden", "nature"]
  }
];
