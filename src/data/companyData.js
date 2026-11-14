export const companyInfo = {
  name: "AsaanTameer",
  fullName: "AsaanTameer Construction & Renovation",
  tagline: "Your Vision, Our Work",
  founder: "Akbar Ali",
  supervisor: "",
  phone: "(0322) 801-4425",
  phoneRaw: "03228014425",
  phoneInternational: "+923228014425",
  email: "asaantameerofficial@gmail.com",
  location: "Lahore, Punjab, Pakistan",
  instagramUrl: "https://www.instagram.com/asaantameerofficial/",
  facebookUrl: "https://www.facebook.com/profile.php?id=61595752011204",
  stats: {
    experience: "10+ Years",
    rating: "4.9",
    supervised: "100%",
    quoteValidity: "7-Day"
  }
};

export const createWhatsAppLink = (message) => {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/923228014425?text=${encoded}`;
};

export const servicesData = [
  {
    num: "01",
    id: "glass",
    title: "01 Glass & Aluminium",
    shortName: "Glass & Aluminium",
    description: "Old windows off, modern aluminium on. Heavy 1.6mm/2.0mm powder-coated profiles, frameless 10mm tempered glass shower cabins, and acoustic office partitions. Installed with care and left clean.",
    tag: "Lahore Sites",
    inquiryMsg: "Hi AsaanTameer, I am inquiring about your Glass & Aluminium services in Lahore."
  },
  {
    num: "02",
    id: "woodwork",
    title: "02 Kitchens & Custom Woodwork",
    shortName: "Modular Kitchens",
    description: "Custom kitchens built around your exact room dimensions. UV high-gloss and super-matte finishes, soft-close hydraulic fittings, built-in wardrobes, and contemporary media walls.",
    tag: "Custom Fit",
    inquiryMsg: "Hi AsaanTameer, I am inquiring about Custom Kitchens and Woodwork in Lahore."
  },
  {
    num: "03",
    id: "steel",
    title: "03 Stainless Steel & Railings",
    shortName: "Stainless Steel",
    description: "Genuine non-magnetic SS-304 stair and balcony railings with clear tempered glass infills. TIG-welded, mirror/satin polished, plus heavy-duty MS security gates and custom stairs.",
    tag: "SS-304 Guaranteed",
    inquiryMsg: "Hi AsaanTameer, I am inquiring about Stainless Steel and Balcony Railings in Lahore."
  },
  {
    num: "04",
    id: "sheds",
    title: "04 Fiberglass Sheds & Canopies",
    shortName: "Fiberglass Sheds",
    description: "Curved and cantilever car parking sheds that shield vehicles from severe Lahore heat and UV radiation. Weather-proof fiberglass sheets over rigid MS pipe truss structures.",
    tag: "1-Car & 2-Car",
    inquiryMsg: "Hi AsaanTameer, I am inquiring about Fiberglass Parking Sheds in Lahore."
  },
  {
    num: "05",
    id: "blinds",
    title: "05 Window Blinds",
    shortName: "Window Blinds",
    description: "Roller blackout blinds, dual-shade zebra blinds, and real wooden Venetian blinds. Precise solar heat control and privacy for bedrooms, drawing rooms, and executive offices.",
    tag: "Fast Fitting",
    inquiryMsg: "Hi AsaanTameer, I am inquiring about Window Blinds in Lahore."
  },
  {
    num: "06",
    id: "wallpapers",
    title: "06 PVC Panels, Wallpaper & Texture",
    shortName: "Wall Finishes & PVC",
    description: "Damp walls destroying your paint? We install waterproof PVC fluted wall louvers, 3D textured wallpapers, and luxury Nova decorative finishes that permanently resolve wall blemishes.",
    tag: "Anti-Damp",
    inquiryMsg: "Hi AsaanTameer, I am inquiring about PVC Panels and Wall Finishes in Lahore."
  }
];

export const processSteps = [
  {
    step: 1,
    title: "1 You call or message on WhatsApp.",
    desc: "Share what you need, your area in Lahore, and rough requirements."
  },
  {
    step: 2,
    title: "2 We look at the site.",
    desc: "Supervisor Muhammad Husnain visits with finish samples and measures with laser accuracy."
  },
  {
    step: 3,
    title: "3 You get a straight quote.",
    desc: "Itemized scope with 7-day guaranteed pricing. No surprise extra charges."
  },
  {
    step: 4,
    title: "4 We schedule and do the work.",
    desc: "50% advance begins procurement. Experienced trades execute under direct site supervision."
  },
  {
    step: 5,
    title: "5 We clean up and walk it with you.",
    desc: "You inspect, verify zero defects, sign off, and pay the final 10% balance."
  }
];

export const recentWorkItems = [
  {
    image: "./images/shower-cabin-real.webp",
    category: "Glass & Aluminium",
    title: "Frameless Glass Shower Enclosure",
    location: "DHA Phase 6"
  },
  {
    image: "./images/ss-railing-curved.webp",
    category: "Stainless Steel",
    title: "Curved SS 304 Staircase Railing",
    location: "Bahria Town"
  },
  {
    image: "./images/parking-shed.webp",
    category: "Fiberglass Sheds",
    title: "Curved Carport Parking Shed",
    location: "Wapda Town"
  },
  {
    image: "./images/aluminium-window-2.webp",
    category: "Glass & Aluminium",
    title: "Heavy-Gauge Sliding Windows",
    location: "Gulberg III"
  },
  {
    image: "./images/wooden-blinds.webp",
    category: "Window Blinds",
    title: "Natural Wood Venetian Blinds",
    location: "Model Town"
  },
  {
    image: "./images/office-cabin.webp",
    category: "Commercial Fit-outs",
    title: "Acoustic Glass Office Partitions",
    location: "Commercial Plaza"
  }
];

export const reviewsData = [
  {
    text: "Akbar Ali was prompt and courteous. His supervisor Muhammad Husnain outlined his timetable and stuck to it. Shower cabin was fitted without a single leak.",
    author: "Dr. Ayesha, Gulberg III"
  },
  {
    text: "They showed up on time, replaced our old rattle windows with heavy-gauge aluminium, and finished before the end of the day. Very honest pricing.",
    author: "Tariq M., Wapda Town"
  },
  {
    text: "Supervised work on our kitchen cabinets and media wall. High-gloss UV finish was spot on with soft-close hinges.",
    author: "Usman M., Bahria Town"
  }
];

export const lahoreAreas = [
  "DHA LAHORE.",
  "BAHRIA TOWN.",
  "GULBERG.",
  "MODEL TOWN.",
  "JOHAR TOWN.",
  "WAPDA TOWN.",
  "LAKE CITY.",
  "ASKARI.",
  "VALENCIA.",
  "CANTONMENT."
];

export const faqData = [
  {
    id: 1,
    q: "Do you give free estimates?",
    a: "Yes. We provide free initial phone consultations and free on-site laser measurements across Lahore before issuing our itemized quotation."
  },
  {
    id: 2,
    q: "Do you take small jobs?",
    a: "Yes. Whether you need a single glass shower cabin, blinds for two windows, or a small fiberglass door canopy, small individual trade jobs are welcome."
  },
  {
    id: 3,
    q: "How long are your quotations valid?",
    a: "All written quotations are strictly valid for 7 calendar days due to market price fluctuations in raw aluminium, glass, and steel."
  },
  {
    id: 4,
    q: "Who supervises the workers on site?",
    a: "Our full-time Site Supervisor Muhammad Husnain is physically present on site to oversee measurements, alignment, material quality, and snag-free installation."
  },
  {
    id: 5,
    q: "What are your payment terms?",
    a: "Our standard milestone policy is 50% advance to initiate material procurement, 40% upon material arrival at your site, and 10% final balance after you walk the site and sign off."
  }
];
