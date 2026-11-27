export interface MonumentHotspot {
  id: string;
  label: string;
  x: number;
  y: number;
  title: string;
  detail: string;
}

export interface MonumentPanel {
  id: string;
  name: string;
  urduName: string;
  year: string;
  architect: string;
  patron: string;
  district: string;
  image: string;
  imageAlt: string;
  headline: string;
  story: string;
  engineeringNote: string;
  isLandscape?: boolean;
  tone: 'dark' | 'ivory' | 'ember' | 'emerald';
}

export interface FoodStop {
  id: string;
  time: string;
  period: string;
  name: string;
  hindiName: string;
  neighborhood: string;
  established: string;
  signatureDish: string;
  image: string;
  imageAlt: string;
  skyTone: string;
  story: string;
  tastingNotes: string[];
  streetCoordinate: string;
}

export interface CraftTradition {
  id: string;
  index: string;
  title: string;
  nativeTitle: string;
  nativeLang: 'ur' | 'hi';
  subtitle: string;
  era: string;
  originNote: string;
  keyElements: string[];
  sensoryDetail: string;
  accent: string;
}

export interface PoetEntry {
  id: string;
  name: string;
  dates: string;
  epithet: string;
  connection: string;
  originalScript: string;
  scriptLang: 'ur' | 'hi';
  transliteration: string;
  translation: string;
}

export interface AtlasStop {
  id: string;
  name: string;
  urdu: string;
  quarter: 'Husainabad' | 'Chowk' | 'Qaiserbagh' | 'Aminabad' | 'Hazratganj';
  x: number;
  y: number;
  trails: ('heritage' | 'food' | 'oneday')[];
  timeSlot: string;
  distanceNote: string;
  summary: string;
  fact: string;
  image?: string;
}

export const TEHZEEB_LEXICON = [
  {
    id: 'adab',
    word: 'Adab',
    urdu: 'آداب',
    hindi: 'आदाब',
    meaning: 'Grace in Gesture',
    essay: 'Courtesy before haste — Pehle Aap spoken softly, never performed.',
  },
  {
    id: 'nazaakat',
    word: 'Nazaakat',
    urdu: 'نزاکت',
    hindi: 'नज़ाकत',
    meaning: 'Measured Delicacy',
    essay: 'Shadow-work on sheer muslin, beamless brick vaults, and spices ground by hand.',
  },
  {
    id: 'nafaasat',
    word: 'Nafaasat',
    urdu: 'نفاست',
    hindi: 'नफ़ासत',
    meaning: 'Refinement of Detail',
    essay: 'Monsoon earth distilled in copper stills and couplets traded at dusk.',
  },
];

export const BARA_IMAMBARA_HOTSPOTS: MonumentHotspot[] = [
  {
    id: 'chhatri',
    label: '01 · Chhatri',
    x: 68,
    y: 13,
    title: 'Terraced Cupola Over Old Lucknow',
    detail: 'Roofline pavilion above the labyrinth overlooking Asafi Mosque and Rumi Darwaza.',
  },
  {
    id: 'bhulbhulaiya',
    label: '02 · Bhool Bhulaiya',
    x: 50,
    y: 41,
    title: '1,000+ Passages · 489 Doorways',
    detail: 'Hollow upper corridors engineered to lighten the immense stone dead-load above the hall.',
  },
  {
    id: 'vault',
    label: '03 · Central Hall',
    x: 50,
    y: 80,
    title: '50m × 15m Without Beams',
    detail: 'Interlocking lakhori brick bonded with lime, surki, rice husk, and sugarcane juice mortar.',
  },
];

export const ARCHITECTURE_PANELS: MonumentPanel[] = [
  {
    id: 'rumi-darwaza',
    name: 'Rumi Darwaza',
    urduName: 'رومی دروازہ',
    year: '1784 – 1786',
    architect: 'Kifayatullah',
    patron: 'Nawab Asaf-ud-Daula',
    district: 'Husainabad',
    image: './assets/1-rumi-darwaza.png',
    imageAlt: 'Sixty-foot triple-arched facade and octagonal chhatri of Rumi Darwaza in Lucknow',
    headline: 'Sixty Feet of Sculpted Lime',
    story: 'Modeled after Istanbul’s Sublime Porte during the Chalisa famine works to anchor Old Lucknow’s western entrance.',
    engineeringNote: '60 ft high · Multi-cusped Awadhi arch & chhatri',
    isLandscape: true,
    tone: 'ivory',
  },
  {
    id: 'clock-tower',
    name: 'Hussainabad Clock Tower',
    urduName: 'گھنٹہ گھر',
    year: '1880 – 1881',
    architect: 'Richard Roskell Bayne',
    patron: 'Hussainabad Trust',
    district: 'Husainabad',
    image: './assets/1-clock-tower.png',
    imageAlt: 'Cutout of the red-brick Hussainabad Clock Tower rising vertically',
    headline: 'India’s Tallest at 221 Feet',
    story: 'Built by Mirza Jan with Victorian-Gothic brickwork, Mughal cupolas, and a 14-foot gunmetal pendulum from London.',
    engineeringNote: '221 ft · Four 12-petal floral clock dials',
    tone: 'dark',
  },
  {
    id: 'la-martiniere',
    name: 'La Martiniere · Constantia',
    urduName: 'لا مارٹینیئر',
    year: '1795 / 1845',
    architect: 'Maj.-Gen. Claude Martin',
    patron: 'Bequeathed by Claude Martin',
    district: 'Gomti Bank',
    image: './assets/11-la-martiniere.png',
    imageAlt: 'Cutout of Constantia facade at La Martiniere College Lucknow',
    headline: 'Labore et Constantia on the Gomti',
    story: 'Claude Martin’s Palladian palace turned historic school in 1845 — housing his basement tomb beneath stone lions and fluted spires.',
    engineeringNote: 'Palladian wings · Central fluted tower',
    isLandscape: true,
    tone: 'emerald',
  },
  {
    id: 'qaiserbagh-tomb',
    name: 'Tomb of Saadat Ali Khan',
    urduName: 'مقبرہ سعادت علی خاں',
    year: '1814',
    architect: 'Awadhi Artisans',
    patron: 'Nawab Ghazi-ud-Din Haidar',
    district: 'Qaiserbagh',
    image: './assets/10-qaiserbagh-sunset.png',
    imageAlt: 'Golden hour silhouette of Qaiserbagh mausoleum dome with conservation scaffolding',
    headline: 'Chunam Plaster & Living Conservation',
    story: 'Ribbed dome and stucco arcades enclosing a rare black-and-white marble chessboard floor under ongoing bamboo conservation.',
    engineeringNote: 'Lime-surki chunam · Spiral corner bastions',
    tone: 'ember',
  },
];

export const RESIDENCY_CHRONICLE = [
  {
    year: '1780 – 1800',
    title: 'High Ground Above the Gomti',
    text: 'Completed under Nawab Saadat Ali Khan II across 33 acres with wide verandahs and cool underground tehkhanas.',
  },
  {
    year: 'Jun – Nov 1857',
    title: 'Five Months Behind Baillie Guard',
    text: 'Roughly 3,500 sheltered inside through the 1857 siege while Begum Hazrat Mahal directed resistance from Qaiserbagh.',
  },
  {
    year: 'Preserved Today',
    title: 'Unrestored ASI Ruins',
    text: 'Deliberately left unpatched since 1858, its cannon-scarred lakhori brick walls stand intact inside quiet gardens.',
  },
];

export const FEAST_HOTSPOTS = [
  {
    id: 'galawati',
    dish: 'Galawati Kebab',
    hindi: 'गलौटी कबाब',
    place: 'Tunday Kababi · Chowk (Est. 1905)',
    origin: 'Crafted by Haji Murad Ali with raw papaya and over 160 ground spices so minced mutton melts without a chew.',
    pairing: 'Paper-thin Ulte Tawe Ka Paratha',
  },
  {
    id: 'biryani',
    dish: 'Lucknowi Dum Biryani',
    hindi: 'लखनवी दम बिरयानी',
    place: 'Awadhi Kitchens · Chowk',
    origin: 'Aged basmati and spiced yakhni sealed inside a copper deg with dough, steamed slow over embers with saffron and kewda.',
    pairing: 'Mint chutney & pickled onions',
  },
  {
    id: 'paratha',
    dish: 'Ulte Tawe Ka Paratha',
    hindi: 'उल्टे तवे का पराठा',
    place: 'Akbari Gate Lanes',
    origin: 'Stretched wafer-thin over an inverted dome griddle with milk, ghee, and saffron.',
    pairing: 'Fresh lime & green chillies',
  },
];

export const FOOD_STREETS: FoodStop[] = [
  {
    id: 'sharma-chai',
    time: '07:30 AM',
    period: 'Morning Mist',
    name: 'Sharma Ji Ki Chai',
    hindiName: 'शर्मा जी की चाय',
    neighborhood: '34, T.N. Road · Lalbagh',
    established: 'Morning Institution',
    signatureDish: 'Kulhad Chai & Bun Maska',
    image: './assets/8-sharma-chai.png',
    imageAlt: 'Street view of Sharma Ji Ki Chai in Lalbagh with morning patrons gathered',
    skyTone: 'linear-gradient(180deg, #ECE5D8 0%, #DFD6C7 55%, #C9BFAE 100%)',
    story: 'Lalbagh wakes at this corner over kettle-simmered chai in earthen kulhads, salted butter buns, and crisp round samosas.',
    tastingNotes: ['Kulhad Chai', 'Bun Maska', 'Aloo Samosa'],
    streetCoordinate: '26.849° N · 80.939° E',
  },
  {
    id: 'royal-cafe',
    time: '04:30 PM',
    period: 'Ganj Twilight',
    name: 'Royal Cafe · Hazratganj',
    hindiName: 'रॉयल कैफे · हज़रतगंज',
    neighborhood: 'Hazratganj · MG Marg',
    established: 'Birthplace of Basket Chaat',
    signatureDish: 'Signature Basket Chaat',
    image: './assets/6-royal-cafe.png',
    imageAlt: 'Facade of Capoors Hotel and Royal Cafe in Hazratganj',
    skyTone: 'linear-gradient(180deg, #1B1715 0%, #2C211C 62%, #191310 100%)',
    story: 'Crisp fried potato basket filled with spiced chickpeas, chilled yogurt, tamarind, mint, and pomegranate along Ganjing hour.',
    tastingNotes: ['Potato Tokri', 'Tamarind & Mint', 'Pomegranate'],
    streetCoordinate: '26.848° N · 80.946° E',
  },
  {
    id: 'prakash-kulfi',
    time: '09:30 PM',
    period: 'Aminabad Night',
    name: 'Prakash Ki Mashoor Kulfi',
    hindiName: 'प्रकाश की मशहूर कुल्फी',
    neighborhood: 'Fruit Lane · Aminabad',
    established: 'Est. 1956',
    signatureDish: 'Kesar Pista Falooda Kulfi',
    image: './assets/7-prakash-kulfi.png',
    imageAlt: 'Storefront of Prakash Ki Mashoor Kulfi in Aminabad established in 1956',
    skyTone: 'linear-gradient(180deg, #141215 0%, #23181A 65%, #171011 100%)',
    story: 'Since 1956, late-night Aminabad closes with dense saffron-pistachio kulfi buried under chilled falooda and thick malai.',
    tastingNotes: ['Kesar Kulfi', 'Chilled Falooda', 'Malai'],
    streetCoordinate: '26.845° N · 80.928° E',
  },
];

export const LIVING_CRAFTS: CraftTradition[] = [
  {
    id: 'chikankari',
    index: '01',
    title: 'Chikankari',
    nativeTitle: 'चिकनकारी',
    nativeLang: 'hi',
    subtitle: 'Shadow-Work on Sheer Muslin',
    era: 'Nawabi Patronage · Chowk',
    originNote: 'White cotton stitched in reverse-side shadow relief onto sheer mulmul, turning daylight and thread into quiet lace.',
    keyElements: ['Tepchi', 'Bakhia', 'Murri & Phanda', 'Jaali'],
    sensoryDetail: 'Stitched on wooden hoops across Chowk verandas.',
    accent: '#E8DFCF',
  },
  {
    id: 'zardozi',
    index: '02',
    title: 'Zardozi',
    nativeTitle: 'ज़र्दोज़ी',
    nativeLang: 'hi',
    subtitle: 'Woven Gold & Silver Relief',
    era: '18th–19th C. Royal Courts',
    originNote: 'Persian zar-dozi worked across wooden karchob frames with coiled metallic dabka wire, pearls, and velvet.',
    keyElements: ['Karchob Frame', 'Dabka Coil', 'Ari Needle', 'Salma-Sitara'],
    sensoryDetail: 'Catches candlelight like carved brass relief.',
    accent: '#C99D4E',
  },
  {
    id: 'ittar',
    index: '03',
    title: 'Ittar · Deg-Bhapka',
    nativeTitle: 'عطر · دیگ بھپکا',
    nativeLang: 'ur',
    subtitle: 'Botanical & Monsoon Distillation',
    era: 'Traditional Chowk Houses',
    originNote: 'Alcohol-free hydro-distillation sealing night jasmine, kewda, rose, and first-monsoon earth inside sandalwood oil.',
    keyElements: ['Motia', 'Kewda & Gulab', 'Mitti Attar', 'Copper Deg'],
    sensoryDetail: 'A single drop unfurls for hours.',
    accent: '#8DAE8B',
  },
  {
    id: 'kathak',
    index: '04',
    title: 'Lucknow Gharana Kathak',
    nativeTitle: 'लखनऊ घराना कथक',
    nativeLang: 'hi',
    subtitle: 'Lyrical Abhinaya & Thumri',
    era: 'Nawab Wajid Ali Shah (r. 1847–1856)',
    originNote: 'Perfected by Thakur Prasad and Bindadin Maharaj — prizing subtle wrist gesture, glance, and courtly thumri over pure speed.',
    keyElements: ['Rahas', 'Abhinaya', 'Bindadin Thumris', 'Tatkar'],
    sensoryDetail: 'Ghungroo answering sarangi in Qaiserbagh.',
    accent: '#D98B57',
  },
];

export const POETS_ARCHIVE: PoetEntry[] = [
  {
    id: 'mir',
    name: 'Mir Taqi Mir',
    dates: '1723 – 1810',
    epithet: 'Khuda-e-Sukhan · Arrived in Lucknow 1782',
    connection: 'Invited to Asaf-ud-Daula’s court in 1782, bridging Delhi austerity with Lucknow grace.',
    originalScript: 'پتہ پتہ بوٹا بوٹا حال ہمارا جانے ہے\nجانے نہ جانے گل ہی نہ جانے باغ تو سارا جانے ہے',
    scriptLang: 'ur',
    transliteration: 'Patta patta, boota boota, haal hamara jaane hai;\nJaane na jaane gul hi na jaane, baagh to saara jaane hai.',
    translation: 'Every leaf and sapling knows our state;\nOnly the rose remains unaware — the entire garden knows.',
  },
  {
    id: 'wajid',
    name: 'Nawab Wajid Ali Shah',
    dates: '1822 – 1887 · r. 1847–1856',
    epithet: 'Akhtar Piya · Last King of Awadh',
    connection: 'Patron of Kathak and Qaiserbagh; composed upon his forced 1856 exile from Lucknow.',
    originalScript: 'बाबुल मोरा, नैहर छूटो ही जाए\nआँगना तो पर्बत भयो और देहरी भयी बिदेश',
    scriptLang: 'hi',
    transliteration: 'Babul mora, naihar chhuto hi jaye;\nAangana to parbat bhayo aur dehri bhayi bidesh.',
    translation: 'Father, my natal home slips away;\nThe courtyard turned mountain, the threshold foreign land.',
  },
  {
    id: 'chakbast',
    name: 'Pt. Brij Narayan Chakbast',
    dates: '1882 – 1926',
    epithet: 'Voice of Ganga-Jamuni Tehzeeb',
    connection: 'Lucknow jurist and poet uniting classical Indian thought with Urdu nazm precision.',
    originalScript: 'ज़िन्दगी क्या है अनासिर में ज़हूर-ए-तरतीब\nमौत क्या है इन्हीं अजज़ा का परेशाँ होना',
    scriptLang: 'ur',
    transliteration: 'Zindagi kya hai anaasir mein zuhoor-e-tarteeb;\nMaut kya hai inhi ajzaa ka pareshaan hona.',
    translation: 'What is life but the graceful order of elements;\nAnd death, those fragments scattering apart.',
  },
];

export const ATLAS_STOPS: AtlasStop[] = [
  {
    id: 'chota-imambara',
    name: 'Chota Imambara & Satkhanda',
    urdu: 'چھوٹا امام باڑہ',
    quarter: 'Husainabad',
    x: 112,
    y: 184,
    trails: ['heritage', 'oneday'],
    timeSlot: '09:30 AM',
    distanceNote: 'Husainabad spine',
    summary: 'Built in 1838 by Muhammad Ali Shah; called the "Palace of Lights", beside the 4-storey Satkhanda tower.',
    fact: 'Tughra calligraphy & gilded dome',
  },
  {
    id: 'clock-tower-map',
    name: 'Hussainabad Clock Tower',
    urdu: 'گھنٹہ گھر',
    quarter: 'Husainabad',
    x: 205,
    y: 256,
    trails: ['heritage', 'oneday'],
    timeSlot: '10:30 AM',
    distanceNote: '250 m east of Chota Imambara',
    summary: 'India’s tallest clock tower (221 ft, 1881) blending Victorian-Gothic brickwork with Mughal cupolas.',
    fact: '14-ft London gunmetal pendulum',
    image: './assets/1-clock-tower.png',
  },
  {
    id: 'rumi-bara',
    name: 'Rumi Darwaza & Bara Imambara',
    urdu: 'رومی دروازہ · بڑا امام باڑہ',
    quarter: 'Husainabad',
    x: 332,
    y: 188,
    trails: ['heritage', 'oneday'],
    timeSlot: '11:15 AM',
    distanceNote: '~2–3 km NW of Chowk',
    summary: 'Kifayatullah’s 1784 famine-relief masterwork: 60-ft Rumi gate, 50m beamless hall, and Bhool Bhulaiya.',
    fact: 'Interlocking brick without iron beams',
    image: './assets/1-rumi-darwaza.png',
  },
  {
    id: 'chowk-akbari',
    name: 'Chowk · Tunday Kababi',
    urdu: 'چوک · ٹنڈے کبابی',
    quarter: 'Chowk',
    x: 256,
    y: 344,
    trails: ['food', 'oneday'],
    timeSlot: '01:15 PM',
    distanceNote: '~2–3 km SE of Husainabad',
    summary: 'Old Lucknow’s living quarter of Chikankari looms, copper-still ittar houses, and 1905 Galawati kebabs.',
    fact: 'Akbari Gate · Est. 1905',
    image: './assets/4-royal-feast.png',
  },
  {
    id: 'residency-map',
    name: 'The Residency Ruins',
    urdu: 'ریزیڈنسی',
    quarter: 'Qaiserbagh',
    x: 472,
    y: 254,
    trails: ['heritage'],
    timeSlot: '04:15 PM',
    distanceNote: 'South bank of Gomti',
    summary: 'Built 1780–1800 and preserved unrestored since 1858 amidst quiet lawns and 1857 Memorial Museum.',
    fact: '33-acre complex with summer tehkhanas',
  },
  {
    id: 'qaiserbagh-tomb-map',
    name: 'Qaiserbagh & Saadat Ali Khan Tomb',
    urdu: 'قیصر باغ',
    quarter: 'Qaiserbagh',
    x: 560,
    y: 325,
    trails: ['heritage', 'oneday'],
    timeSlot: '05:15 PM',
    distanceNote: '~4–5 km SE of Chowk',
    summary: 'Wajid Ali Shah’s Baradari and Ghazi-ud-Din Haidar’s 1814 twin mausolea under conservation.',
    fact: 'Chessboard marble floor inside',
    image: './assets/10-qaiserbagh-sunset.png',
  },
  {
    id: 'aminabad-map',
    name: 'Aminabad & Prakash Kulfi',
    urdu: 'امین آباد',
    quarter: 'Aminabad',
    x: 438,
    y: 446,
    trails: ['food', 'oneday'],
    timeSlot: '09:30 PM',
    distanceNote: '~2 km south of Qaiserbagh',
    summary: '19th-century market lanes ending cleanly at Fruit Lane with Prakash Ki Mashoor Kulfi (Est. 1956).',
    fact: 'Kesar pista falooda kulfi since 1956',
    image: './assets/7-prakash-kulfi.png',
  },
  {
    id: 'sharma-lalbagh-map',
    name: 'Sharma Ji Ki Chai · Lalbagh',
    urdu: 'لال باغ',
    quarter: 'Hazratganj',
    x: 642,
    y: 392,
    trails: ['food', 'oneday'],
    timeSlot: '07:30 AM',
    distanceNote: '34, T.N. Road · Lalbagh',
    summary: 'Morning begins here with clay-cup chai, thick salted butter on sweet bun, and crisp round samosas.',
    fact: 'Dawn opening stop',
    image: './assets/8-sharma-chai.png',
  },
  {
    id: 'hazratganj-map',
    name: 'Hazratganj & Royal Cafe',
    urdu: 'حضرت گنج',
    quarter: 'Hazratganj',
    x: 734,
    y: 365,
    trails: ['food', 'heritage', 'oneday'],
    timeSlot: '06:30 PM',
    distanceNote: '~6–7 km east of Husainabad',
    summary: 'White Victorian colonnades built for evening "Ganjing" and Royal Cafe’s crisp potato Basket Chaat.',
    fact: 'MG Marg promenade',
    image: './assets/2-hazratganj-ganjing.png',
  },
  {
    id: 'la-martiniere-map',
    name: 'La Martiniere · Constantia',
    urdu: 'کونسٹینشیا',
    quarter: 'Hazratganj',
    x: 878,
    y: 470,
    trails: ['heritage'],
    timeSlot: '08:45 AM',
    distanceNote: 'Southeastern Gomti bend',
    summary: 'Claude Martin’s 1795 Palladian palace turned historic 1845 school overlooking the Gomti.',
    fact: 'Labore et Constantia',
    image: './assets/11-la-martiniere.png',
  },
];
