export const site = {
  name: "SkyBell",
  legalName: "SKYBELL (PVT) LTD",
  tagline: "Empowering Digital Infrastructure",
  phone: "+94 71 121 1217",
  phoneHref: "tel:+94711211217",
  whatsapp: "https://wa.me/94711211217",
  whatsappNumber: "94711211217",
  email: "info@skybell.lk",
  address: "Skybell Pvt Ltd, No 70. 12.B, YMBA Building, Colombo 08, Sri Lanka",
  hours: "Mon – Sat: 9:00 AM – 6:00 PM",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export const stats = [
  { value: 6, suffix: "", label: "Provinces Served" },
  { value: 15, suffix: "+", label: "Global Brand Partners" },
  { value: 60, suffix: "+", label: "Expert Solutions" },
  { value: 24, suffix: "/7", label: "Technical Support" },
];

export const whyChooseUs = [
  {
    icon: "Handshake",
    title: "Trustworthy",
    desc: "Reliable and trusted by clients across Sri Lanka for consistent, high-quality service delivery.",
  },
  {
    icon: "MapPin",
    title: "Local-Owned",
    desc: "Proudly Sri Lankan-owned, bringing personalised service and a real understanding of our clients.",
  },
  {
    icon: "SlidersHorizontal",
    title: "Customised Solutions",
    desc: "Every deployment is tailored to your specific needs, scale and budget — never one-size-fits-all.",
  },
  {
    icon: "Award",
    title: "Professional Standards",
    desc: "Standards-based design, implementation and support, delivered with integrity end-to-end.",
  },
];

export const homeServices = [
  {
    icon: "NetworkIcon",
    title: "Networking Solutions",
    desc: "Secure, scalable LAN/WAN, WiFi and enterprise connectivity tailored to your business.",
    tone: "blue",
  },
  {
    icon: "Video",
    title: "CCTV & Security",
    desc: "Advanced surveillance, access control and smart security systems for total peace of mind.",
    tone: "red",
  },
  {
    icon: "PhoneCall",
    title: "PABX & Telecom",
    desc: "Reliable telecommunication and PABX systems built for seamless business communication.",
    tone: "green",
  },
  {
    icon: "HomeIcon",
    title: "Smart Automation",
    desc: "Smart home and building automation for enhanced convenience, security and control.",
    tone: "orange",
  },
  {
    icon: "Code2",
    title: "Custom Software & Apps",
    desc: "Bespoke software, SaaS products and mobile apps built around your business.",
    tone: "purple",
  },
  {
    icon: "BrainCircuit",
    title: "AI & Automation",
    desc: "AI chatbots, voice, document AI and workflow automation that save real time.",
    tone: "teal",
  },
];

export type ServiceCategory = {
  icon: string;
  title: string;
  desc: string;
  image?: string;
  items: { icon: string; title: string; desc: string }[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    icon: "Wifi",
    title: "Networking & Connectivity",
    desc: "Secure, scalable connectivity for every environment.",
    image: "/images/services/networking.webp",
    items: [
      { icon: "NetworkIcon", title: "Network Infrastructure", desc: "LAN/WAN design and deployment with switches, routers and firewalls built for growth." },
      { icon: "Wifi", title: "WiFi & Wireless Solutions", desc: "Indoor and outdoor wireless deployments with access points and controllers for seamless coverage." },
      { icon: "Hotel", title: "Hotel WiFi Solutions", desc: "Reliable, high-speed and secure guest & internal connectivity for hospitality properties." },
      { icon: "Cable", title: "Structured Cabling", desc: "Fiber, Cat6 and Cat7 cabling infrastructure engineered for long-term performance." },
    ],
  },
  {
    icon: "ShieldHalf",
    title: "Security & Surveillance",
    desc: "Protecting your people, property and assets.",
    image: "/images/services/security.webp",
    items: [
      { icon: "Video", title: "CCTV & Surveillance", desc: "IP & AHD camera systems for round-the-clock monitoring and recorded evidence." },
      { icon: "Fingerprint", title: "Access Control Systems", desc: "Secure entry management for offices, residences and commercial facilities." },
      { icon: "HomeIcon", title: "Smart Home & Smart Security", desc: "Integrated automation and security for enhanced convenience and peace of mind." },
      { icon: "Lock", title: "Firewall / VPN / Gateway", desc: "Robust network security and remote access solutions to protect your business." },
    ],
  },
  {
    icon: "PhoneCall",
    title: "Communication Systems",
    desc: "Keeping your teams and guests connected.",
    image: "/images/services/communication.webp",
    items: [
      { icon: "PhoneCall", title: "PABX Systems", desc: "Private Automatic Branch Exchange systems for efficient internal & external calling." },
      { icon: "SignalHigh", title: "Telecommunication", desc: "Reliable, high-performance telecom solutions tailored to your connectivity needs." },
      { icon: "Megaphone", title: "Public Address (PA) Systems", desc: "Clear, reliable audio announcement systems for commercial and public spaces." },
      { icon: "Video", title: "Video Conferencing & AV", desc: "Video conferencing, AV control and collaboration tools for modern meeting spaces." },
    ],
  },
  {
    icon: "Cloud",
    title: "Cloud, IT & Digital Solutions",
    desc: "Modern digital tools to run your business smarter.",
    image: "/images/services/cloud.webp",
    items: [
      { icon: "Server", title: "Servers & Storage", desc: "Reliable server and storage infrastructure sized to your business needs." },
      { icon: "ShieldCheck", title: "Endpoint Security", desc: "Protecting your devices and data from evolving digital threats." },
      { icon: "CloudUpload", title: "Cloud Platforms", desc: "Microsoft Azure, Microsoft 365 and Google Workspace setup, migration and support." },
      { icon: "Bot", title: "AI Productivity Tools", desc: "Copilot and Gemini integration to boost team productivity and efficiency." },
      { icon: "Globe", title: "Web Apps & E-commerce", desc: "Custom web applications and e-commerce platforms to grow your business online." },
      { icon: "MonitorPlay", title: "Digital Signage & Displays", desc: "Interactive displays and digital signage for engaging customer experiences." },
    ],
  },
  {
    icon: "Code2",
    title: "Software & Product Development",
    desc: "Custom-built software to run and grow your business.",
    image: "/images/services/software.jpg",
    items: [
      { icon: "Code2", title: "Custom Software Development", desc: "Bespoke software built around your exact business processes and goals." },
      { icon: "PackageSearch", title: "SaaS Product Development", desc: "End-to-end design and development of scalable SaaS products, from MVP to launch." },
      { icon: "Smartphone", title: "Mobile App Development", desc: "Native and cross-platform mobile apps for iOS and Android." },
      { icon: "Lightbulb", title: "IT Consulting", desc: "Strategic technology guidance to help you plan, budget and scale with confidence." },
      { icon: "Landmark", title: "Fintech Solutions", desc: "Secure, compliant software for payments, banking and financial services." },
    ],
  },
  {
    icon: "BrainCircuit",
    title: "AI & Automation Solutions",
    desc: "Practical AI that saves your team real time.",
    image: "/images/services/ai.jpg",
    items: [
      { icon: "Mic", title: "AI Voice Solutions", desc: "Voice assistants and IVR systems that understand and respond naturally." },
      { icon: "ScanText", title: "Document AI", desc: "Automated extraction and processing of data from documents and forms." },
      { icon: "Languages", title: "Language AI Solutions", desc: "Translation, transcription and multilingual AI tailored to your audience." },
      { icon: "BotMessageSquare", title: "AI Chatbots & Virtual Assistants", desc: "Always-on chatbots that handle support, sales and bookings for your business." },
      { icon: "Zap", title: "Workflow Automation Tools", desc: "Automate repetitive tasks and connect your tools to save hours every week." },
    ],
  },
  {
    icon: "SunMedium",
    title: "Power & Specialised Solutions",
    desc: "Practical solutions for real-world business needs.",
    image: "/images/services/solar.jpg",
    items: [
      { icon: "SunMedium", title: "Solar System Solutions", desc: "Sustainable, efficient and cost-effective solar energy solutions." },
      { icon: "BatteryFull", title: "Online UPS Repair", desc: "Quick diagnostics and reliable repairs to keep your power supply uninterrupted." },
      { icon: "Laptop", title: "Computer & Laptop Repairs", desc: "Expert repair services to get your devices back in top shape, quickly." },
      { icon: "Truck", title: "GPS Tracking & Fleet Management", desc: "Real-time monitoring for improved efficiency and fleet security." },
      { icon: "Sprout", title: "Agricultural Solutions", desc: "Technology-driven solutions to improve farming efficiency and productivity." },
    ],
  },
];

export type Project = {
  client: string;
  location: string;
  scope: string;
  tag: string;
  sector: "Hospitality" | "Logistics" | "Commercial" | "Residential";
  icon: string;
};

export const sectorImages: Record<Project["sector"], string> = {
  Hospitality: "/images/projects/hospitality.webp",
  Logistics: "/images/projects/logistics.webp",
  Commercial: "/images/projects/commercial.webp",
  Residential: "/images/projects/residential.webp",
};

export const projects: Project[] = [
  { client: "Nature First, Ella", location: "Ella", scope: "PABX, CCTV, WiFi & total network infrastructure.", tag: "Integrated Infrastructure", sector: "Hospitality", icon: "Hotel" },
  { client: "Benchmark Logistics", location: "Orion City", scope: "Enterprise WiFi deployment across the facility.", tag: "WiFi Solution", sector: "Logistics", icon: "Warehouse" },
  { client: "Mireka City", location: "Havelock City", scope: "Fiber infrastructure deployment.", tag: "Structured Cabling / Fiber", sector: "Residential", icon: "Building2" },
  { client: "Kings Hotel", location: "Colombo", scope: "Guest & internal WiFi deployment.", tag: "WiFi Solution", sector: "Hospitality", icon: "Hotel" },
  { client: "Red Line Shipping", location: "Colombo", scope: "Office WiFi infrastructure.", tag: "WiFi Solution", sector: "Commercial", icon: "Building" },
  { client: "Jasmin Media", location: "Colombo", scope: "Wireless network deployment.", tag: "WiFi Solution", sector: "Commercial", icon: "Clapperboard" },
  { client: "Hotel Galadari", location: "Colombo", scope: "Temporary WiFi solution for events.", tag: "Temporary WiFi", sector: "Hospitality", icon: "PartyPopper" },
  { client: "The Yard By Epic", location: "Matara", scope: "WiFi & network infrastructure.", tag: "Integrated Network", sector: "Hospitality", icon: "Coffee" },
];

export const brandGroups = [
  { label: "Networking", brands: ["Grandstream", "Ruijie", "UniFi", "WiTEK", "CUDY"] },
  { label: "Security", brands: ["Hikvision", "Dahua", "ZKTeco"] },
  { label: "Communication", brands: ["Panasonic", "Grandstream", "Exceltel"] },
  { label: "Cabling", brands: ["Schneider", "Dintek", "Draka", "Excell"] },
];

export const allBrands = Array.from(new Set(brandGroups.flatMap((g) => g.brands)));

export const provinces = [
  "Western Province",
  "Central Province",
  "Sabaragamuwa Province",
  "Southern Province",
  "North Western Province",
];

export const processSteps = [
  { num: 1, title: "Design", desc: "We assess your requirements and design a solution that fits your goals, space and budget." },
  { num: 2, title: "Implementation", desc: "Our technical team handles on-site installation, configuration and commissioning." },
  { num: 3, title: "Support", desc: "24/7 technical support, remote troubleshooting and preventive maintenance." },
];

export const capabilities = [
  {
    icon: "UserCog",
    title: "Technical Team",
    desc: "Solution engineers experienced in ELV, WiFi, infrastructure, software and AI solutions, plus technical officers skilled in fiber splicing, structured cabling, WiFi, PABX and CCTV (IP & AHD) installation and commissioning.",
  },
  {
    icon: "Workflow",
    title: "Deployment Capability",
    desc: "On-site installation and configuration, structured project execution, and the ability to manage multiple deployments simultaneously.",
  },
  {
    icon: "Headset",
    title: "Support & Maintenance",
    desc: "24/7 technical support, remote troubleshooting, on-site service, and preventive maintenance to keep your systems running.",
  },
];

export const faqs = [
  {
    q: "Which areas of Sri Lanka do you serve?",
    a: "We actively operate across the Western, Central, Sabaragamuwa, Southern and North Western provinces, serving SME, commercial, hospitality and residential clients.",
  },
  {
    q: "Do you provide 24/7 support after installation?",
    a: "Yes. We offer 24/7 technical support, remote troubleshooting, on-site service and preventive maintenance for all deployed systems.",
  },
  {
    q: "Can you handle projects for small or micro businesses?",
    a: "Absolutely — our solutions are designed to be scalable, so whether you're a micro business or a larger enterprise, we tailor the solution and budget to fit.",
  },
  {
    q: "How quickly can I get a quotation?",
    a: "Message us on WhatsApp or fill in the form above — our team typically responds with an estimate within one business day.",
  },
];

export const valueProps = [
  { icon: "Cpu", title: "Advanced Technology", desc: "Cutting-edge technology that enhances efficiency, reliability and performance." },
  { icon: "Timer", title: "Timely & Reliable", desc: "Prompt, dependable service that meets deadlines and exceeds expectations." },
  { icon: "Medal", title: "Expertise & Experience", desc: "Extensive industry knowledge and hands-on experience across every solution." },
  { icon: "MessagesSquare", title: "Customer-Centric", desc: "Personalised support built around understanding your unique requirements." },
  { icon: "Coins", title: "Cost-Effective", desc: "High-quality results at competitive prices — excellent value, every time." },
  { icon: "PuzzleIcon", title: "Tailored Solutions", desc: "Customised services designed to fit your specific needs and goals." },
];
