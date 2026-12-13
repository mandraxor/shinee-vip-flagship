export const VIP_PORTAL_URL = "https://onlyfans.com/shinee_69";

export const SOCIAL_HANDLES = {
  onlyfans: {
    label: "OnlyFans VIP Portal",
    handle: "@shinee_69",
    url: "https://onlyfans.com/shinee_69",
    badge: "Top 0.1% Verified Creator",
    description: "One simple subscription for daily uncensored 4K drops, full archive access & direct DM connection.",
  },
  modeling: {
    label: "Editorial & High Fashion",
    handle: "@jmj.era",
    url: "https://instagram.com/jmj.era",
    badge: "Official Portfolio",
    description: "High-fashion editorials, signature glamour & haute couture archive.",
  },
  lifestyle: {
    label: "Las Vegas Luxury & BTS",
    handle: "@shinee.lv",
    url: "https://instagram.com/shinee.lv",
    badge: "Sin City Lifestyle",
    description: "Resort suites, nightlife BTS, gym lifestyle & travel diaries.",
  },
};

export interface TeaserGalleryItem {
  id: string;
  title: string;
  category: "Swimwear" | "Vegas Lifestyle" | "Editorial" | "VIP Vault";
  sourceHandle: "@jmj.era" | "@shinee.lv" | "@shinee_69";
  image: string;
  aspect: "tall" | "wide" | "square";
  caption: string;
  mediaCount: string;
  isLockedPreview?: boolean;
  exclusivityTag: string;
}

export const TEASER_GALLERY: TeaserGalleryItem[] = [
  {
    id: "teaser-1",
    title: "Nocturne Stage: Las Vegas Strip",
    category: "Editorial",
    sourceHandle: "@jmj.era",
    image: "/images/editorial/shinee-stage-pole.jpg",
    aspect: "tall",
    caption: "Unfiltered stage presence and moody neon ambiance — capturing over six years of Las Vegas nightlife mastery.",
    mediaCount: "32 HD Photos • 4K Stage Reel",
    isLockedPreview: false,
    exclusivityTag: "STAGE PRIMARY",
  },
  {
    id: "teaser-2",
    title: "Neon Horizon: Leopard Micro-Bikini",
    category: "Swimwear",
    sourceHandle: "@shinee.lv",
    image: "/images/editorial/shinee-leopard-neon.jpg",
    aspect: "tall",
    caption: "Signature iced 'SHINEE' diamond pendant with bold dual-snake ink under vivid electric neon rim light.",
    mediaCount: "44 Uncensored Frames",
    isLockedPreview: false,
    exclusivityTag: "SIGNATURE PRIMARY",
  },
  {
    id: "teaser-3",
    title: "Couture Glow: Pavé Diamond Plate",
    category: "Vegas Lifestyle",
    sourceHandle: "@jmj.era",
    image: "/images/editorial/shinee-floral-iced-necklace.jpg",
    aspect: "square",
    caption: "High-glamour portrait in botanical couture spotlighting the custom iced 'SHINEE' nameplate.",
    mediaCount: "26 Raw Portraits",
    isLockedPreview: false,
    exclusivityTag: "ICON SIGNATURE",
  },
  {
    id: "teaser-4",
    title: "Neon Velvet: Stage Micro-Bikini",
    category: "Editorial",
    sourceHandle: "@shinee.lv",
    image: "/images/editorial/shinee-neon-glamour-pose.jpg",
    aspect: "tall",
    caption: "Electric magenta and cyan glow illuminating signature stage presence on the Strip.",
    mediaCount: "38 Photos • Stage BTS",
    isLockedPreview: false,
    exclusivityTag: "STAGE MASTER",
  },
  {
    id: "teaser-5",
    title: "Intimate Gaze: Unmistakable Blue Eyes",
    category: "Vegas Lifestyle",
    sourceHandle: "@shinee.lv",
    image: "/images/editorial/shinee-blue-eyes-natural.jpg",
    aspect: "square",
    caption: "Raw, intimate suite portrait highlighting her unmistakable blue eyes and Montana roots.",
    mediaCount: "22 Exclusive Photos",
    isLockedPreview: false,
    exclusivityTag: "RAW & UNFILTERED",
  },
  {
    id: "teaser-6",
    title: "Private Penthouse Lounge Vault",
    category: "VIP Vault",
    sourceHandle: "@shinee_69",
    image: "/images/editorial/shinee-white-henley-allure.jpg",
    aspect: "tall",
    caption: "Members-only private residence shoot — playful, seductive, and completely uncensored.",
    mediaCount: "500+ Exclusive Media",
    isLockedPreview: false,
    exclusivityTag: "PENTHOUSE SERIES",
  },
];

export interface GalleryPhoto {
  id: string;
  title: string;
  category: "Editorial" | "Swimwear" | "Lifestyle" | "Glamour";
  image: string;
  sourceHandle: "@jmj.era" | "@shinee.lv" | "@shinee_69";
  caption: string;
  aspect: "portrait" | "tall" | "square";
  isLocked: boolean;
  meta: {
    location: string;
    outfit: string;
    resolution: string;
    exclusiveBadge: string;
  };
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "gal-primary-1",
    title: "Stage Nocturne: Las Vegas Strip",
    category: "Glamour",
    image: "/images/editorial/shinee-stage-pole.jpg",
    sourceHandle: "@shinee.lv",
    caption: "Unfiltered stage charisma and moody neon ambiance — capturing over six years of Las Vegas nightlife mastery.",
    aspect: "tall",
    isLocked: false,
    meta: {
      location: "Las Vegas Nightlife Stage",
      outfit: "Noir Lace Lingerie & Clear Stilettos",
      resolution: "4K Master Portrait",
      exclusiveBadge: "PRIMARY PORTFOLIO",
    },
  },
  {
    id: "gal-primary-2",
    title: "Electric Horizon: Leopard Micro-Bikini",
    category: "Swimwear",
    image: "/images/editorial/shinee-leopard-neon.jpg",
    sourceHandle: "@shinee_69",
    caption: "Signature iced 'SHINEE' diamond pendant with bold dual-snake ink under vivid electric neon rim light.",
    aspect: "tall",
    isLocked: false,
    meta: {
      location: "Private Las Vegas Suite",
      outfit: "Custom Leopard Micro-Bikini & Iced Plate",
      resolution: "4K Master Portrait",
      exclusiveBadge: "PRIMARY PORTFOLIO",
    },
  },
  {
    id: "gal-primary-3",
    title: "Neon Mirage: Velvet & Leopard Stage Glamour",
    category: "Glamour",
    image: "/images/editorial/shinee-neon-glamour-pose.jpg",
    sourceHandle: "@shinee.lv",
    caption: "Electric magenta and cyan glow illuminating the signature iced 'SHINEE' nameplate in a dynamic stage pose.",
    aspect: "tall",
    isLocked: false,
    meta: {
      location: "Vegas Nightclub Stage",
      outfit: "Leopard Micro-Bikini & Custom Iced Nameplate",
      resolution: "4K Stage Master",
      exclusiveBadge: "STAGE VERIFIED",
    },
  },
  {
    id: "gal-primary-4",
    title: "Intimate Gaze: Unmistakable Blue Eyes",
    category: "Lifestyle",
    image: "/images/editorial/shinee-blue-eyes-natural.jpg",
    sourceHandle: "@shinee.lv",
    caption: "Raw, unfiltered allure spotlighting her unmistakable blue eyes, Montana-rooted ink, and effortless natural charm.",
    aspect: "portrait",
    isLocked: false,
    meta: {
      location: "Private Suite, Las Vegas",
      outfit: "White Ribbed Henley & Minimalist Ink",
      resolution: "Ultra-HD Portrait",
      exclusiveBadge: "RAW & UNFILTERED",
    },
  },
  {
    id: "gal-primary-5",
    title: "Couture Glow: Signature Pavé Nameplate",
    category: "Glamour",
    image: "/images/editorial/shinee-floral-iced-necklace.jpg",
    sourceHandle: "@jmj.era",
    caption: "High-glamour close-up in cream botanical bustier with her iconic pavé diamond 'SHINEE' statement necklace.",
    aspect: "portrait",
    isLocked: false,
    meta: {
      location: "Las Vegas Penthouse",
      outfit: "Floral Bustier & Pavé Diamond 'SHINEE' Chain",
      resolution: "8K Master Portrait",
      exclusiveBadge: "ICON SIGNATURE",
    },
  },
  {
    id: "gal-primary-6",
    title: "Golden Hour: Ribbed Allure & Signature Ink",
    category: "Lifestyle",
    image: "/images/editorial/shinee-white-henley-allure.jpg",
    sourceHandle: "@shinee_69",
    caption: "Sensual lifestyle portrait in cropped ribbed henley showcasing her signature ink and confident playfulness.",
    aspect: "tall",
    isLocked: false,
    meta: {
      location: "Private Residence, Las Vegas",
      outfit: "Cropped White Henley & Noir Lounge",
      resolution: "4K Exclusive Set",
      exclusiveBadge: "VIP VAULT UNLOCKED",
    },
  },
  {
    id: "gal-1",
    title: "Sapphire Silhouette In Haute Couture",
    category: "Editorial",
    image: "/images/editorial/shinee-cobalt-evening.jpg",
    sourceHandle: "@jmj.era",
    caption: "High-fashion editorial captured in a private penthouse suite along the Las Vegas Strip.",
    aspect: "tall",
    isLocked: false,
    meta: {
      location: "Las Vegas Strip Penthouse",
      outfit: "Liquid Cobalt Silk Evening Gown",
      resolution: "4K Master Editorial",
      exclusiveBadge: "MAXIM PHOTO",
    },
  },
  {
    id: "gal-2",
    title: "Sun-Drenched Emerald Resort Oasis",
    category: "Swimwear",
    image: "/images/editorial/shinee-poolside-resort.jpg",
    sourceHandle: "@shinee.lv",
    caption: "Maxim Cover Girl Semi-Finalist feature portrait in custom emerald swimwear and iced VVS nameplate.",
    aspect: "tall",
    isLocked: false,
    meta: {
      location: "Private Lagoon, Nevada",
      outfit: "Custom Jungle Print Swim & Silk Kimono",
      resolution: "Ultra-HD Master",
      exclusiveBadge: "MAXIM PHOTO",
    },
  },
  {
    id: "gal-3",
    title: "VVS Diamond Pendant & Silk Scarf",
    category: "Glamour",
    image: "/images/editorial/shinee-diamond-pendant.jpg",
    sourceHandle: "@jmj.era",
    caption: "Iconic Maxim feature portrait spotlighting the hand-set diamond 'SHINEE' signature plate.",
    aspect: "portrait",
    isLocked: false,
    meta: {
      location: "VIP Studio, Las Vegas",
      outfit: "VVS Diamond Jewelry & Silk Bandana",
      resolution: "8K Studio Close-Up",
      exclusiveBadge: "MAXIM PHOTO",
    },
  },
  {
    id: "gal-4",
    title: "Mediterranean Villa Sunbath",
    category: "Swimwear",
    image: "/images/editorial/shinee-villa-swimwear.jpg",
    sourceHandle: "@shinee.lv",
    caption: "Full-length Maxim editorial framing against white adobe architectural columns.",
    aspect: "tall",
    isLocked: false,
    meta: {
      location: "Private Villa Estate",
      outfit: "Jungle Print Two-Piece & Diamond Timepiece",
      resolution: "4K Full Body",
      exclusiveBadge: "MAXIM PHOTO",
    },
  },
];

export const BIO_NARRATIVE = {
  fullName: "SHINEE",
  title: "About SHINEE",
  tagline: "Montana born. Vegas established. Unmistakably SHINEE.",
  punchline: "Beyond the lights. Beyond the ordinary.",
  origin: "Montana Born • Vegas Established",
  p1: "SHINEE is a Las Vegas entertainer, model, digital content creator and Maxim Cover Girl semifinalist with over six years of experience in the city’s renowned nightlife industry.",
  p2: "Defined by sophisticated glamour, individuality and effortless playfulness, her signature presence is as captivating as her unmistakable blue eyes.",
  p3: "SHINEELV.com is the official destination for her entertainment brand, bringing together nightlife appearances, social platforms and exclusive digital content.",
  storyIntro:
    "SHINEE is a Las Vegas entertainer, model, digital content creator and Maxim Cover Girl semifinalist with over six years of experience in the city’s renowned nightlife industry. Defined by sophisticated glamour, individuality and effortless playfulness, her signature presence is as captivating as her unmistakable blue eyes.",
  maximJourneyTitle: "The Maxim Cover Girl Journey (2024 & 2025)",
  maximJourneyBody:
    "Her official recognition as a Maxim Cover Girl Semi-Finalist catapulted her into the international spotlight. Featured across signature Maxim editorial photography, Shinee captivated judges and global audiences alike with her piercing eyes, sculpted poise, and vibrant, electric energy.",
  philanthropyTitle: "“Animals Are Everything to Me” — A Mission of Pure Heart",
  philanthropyBody:
    "Behind the high-roller suites and couture gowns lies an unwavering commitment to charity. Having endured the heartbreaking loss of a beloved pet due to cruelty, Shinee dedicates a significant portion of her public platform and personal resources to animal rescue organizations, cruelty prevention advocacy, and shelter support. For Shinee, true glamour is meaningless without compassion.",
  multidisciplinaryTitle: "Creative Vision: Modeling, Nightlife & Digital Content",
  multidisciplinaryBody:
    "With over six years of experience in Las Vegas's world-renowned nightlife industry, Shinee approaches her work as a multifaceted entertainer, bringing together nightlife appearances, social platforms, high-fashion editorial modeling, and exclusive digital content.",
  stats: [
    { label: "Nightlife Experience", value: "6+ Years" },
    { label: "Maxim Recognition", value: "Semifinalist" },
    { label: "Editorial Portfolio", value: "Maxim Featured" },
    { label: "Base of Operation", value: "Las Vegas, NV" },
  ],
};
