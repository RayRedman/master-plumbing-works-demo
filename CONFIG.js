// ==========================================
// SITE CONFIGURATION
// Master Plumbing Works — Santa Rosa Beach, FL
// ==========================================

const CONFIG = {
  // ================================
  // BRAND IDENTITY
  // ================================
  brand: {
    name: "Master Plumbing Works",
    companySlug: "master-plumbing-works",
    tagline: "Santa Rosa Beach's Trusted Plumber",
    phone: "(850) 376-3342",
    phoneRaw: "8503763342",
    email: "info@masterplumbingworks.com",
    domain: "masterplumbingworks.com",
    trade: "Plumbing Services",
    tradeType: "Plumber",
    city: "Santa Rosa Beach",
    state: "FL",
    address: "316 S Co Hwy 83, Santa Rosa Beach, FL 32459",
    fullAddress: "316 S Co Hwy 83, Santa Rosa Beach, FL 32459",
    hours: "Mon–Fri 7:30AM–5PM",
    license: "Licensed & Insured",
    logo: "assets/clients/active/logo.svg",
    logoIcon: "droplet",
    favicon: "/favicon.svg",
    yearEstablished: "",
    googleBusinessUrl: "",
    showAddress: true,
  },

  // ================================
  // THEME & COLORS
  // ================================
  theme: {
    primaryColor: "#1C3144",
    primaryDark: "#0F1E2B",
    primaryLight: "#2D4A64",
    accentColor: "#C9A84C",
    accentDark: "#A88B35",
    accentLight: "#DBC06A",
    gold: "#C9A84C",
    green: "#28A745",
    gradientPrimary: "#1C3144",
    gradientAccent: "#C9A84C",
    glassBg: "rgba(255, 255, 255, 1)",
    shadowSoft: "0 4px 20px rgba(0, 0, 0, 0.08)",
    shadowMedium: "0 8px 30px rgba(0, 0, 0, 0.12)",
    shadowStrong: "0 15px 50px rgba(0, 0, 0, 0.15)",
  },

  // ================================
  // NAVIGATION
  // ================================
  nav: [
    { label: "Home", href: "index.html" },
    { label: "Our Work", href: "our-work.html" },
    { label: "Services", type: "servicesDropdown" },
    { label: "Service Areas", type: "serviceAreasDropdown" },
    { label: "Contact", href: "contact.html" },
  ],

  // ================================
  // TOP BAR
  // ================================
  topBar: {
    emergencyText: "Luxury Plumbing & New Construction",
    showAddress: true,
    showHours: true,
    phoneLabel: "Call Now - Free Estimate",
  },

  promoBanner: { enabled: false, text: "", linkText: "", linkHref: "#quote" },

  trustLogos: {
    enabled: true,
    title: "Trusted & Certified",
    logos: [
      { name: "Google", rating: "4.7" },
      { name: "Facebook", rating: "4.8" },
      { name: "HomeAdvisor", rating: null },
      { name: "Angi", rating: null },
    ],
  },

  seo: {
    home: { title: "Master Plumbing Works | Trusted Plumber in Santa Rosa Beach, FL", description: "Santa Rosa Beach's trusted plumber. Luxury bathroom remodels, tankless water heaters, new construction plumbing & more. 4.7★ on Google. Call (850) 376-3342" },
    about: { title: "About Us | Master Plumbing Works — Santa Rosa Beach, FL", description: "Meet the Master Plumbing Works team — serving Santa Rosa Beach, 30A, and Walton County with expert plumbing. 4.7 stars on Google with 13 reviews." },
    services: { title: "Plumbing Services | Master Plumbing Works — Santa Rosa Beach, FL", description: "Complete plumbing services: bathroom remodeling, tankless water heaters, new construction, fixture installation, and more along 30A and Walton County." },
    contact: { title: "Contact | Master Plumbing Works — Santa Rosa Beach, FL", description: "Need a plumber in Santa Rosa Beach? Call (850) 376-3342 or request a free estimate online. Serving 30A and Walton County." },
    serviceArea: { title: "Service Areas | Master Plumbing Works — Santa Rosa Beach, FL", description: "Plumbing services in Santa Rosa Beach, Destin, Miramar Beach, Fort Walton Beach, and throughout Walton County." },
    ourWork: { title: "Our Work | Master Plumbing Works — Santa Rosa Beach, FL", description: "See examples of our recent plumbing projects along 30A and Walton County. Luxury bathrooms, tankless systems, new construction, and more." },
  },

  images: {
    basePath: "/assets/clients/active/",
    hero: "/assets/clients/active/2026-02-03.webp",
    about: "/assets/clients/active/2026-02-03 (11).webp",
    whyUs: "/assets/clients/active/2026-02-03 (8).webp",
    contact: "/assets/clients/active/2026-02-03 (4).webp",
    og: "/assets/clients/active/2026-02-03.webp",
    favicon: "/favicon.svg",
    services: {
      "bathroom-remodeling": "/assets/clients/active/2026-02-03.webp",
      "tankless-water-heater": "/assets/clients/active/2026-02-03 (2).webp",
      "new-construction": "/assets/clients/active/2026-02-03 (7).webp",
      "fixture-installation": "/assets/clients/active/2026-02-03 (4).webp",
      "drain-cleaning": "/assets/clients/active/2026-02-03 (8).webp",
      "pipe-repair": "/assets/clients/active/2026-02-03 (10).webp",
      "sewer-line": "/assets/clients/active/2026-02-03 (6).webp",
      "emergency-plumbing": "/assets/clients/active/2026-02-03 (1).webp",
    },
    gallery: {
      enabled: true,
      title: "Recent Work",
      subtitle: "Real plumbing projects completed for Walton County homeowners",
      items: [
        { src: "/assets/clients/active/2026-02-03.webp", alt: "Luxury wet room with freestanding tub and dual rain showers" },
        { src: "/assets/clients/active/2026-02-03 (11).webp", alt: "Freestanding tub with gold fixtures" },
        { src: "/assets/clients/active/2026-02-03 (8).webp", alt: "Custom dual rain shower with herringbone floor" },
        { src: "/assets/clients/active/2026-02-03 (1).webp", alt: "Freestanding soaking tub with marble tile" },
        { src: "/assets/clients/active/2026-02-03 (4).webp", alt: "Kitchen sink and faucet installation on marble countertop" },
        { src: "/assets/clients/active/2026-02-03 (2).webp", alt: "Multiple Navien tankless water heater installation" },
        { src: "/assets/clients/active/2026-02-03 (9).webp", alt: "Freestanding tub with floor-mount faucet" },
        { src: "/assets/clients/active/2026-02-03 (7).webp", alt: "New construction PEX rough-in plumbing" },
      ],
    },
    fallback: "/assets/clients/active/2026-02-03.webp",
  },

  hero: {
    label: "30A & Walton County Plumbing Experts",
    badge: "Licensed & Insured",
    headline: "Luxury Plumbing",
    headlineAccent: "Done Right",
    subhead: "From custom bathroom remodels to new construction plumbing — expert craftsmanship and premium fixtures for 30A's finest homes.",
    features: ["Free Estimates", "New Construction", "Luxury Bath Remodels"],
    trustStrip: {
      enabled: true,
      items: ["Licensed & Insured", "4.7 ★ Google Rating", "13 Five-Star Reviews", "New Construction Specialists", "Serving All of Walton County"],
    },
    guaranteeBadge: { enabled: false, text: "", subtext: "" },
    ctaPrimary: { text: "Get a Free Quote", href: "#quote" },
  },

  form: {
    title: "Get a Free Plumbing Quote",
    subtitle: "Tell us about your project and we'll get back to you fast.",
    formTitle: "Get Your Free Quote",
    formSubtitle: "No spam, no hassle — just honest pricing",
    responseBadge: "Fast Response Time",
    phoneCtaLabel: "Prefer to talk? Call us now:",
    submitText: "Get My Free Quote",
    privacyText: "Your information is secure and never shared.",
    messagePlaceholder: "What's the project? (bathroom remodel, tankless water heater, new construction, etc.)",
    consentText: "I agree to receive text messages and calls about my inquiry.",
    ghlWebhook: "https://services.leadconnectorhq.com/hooks/REPLACE_WITH_YOUR_WEBHOOK",
    successMessage: "Thanks — we got it. We'll be in touch shortly.",
    fields: [
      { name: "name", label: "Full Name", type: "text", placeholder: "Your Name", required: true },
      { name: "phone", label: "Phone Number", type: "tel", placeholder: "(850) 376-3342", required: true },
      { name: "email", label: "Email", type: "email", placeholder: "you@email.com", required: false },
    ],
    showServiceDropdown: true,
    features: ["Free Estimates", "New Construction Expert", "Licensed & Insured", "Satisfaction Guaranteed"],
  },

  trustBadges: [
    { icon: "users", text: "Expert Team" },
    { icon: "star", text: "4.7 Star Rated" },
    { icon: "clock", text: "On-Time Service" },
    { icon: "check", text: "Satisfaction Guaranteed" },
  ],

  services: {
    title: "Our Plumbing Services",
    subtitle: "Complete plumbing service for 30A and Walton County homes — from new construction to luxury remodels",
    viewAllText: "View All Services",
    viewAllLink: "services.html",
    learnMoreText: "Learn More",
    items: [
      {
        id: "bathroom-remodeling", title: "Bathroom Remodeling",
        shortDesc: "Luxury bathroom renovations — custom showers, freestanding tubs, and premium fixtures.",
        fullDesc: "Create your dream bathroom with expert plumbing and stunning finishes. We install custom tile showers with rain heads, freestanding tubs with floor-mount faucets, and premium fixtures from Kohler and other top brands.",
        icon: "home", image: "/assets/clients/active/2026-02-03.webp",
        features: ["Custom Tile Showers", "Freestanding Tub Install", "Dual Rain Shower Systems", "Premium Fixture Upgrades"],
      },
      {
        id: "tankless-water-heater", title: "Tankless Water Heaters",
        shortDesc: "Navien and top-brand tankless water heater installation and service.",
        fullDesc: "Upgrade to endless hot water with a tankless system. We install and service Navien and other top-brand tankless water heaters — perfect for large homes and new construction.",
        icon: "fire", image: "/assets/clients/active/2026-02-03 (2).webp",
        features: ["Navien Certified", "Multi-Unit Installations", "Energy-Efficient", "Repair & Maintenance"],
      },
      {
        id: "new-construction", title: "New Construction Plumbing",
        shortDesc: "Complete plumbing for new homes — rough-in to final connections.",
        fullDesc: "We partner with builders throughout 30A and Walton County to deliver code-compliant plumbing for new construction. From underground rough-ins and PEX distribution to final fixture connections.",
        icon: "settings", image: "/assets/clients/active/2026-02-03 (7).webp",
        features: ["Underground Rough-In", "PEX Distribution", "Final Connections", "Builder Partnerships"],
      },
      {
        id: "fixture-installation", title: "Fixture Installation",
        shortDesc: "Kitchen and bath fixtures — faucets, sinks, tubs, and showerheads.",
        fullDesc: "Upgrade your home with premium fixtures installed by professionals. From farmhouse kitchen sinks and designer faucets to freestanding tubs and multi-head shower systems.",
        icon: "wrench", image: "/assets/clients/active/2026-02-03 (4).webp",
        features: ["Kitchen Sinks & Faucets", "Shower Systems", "Tub Installation", "Premium Brands"],
      },
      {
        id: "drain-cleaning", title: "Drain Cleaning",
        shortDesc: "Professional drain clearing for kitchens, bathrooms, and main lines.",
        fullDesc: "Slow drains, recurring clogs, and backed-up lines cleared fast with professional equipment. We find the blockage and remove it — not just push it further down the line.",
        icon: "droplet", image: "/assets/clients/active/2026-02-03 (8).webp",
        features: ["Kitchen & Bath Drains", "Main Line Clearing", "Camera Inspection", "Preventive Maintenance"],
      },
      {
        id: "pipe-repair", title: "Pipe Repair & Repiping",
        shortDesc: "Fix broken pipes or upgrade old plumbing throughout your home.",
        fullDesc: "From a single broken pipe to a full home repipe, we handle it all. We work with copper, PEX, and PVC — and always pressure test our work to ensure quality connections.",
        icon: "tool", image: "/assets/clients/active/2026-02-03 (10).webp",
        features: ["Copper, PEX & PVC", "Whole-Home Repiping", "Pressure Testing", "Water Hammer Arrestors"],
      },
      {
        id: "sewer-line", title: "Sewer Line Service",
        shortDesc: "Sewer line installation, repair, and replacement.",
        fullDesc: "We handle sewer line work for both new construction and existing homes. From new line installations and septic connections to repairs and replacements.",
        icon: "shield", image: "/assets/clients/active/2026-02-03 (6).webp",
        features: ["New Line Installation", "Septic Connections", "Line Repair & Replace", "Camera Inspection"],
      },
      {
        id: "emergency-plumbing", title: "Emergency Plumbing",
        shortDesc: "Fast response for burst pipes, major leaks, and plumbing emergencies.",
        fullDesc: "When a pipe bursts or a major leak strikes, you need someone fast. We respond quickly to plumbing emergencies throughout 30A and Walton County.",
        icon: "zap", image: "/assets/clients/active/2026-02-03 (1).webp",
        features: ["Fast Response", "Burst Pipe Repair", "Flood Mitigation", "After-Hours Service"],
      },
    ],
  },

  process: {
    label: "How It Works",
    title: "Simple & Easy Process",
    steps: [
      { number: "1", title: "Call or Text Us", desc: "Tell us about your project. We'll give you a straight answer and schedule a time that works for you." },
      { number: "2", title: "We Assess & Quote", desc: "We visit the site, review the scope, and give you a detailed estimate — no surprises, no pressure." },
      { number: "3", title: "Expert Results", desc: "We complete the work with premium materials and expert craftsmanship. Pressure tested and built to last." },
    ],
  },

  whyUs: {
    title: "Why Choose Master Plumbing Works",
    subtitle: "Expert craftsmanship, premium materials, and results that speak for themselves.",
    image: null,
    items: [
      { icon: "users", title: "Expert Plumbers", description: "Licensed professionals with the skills and experience to handle luxury remodels and new construction plumbing." },
      { icon: "star", title: "4.7 Star Rating", description: "13 reviews on Google and 4.8 on Facebook. Homeowners and builders trust us with their finest projects." },
      { icon: "clock", title: "Reliable & On-Time", description: "We show up when we say we will, communicate clearly, and finish on schedule." },
      { icon: "check", title: "Quality Guaranteed", description: "Premium fixtures, pressure-tested connections, and craftsmanship that stands the test of time." },
    ],
  },

  ourWork: { label: "Our Work", title: "Recent Projects", subtitle: "See the quality and craftsmanship we bring to every plumbing project." },

  stats: [
    { value: "13+", label: "Google Reviews" },
    { value: "4.7", label: "Google Rating" },
    { value: "4.8", label: "Facebook Rating" },
    { value: "100%", label: "Satisfaction Rate" },
  ],

  reviews: {
    title: "What 30A Homeowners Say",
    subtitle: "Real reviews from real customers",
    google: { enabled: true, rating: 4.7, reviewCount: 13, url: "" },
    items: [
      { text: "Master Plumbing did an incredible job on our new construction home. Every fixture was installed perfectly and the tankless system works flawlessly.", author: "Google Reviewer", location: "Santa Rosa Beach, FL", rating: 5, avatar: null },
      { text: "Our master bathroom remodel turned out stunning. The dual rain shower and freestanding tub are exactly what we wanted. Highly recommend!", author: "Google Reviewer", location: "Destin, FL", rating: 5, avatar: null },
      { text: "Professional, knowledgeable, and the quality of work is top-notch. They're our go-to plumber for every project along 30A.", author: "Google Reviewer", location: "Miramar Beach, FL", rating: 5, avatar: null },
    ],
  },

  cta: { title: "Need a Plumber?", subtitle: "Call or text us — let's talk about your project.", buttonText: "Get a Free Quote", buttonLink: "contact.html", showPhone: true },

  faq: {
    title: "Frequently Asked Questions",
    subtitle: "Got questions? We've got answers.",
    items: [
      { question: "What areas do you serve?", answer: "We serve all of Walton County and nearby areas including Santa Rosa Beach, Destin, Miramar Beach, Freeport, Defuniak Springs, Niceville, Fort Walton Beach, and Panama City Beach." },
      { question: "Do you work with builders on new construction?", answer: "Yes. We partner with builders throughout 30A and Walton County for complete new construction plumbing — from underground rough-ins to final fixture connections." },
      { question: "Do you offer free estimates?", answer: "Yes. We'll assess your project and provide a detailed written estimate — no obligation, no pressure." },
      { question: "What brands do you install?", answer: "We install premium brands including Kohler, Navien, Delta, Moen, and more. We'll help you choose the right fixtures for your home and budget." },
      { question: "Are you licensed and insured?", answer: "Yes. Master Plumbing Works is fully licensed and insured in the state of Florida." },
      { question: "Do you do bathroom remodeling?", answer: "Yes. We specialize in luxury bathroom plumbing including custom tile showers, freestanding tubs, dual rain shower systems, and premium fixture installations." },
      { question: "How long does a bathroom remodel take?", answer: "The plumbing portion typically takes 1-3 days depending on scope. Full bathroom remodels coordinated with other trades usually take 2-4 weeks. We'll give you a clear timeline upfront." },
    ],
  },

  footer: {
    description: "Santa Rosa Beach's trusted plumber. Luxury bathroom remodels, tankless water heaters, new construction plumbing, and more. Serving 30A, Walton County, and surrounding areas.",
    copyrightYear: new Date().getFullYear(),
    quickLinksTitle: "Quick Links",
    quickLinks: [
      { label: "Home", href: "index.html" },
      { label: "Our Work", href: "our-work.html" },
      { label: "Contact", href: "contact.html" },
    ],
    contactTitle: "Contact Us",
    socialTitle: "Follow Us",
    socialLinks: [
      { platform: "facebook", url: "", icon: "facebook" },
      { platform: "instagram", url: "", icon: "instagram" },
      { platform: "google", url: "", icon: "google" },
    ],
  },

  about: {
    title: "About Master Plumbing Works",
    subtitle: "Expert plumbing for 30A and Walton County",
    story: {
      title: "Our Story",
      image: null,
      paragraphs: [
        "Master Plumbing Works is a full-service plumbing company based in Santa Rosa Beach, Florida. We specialize in luxury bathroom remodeling, new construction plumbing, and tankless water heater systems for 30A's finest homes.",
        "Our team of licensed professionals brings expert craftsmanship to every project — from custom dual rain showers and freestanding tubs with gold fixtures to multi-unit Navien tankless systems and complete new construction rough-ins.",
        "With a 4.7-star rating on Google and 4.8 on Facebook, homeowners and builders throughout Walton County trust us with their most important projects. We use premium materials, pressure test every connection, and stand behind our work.",
      ],
    },
    values: {
      title: "Why We're Different",
      subtitle: "What sets Master Plumbing Works apart",
      items: [
        { icon: "users", title: "Expert Team", description: "Licensed plumbers with the skills to handle luxury remodels and new construction alike." },
        { icon: "star", title: "Quality", description: "Premium fixtures, pressure-tested connections, and craftsmanship that lasts a lifetime." },
        { icon: "check", title: "Trust", description: "4.7 stars on Google, 4.8 on Facebook. Builders and homeowners trust us with their finest projects." },
      ],
    },
    team: { title: "Meet Our Team", subtitle: "The experts behind Master Plumbing Works", showTeam: false, members: [] },
  },

  contact: {
    title: "Contact Us",
    subtitle: "Ready to start your project? We're a call or text away.",
    showMap: true,
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d109000.0!2d-86.25!3d30.38!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8893e1a7a36f4e75%3A0x5c6a7e2e93c3c2e0!2sSanta%20Rosa%20Beach%2C%20FL!5e0!3m2!1sen!2sus",
    infoTitle: "Get In Touch",
    infoSubtitle: "Have a plumbing question? We'd love to hear from you.",
    hoursTitle: "Business Hours",
    hours: [
      { days: "Monday - Friday", time: "7:30 AM - 5:00 PM" },
      { days: "Saturday - Sunday", time: "Closed" },
    ],
    emergencyNote: "Call for emergency plumbing service",
    formTitle: "Request a Quote",
    formSubtitle: "We'll get back to you as soon as possible",
    formFields: [
      { name: "name", type: "text", placeholder: "Your Name", required: true, halfWidth: true },
      { name: "phone", type: "tel", placeholder: "Phone Number", required: true, halfWidth: true },
      { name: "email", type: "email", placeholder: "Email Address", required: false, halfWidth: false },
      { name: "address", type: "text", placeholder: "Project Address", required: false, halfWidth: false },
      { name: "message", type: "textarea", placeholder: "Tell us about your project (bathroom remodel, tankless install, new construction, etc.)", required: false, halfWidth: false, rows: 4 },
    ],
    formSubmitText: "Request Quote",
  },

  serviceArea: {
    title: "Areas We Serve",
    subtitle: "Plumbing services throughout 30A and Walton County",
    description: "We provide expert plumbing services throughout Walton County, Okaloosa County, and surrounding communities. If you don't see your area listed, give us a call — we may still be able to help!",
    showMap: true,
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d109000.0!2d-86.25!3d30.38!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8893e1a7a36f4e75%3A0x5c6a7e2e93c3c2e0!2sSanta%20Rosa%20Beach%2C%20FL!5e0!3m2!1sen!2sus",
    primaryAreas: { title: "Primary Service Areas", subtitle: "Fast response typically available", areas: ["Santa Rosa Beach", "Destin", "Miramar Beach", "Freeport"] },
    secondaryAreas: { title: "Extended Service Areas", subtitle: "Service available throughout the Emerald Coast", areas: ["Defuniak Springs", "Niceville", "Fort Walton Beach", "Panama City Beach"] },
    ctaTitle: "Not Sure If We Service Your Area?",
    ctaSubtitle: "Give us a call and we'll let you know!",
  },

  serviceAreas: [
    { id: "santa-rosa-beach", name: "Santa Rosa Beach", slug: "santa-rosa-beach", headline: "Plumbing Services in Santa Rosa Beach, FL", description: "Master Plumbing Works serves all of Santa Rosa Beach with expert plumbing. Luxury bathroom remodels, new construction plumbing, tankless water heaters, and more.", features: ["Free estimates", "Licensed & insured", "New construction expert", "Satisfaction guaranteed"], neighborhoods: ["WaterColor", "Grayton Beach", "Blue Mountain Beach", "Seagrove Beach"], mapEmbedUrl: "https://www.google.com/maps?q=Santa+Rosa+Beach,+FL&output=embed" },
    { id: "destin", name: "Destin", slug: "destin", headline: "Plumbing Services in Destin, FL", description: "Professional plumbing in Destin. Bathroom remodeling, water heater service, fixture installation, and new construction plumbing.", features: ["Free estimates", "On-time arrival", "Quality workmanship", "Satisfaction guaranteed"], neighborhoods: ["Crystal Beach", "Henderson Beach", "Destin Harbor", "Indian Bayou"], mapEmbedUrl: "https://www.google.com/maps?q=Destin,+FL&output=embed" },
    { id: "miramar-beach", name: "Miramar Beach", slug: "miramar-beach", headline: "Plumbing Services in Miramar Beach, FL", description: "Expert plumbing services in Miramar Beach. Luxury bathroom renovations, tankless systems, and full-service plumbing for 30A homes.", features: ["Free estimates", "Premium fixtures", "Licensed & insured", "Satisfaction guaranteed"], neighborhoods: ["Grand Boulevard", "Silver Sands", "Regatta Bay", "Emerald Bay"], mapEmbedUrl: "https://www.google.com/maps?q=Miramar+Beach,+FL&output=embed" },
    { id: "freeport", name: "Freeport", slug: "freeport", headline: "Plumbing Services in Freeport, FL", description: "Reliable plumbing services in Freeport. New construction, remodels, water heaters, and general plumbing.", features: ["Free estimates", "New construction", "Quality materials", "Satisfaction guaranteed"], neighborhoods: ["Freeport", "Hammock Bay", "Choctaw Beach", "Choctawhatchee Bay"], mapEmbedUrl: "https://www.google.com/maps?q=Freeport,+FL&output=embed" },
    { id: "defuniak-springs", name: "Defuniak Springs", slug: "defuniak-springs", headline: "Plumbing Services in Defuniak Springs, FL", description: "Professional plumbing in Defuniak Springs. Bathroom remodels, pipe repair, water heater installation, and general plumbing services.", features: ["Free estimates", "Fast response", "Licensed & insured", "Satisfaction guaranteed"], neighborhoods: ["Downtown Defuniak", "Circle Drive", "Lake Defuniak", "Mossy Head"], mapEmbedUrl: "https://www.google.com/maps?q=Defuniak+Springs,+FL&output=embed" },
    { id: "niceville", name: "Niceville", slug: "niceville", headline: "Plumbing Services in Niceville, FL", description: "Trusted plumbing services in Niceville. Bathroom renovations, tankless water heaters, and expert plumbing repairs.", features: ["Free estimates", "On-time service", "Quality workmanship", "Satisfaction guaranteed"], neighborhoods: ["Bluewater Bay", "Rocky Bayou", "Niceville Proper", "Valparaiso"], mapEmbedUrl: "https://www.google.com/maps?q=Niceville,+FL&output=embed" },
    { id: "fort-walton-beach", name: "Fort Walton Beach", slug: "fort-walton-beach", headline: "Plumbing Services in Fort Walton Beach, FL", description: "Expert plumbing services in Fort Walton Beach. Bathroom remodeling, fixture installation, water heaters, and emergency plumbing.", features: ["Free estimates", "Licensed & insured", "Professional equipment", "Satisfaction guaranteed"], neighborhoods: ["Downtown FWB", "Mary Esther", "Shalimar", "Ocean City"], mapEmbedUrl: "https://www.google.com/maps?q=Fort+Walton+Beach,+FL&output=embed" },
    { id: "panama-city-beach", name: "Panama City Beach", slug: "panama-city-beach", headline: "Plumbing Services in Panama City Beach, FL", description: "Professional plumbing in Panama City Beach. New construction, luxury remodels, tankless systems, and general plumbing services.", features: ["Free estimates", "New construction", "Quality craftsmanship", "Satisfaction guaranteed"], neighborhoods: ["Pier Park", "Laguna Beach", "Rosemary Beach", "Inlet Beach"], mapEmbedUrl: "https://www.google.com/maps?q=Panama+City+Beach,+FL&output=embed" },
  ],

  ui: {
    callNow: "Call Now", callNowShort: "Call Now", freeQuoteShort: "Free Quote", phoneLabel: "Call Now - Free Estimate",
    getQuote: "Get Quote", learnMore: "Learn More", viewAll: "View All", readMore: "Read More",
    submitForm: "Submit", loading: "Loading...", success: "Success!", error: "Something went wrong. Please try again.",
    required: "Required", quickLinks: "Quick Links", contactUs: "Contact Us", followUs: "Follow Us",
    allRightsReserved: "All rights reserved.", emergencyService: "Expert Plumbing", freeEstimate: "Free Estimate", satisfactionGuarantee: "Satisfaction Guaranteed",
  },

  tracking: { gtm: "", ga4: "", fbPixel: "" },
};

if (typeof window !== 'undefined') { window.CONFIG = CONFIG; }
if (typeof module !== 'undefined' && module.exports) { module.exports = CONFIG; }
