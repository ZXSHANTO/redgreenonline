export interface PackageFeature {
  text: string;
  enabled: boolean;
}

export interface SpeedPackage {
  id: string;
  name: string;
  target: string;
  speedNumber: string;
  speedUnit: string;
  priceValue: string;
  priceDuration: string;
  isPopular?: boolean;
  ribbonText?: string;
  features: PackageFeature[];
}

export interface WhyChooseUsItem {
  icon: string;
  title: string;
  desc: string;
}

export interface HubItem {
  name: string;
  postal: string;
  status: "Active" | "Expanding Q3" | "Expanding Q4";
  searchTerm: string;
}

export interface RegionCategory {
  id: string;
  title: string;
  iconClass: string;
  hubs: HubItem[];
}

export interface TestimonialItem {
  name: string;
  role: string;
  stars: number;
  quote: string;
  avatarInitials: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const RESIDENTIAL_PACKAGES: SpeedPackage[] = [
  {
    id: "package-res-star",
    name: "STAR",
    target: "Affordable starter line for standard household internet browsing",
    speedNumber: "15",
    speedUnit: "Mbps",
    priceValue: "500",
    priceDuration: "Tk / Month",
    features: [
      { text: "Private IP", enabled: true },
      { text: "High Speed BDIX", enabled: true },
      { text: "Bufferless YouTube/Facebook", enabled: true },
      { text: "24/7 Customer Support", enabled: true },
      { text: "1:8 Connection Ratio", enabled: true }
    ]
  },
  {
    id: "package-res-gold",
    name: "GOLD",
    target: "Popular reliable internet bandwidth for families",
    speedNumber: "20",
    speedUnit: "Mbps",
    priceValue: "600",
    priceDuration: "Tk / Month",
    isPopular: true,
    ribbonText: "Best Seller",
    features: [
      { text: "Private IP", enabled: true },
      { text: "High Speed BDIX", enabled: true },
      { text: "Bufferless YouTube/Facebook", enabled: true },
      { text: "24/7 Customer Support", enabled: true },
      { text: "1:8 Connection Ratio", enabled: true }
    ]
  },
  {
    id: "package-res-silver-cr7",
    name: "SILVER CR7",
    target: "Sufficient bandwidth for multi-device streaming and gaming",
    speedNumber: "30",
    speedUnit: "Mbps",
    priceValue: "800",
    priceDuration: "Tk / Month",
    features: [
      { text: "Private IP", enabled: true },
      { text: "High Speed BDIX", enabled: true },
      { text: "Bufferless YouTube/Facebook", enabled: true },
      { text: "HD & 4K Streaming", enabled: true },
      { text: "Online Gaming Low Ping", enabled: true },
      { text: "24/7 Customer Support", enabled: true },
      { text: "1:8 Connection Ratio", enabled: true }
    ]
  },
  {
    id: "package-res-rings",
    name: "RINGS",
    target: "High performance home package with online gaming priority",
    speedNumber: "40",
    speedUnit: "Mbps",
    priceValue: "1000",
    priceDuration: "Tk / Month",
    features: [
      { text: "Private IP", enabled: true },
      { text: "High Speed BDIX", enabled: true },
      { text: "Bufferless YouTube/Facebook", enabled: true },
      { text: "HD & 4K Streaming", enabled: true },
      { text: "Online Gaming Low Ping", enabled: true },
      { text: "24/7 Customer Support", enabled: true },
      { text: "1:8 Connection Ratio", enabled: true }
    ]
  },
  {
    id: "package-res-xtream",
    name: "XTREAM",
    target: "Heavy-duty bandwidth for bufferless 4K streaming & smart homes",
    speedNumber: "50",
    speedUnit: "Mbps",
    priceValue: "1200",
    priceDuration: "Tk / Month",
    features: [
      { text: "Private IP", enabled: true },
      { text: "High Speed BDIX", enabled: true },
      { text: "Bufferless YouTube/Facebook", enabled: true },
      { text: "HD & 4K Streaming", enabled: true },
      { text: "Online Gaming Low Ping", enabled: true },
      { text: "24/7 Customer Support", enabled: true },
      { text: "1:8 Connection Ratio", enabled: true }
    ]
  },
  {
    id: "package-res-mango",
    name: "MANGO",
    target: "Premium high speed optical lane for multiple simultaneous users",
    speedNumber: "70",
    speedUnit: "Mbps",
    priceValue: "1500",
    priceDuration: "Tk / Month",
    features: [
      { text: "Private IP", enabled: true },
      { text: "High Speed BDIX", enabled: true },
      { text: "Bufferless YouTube/Facebook", enabled: true },
      { text: "HD & 4K Streaming", enabled: true },
      { text: "Online Gaming Low Ping", enabled: true },
      { text: "24/7 Customer Support", enabled: true },
      { text: "1:8 Connection Ratio", enabled: true }
    ]
  },
  {
    id: "package-res-taiger-vip",
    name: "TAIGER-VIP",
    target: "The ultimate peak fiber experience for home power users",
    speedNumber: "100",
    speedUnit: "Mbps",
    priceValue: "2000",
    priceDuration: "Tk / Month",
    features: [
      { text: "Private IP", enabled: true },
      { text: "High Speed BDIX", enabled: true },
      { text: "Bufferless YouTube/Facebook", enabled: true },
      { text: "HD & 4K Streaming", enabled: true },
      { text: "Online Gaming Low Ping", enabled: true },
      { text: "24/7 Customer Support", enabled: true },
      { text: "1:8 Connection Ratio", enabled: true }
    ]
  }
];

export const BUSINESS_PACKAGES: SpeedPackage[] = [];

export const WHY_CHOOSE_US_ITEMS: WhyChooseUsItem[] = [
  {
    icon: "fa-solid fa-route",
    title: "FTTH Pure Glass Fiber",
    desc: "Unlike traditional cable broadband which mixes copper and fiber, we deliver pure fiber optic lines directly to your router interface, removing lag completely."
  },
  {
    icon: "fa-solid fa-arrows-up-down",
    title: "Symmetric Bandwidth",
    desc: "Upload photos, videos, and backups just as fast as you download them. Perfect for remote professions, backup systems, video calls, and streamers."
  },
  {
    icon: "fa-solid fa-clock-rotate-left",
    title: "99.9% Uptime SLA",
    desc: "Our network rings contain active healing mechanisms. If a fiber line gets cut, our traffic immediately redirects automatically to preserve your connection."
  },
  {
    icon: "fa-solid fa-headset",
    title: "No Bots. Real Experts.",
    desc: "When you call our customer help desk, you talk to real local network technicians, not computerized answering systems. Average call pickup is under 30 seconds."
  },
  {
    icon: "fa-solid fa-receipt",
    title: "Flat Rate Billing",
    desc: "The price you sign up for is the absolute final price on your bill. No administrative mystery fees, no modem rental hikes, and no surprise lock-in contracts."
  },
  {
    icon: "fa-solid fa-wifi",
    title: "Smart Home Optimization",
    desc: "Our routers automatically divide local smart bands. Your smart home sensors connect to low frequencies, leaving your workstations with peak internet throughput."
  }
];

export const REGIONS_DATA: RegionCategory[] = [
  {
    id: "north",
    title: "Dhaka North Grid",
    iconClass: "text-accent",
    hubs: [
      { name: "Dhanmondi Center Hub", postal: "1209", status: "Active", searchTerm: "dhanmondi center hub 1209" },
      { name: "Mirpur Core Node", postal: "1216", status: "Active", searchTerm: "mirpur core node 1216" },
      { name: "Uttara Central Station", postal: "1230", status: "Active", searchTerm: "uttara central station 1230" },
      { name: "Banani Gateway Node", postal: "1213", status: "Expanding Q3", searchTerm: "banani gateway node 1213" }
    ]
  },
  {
    id: "south",
    title: "Dhaka South Grid",
    iconClass: "text-secondary",
    hubs: [
      { name: "Gulshan Heights Hub", postal: "1212", status: "Active", searchTerm: "gulshan heights hub 1212" },
      { name: "Baridhara Switch Station", postal: "1212", status: "Active", searchTerm: "baridhara switch station 1212" },
      { name: "Lalbagh Core Node", postal: "1211", status: "Active", searchTerm: "lalbagh core node 1211" },
      { name: "Motijheel Core Node", postal: "1000", status: "Expanding Q4", searchTerm: "motijheel core node 1000" }
    ]
  },
  {
    id: "east",
    title: "Dhaka East Grid",
    iconClass: "text-primary",
    hubs: [
      { name: "Badda Node", postal: "1212", status: "Active", searchTerm: "badda node 1212" },
      { name: "Khilgaon Node", postal: "1219", status: "Active", searchTerm: "khilgaon node 1219" },
      { name: "Wari Grid", postal: "1203", status: "Active", searchTerm: "wari grid 1203" }
    ]
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    name: "Sarah Montgomery",
    role: "CTO, DevScale Software Inc.",
    stars: 5,
    quote: "We migrated our entire remote software development team to Red Green Online's 500 Mbps symmetrical package. Our virtual environments load instantly now, and code deployments that used to take 20 minutes are completed in under 2 minutes. The latency is rock-solid!",
    avatarInitials: "SM"
  },
  {
    name: "Lucas Hanes",
    role: "Interactive Streamer & Creator",
    stars: 5,
    quote: "As a professional 4K content creator and live-streamer, I was constantly fighting throttling on conventional cable connections. With the Gigabit plan from Red Green Online, my feed stays crisp, there is zero frame drop, and the absolute flat-rate pricing has been completely honest.",
    avatarInitials: "LH"
  },
  {
    name: "Elena Kovalyova",
    role: "Homeowner, Brooklyn",
    stars: 4.5,
    quote: "Simple, reliable, and straightforward. I use their 50 Mbps residential line for streaming movies and calling family overseas. Since signing up last year, it has never gone down once. Same day setup was handled quickly by friendly installers.",
    avatarInitials: "EK"
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: "faq-item-1",
    question: "What exactly makes pure FTTH fiber internet different from standard cable coaxial?",
    answer: "Standard cable internet uses coaxial copper wires for the final distance of your connection, which is highly prone to atmospheric interference and speed degradation. FTTH (Fiber-To-The-Home) with Red Green Online uses flexible pure glass fibers from our core switch directly to your interior optical network interface. This lets data travel via pulses of light, ensuring zero interference, ultra-low latency, and perfect symmetric speeds."
  },
  {
    id: "faq-item-2",
    question: "Does Red Green Online implement any data caps or nightly bandwidth limits?",
    answer: "Absolutely not. We believe that access to high-speed data should be uncapped and uninhibited. We have no nighttime data reductions, no daytime fair-usage caps, and no download limits. Your package speed is fully available to use 24/7/365."
  },
  {
    id: "faq-item-3",
    question: "How long does the fiber optic installation process take at my premises?",
    answer: "Standard installations are typically completed within 1 to 2 hours. Our professional technician will mount a compact optical networking terminal inside your apartment or building, deploy the direct fiber line, hook up your smart router, and test upload/download packets before leaving to ensure perfect performance."
  },
  {
    id: "faq-item-4",
    question: "Do I have the option to upgrade or downgrade my packages at any time?",
    answer: "Yes. Red Green Online operates on a fully flexible subscription model. You can modify your speed levels directly in your user portal or with a quick call to our staff. Upgrades take place instantaneously on the same day without any penalty fees or additional administrative costs."
  },
  {
    id: "faq-item-5",
    question: "Is a static IP address available for residential hosting or home-lab systems?",
    answer: "Yes. Residential clients can request a managed static IPv4 address for a small nominal fee. For our business and enterprise-grade packages, static IP addresses come pre-bundled inside the monthly cost of operations."
  }
];

export interface TechNewsItem {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  icon: string;
  tags: string[];
}

export const TECH_NEWS_DATA: TechNewsItem[] = [
  {
    id: "news-1",
    category: "Internet Tips",
    title: "How to Maximize Your Home Wi-Fi: Crucial Router Placement Rules",
    excerpt: "Placing your router in the wrong spot can drop your local connection quality by 50%. Learn the simple rules of optimal placement to clear deadzones.",
    content: "When setting up your home network, the material of your walls and the physical placement of your router play massive roles. Glass, concrete, and metal reflect and absorb signals. For maximum range, always place your router in a central, elevated location away from corners and microwave appliances. Switching to a 5 GHz band will also avoid heavy noise interference from neighboring apartments.",
    date: "July 08, 2026",
    readTime: "4 min read",
    icon: "fa-solid fa-wifi",
    tags: ["Wi-Fi", "Home Network", "Router Tips"]
  },
  {
    id: "news-2",
    category: "ISP Updates",
    title: "Demystifying BDIX: Why Local Traffic is Bufferless and Fast",
    excerpt: "Ever wondered why some websites and services load instantly? Explore Bangladesh Internet Exchange (BDIX) and how it optimizes routing.",
    content: "BDIX (Bangladesh Internet Exchange) allows local ISPs to route local IP traffic directly through local servers rather than sending data packets back and forth through international undersea cables. This reduces latency from 150ms to less than 5ms! RED GREEN ONLINE links directly with high-speed BDIX routing trunks so your local video streams, local downloads, and national server gaming are fully bufferless and instantaneous.",
    date: "July 04, 2026",
    readTime: "5 min read",
    icon: "fa-solid fa-server",
    tags: ["BDIX", "Tech Guide", "Low Latency"]
  },
  {
    id: "news-3",
    category: "Network Alerts",
    title: "Upcoming Scheduled Maintenance: Splicing Upgrades in Dhaka North",
    excerpt: "To prepare for our Gigabit residential expansion, we are carrying out localized optical fiber maintenance. Check the schedule to see if your area is affected.",
    content: "To continually improve network resilience, our engineers will be performing routine core optical splicing and link migration in Dhanmondi and Mirpur. The maintenance window is scheduled for July 12, 2026, between 02:00 AM and 05:00 AM BST to minimize disruptions. Downtime is expected to be under 15 minutes, but will unlock up to 30% more backhaul headroom for peak hours.",
    date: "June 28, 2026",
    readTime: "3 min read",
    icon: "fa-solid fa-wrench",
    tags: ["Maintenance", "Dhaka North", "Upgrades"]
  },
  {
    id: "news-4",
    category: "Symmetric Fiber",
    title: "The Symmetrical Advantage: Why Upload Speed Matters Just as Much",
    excerpt: "Most DSL and cable providers bottleneck your upload speeds. Here is why true symmetric optical fiber changes the game for modern users.",
    content: "Traditional copper connections offer fast downloads but crawl when it comes to uploads. With remote meetings (Zoom, Teams), large cloud back-ups, heavy video renders, and online interactive gaming, upload limits create heavy bottlenecks. Pure FTTH symmetrical fiber provides identical upload and download speeds, keeping your connection stable even when everyone in the household is active.",
    date: "June 20, 2026",
    readTime: "5 min read",
    icon: "fa-solid fa-cloud-arrow-up",
    tags: ["FTTH", "Symmetric Speed", "Remote Work"]
  }
];

