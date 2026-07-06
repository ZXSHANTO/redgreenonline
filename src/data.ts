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
    id: "package-res-basic",
    name: "Home Starter",
    target: "Perfect for smart apartments, streaming, and browsing",
    speedNumber: "50",
    speedUnit: "Mbps",
    priceValue: "29",
    priceDuration: "/ month",
    features: [
      { text: "Symmetric Upload/Download", enabled: true },
      { text: "Unlimited Data - No Throttling", enabled: true },
      { text: "Standard Dual-Band Wi-Fi Router", enabled: true },
      { text: "Standard Installation", enabled: true },
      { text: "Dedicated IP Address", enabled: false },
      { text: "4-Hour On-Site SLA Support", enabled: false }
    ]
  },
  {
    id: "package-res-premium",
    name: "Family Premium",
    target: "Designed for modern smart-homes, 4K streaming, & multiple gamers",
    speedNumber: "200",
    speedUnit: "Mbps",
    priceValue: "49",
    priceDuration: "/ month",
    isPopular: true,
    ribbonText: "Best Value",
    features: [
      { text: "Symmetric Upload/Download", enabled: true },
      { text: "Unlimited Data - No Throttling", enabled: true },
      { text: "Next-Gen Wi-Fi 6 Smart Router", enabled: true },
      { text: "Free High-Priority Installation", enabled: true },
      { text: "Smart Firewall Gateway Security", enabled: true },
      { text: "4-Hour On-Site SLA Support", enabled: false }
    ]
  },
  {
    id: "package-res-gigabit",
    name: "Gigabit Extreme",
    target: "Ultimate speeds for professional streamers and content creators",
    speedNumber: "1",
    speedUnit: "Gbps",
    priceValue: "79",
    priceDuration: "/ month",
    features: [
      { text: "Symmetric Upload/Download", enabled: true },
      { text: "Unlimited Data - No Throttling", enabled: true },
      { text: "Dual Wi-Fi 6E Mesh Router System", enabled: true },
      { text: "Free Professional White-Glove Setup", enabled: true },
      { text: "Premium Tech Helpdesk Routing", enabled: true },
      { text: "1 Static IP Option Included", enabled: true }
    ]
  }
];

export const BUSINESS_PACKAGES: SpeedPackage[] = [
  {
    id: "package-bus-starter",
    name: "SOHO Office",
    target: "Ideal for small office teams, cloud systems, and POS operations",
    speedNumber: "150",
    speedUnit: "Mbps",
    priceValue: "99",
    priceDuration: "/ month",
    features: [
      { text: "Fully Symmetric Fiber Line", enabled: true },
      { text: "99.9% Uptime Commitment SLA", enabled: true },
      { text: "Professional High-Resilience Modem", enabled: true },
      { text: "1 Managed Static IPv4 Address", enabled: true },
      { text: "Free Business-Hour Installation", enabled: true },
      { text: "Dedicated Router Upgrade", enabled: false }
    ]
  },
  {
    id: "package-bus-premium",
    name: "Corporate Dedicated",
    target: "Complete commercial fiber line with active dual-path redundancy",
    speedNumber: "500",
    speedUnit: "Mbps",
    priceValue: "249",
    priceDuration: "/ month",
    isPopular: true,
    ribbonText: "Corporate Choice",
    features: [
      { text: "Dedicated Fiber Core Ring", enabled: true },
      { text: "99.95% Network Availability SLA", enabled: true },
      { text: "4 Managed Static IPv4 Addresses", enabled: true },
      { text: "Business-Grade Core Router & Access Points", enabled: true },
      { text: "Dedicated Corporate Route Engineer", enabled: true },
      { text: "4-Hour Response On-Site SLA Guarantee", enabled: true }
    ]
  },
  {
    id: "package-bus-enterprise",
    name: "Enterprise Custom",
    target: "Bespoke speeds, custom routing protocols, dark fiber networks",
    speedNumber: "10+",
    speedUnit: "Gbps",
    priceValue: "Contact Us",
    priceDuration: "for custom quote",
    features: [
      { text: "Fully Redundant Fiber Backbone Direct", enabled: true },
      { text: "99.99% Network Availability Guarantee", enabled: true },
      { text: "Custom Blocks of Static IPs (CIDR Blocks)", enabled: true },
      { text: "BGP Routing & Custom ASN Announcements", enabled: true },
      { text: "Direct Cloud Connect (AWS, Azure, GCP)", enabled: true },
      { text: "Dedicated SLA On-Site Crew Available 24/7", enabled: true }
    ]
  }
];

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
