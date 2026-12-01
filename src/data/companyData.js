export const companyInfo = {
  name: "AsaanTameer",
  fullName: "AsaanTameer Construction & Renovation",
  tagline: "Your Vision, Our Work",
  founder: "Akbar Ali",
  supervisor: "Muhammad Husnain",
  phone: "(0322) 801-4425",
  phoneRaw: "03228014425",
  phoneInternational: "+923228014425",
  email: "asaantameerofficial@gmail.com",
  location: "Lahore, Punjab, Pakistan",
  instagramUrl: "https://www.instagram.com/asaantameerofficial/",
  facebookUrl: "https://www.instagram.com/asaan.tameer/",
  stats: {
    experience: "10+ Years",
    rating: "4.9",
    supervised: "100%",
    quoteValidity: "7-Day",
  },
};

export const createWhatsAppLink = (message) => {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${companyInfo.phoneInternational.slice(1)}?text=${encoded}`;
};

export const servicesData = [
  {
    id: "glass",
    title: "Glass & Aluminium",
    description:
      "Powder-coated aluminium windows and doors, frameless tempered glass shower enclosures, and glass office partitions.",
    inquiryMsg:
      "Hi AsaanTameer, I am inquiring about your Glass & Aluminium services in Lahore.",
  },
  {
    id: "woodwork",
    title: "Kitchens & Custom Woodwork",
    description:
      "Custom kitchens built around your exact room dimensions. UV high-gloss and super-matte finishes, soft-close hydraulic fittings, built-in wardrobes, and contemporary media walls.",
    inquiryMsg:
      "Hi AsaanTameer, I am inquiring about Custom Kitchens and Woodwork in Lahore.",
  },
  {
    id: "steel",
    title: "Stainless Steel & Railings",
    description:
      "SS 304 stair and balcony railings with clear tempered glass infills. TIG-welded, mirror/satin polished, plus heavy-duty MS security gates and custom stairs.",
    inquiryMsg:
      "Hi AsaanTameer, I am inquiring about Stainless Steel and Balcony Railings in Lahore.",
  },
  {
    id: "sheds",
    title: "Fiberglass Sheds & Canopies",
    description:
      "Curved and cantilever car parking sheds that shield vehicles from severe Lahore heat and UV radiation. Weather-proof fiberglass sheets over rigid MS pipe truss structures.",
    inquiryMsg:
      "Hi AsaanTameer, I am inquiring about Fiberglass Parking Sheds in Lahore.",
  },
  {
    id: "blinds",
    title: "Window Blinds",
    description:
      "Roller blackout blinds, dual-shade zebra blinds, and real wooden Venetian blinds. Precise solar heat control and privacy for bedrooms, drawing rooms, and executive offices.",
    inquiryMsg: "Hi AsaanTameer, I am inquiring about Window Blinds in Lahore.",
  },
  {
    id: "wallpapers",
    title: "PVC Panels, Wallpaper & Texture",
    description:
      "Update interior walls with PVC fluted panels, textured wallpaper, or decorative paint finishes.",
    inquiryMsg:
      "Hi AsaanTameer, I am inquiring about PVC Panels and Wall Finishes in Lahore.",
  },
];

export const processSteps = [
  {
    step: 1,
    title: "You call or message on WhatsApp.",
    desc: "Share what you need, your area in Lahore, and rough requirements.",
  },
  {
    step: 2,
    title: "We look at the site.",
    desc: `${companyInfo.supervisor} visits with finish samples and takes site measurements.`,
  },
  {
    step: 3,
    title: "You get a straight quote.",
    desc: "Itemized scope with 7-day guaranteed pricing. No surprise extra charges.",
  },
  {
    step: 4,
    title: "We schedule and do the work.",
    desc: "50% advance begins procurement. Experienced trades execute under direct site supervision.",
  },
  {
    step: 5,
    title: "We clean up and walk it with you.",
    desc: "You inspect, review the finished work, sign off, and pay the final 10% balance.",
  },
];

export const recentWorkItems = [
  {
    image: "./images/shower-cabin-real.webp",
    category: "Glass & Aluminium",
    title: "Frameless Glass Shower Enclosure",
    location: "DHA Phase 6",
  },
  {
    image: "./images/ss-railing-curved.webp",
    category: "Stainless Steel",
    title: "Curved SS 304 Staircase Railing",
    location: "Bahria Town",
  },
  {
    image: "./images/parking-shed.webp",
    category: "Fiberglass Sheds",
    title: "Curved Carport Parking Shed",
    location: "Wapda Town",
  },
  {
    image: "./images/aluminium-window-2.webp",
    category: "Glass & Aluminium",
    title: "Heavy-Gauge Sliding Windows",
    location: "Gulberg III",
  },
  {
    image: "./images/wooden-blinds.webp",
    category: "Window Blinds",
    title: "Natural Wood Venetian Blinds",
    location: "Model Town",
  },
  {
    image: "./images/office-cabin.webp",
    category: "Commercial Fit-outs",
    title: "Acoustic Glass Office Partitions",
    location: "Commercial Plaza",
  },
];

export const reviewsData = [
  {
    text: "Akbar Ali was prompt and courteous. His supervisor Muhammad Husnain outlined his timetable and stuck to it. Shower cabin was fitted without a single leak.",
    author: "Dr. Ayesha, Gulberg III",
  },
  {
    text: "They showed up on time, replaced our old rattle windows with heavy-gauge aluminium, and finished before the end of the day. Very honest pricing.",
    author: "Tariq M., Wapda Town",
  },
  {
    text: "Supervised work on our kitchen cabinets and media wall. High-gloss UV finish was spot on with soft-close hinges.",
    author: "Usman M., Bahria Town",
  },
];

export const lahoreAreas = [
  "DHA Lahore",
  "Bahria Town",
  "Gulberg",
  "Model Town",
  "Johar Town",
  "Wapda Town",
  "Lake City",
  "Askari",
  "Valencia",
  "Cantonment",
];

export const faqData = [
  {
    id: 1,
    q: "Do you give free estimates?",
    a: "Yes. We provide free initial phone consultations and free on-site laser measurements across Lahore before issuing our itemized quotation.",
  },
  {
    id: 2,
    q: "Do you take small jobs?",
    a: "Yes. Whether you need a single glass shower cabin, blinds for two windows, or a small fiberglass door canopy, small individual trade jobs are welcome.",
  },
  {
    id: 3,
    q: "How long are your quotations valid?",
    a: "All written quotations are strictly valid for 7 calendar days due to market price fluctuations in raw aluminium, glass, and steel.",
  },
  {
    id: 4,
    q: "Who supervises the workers on site?",
    a: `Site supervisor ${companyInfo.supervisor} oversees measurements, alignment, material quality, and installation.`,
  },
  {
    id: 5,
    q: "What are your payment terms?",
    a: "Our standard milestone policy is 50% advance to initiate material procurement, 40% upon material arrival at your site, and 10% final balance after you walk the site and sign off. Final payment method schedule is given after quotation acceptance and according to your project requirements.",
  },
];
