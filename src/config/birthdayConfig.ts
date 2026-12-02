export interface PhotoMemory {
  id: string;
  url: string;
  caption: string;
  bengaliCaption: string;
  tiltDeg: number;
}

export interface TimelineChapter {
  id: string;
  title: string;
  bengaliTitle: string;
  body: string;
  motif: 'bond' | 'storm' | 'peace' | 'forever';
}

export interface SpecialTrait {
  id: string;
  title: string;
  subtitle: string;
  deeperNote: string;
  illustrationVariant: 'pout' | 'smile' | 'boba' | 'puzzle' | 'siblings';
}

export interface OpenWhenEnvelope {
  id: string;
  label: string;
  message: string;
  tone: 'pink' | 'lavender' | 'rose' | 'cream';
  icon: 'cloud' | 'heart' | 'spark' | 'smile';
}

export interface NasheedTrack {
  id: string;
  title: string;
  artist: string;
  type: 'audio' | 'youtube';
  audioUrl?: string;
  youtubeId?: string;
}

const resolveAssetUrl = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const birthdayConfig = {
  siteTitle: 'A Gift From Your Brother',
  recipientName: 'Jannatul Mawa Bushra',
  recipientBengaliName: 'আমার আদরের মাওয়া',
  nickname: 'Mawa',
  nicknameBengali: 'মাওয়া',
  ownerLabel: 'Your Brother',
  targetDateIso: '2026-12-30T00:00:00+06:00',
  timezone: 'Asia/Dhaka',

  artwork: {
    introGiftScene: resolveAssetUrl('src/assets/images/intro_gift_scene_1796226618146.jpg'),
    heroPrincess: resolveAssetUrl('src/assets/images/hero_mawa_princess_1796226618169.jpg'),
    teddyHeart: resolveAssetUrl('src/assets/images/cute_teddy_heart_1796226617775.jpg'),
    brotherSisterSunset: resolveAssetUrl('src/assets/images/brother_sister_sunset_1796226619610.jpg'),
    islamicDuaBackdrop: resolveAssetUrl('src/assets/images/islamic_dua_backdrop_1796226620233.jpg'),
    secretGiftBox: resolveAssetUrl('src/assets/images/secret_purple_giftbox_1796226622238.jpg'),
  },

  intro: {
    heading: 'A Gift From Your Brother',
    kicker: 'A Little Surprise For Someone Special',
    badge: 'Made With Love, Just For You',
    buttonText: 'Open Your Birthday Gift',
    footerNote: 'From Your Brother',
  },

  hero: {
    headingTop: 'Happy',
    headingBottom: 'Birthday',
    subtitle:
      'Today is all about you. A little celebration of your existence, your smile and the beautiful memories we share.',
    countdownLabel: 'Your Birthday is in',
    arrivedMessage: 'Today Is Your Special Day!',
    ribbonNote: 'Stay Happy, Always...',
  },

  memories: {
    heading: 'Some Memories Never Fade',
    subtitle: 'কিছু স্মৃতি কখনো পুরোনো হয় না।',
    stickyNote: 'Sister... You make life brighter',
    viewMoreLabel: 'View More Memories',
    showLessLabel: 'Show Highlight Cards',
    photos: [
      {
        id: 'bushra-1',
        url: 'https://uploads.onecompiler.io/44638bvqy/1796217979148/IMG-20260820-WA0071.jpg',
        caption: 'Always Together ♡',
        bengaliCaption: 'সময়ের পাতায় জমে থাকা একটি সুন্দর মুহূর্ত',
        tiltDeg: -3,
      },
      {
        id: 'bushra-2',
        url: 'https://uploads.onecompiler.io/44638bvqy/1796218009722/IMG-20260820-WA0073.jpg',
        caption: 'My Mawa ♡',
        bengaliCaption: 'আমার আদরের মাওয়া',
        tiltDeg: 2,
      },
      {
        id: 'bushra-3',
        url: 'https://uploads.onecompiler.io/44638bvqy/1796218037749/IMG-20260821-WA0025.jpg',
        caption: 'Pretty You ♡',
        bengaliCaption: 'হাসিমুখে থাকা সবচেয়ে সুন্দর স্মৃতি',
        tiltDeg: -2,
      },
      {
        id: 'bushra-4',
        url: 'https://uploads.onecompiler.io/44638bvqy/4488d2kyg/IMG-20251221-WA0013.jpg',
        caption: 'Forever ♡',
        bengaliCaption: 'চিরদিন মনে রাখার মতো দিন',
        tiltDeg: 3,
      },
      {
        id: 'bushra-5',
        url: 'https://uploads.onecompiler.io/44638bvqy/4488d2kyg/IMG-20251221-WA0009.jpg',
        caption: 'Sweet Moments ♡',
        bengaliCaption: 'এক টুকরো মিষ্টি হাসি',
        tiltDeg: -2.5,
      },
      {
        id: 'bushra-6',
        url: 'https://uploads.onecompiler.io/44638bvqy/4488d2kyg/IMG-20251221-WA0007.jpg',
        caption: 'Cherished Day ♡',
        bengaliCaption: 'কিছু মুহূর্ত কখনো পুরোনো হয় না',
        tiltDeg: 2.5,
      },
      {
        id: 'bushra-7',
        url: 'https://uploads.onecompiler.io/44638bvqy/4488d2kyg/IMG-20251221-WA0006.jpg',
        caption: 'Dear Sister ♡',
        bengaliCaption: 'সবার থেকে আলাদা আমার বোন',
        tiltDeg: -1.5,
      },
    ] as PhotoMemory[],
  },

  story: {
    heading: 'Our Little Story',
    subtitle: 'আমাদের ছোট গল্পের কিছু অধ্যায়... ♡',
    footerDivider: 'Memories are forever... ♡',
    chapters: [
      {
        id: 'chapter-1',
        title: 'Little Moments & Tiffs',
        bengaliTitle: 'ছোটখাটো ঝগড়া ও অভিমান',
        body: 'আমাদের মধ্যে কত ছোটখাটো ঝগড়া, অভিমান আর মান-অভিমান হয়েছে, তার হিসাব হয়তো কখনো করা সম্ভব নয়।',
        motif: 'bond',
      },
      {
        id: 'chapter-2',
        title: 'The Big Fight',
        bengaliTitle: 'সেই বড় অভিমানের দিন',
        body: 'মনে আছে, একবার আমাদের অনেক বড় একটা ঝগড়া হয়েছিল। অনেকটা সময় অভিমান করে থাকার পর অবশেষে সেই অভিমানের অবসান হয়েছিল। পরে আবার সামনাসামনি কথা বলা, সবকিছু স্বাভাবিক হয়ে যাওয়া—সেই মুহূর্তগুলো আজও আমার কাছে বিশেষ।',
        motif: 'storm',
      },
      {
        id: 'chapter-3',
        title: 'The Reconciliation',
        bengaliTitle: 'ফিরে আসার সৌন্দর্য',
        body: 'সত্যি বলতে, সেই দিনের ঘটনাটাও আমার কাছে একটা সুন্দর স্মৃতি। কারণ, সম্পর্কের সৌন্দর্য শুধু একসঙ্গে হাসার মধ্যে নয়, বরং অভিমান ভুলে আবার একে অপরের কাছে ফিরে আসার মধ্যেও লুকিয়ে থাকে।',
        motif: 'peace',
      },
      {
        id: 'chapter-4',
        title: 'Forever My Sister',
        bengaliTitle: 'দিনশেষে তুমি আমার বোন',
        body: 'আমাদের ঝগড়া হয়তো হবে, মতের অমিলও হবে; কিন্তু দিনশেষে তুমি আমার আদরের বোন।',
        motif: 'forever',
      },
    ] as TimelineChapter[],
  },

  specialTraits: {
    heading: 'Why You Are Special',
    subtitle: 'তুমি কেন এতটা বিশেষ?',
    intro:
      'অনেক গুণের ভেতরেও, তোমার এই বিশেষ কিছু বিষয় যেগুলো তোমাকে আমার কাছে আরও প্রিয় করে তোলে...',
    quote: '“ তুমি আছো বলেই আমার জীবনটা আরও সুন্দর... ”',
    quoteAuthor: '— তোমার ভাই ♡',
    items: [
      {
        id: 'trait-1',
        title: 'তোমার অভিমান করার ধরন।',
        subtitle: 'এটাই তো তোমাকে আরও সুন্দর করে তোলে!',
        deeperNote:
          'রাগ বা অভিমান করলেও তোমার ভেতরের মায়াটা কখনো হারিয়ে যায় না—আর সেটাই তোমাকে সবার থেকে আলাদা করে।',
        illustrationVariant: 'pout',
      },
      {
        id: 'trait-2',
        title: 'অভিমান ভেঙে আবার স্বাভাবিক হওয়া।',
        subtitle: 'তোমার এই গুণটাই সবচেয়ে বেশি ভালো লাগে!',
        deeperNote:
          'যত বড় অভিমানই হোক না কেন, মন পরিষ্কার করে আবার আগের মতো কথা বলতে পারাটাই তোমার সবচেয়ে বড় সৌন্দর্য।',
        illustrationVariant: 'smile',
      },
      {
        id: 'trait-3',
        title: 'ছোট ছোট বিষয়ে আনন্দিত হওয়া।',
        subtitle: 'তোমার ছোট ছোট হাসিই আমাদের দিন সুন্দর করে!',
        deeperNote:
          'খুব সাধারণ ছোট কোনো মুহূর্তেও তোমার মুখের উজ্জ্বল হাসিটা পুরো পরিবেশকে আনন্দময় করে তোলে।',
        illustrationVariant: 'boba',
      },
      {
        id: 'trait-4',
        title: 'সম্পর্কের মধ্যে মায়া ও ভালোবাসা ধরে রাখা।',
        subtitle: 'তুমি সম্পর্ককে সত্যিই মূল্য দাও।',
        deeperNote:
          'শব্দ দিয়ে সবসময় প্রকাশ না করলেও, কাজের মাধ্যমে আর যত্নের মাধ্যমে তুমি ঠিকই ভালোবাসাটা ধরে রাখো।',
        illustrationVariant: 'puzzle',
      },
      {
        id: 'trait-5',
        title: 'সবকিছুর পরেও ভাই-বোনের সম্পর্কটাকে আপন করে রাখা।',
        subtitle: 'এই সম্পর্কটাই আমার জীবনের সবচেয়ে বড় পাওয়া।',
        deeperNote:
          'সময়ের সাথে অনেক কিছু বদলালেও, ভাই-বোনের এই পবিত্র সম্পর্কটাকে তুমি সবসময় হৃদয়ে আগলে রেখেছো।',
        illustrationVariant: 'siblings',
      },
    ] as SpecialTrait[],
  },

  openWhen: {
    heading: 'Letters For You',
    subtitle: 'কিছু কথা আছে, যা সবসময় বলা হয় না।',
    envelopes: [
      {
        id: 'sad',
        label: 'Open When You Feel Sad',
        message:
          'মন খারাপ হলে মনে রেখো, জীবনে সব দিন একরকম যায় না। আল্লাহর ওপর ভরসা রেখো। তোমার জন্য আমার দোয়া সবসময় থাকবে।',
        tone: 'pink',
        icon: 'cloud',
      },
      {
        id: 'miss',
        label: 'Open When You Miss Me',
        message: 'দূরে থাকি বা কাছে, ভাই-বোনের সম্পর্ক কখনো দূরত্ব দিয়ে মাপা যায় না।',
        tone: 'lavender',
        icon: 'heart',
      },
      {
        id: 'argument',
        label: 'Open When We Have An Argument',
        message:
          'আমাদের মধ্যে কখনো অভিমান বা মতের অমিল হতেই পারে। তবে কোনো ভুল বোঝাবুঝিই যেন আমাদের সুন্দর সম্পর্কের চেয়ে বড় হয়ে না যায়।',
        tone: 'rose',
        icon: 'spark',
      },
      {
        id: 'smile',
        label: 'Open When You Need A Smile',
        message:
          'হাসতে ভুলে যেও না, মাওয়া। তোমার হাসি তোমার চারপাশটাকেও সুন্দর করে তোলে।',
        tone: 'cream',
        icon: 'smile',
      },
    ] as OpenWhenEnvelope[],
  },

  birthdayLetter: {
    heading: 'A Letter From Your Brother',
    cardTitle: 'A Special Letter For You',
    greeting: 'প্রিয় মাওয়া,',
    paragraphs: [
      'আজকের দিনটা তোমার জন্য খুব বিশেষ। আর আমার কাছেও দিনটি বিশেষ, কারণ আজকের দিনেই পৃথিবীতে এসেছিলে তুমি।',
      'জানো, জীবনে অনেক মানুষের সঙ্গে পরিচয় হয়, অনেক সম্পর্ক তৈরি হয়; কিন্তু ভাই-বোনের সম্পর্কটা একেবারেই আলাদা। এখানে কখনো ঝগড়া আছে, কখনো অভিমান আছে, আবার সেই অভিমান ভাঙার পর একরাশ ভালোবাসাও আছে।',
      'তোমাকে হয়তো প্রতিদিন সুন্দর সুন্দর কথা বলা হয় না, সবসময় নিজের অনুভূতিগুলো প্রকাশ করাও হয় না। কিন্তু তাই বলে তোমার প্রতি আমার মায়া ও ভালোবাসা কম নয়।',
      'তোমার জীবনের প্রতিটি নতুন সকাল সুন্দর হোক। তোমার মুখের হাসিটা অটুট থাকুক। জীবনের প্রতিটি ভালো কাজে সফল হও এবং একজন সুন্দর মনের মানুষ হিসেবে নিজেকে গড়ে তোলো।',
      'শুভ জন্মদিন, আমার আদরের মাওয়া। তোমার জীবনের প্রতিটি বছর আনন্দ, শান্তি ও কল্যাণে ভরে উঠুক।',
    ],
    closing: 'ইতি, তোমার ভাই।',
    footerQuote: '“ ভাই-বোনের সম্পর্কটা পৃথিবীর সবচেয়ে সুন্দর সম্পর্কগুলোর একটি... ”',
    footerAuthor: '— তোমার ভাই ♡',
  },

  dua: {
    heading: 'A Special Dua For You',
    paragraphs: [
      'হে আল্লাহ, আমার বোন জান্নাতুল মাওয়া বুশরাকে নেক হায়াত দান করুন। তার জীবনে অফুরন্ত কল্যাণ ও বরকত দান করুন।',
      'তাকে সুস্থ রাখুন, নিরাপদে রাখুন এবং সব ধরনের অকল্যাণ থেকে হেফাজত করুন।',
      'তাকে দ্বীনের সঠিক বুঝ দান করুন, উত্তম চরিত্রের অধিকারী করুন এবং দুনিয়া ও আখিরাতে সফলতা দান করুন।',
      'তার জীবনের প্রতিটি পদক্ষেপ আপনার সন্তুষ্টির পথে পরিচালিত করুন এবং তাকে জান্নাতুল ফেরদাউস নসিব করুন।',
    ],
    ameen: 'আমিন, ইয়া রব্বাল আলামিন।',
  },

  cake: {
    initialText: 'Make A Wish, Mawa!',
    makeWishButton: 'Make A Wish',
    wishPrompt: 'তোমার যে কোনো ভালো ইচ্ছা করে ফেলো, মাওয়া। আল্লাহ যেন তা পূরণ করেন।',
    cutCakeButton: 'Cut The Cake',
    celebrationMessage: 'Happy Birthday, Mawa!',
    celebrationSubtext: 'May every sincere wish in your heart come true with barakah and joy.',
  },

  secretGift: {
    heading: 'A Little Surprise For You',
    subtitle: 'এটা তোমার জন্য আমার ছোট উপহার',
    buttonText: 'Open Your Surprise',
    openedButtonText: 'Surprise Opened',
    message:
      'মাওয়া, তোমার জন্য এই ছোট্ট উপহারটি আমার পক্ষ থেকে। আশা করি তোমার ভালো লাগবে।',
  },

  finalSurprise: {
    heading: 'One Sister. One Special Bond.',
    bondMessage:
      'ঝগড়া হোক, অভিমান হোক, দূরত্ব আসুক কিংবা কথা বন্ধ থাকুক—তুমি আমার বোন, আর এই পরিচয়টা সবসময়ই আমার কাছে বিশেষ থাকবে।',
    celebrationTitle: 'Happy Birthday, My Dear Mawa!',
    signature: 'With Love, Your Brother',
    signpostLine1: 'Sister...',
    signpostLine2: 'You are my forever ♡',
    closingDua: 'আল্লাহ তোমার জীবনকে সবসময় সুখী, নিরাপদ ও সফল করে রাখুন। আমিন। ♡',
    backToHome: 'Back to Home',
  },

  music: {
    tracks: [
      {
        id: 'ya-taiba-mp3',
        title: 'Ya Taiba',
        artist: 'Ayisha Abdul Basith',
        type: 'audio',
        audioUrl: resolveAssetUrl(
          'assets/aistudio/Ya_Taiba___Ayisha_Abdul_Basith__Official_Video___DObcUOFLsGI__4f60cbab.mp3'
        ),
      },
      {
        id: 'ya-taiba-yt',
        title: 'Ya Taiba (YouTube Backup)',
        artist: 'Ayisha Abdul Basith',
        type: 'youtube',
        youtubeId: 'DObcUOFLsGI',
      },
    ] as NasheedTrack[],
  },
} as const;
