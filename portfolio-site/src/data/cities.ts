/**
 * Town pages at /flutter-developer-<slug>, for searches like "Flutter developer in Thoothukudi".
 *
 * Each page must stand on its own facts, or search engines treat the set as doorway pages:
 * - where the town is and how far it is from Kovilpatti (road distances, rounded),
 * - what the town is known for (public, well-known facts only),
 * - app ideas that fit that kind of business, offered as ideas, never as past clients.
 * Never add a client, a visit or a result here that has not happened. When a real local
 * project exists, add it to `work` with the client's permission.
 */
export type City = {
  slug: string;
  name: string;
  ta: string;
  /** Tamil case forms, written out because the endings change with the name: for (…க்கான), to (…க்கு), from (…யிலிருந்து) */
  taFor: string;
  taTo: string;
  taFrom: string;
  district: string;
  taDistrict: string;
  /** rounded road distance from Kovilpatti in km; 0 for Kovilpatti itself */
  km: number;
  /** <meta name="description">, under 160 characters */
  description: string;
  lede: string;
  taLede: string;
  /** what the town is known for, one short paragraph */
  known: string;
  taKnown: string;
  /** [title, text, Tamil title, Tamil text] */
  ideas: [string, string, string, string][];
  /** [question, answer, Tamil question, Tamil answer], shown before the shared questions */
  faqs: [string, string, string, string][];
  c1: string;
  c2: string;
  emoji: string;
};

export const CITIES: City[] = [
  {
    slug: 'kovilpatti',
    name: 'Kovilpatti',
    ta: 'கோவில்பட்டி',
    taFor: 'கோவில்பட்டிக்கான',
    taTo: 'கோவில்பட்டிக்கு',
    taFrom: 'கோவில்பட்டியிலிருந்து',
    district: 'Thoothukudi district',
    taDistrict: 'தூத்துக்குடி மாவட்டம்',
    km: 0,
    description: 'Freelance Flutter and web developer in Kovilpatti. Android, iOS and web apps in Tamil and English, for local shops, schools and businesses.',
    lede: "Kovilpatti is home. I'm Sarankumar G, and I build Android, iOS and web apps from here, for businesses in town and for clients anywhere else.",
    taLede: 'கோவில்பட்டிதான் என் ஊர். நான் சரண்குமார் G. இங்கிருந்தே Android, iOS, இணையச் செயலிகளை உருவாக்குகிறேன்; ஊரிலுள்ள தொழில்களுக்கும், வேறு எங்கிருக்கும் வாடிக்கையாளர்களுக்கும்.',
    known: 'Kovilpatti is known for kadalai mittai, its groundnut candy with a GI tag, and for its match factories. Most businesses here are small and family-run, and many customers order by phone or WhatsApp.',
    taKnown: 'GI குறியீடு பெற்ற கடலை மிட்டாய்க்கும் தீப்பெட்டித் தொழிற்சாலைகளுக்கும் கோவில்பட்டி பெயர் பெற்றது. இங்குள்ள பெரும்பாலான தொழில்கள் சிறிய, குடும்பத் தொழில்கள்; பல வாடிக்கையாளர்கள் தொலைபேசி அல்லது WhatsApp வழியே ஆர்டர் செய்கிறார்கள்.',
    ideas: [
      ['Orders from shops and dealers', 'A simple app where shops and dealers place repeat orders, see what is pending and get a message when a dispatch leaves, instead of long phone calls.', 'கடைகள், டீலர்களிடமிருந்து ஆர்டர்கள்', 'நீண்ட தொலைபேசி அழைப்புகளுக்குப் பதிலாக, கடைகளும் டீலர்களும் மீண்டும் மீண்டும் ஆர்டர் செய்து, நிலுவையில் உள்ளதைப் பார்த்து, சரக்கு அனுப்பப்பட்டதும் செய்தி பெறும் எளிய செயலி.'],
      ['A website people can find', 'A fast website with your products, prices and a WhatsApp button, so people searching for your shop find you instead of a directory listing.', 'மக்கள் கண்டுபிடிக்கக்கூடிய இணையதளம்', 'உங்கள் பொருட்கள், விலைகள், WhatsApp பொத்தானுடன் ஒரு வேகமான இணையதளம்; உங்கள் கடையைத் தேடுபவர்கள் வேறு பட்டியல் தளத்தை அல்ல, உங்களையே கண்டுபிடிப்பார்கள்.'],
      ['School and tuition apps', 'Attendance, homework, fees and notices for parents, in Tamil, like NallHub.', 'பள்ளி, டியூஷன் செயலிகள்', 'NallHub போல, வருகைப்பதிவு, வீட்டுப்பாடம், கட்டணம், அறிவிப்புகள் ஆகியவற்றைப் பெற்றோருக்குத் தமிழில் வழங்கும் செயலி.'],
    ],
    faqs: [
      [
        'Are you really in Kovilpatti?',
        'Yes. I live and work in Kovilpatti, in Thoothukudi district, on IST.',
        'நீங்கள் உண்மையிலேயே கோவில்பட்டியில்தான் இருக்கிறீர்களா?',
        'ஆம். தூத்துக்குடி மாவட்டத்தின் கோவில்பட்டியில்தான் வசிக்கிறேன், வேலை செய்கிறேன்; IST நேரத்தில்.',
      ],
    ],
    c1: '#d4501e',
    c2: '#c08a2b',
    emoji: '🏡',
  },
  {
    slug: 'thoothukudi',
    name: 'Thoothukudi',
    ta: 'தூத்துக்குடி',
    taFor: 'தூத்துக்குடிக்கான',
    taTo: 'தூத்துக்குடிக்கு',
    taFrom: 'தூத்துக்குடியிலிருந்து',
    district: 'Thoothukudi district',
    taDistrict: 'தூத்துக்குடி மாவட்டம்',
    km: 60,
    description: 'Freelance Flutter and web developer for Thoothukudi (Tuticorin), based in Kovilpatti in the same district. Apps in Tamil and English.',
    lede: "I'm Sarankumar G, a Flutter and web developer in Kovilpatti, in the same district as Thoothukudi. I build Android, iOS and web apps for businesses in Thoothukudi and beyond.",
    taLede: 'நான் சரண்குமார் G, தூத்துக்குடி மாவட்டத்தின் கோவில்பட்டியைச் சேர்ந்த Flutter, இணைய டெவலப்பர். தூத்துக்குடியிலும் அதற்கு அப்பாலும் உள்ள தொழில்களுக்கு Android, iOS, இணையச் செயலிகளை உருவாக்குகிறேன்.',
    known: 'Thoothukudi, also called Tuticorin, is a port city: V.O. Chidambaranar Port, salt pans along the coast, fishing, and the trading and logistics firms that grow around a port.',
    taKnown: 'டூட்டிகொரின் என்றும் அழைக்கப்படும் தூத்துக்குடி ஒரு துறைமுக நகரம்: வ.உ.சிதம்பரனார் துறைமுகம், கடற்கரையோர உப்பளங்கள், மீன்பிடித் தொழில், துறைமுகத்தைச் சுற்றி வளரும் வர்த்தக, சரக்குப் போக்குவரத்து நிறுவனங்கள்.',
    ideas: [
      ['Tracking loads and trucks', 'An app for drivers and the office: trips, loads, documents and photos on delivery, that keeps working where the signal drops near the docks and the coast.', 'சரக்குகளையும் லாரிகளையும் கண்காணித்தல்', 'ஓட்டுநர்களுக்கும் அலுவலகத்துக்குமான செயலி: பயணங்கள், சரக்குகள், ஆவணங்கள், விநியோகப் புகைப்படங்கள்; துறைமுகம், கடற்கரை அருகே சிக்னல் குறைந்தாலும் இயங்கும்.'],
      ['Stock and dispatch for salt and seafood', 'Daily stock, grades, orders and dispatch in one place, with reports the owner can read on the phone.', 'உப்பு, கடல் உணவுக்கான இருப்பும் அனுப்புதலும்', 'தினசரி இருப்பு, தரங்கள், ஆர்டர்கள், அனுப்புதல் எல்லாம் ஒரே இடத்தில்; உரிமையாளர் கைப்பேசியிலேயே படிக்கக்கூடிய அறிக்கைகளுடன்.'],
      ['A website for export enquiries', 'A clear English website for buyers abroad, with a Tamil version for local customers, and an enquiry form that reaches you.', 'ஏற்றுமதி விசாரணைகளுக்கான இணையதளம்', 'வெளிநாட்டு வாங்குபவர்களுக்குத் தெளிவான ஆங்கில இணையதளம், உள்ளூர் வாடிக்கையாளர்களுக்குத் தமிழ்ப் பதிப்பு, உங்களை வந்தடையும் விசாரணைப் படிவம்.'],
    ],
    faqs: [
      [
        'Are you in Thoothukudi?',
        'I am in Kovilpatti, in the same district, about 60 km away. The work itself happens over calls and messages, so the distance does not slow anything down.',
        'நீங்கள் தூத்துக்குடியில் இருக்கிறீர்களா?',
        'நான் அதே மாவட்டத்தில், சுமார் 60 கி.மீ. தொலைவில் உள்ள கோவில்பட்டியில் இருக்கிறேன். வேலை அழைப்புகள், செய்திகள் வழியே நடப்பதால், தூரம் எதையும் தாமதப்படுத்தாது.',
      ],
    ],
    c1: '#0e7490',
    c2: '#1d9bf0',
    emoji: '⚓',
  },
  {
    slug: 'tirunelveli',
    name: 'Tirunelveli',
    ta: 'திருநெல்வேலி',
    taFor: 'திருநெல்வேலிக்கான',
    taTo: 'திருநெல்வேலிக்கு',
    taFrom: 'திருநெல்வேலியிலிருந்து',
    district: 'Tirunelveli district',
    taDistrict: 'திருநெல்வேலி மாவட்டம்',
    km: 55,
    description: 'Freelance Flutter and web developer for Tirunelveli, based in Kovilpatti, about 55 km away. Apps for schools, colleges and local businesses.',
    lede: "I'm Sarankumar G, a Flutter and web developer in Kovilpatti, about an hour from Tirunelveli. I build Android, iOS and web apps, in Tamil and English.",
    taLede: 'நான் சரண்குமார் G, திருநெல்வேலியிலிருந்து சுமார் ஒரு மணி நேரப் பயணத்தில் உள்ள கோவில்பட்டியைச் சேர்ந்த Flutter, இணைய டெவலப்பர். Android, iOS, இணையச் செயலிகளைத் தமிழிலும் ஆங்கிலத்திலும் உருவாக்குகிறேன்.',
    known: 'Tirunelveli is known for its halwa and the Nellaiappar temple, and Palayamkottai, next door, for its many schools and colleges. That makes education one of the biggest groups of possible app users here.',
    taKnown: 'திருநெல்வேலி அல்வாவுக்கும் நெல்லையப்பர் கோயிலுக்கும், அருகிலுள்ள பாளையங்கோட்டை அதன் பல பள்ளிகளுக்கும் கல்லூரிகளுக்கும் பெயர் பெற்றவை. அதனால் இங்கு செயலியைப் பயன்படுத்தக்கூடியவர்களில் கல்வித்துறை மிகப் பெரிய பிரிவு.',
    ideas: [
      ['Apps for schools and colleges', 'Attendance, marks, fees and notices for parents and students, in Tamil and English. NallHub is a school app I built this way.', 'பள்ளி, கல்லூரிகளுக்கான செயலிகள்', 'பெற்றோருக்கும் மாணவர்களுக்கும் வருகைப்பதிவு, மதிப்பெண்கள், கட்டணம், அறிவிப்புகள், தமிழிலும் ஆங்கிலத்திலும். நான் இப்படி உருவாக்கிய பள்ளிச் செயலி NallHub.'],
      ['Coaching centre apps', 'Batches, tests, results and fee reminders for coaching and tuition centres, on the cheap phones students actually carry.', 'பயிற்சி மையச் செயலிகள்', 'பயிற்சி, டியூஷன் மையங்களுக்கு: பிரிவுகள், தேர்வுகள், முடிவுகள், கட்டண நினைவூட்டல்கள்; மாணவர்கள் உண்மையில் வைத்திருக்கும் விலை குறைந்த கைப்பேசிகளில் இயங்கும்.'],
      ['Ordering for sweet shops and food brands', 'A website or app where customers order, pay and choose delivery or pickup, including orders sent out of town.', 'இனிப்புக் கடைகள், உணவு நிறுவனங்களுக்கான ஆர்டர்', 'வாடிக்கையாளர்கள் ஆர்டர் செய்து, பணம் செலுத்தி, டெலிவரி அல்லது நேரில் பெறுவதைத் தேர்வு செய்யும் இணையதளம் அல்லது செயலி; வெளியூருக்கு அனுப்பும் ஆர்டர்களும் சேர்த்து.'],
    ],
    faqs: [
      [
        'Are you in Tirunelveli?',
        'I am in Kovilpatti, about 55 km away. The work itself happens over calls and messages, so the distance does not slow anything down.',
        'நீங்கள் திருநெல்வேலியில் இருக்கிறீர்களா?',
        'நான் சுமார் 55 கி.மீ. தொலைவில் உள்ள கோவில்பட்டியில் இருக்கிறேன். வேலை அழைப்புகள், செய்திகள் வழியே நடப்பதால், தூரம் எதையும் தாமதப்படுத்தாது.',
      ],
    ],
    c1: '#7c3aed',
    c2: '#c026d3',
    emoji: '🎓',
  },
  {
    slug: 'sivakasi',
    name: 'Sivakasi',
    ta: 'சிவகாசி',
    taFor: 'சிவகாசிக்கான',
    taTo: 'சிவகாசிக்கு',
    taFrom: 'சிவகாசியிலிருந்து',
    district: 'Virudhunagar district',
    taDistrict: 'விருதுநகர் மாவட்டம்',
    km: 45,
    description: 'Freelance Flutter and web developer for Sivakasi, based in Kovilpatti, about 45 km away. Order, stock and dispatch apps for printers and factories.',
    lede: "I'm Sarankumar G, a Flutter and web developer in Kovilpatti, about 45 km from Sivakasi. I build Android, iOS and web apps, and the systems behind them.",
    taLede: 'நான் சரண்குமார் G, சிவகாசியிலிருந்து சுமார் 45 கி.மீ. தொலைவில் உள்ள கோவில்பட்டியைச் சேர்ந்த Flutter, இணைய டெவலப்பர். Android, iOS, இணையச் செயலிகளையும் அவற்றின் பின்னணி அமைப்புகளையும் உருவாக்குகிறேன்.',
    known: 'Sivakasi is known for fireworks, matches and printing: calendars, diaries, labels and packaging. Much of the work is seasonal, with orders from dealers across India peaking before festivals.',
    taKnown: 'பட்டாசு, தீப்பெட்டி, அச்சுத் தொழில் (நாட்காட்டிகள், டைரிகள், லேபிள்கள், பேக்கேஜிங்) ஆகியவற்றுக்குச் சிவகாசி பெயர் பெற்றது. பெரும்பாலான வேலை பருவகாலம் சார்ந்தது; இந்தியா முழுவதுமுள்ள டீலர்களின் ஆர்டர்கள் பண்டிகைகளுக்கு முன் உச்சத்தை அடைகின்றன.',
    ideas: [
      ['Dealer orders in the busy season', 'An app where dealers across India place and track orders, so the office is not rebuilding the order book from calls and WhatsApp before Diwali.', 'பரபரப்பான பருவத்தில் டீலர் ஆர்டர்கள்', 'இந்தியா முழுவதுமுள்ள டீலர்கள் ஆர்டர் செய்து அதைக் கண்காணிக்கும் செயலி; தீபாவளிக்கு முன் அலுவலகம் அழைப்புகளிலிருந்தும் WhatsApp-இலிருந்தும் ஆர்டர் புத்தகத்தை மீண்டும் தொகுக்க வேண்டியதில்லை.'],
      ['Job tracking for printers', 'Each print job from quote to proof, printing and dispatch, so anyone in the office can answer "where is my order?"', 'அச்சகங்களுக்கான வேலைக் கண்காணிப்பு', 'ஒவ்வொரு அச்சு வேலையையும் விலைப்புள்ளியிலிருந்து மாதிரி, அச்சு, அனுப்புதல் வரை கண்காணிக்கலாம்; "என் ஆர்டர் எங்கே?" என்ற கேள்விக்கு அலுவலகத்தில் யாரும் பதில் சொல்லலாம்.'],
      ['Stock and batches', 'Raw material, batches and finished stock tracked on a phone, with the numbers the owner needs each morning.', 'இருப்பும் தொகுதிகளும்', 'மூலப்பொருள், தொகுதிகள், தயாரான இருப்பு எல்லாவற்றையும் கைப்பேசியில் கண்காணிக்கலாம்; உரிமையாளருக்கு ஒவ்வொரு காலையும் தேவையான எண்களுடன்.'],
    ],
    faqs: [
      [
        'Are you in Sivakasi?',
        'I am in Kovilpatti, about 45 km away. The work itself happens over calls and messages, so the distance does not slow anything down.',
        'நீங்கள் சிவகாசியில் இருக்கிறீர்களா?',
        'நான் சுமார் 45 கி.மீ. தொலைவில் உள்ள கோவில்பட்டியில் இருக்கிறேன். வேலை அழைப்புகள், செய்திகள் வழியே நடப்பதால், தூரம் எதையும் தாமதப்படுத்தாது.',
      ],
    ],
    c1: '#dc2626',
    c2: '#f59e0b',
    emoji: '🎆',
  },
  {
    slug: 'madurai',
    name: 'Madurai',
    ta: 'மதுரை',
    taFor: 'மதுரைக்கான',
    taTo: 'மதுரைக்கு',
    taFrom: 'மதுரையிலிருந்து',
    district: 'Madurai district',
    taDistrict: 'மதுரை மாவட்டம்',
    km: 100,
    description: 'Freelance Flutter and web developer for Madurai, based in Kovilpatti. Android, iOS and web apps for shops, textile firms and service businesses.',
    lede: "I'm Sarankumar G, a Flutter and web developer in Kovilpatti, south of Madurai. I build Android, iOS and web apps, in Tamil and English.",
    taLede: 'நான் சரண்குமார் G, மதுரைக்குத் தெற்கே உள்ள கோவில்பட்டியைச் சேர்ந்த Flutter, இணைய டெவலப்பர். Android, iOS, இணையச் செயலிகளைத் தமிழிலும் ஆங்கிலத்திலும் உருவாக்குகிறேன்.',
    known: 'Madurai is the trading centre of the south: the Meenakshi Amman temple and the visitors it brings, textiles such as Sungudi saris, Madurai malli jasmine, and a large number of shops, clinics and service businesses.',
    taKnown: 'மதுரை தெற்கின் வர்த்தக மையம்: மீனாட்சி அம்மன் கோயிலும் அது ஈர்க்கும் பயணிகளும், சுங்குடிச் சேலை போன்ற ஜவுளி, மதுரை மல்லி, ஏராளமான கடைகள், மருத்துவமனைகள், சேவைத் தொழில்கள்.',
    ideas: [
      ['Selling textiles online', 'A catalogue website or app with photos, sizes and stock, and orders that come in through WhatsApp or online payment.', 'ஜவுளியை ஆன்லைனில் விற்பது', 'புகைப்படங்கள், அளவுகள், இருப்புடன் ஒரு கேட்லாக் இணையதளம் அல்லது செயலி; WhatsApp அல்லது ஆன்லைன் கட்டணம் வழியே வரும் ஆர்டர்கள்.'],
      ['Bookings for clinics and services', 'Appointments, reminders and a simple record for clinics, salons and repair shops, so the phone stops ringing for every booking.', 'மருத்துவமனைகள், சேவைகளுக்கான முன்பதிவு', 'மருத்துவமனைகள், சலூன்கள், பழுதுபார்க்கும் கடைகளுக்கு முன்பதிவு, நினைவூட்டல்கள், எளிய பதிவேடு; ஒவ்வொரு முன்பதிவுக்கும் தொலைபேசி ஒலிக்க வேண்டியதில்லை.'],
      ['Guides for visitors', 'A web app for visitors with places, timings and directions, in Tamil and English, that loads fast on a crowded network.', 'பயணிகளுக்கான வழிகாட்டிகள்', 'இடங்கள், நேரங்கள், வழிகள் ஆகியவற்றுடன் பயணிகளுக்கான இணையச் செயலி, தமிழிலும் ஆங்கிலத்திலும்; நெரிசலான நெட்வொர்க்கிலும் வேகமாகத் திறக்கும்.'],
    ],
    faqs: [
      [
        'Are you in Madurai?',
        'I am in Kovilpatti, about 100 km south. The work itself happens over calls and messages, so the distance does not slow anything down.',
        'நீங்கள் மதுரையில் இருக்கிறீர்களா?',
        'நான் சுமார் 100 கி.மீ. தெற்கே உள்ள கோவில்பட்டியில் இருக்கிறேன். வேலை அழைப்புகள், செய்திகள் வழியே நடப்பதால், தூரம் எதையும் தாமதப்படுத்தாது.',
      ],
    ],
    c1: '#be185d',
    c2: '#f97316',
    emoji: '🛕',
  },
];

/** Questions every town page shares, after its own. */
export const SHARED_FAQS: [string, string, string, string][] = [
  [
    'Can my app be in Tamil?',
    'Yes. A Flutter app can switch between English and Tamil, the way NallHub does for parents.',
    'என் செயலி தமிழில் இருக்க முடியுமா?',
    'ஆம். NallHub பெற்றோருக்குச் செய்வதுபோல, ஒரு Flutter செயலி ஆங்கிலத்துக்கும் தமிழுக்கும் இடையே மாற முடியும்.',
  ],
  [
    'Will it work on cheap phones with a weak signal?',
    'That is how I build: every change is saved on the phone first and synced when the connection is back, so the app keeps working offline.',
    'விலை குறைந்த கைப்பேசிகளிலும், சிக்னல் குறைவாக இருந்தாலும் இயங்குமா?',
    'நான் அப்படித்தான் உருவாக்குகிறேன்: ஒவ்வொரு மாற்றமும் முதலில் கைப்பேசியிலேயே சேமிக்கப்பட்டு, இணைப்பு திரும்பியதும் ஒத்திசைக்கப்படும்; அதனால் இணைப்பு இல்லாதபோதும் செயலி இயங்கும்.',
  ],
  [
    'How much does it cost?',
    'There is no public price list, because it depends on the screens, the backend and what the app connects to. After a short call you get the scope and a quote in writing.',
    'செலவு எவ்வளவு?',
    'பொதுவான விலைப்பட்டியல் இல்லை; திரைகள், backend, செயலி இணையும் சேவைகள் ஆகியவற்றைப் பொறுத்தது. ஒரு சிறிய அழைப்புக்குப் பிறகு, வேலையின் அளவையும் விலையையும் எழுத்துப்பூர்வமாகப் பெறுவீர்கள்.',
  ],
];
