// ============================================================================
// PORTFOLIO DATA - Single Source of Truth
// All content for the portfolio lives here. Components import from this file.
// ============================================================================

export const skillsContent = {
  intro: "I've spent over a decade building expertise across operations, marketing, creative, and technical domains. This breadth lets me connect dots others miss—and pick the right tool for the job, not just the one I know best.",
  categories: [
    {
      name: "Digital Marketing & Social Media",
      icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
      iconBg: "bg-blue-500/10",
      skills: [
        { name: "SEO / Social Media Management", level: 90, color: "#1877F2", icon: "<path d='M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5' stroke='currentColor' strokeWidth='2'/>" },
        { name: "Meta Ads Manager", level: 85, color: "#1877F2", icon: "<path d='M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' stroke='currentColor' strokeWidth='2'/>" },
        { name: "Google Ads", level: 85, color: "#4285F4", icon: "<path d='M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' stroke='currentColor' strokeWidth='2'/>" },
        { name: "Google Analytics (GA4)", level: 85, color: "#F55D0A", icon: "<path d='M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' stroke='currentColor' strokeWidth='2'/>" },
        { name: "Email & Phone Support", level: 90, color: "#34A853", icon: "<path d='M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' stroke='currentColor' strokeWidth='2'/>" },
      ],
    },
    {
      name: "Project & Property Management",
      icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
      iconBg: "bg-accent/10",
      skills: [
        { name: "Project Management", level: 90, color: "#F55D0A", icon: "<path d='M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' stroke='currentColor' strokeWidth='2'/>" },
        { name: "Property Management", level: 85, color: "#F55D0A", icon: "<path d='M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2zM9 22V12h6v10' stroke='currentColor' strokeWidth='2'/>" },
        { name: "Asana / ClickUp / Notion", level: 90, color: "#F55D0A", icon: "<rect x='3' y='3' width='7' height='7' rx='1' stroke='currentColor' strokeWidth='2'/><rect x='14' y='3' width='7' height='7' rx='1' stroke='currentColor' strokeWidth='2'/><rect x='3' y='14' width='7' height='7' rx='1' stroke='currentColor' strokeWidth='2'/><rect x='14' y='14' width='7' height='7' rx='1' stroke='currentColor' strokeWidth='2'/>" },
      ],
    },
    {
      name: "Customer Service & Technical Support",
      icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
      iconBg: "bg-green-500/10",
      skills: [
        { name: "Customer Service", level: 90, color: "#34A853", icon: "<path d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' stroke='currentColor' strokeWidth='2'/>" },
        { name: "Technical Support", level: 85, color: "#10A37F", icon: "<path d='M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4' stroke='currentColor' strokeWidth='2'/>" },
        { name: "Fraud Investigation", level: 80, color: "#F55D0A", icon: "<path d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' stroke='currentColor' strokeWidth='2'/>" },
      ],
    },
    {
      name: "Medical & Clinical Administration",
      icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
      iconBg: "bg-purple-500/10",
      skills: [
        { name: "Medical Administration", level: 85, color: "#8B5CF6", icon: "<path d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' stroke='currentColor' strokeWidth='2'/>" },
        { name: "Insurance Billing", level: 80, color: "#8B5CF6", icon: "<path d='M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5' stroke='currentColor' strokeWidth='2'/>" },
        { name: "Patient Onboarding", level: 85, color: "#8B5CF6", icon: "<path d='M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z' stroke='currentColor' strokeWidth='2'/>" },
      ],
    },
    {
      name: "Creative Production",
      icon: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17a4 4 0 01-4-4v-4",
      iconBg: "bg-pink-500/10",
      skills: [
        { name: "Graphic Design (Canva, Photoshop)", level: 85, color: "#F55D0A", icon: "<path d='M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17a4 4 0 01-4-4v-4' stroke='currentColor' strokeWidth='2'/>" },
        { name: "Video Editing (DaVinci Resolve, CapCut, Premiere)", level: 85, color: "#F55D0A", icon: "<path d='M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17a4 4 0 01-4-4v-4' stroke='currentColor' strokeWidth='2'/>" },
        { name: "WordPress Management", level: 80, color: "#8B5CF6", icon: "<rect x='3' y='3' width='18' height='18' rx='2' stroke='currentColor' strokeWidth='2'/><path d='M9 9h6M9 12h6M9 15h4' stroke='currentColor' strokeWidth='2' strokeLinecap='round'/>" },
      ],
    },
    {
      name: "Logistics & Freight Coordination",
      icon: "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z",
      iconBg: "bg-amber-500/10",
      skills: [
        { name: "Freight & Logistics Coordination", level: 90, color: "#F59E0B", icon: "<path d='M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z' stroke='currentColor' strokeWidth='2'/>" },
        { name: "Route Optimization", level: 85, color: "#F59E0B", icon: "<path d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' stroke='currentColor' strokeWidth='2'/>" },
        { name: "Shipment Documentation", level: 85, color: "#F59E0B", icon: "<path d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' stroke='currentColor' strokeWidth='2'/>" },
      ],
    },
    {
      name: "CRM, Automation & Tools",
      icon: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z",
      iconBg: "bg-cyan-500/10",
      skills: [
        { name: "GoHighLevel", level: 90, color: "#2A3BD7", icon: "<path d='M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z' stroke='currentColor' strokeWidth='2'/>" },
        { name: "HubSpot", level: 85, color: "#FF6B35", icon: "<path d='M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z' stroke='currentColor' strokeWidth='2'/>" },
        { name: "Airtable", level: 90, color: "#F55D0A", icon: "<path d='M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z' stroke='currentColor' strokeWidth='2'/>" },
        { name: "Zapier", level: 90, color: "#FF4A00", icon: "<rect x='4' y='4' width='16' height='16' rx='2' stroke='currentColor' strokeWidth='2'/><path d='M12 4v16M4 12h16' stroke='currentColor' strokeWidth='2' strokeLinecap='round'/>" },
        { name: "Slack / Zoom / Loom", level: 90, color: "#4A154B", icon: "<path d='M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10s10-4.477 10-10c0-5.523-4.477-10-10-10zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z' stroke='currentColor' strokeWidth='2'/>" },
        { name: "Google Workspace / Microsoft Office", level: 90, color: "#4285F4", icon: "<path d='M4 4h16v16H4zM12 4v16M4 12h16' stroke='currentColor' strokeWidth='2'/>" },
      ],
    },
  ],
  proficiencyLevels: [
    { label: "Expert", percent: 90, description: "Deep mastery, can teach others, solve novel problems", color: "bg-accent" },
    { label: "Advanced", percent: 75, description: "Strong practical experience, handle complex projects independently", color: "bg-green-500" },
    { label: "Proficient", percent: 60, description: "Solid working knowledge, productive with minimal guidance", color: "bg-blue-500" },
    { label: "Familiar", percent: 40, description: "Basic understanding, can contribute with support", color: "bg-amber-500" },
  ],
  certifications: [] as Array<{
    name: string;
    issuer: string;
    year: string;
    credentialId?: string;
    url?: string;
  }>,
};

export const personalInfo = {
  name: "Renante 'Rey' Pulgo Jr.",
  title: "General Virtual Assistant | Social Media Manager",
  tagline: "Accomplished and results-driven professional with a diverse background as a Team Leader, Property and Project Manager, Clinical Business Assistant, and Social Media Manager. Over a decade of experience in logistics, project coordination, customer service, and operations, along with proven expertise in social media management and content creation.",
  email: "reypulgoworkhard@gmail.com",
  phone: "09603266366",
  location: "190 I-B Sun Valley, V. Rama Ave, Calamba, Cebu City, PH, 6000",
  profileImage: "/images/profile/475770253_29059390653648133_4420107730726720238_n.webp",
  resumePath: "/Renante_Pulgo_Jr_Resume.pdf",
  calendlyUrl: "https://calendly.com/reypulgo",
  availability: "Open to freelance, contract, and full-time opportunities",
  yearsExperience: 10,
  projectsCompleted: 150,
  clientsServed: 50,
  currentRole: "Logistics Coordinator at TForce Freight",
};

export const heroContent = {
  greeting: "Hi, I'm Rey",
  headline: "Operations & Digital Marketing Professional",
  subheadline: "I help businesses scale through streamlined operations, strategic digital marketing, and efficient project coordination. 10+ years of hands-on experience across logistics, healthcare, and e-commerce.",
  highlights: [
    { label: "Years Experience", value: "10+" },
    { label: "Projects Delivered", value: "150+" },
    { label: "Clients Served", value: "50+" },
    { label: "Countries Worked", value: "15+" },
  ],
  ctaPrimary: {
    text: "Start a Project",
    href: "#contact",
  },
  ctaSecondary: {
    text: "View Resume",
    href: "/Renante_Pulgo_Jr_Resume.pdf",
  },
  scrollIndicator: "Explore my work",
};

export const aboutContent = {
  intro: "With over a decade of experience spanning operations management, digital marketing, creative production, and technical support, I've helped businesses—from growing startups to established enterprises—build reliable systems that drive performance.",
  story: [
    "My journey began in customer service and operations, where I learned that behind every successful business is a well-oiled machine of processes, people, and technology. I've worn many hats: Logistics Coordinator, Clinical Business Assistant, Project Manager, and Digital Marketing Lead.",
    "Throughout my career, I've consistently bridged the gap between strategy and execution. Whether it's managing maintenance projects for global brands, handling medical administration, or executing social media strategies, my focus is always on delivering tangible results.",
    "Today, I partner with businesses to operationalize their vision—turning goals into systematic, repeatable, and efficient realities.",
  ],
  philosophy: [
    {
      title: "Systems Over Hustle",
      description: "Sustainable growth comes from repeatable systems, not heroics. I build processes that work reliably.",
    },
    {
      title: "Actionable Insights",
      description: "I focus on data that drives decisions. Every recommendation is backed by practical, measurable results.",
    },
    {
      title: "Efficient Workflows",
      description: "Technology should simplify, not complicate. I design workflows that save time and reduce errors.",
    },
    {
      title: "Radical Transparency",
      description: "Clear communication, honest timelines, and visible progress. No black boxes, no surprises.",
    },
  ],
  valueProps: [
    {
      title: "Operations & Project Management",
      description: "Strategic coordination and leadership for business operations. I build and optimize your operational infrastructure.",
      icon: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
      iconBg: "bg-accent/10",
    },
    {
      title: "Digital Marketing Strategy",
      description: "End-to-end campaigns across paid and social channels. From content creation to performance optimization.",
      icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
      iconBg: "bg-blue-500/10",
    },
    {
      title: "CRM & Automation",
      description: "Implementation of tools like GoHighLevel, HubSpot, and Zapier to streamline your lead management and support.",
      icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.734-.988-2.386l-.548-.547z",
      iconBg: "bg-green-500/10",
    },
    {
      title: "Creative Production",
      description: "Video editing, graphic design, and content creation that captures attention and converts viewers.",
      icon: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17a4 4 0 01-4-4v-4",
      iconBg: "bg-purple-500/10",
    },
    {
      title: "Logistics & Supply Chain",
      description: "Expert freight coordination, route optimization, and shipment tracking for efficient transport operations.",
      icon: "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z",
      iconBg: "bg-amber-500/10",
    },
    {
      title: "Customer Support Ops",
      description: "Managing multi-channel support teams and technical troubleshooting with a focus on SLA and satisfaction.",
      icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
      iconBg: "bg-pink-500/10",
    },
  ],
  personalDetails: [
    { label: "Based In", value: "Philippines" },
    { label: "Timezone", value: "PHT (GMT+8)" },
    { label: "Languages", value: "English, Tagalog" },
    { label: "Availability", value: "Mon–Fri, 9AM–6PM PHT" },
    { label: "Preferred Work", value: "Remote / Hybrid" },
    { label: "Current Focus", value: "Operations & Digital Marketing" },
  ],
  drivingForce: "I believe every business deserves to run like a well-designed system—where the founder can focus on vision, the team executes with clarity, and technology amplifies human potential instead of adding complexity.",
  drivingTags: [
    "Systems Thinking",
    "Operational Excellence",
    "AI Augmentation",
    "Remote-First Culture",
    "Continuous Improvement",
    "Client Success",
  ],
};

export const experienceContent = {
  intro: "A diverse background across industries has taught me that the fundamentals of great operations are universal—whether you're running logistics, managing properties, or supporting clinical operations.",
  roles: [
    {
      company: "TForce Freight",
      title: "Logistics Coordinator",
      location: "Remote",
      type: "Full-time",
      current: true,
      startDate: "2021-03",
      endDate: null,
      duration: "March 2021 - Present",
      description: "Coordinate daily freight shipments ensuring timely pickups and deliveries. Communicate with drivers, dispatch, and customers to maintain efficient routing and operations. Handle delivery exceptions, scheduling issues, and support customer inquiries. Maintain shipment documentation and ensure compliance with company and federal logistics protocols. Collaborate with warehouse and operations teams to resolve inventory discrepancies and streamline workflow.",
      achievements: [
        "Coordinate daily freight shipments ensuring timely pickups and deliveries",
        "Communicate with drivers, dispatch, and customers to maintain efficient routing and operations",
        "Handle delivery exceptions, scheduling issues, and support customer inquiries",
        "Maintain shipment documentation and ensure compliance with company and federal logistics protocols",
        "Collaborate with warehouse and operations teams to resolve inventory discrepancies and streamline workflow",
      ],
      technologies: [
        "Logistics Coordination", "Freight Management", "Route Optimization",
        "Customer Service", "Documentation & Compliance", "Warehouse Operations"
      ],
    },
    {
      company: "Coor Wellness",
      title: "Clinical Business Assistant",
      location: "Remote",
      type: "Full-time",
      current: false,
      startDate: "2020-12",
      endDate: "2022-02",
      duration: "December 2020 – February 2022",
      description: "Managed patient onboarding, insurance billing, and recordkeeping. Handled COO-level tasks like SOP creation, team training, and content creation. Oversaw digital marketing: social media, WordPress website, and email campaigns.",
      achievements: [
        "Managed patient onboarding, insurance billing, and recordkeeping",
        "Handled COO-level tasks like SOP creation, team training, and content creation",
        "Oversaw digital marketing: social media, WordPress website, and email campaigns",
      ],
      technologies: [
        "Medical Administration", "Insurance Billing", "SOP Development",
        "Team Training", "Content Creation", "Social Media Management",
        "WordPress", "Email Marketing"
      ],
    },
    {
      company: "KFM 247 Inc.",
      title: "Project Manager",
      location: "Remote (US-based clients)",
      type: "Full-time",
      current: false,
      startDate: "2019-09",
      endDate: "2020-11",
      duration: "September 2019 – November 2020",
      description: "Managed maintenance projects for US-based clients like Victoria's Secret, DSW, and O'Reilly Auto Parts. Created job tickets, quoted estimates, and handled client communication. Oversaw technician dispatch, project planning, and invoicing.",
      achievements: [
        "Managed maintenance projects for US-based clients like Victoria's Secret, DSW, and O'Reilly Auto Parts",
        "Created job tickets, quoted estimates, and handled client communication",
        "Oversaw technician dispatch, project planning, and invoicing",
      ],
      technologies: [
        "Project Management", "Client Communication", "Estimation & Quoting",
        "Technician Dispatch", "Invoicing", "Property Maintenance"
      ],
    },
    {
      company: "Amazon Inc.",
      title: "Customer Service Associate",
      location: "Manila, Philippines",
      type: "Full-time",
      current: false,
      startDate: "2018-08",
      endDate: "2019-07",
      duration: "August 2018 – July 2019",
      description: "Assisted buyers with inquiries and lost item claims. Liaised with couriers and resolved technical issues for Amazon Devices (D2).",
      achievements: [
        "Assisted buyers with inquiries and lost item claims",
        "Liaised with couriers and resolved technical issues for Amazon Devices (D2)",
      ],
      technologies: [
        "Customer Service", "Claims Resolution", "Technical Support",
        "Courier Coordination", "Amazon Devices Support"
      ],
    },
    {
      company: "Centurylink",
      title: "Technical Support Representative",
      location: "Manila, Philippines",
      type: "Full-time",
      current: false,
      startDate: "2015-04",
      endDate: "2018-07",
      duration: "April 2015 – July 2018",
      description: "Provided technical support for internet services and home devices. Troubleshot connectivity issues and guided customers in device setups.",
      achievements: [
        "Provided technical support for internet services and home devices",
        "Troubleshot connectivity issues and guided customers in device setups",
      ],
      technologies: [
        "Technical Support", "Internet Troubleshooting", "Device Configuration",
        "Connectivity Issues", "Customer Guidance"
      ],
    },
    {
      company: "eBay North America",
      title: "CSR / Fraud Specialist",
      location: "Manila, Philippines",
      type: "Full-time",
      current: false,
      startDate: "2013-01",
      endDate: "2015-03",
      duration: "January 2013 – March 2015",
      description: "Investigated fraud and identity theft issues within policy and legal frameworks. Worked in the Buying & Selling Department to support customers with transactions.",
      achievements: [
        "Investigated fraud and identity theft issues within policy and legal frameworks",
        "Worked in the Buying & Selling Department to support customers with transactions",
      ],
      technologies: [
        "Fraud Investigation", "Identity Theft Prevention", "Policy Compliance",
        "Customer Support", "Transaction Support", "Buying & Selling Operations"
      ],
    },
  ],
  stats: [
    { label: "Years Experience", value: "10+" },
    { label: "Roles Held", value: "6" },
    { label: "Industries", value: "Logistics, Healthcare, Property, E-commerce, Telecom, Fraud" },
    { label: "Skills", value: "15+" },
  ],
};

export const educationContent = {
  intro: "Formal education laid the foundation, but real-world experience across industries has been my greatest teacher. I believe in continuous learning—especially in a field that evolves as fast as digital operations.",
  education: [
    {
      degree: "Bachelor of Science in Industrial Technology",
      major: "Major in Electronics",
      institution: "Cebu State College of Science and Technology",
      location: "Cebu City, Philippines",
      startDate: "2004",
      endDate: "2008",
      description: "Focus on electronics technology, industrial systems, and technical operations. Graduated 2008.",
      field: "Electronics Technology & Industrial Systems",
      duration: "4 years",
      honors: [],
      relevantCoursework: [
        "Electronic Circuits & Systems",
        "Industrial Electronics",
        "Microprocessor Systems",
        "Digital Electronics",
        "Instrumentation & Control",
        "Technical Drawing & CAD",
      ],
    },
  ],
  languages: [
    { language: "English", flag: "🇺🇸", proficiency: "Native / Full Professional Proficiency", level: 100 },
    { language: "Tagalog / Filipino", flag: "🇵🇭", proficiency: "Native", level: 100 },
  ],
  currentlyLearning: [
    "Advanced Prompt Engineering for Complex Reasoning",
    "LangChain & LangGraph for Multi-Agent Systems",
    "RAG Implementation with Vector Databases",
    "GoHighLevel Advanced API & Custom Integrations",
    "Advanced Video Editing in DaVinci Resolve",
  ],
  learningPhilosophy: "I learn by building. Every new tool or framework gets tested in a real project within 48 hours. If it doesn't save time or improve output, it goes in the 'nice to know' pile. This keeps my stack lean and effective.",
};

export const projectsContent = {
  intro: "A selection of recent work spanning operations design, AI automation, digital marketing, and creative production. Each project represents a real business challenge solved with systematic thinking.",
  categories: [
    { id: "all", label: "All Projects" },
    { id: "ai-automation", label: "AI Automation" },
    { id: "operations", label: "Operations Design" },
    { id: "marketing", label: "Digital Marketing" },
    { id: "creative", label: "Creative Production" },
    { id: "crm", label: "CRM & MarTech" },
  ],
  projects: [
    {
      id: "ai-content-pipeline",
      title: "AI Content Production Pipeline",
      category: "ai-automation",
      description: "End-to-end automated content system for a info-product business. From topic research to multi-platform publishing.",
      image: "/projects/ai-content-pipeline.png",
      results: [
        "90% reduction in content production time",
        "3x content output with same team",
        "Consistent brand voice across platforms",
      ],
      technologies: ["GoHighLevel", "Airtable", "Notion", "Zapier", "Canva", "CapCut"],
      link: "#",
      featured: true,
    },
    {
      id: "operations-framework",
      title: "Operations & Property Maintenance OS",
      category: "operations",
      description: "Comprehensive operational framework including SOPs, job ticket tracking, technician dispatch, and client management.",
      image: "/projects/operations-framework.png",
      results: [
        "Managed maintenance projects for major US retail clients",
        "Standardized job ticket creation and quote estimation",
        "Unified dispatch and invoicing tracking",
      ],
      technologies: ["Asana", "ClickUp", "Notion", "Google Workspace", "Slack"],
      link: "#",
      featured: true,
    },
    {
      id: "ghl-migration",
      title: "GoHighLevel CRM & Funnel Setup",
      category: "crm",
      description: "Setup and automation in GoHighLevel for lead nurture and client management. Custom funnels, pipelines, and automated sequences.",
      image: "/projects/ghl-migration.png",
      results: [
        "Consolidated communication and lead routing into 1 platform",
        "Automated lead nurture sequences and appointment bookings",
        "Streamlined client onboarding workflow",
      ],
      technologies: ["GoHighLevel", "Zapier", "Calendly", "Stripe", "Email/SMS"],
      link: "#",
      featured: true,
    },
    {
      id: "clinical-admin-support",
      title: "Clinical Administration & Digital Operations",
      category: "operations",
      description: "End-to-end administration for clinical practice including patient intake, insurance billing coordination, and social media campaigns.",
      image: "/projects/clinical-admin-support.png",
      results: [
        "Streamlined patient onboarding & recordkeeping",
        "Handled insurance billing and administrative SOPs",
        "Managed active social media presence & email campaigns",
      ],
      technologies: ["WordPress", "EHR Systems", "Google Workspace", "Email Marketing", "Canva"],
      link: "#",
      featured: false,
    },
    {
      id: "video-content-system",
      title: "Short-Form Video Production System",
      category: "creative",
      description: "Production system for short-form content (Reels/TikTok/Shorts). Templates, batching workflow, and distribution.",
      image: "/projects/video-content-system.png",
      results: [
        "Grew organic Facebook page to 17,000+ followers in 3 months",
        "Monetized short and long-form video content",
        "Efficient editing and publishing workflows",
      ],
      technologies: ["CapCut", "DaVinci Resolve", "Adobe Premiere", "Canva", "Photoshop"],
      link: "#",
      featured: false,
    },
    {
      id: "digital-marketing-campaigns",
      title: "Social Media & Digital Marketing Campaigns",
      category: "marketing",
      description: "Multi-channel digital marketing campaigns across Facebook, Google, and email. Creative strategy, landing content, and customer engagement.",
      image: "/projects/digital-marketing-campaigns.png",
      results: [
        "Consistent brand growth across social channels",
        "High engagement rates on short-form video & graphics",
        "Optimized customer touchpoints & retention",
      ],
      technologies: ["Meta Ads", "Google Ads", "GA4", "WordPress", "Canva", "Photoshop"],
      link: "#",
      featured: false,
    },
  ],
};

export const servicesContent = {
  intro: "I offer focused, high-impact engagements designed to move the needle. No vague retainers—clear scope, measurable outcomes, and knowledge transfer built in.",
  services: [
    {
      id: "digital-marketing",
      title: "Digital Marketing & Social Media Management",
      shortDescription: "Full-funnel marketing across paid, owned, and earned channels. Strategy, creative, launch, optimization—handled end-to-end.",
      icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
      iconBg: "bg-blue-500/10",
      features: [
        "Meta Ads Manager & Google Ads campaign management",
        "Social media strategy & content calendar creation",
        "Creative strategy & production oversight (Canva, Photoshop)",
        "Email & SMS lifecycle marketing",
        "Analytics setup (GA4, GTM, Looker Studio)",
        "Performance tracking & budget optimization",
      ],
      deliverables: [
        "Channel strategy document with budget allocation",
        "Creative briefs & ad copy library (20+ assets)",
        "Social media content calendar & templates",
        "Email/SMS sequence maps (10+ flows)",
        "GA4/GTM/Looker Studio dashboard",
        "Weekly performance reports with insights",
      ],
      tools: [
        "Meta Ads", "Google Ads", "GA4", "GTM", "Looker Studio",
        "Canva", "Photoshop", "ActiveCampaign", "Klaviyo"
      ],
      idealFor: "Businesses needing social media presence & paid advertising",
      engagement: "Retainer or project • 3 month minimum",
      cta: "Discuss Marketing Strategy",
    },
    {
      id: "project-property-management",
      title: "Project & Property Management",
      shortDescription: "End-to-end project coordination for maintenance, property operations, and client-facing deliverables. From estimation to execution.",
      icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
      iconBg: "bg-accent/10",
      features: [
        "Project planning, scheduling & milestone tracking",
        "Client communication & expectation management",
        "Estimation, quoting & invoicing",
        "Technician/vendor dispatch & coordination",
        "Property maintenance oversight (US-based portfolios)",
        "SOP development for repeatable operations",
      ],
      deliverables: [
        "Project plans with timelines & resource allocation",
        "Client communication logs & status reports",
        "Quotes, estimates & invoice tracking systems",
        "Vendor/technician coordination workflows",
        "Maintenance SOPs & checklists",
        "Project closure documentation",
      ],
      tools: [
        "Asana", "ClickUp", "Notion", "Google Workspace",
        "Slack", "Zoom", "Loom"
      ],
      idealFor: "Property management firms & project-based businesses",
      engagement: "Retainer or project-based",
      cta: "Discuss Project Management",
    },
    {
      id: "customer-support",
      title: "Customer Service & Technical Support Operations",
      shortDescription: "Multi-channel customer support including technical troubleshooting, fraud investigation, and escalation management.",
      icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
      iconBg: "bg-green-500/10",
      features: [
        "Email, phone & chat support management",
        "Technical troubleshooting (internet, devices, software)",
        "Fraud investigation & identity theft resolution",
        "Claims & lost item resolution",
        "Escalation management & SLA adherence",
        "Support documentation & knowledge base creation",
      ],
      deliverables: [
        "Support workflow & escalation procedures",
        "Knowledge base articles & FAQ documentation",
        "SLA tracking & performance dashboards",
        "Fraud investigation reports",
        "Customer satisfaction tracking",
        "Team training materials & SOPs",
      ],
      tools: [
        "Zendesk", "Gorgias", "Slack", "Zoom", "Google Workspace",
        "Microsoft Office", "Internal CRM tools"
      ],
      idealFor: "E-commerce, telecom, and tech companies needing support ops",
      engagement: "Retainer or project-based",
      cta: "Discuss Support Operations",
    },
    {
      id: "medical-admin",
      title: "Medical & Clinical Administration Support",
      shortDescription: "Patient onboarding, insurance billing, recordkeeping, and clinical operations support for healthcare practices.",
      icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
      iconBg: "bg-purple-500/10",
      features: [
        "Patient onboarding & intake management",
        "Insurance verification & billing coordination",
        "Medical recordkeeping & HIPAA compliance",
        "Clinical SOP development & team training",
        "Appointment scheduling & calendar management",
        "Practice operations & workflow optimization",
      ],
      deliverables: [
        "Patient intake & onboarding workflows",
        "Insurance billing tracking & follow-up systems",
        "Clinical SOPs & compliance checklists",
        "Staff training materials & documentation",
        "Schedule optimization & no-show reduction",
        "Practice operations audit & recommendations",
      ],
      tools: [
        "EHR/EMR Systems", "Google Workspace", "Microsoft Office",
        "Zoom", "Slack", "Practice Management Software"
      ],
      idealFor: "Medical practices, wellness clinics, healthcare startups",
      engagement: "Retainer or project-based",
      cta: "Discuss Clinical Operations",
    },
    {
      id: "creative-production",
      title: "Creative Production & Content Creation",
      shortDescription: "Video editing, graphic design, and content systems that produce consistent, on-brand assets at scale.",
      icon: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17a4 4 0 01-4-4v-4",
      iconBg: "bg-pink-500/10",
      features: [
        "Short-form video editing (Reels/TikTok/Shorts)",
        "Long-form YouTube editing & optimization",
        "Graphic design (ads, social, presentations)",
        "Brand asset libraries & templates",
        "Content batching & scheduling systems",
        "WordPress content management",
      ],
      deliverables: [
        "Brand style guide & asset library",
        "Video templates (5-10 reusable formats)",
        "Graphic template library (20+ sizes)",
        "Content calendar & batching workflow",
        "Monthly content package (12-30 assets)",
        "WordPress site updates & management",
      ],
      tools: [
        "CapCut", "DaVinci Resolve", "Canva", "Photoshop",
        "Premiere", "WordPress", "Airtable", "Later", "Buffer"
      ],
      idealFor: "Personal brands, content-first businesses, marketing teams",
      engagement: "Retainer or per-project",
      cta: "View Creative Work",
    },
    {
      id: "crm-automation",
      title: "CRM, Automation & Tools Implementation",
      shortDescription: "GoHighLevel, HubSpot, Airtable, Zapier setup and custom integrations. Streamline your operations with connected systems.",
      icon: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z",
      iconBg: "bg-cyan-500/10",
      features: [
        "GoHighLevel setup, customization & pipeline design",
        "HubSpot onboarding & migration support",
        "Airtable base design, automation & dashboards",
        "Zapier workflows for app integrations (50+ apps)",
        "Lead routing, scoring & nurture sequences",
        "Custom API integrations & webhook setups",
      ],
      deliverables: [
        "Configured CRM with custom pipelines & stages",
        "Automated lead nurture sequences (8-12 flows)",
        "Custom dashboards & reporting views",
        "Integration map with data flow documentation",
        "Zapier workflows (10-20 automations)",
        "Admin training & system documentation",
      ],
      tools: [
        "GoHighLevel", "HubSpot", "Airtable", "Zapier",
        "Calendly", "Stripe", "Slack", "Google Workspace", "Custom APIs"
      ],
      idealFor: "Businesses with fragmented tools needing unified systems",
      engagement: "Project-based • 4–12 weeks",
      cta: "Audit Your Stack",
    },
    {
      id: "logistics-coordination",
      title: "Logistics & Freight Coordination",
      shortDescription: "Freight shipment coordination, route optimization, and logistics operations support for transportation and supply chain businesses.",
      icon: "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z",
      iconBg: "bg-amber-500/10",
      features: [
        "Daily freight shipment coordination & tracking",
        "Driver/dispatch communication & routing",
        "Delivery exception handling & resolution",
        "Shipment documentation & compliance management",
        "Warehouse & inventory coordination",
        "Carrier relationship management",
      ],
      deliverables: [
        "Daily shipment tracking & status reports",
        "Route optimization recommendations",
        "Exception handling & resolution logs",
        "Compliance documentation & audit trails",
        "Carrier performance scorecards",
        "Logistics SOPs & process documentation",
      ],
      tools: [
        "TMS Platforms", "Google Workspace", "Microsoft Office",
        "Slack/Teams", "Phone/Email Coordination", "Tracking Systems"
      ],
      idealFor: "Freight brokers, logistics companies, supply chain operations",
      engagement: "Full-time, contract, or project-based",
      cta: "Discuss Logistics Operations",
    },
  ],
};

export const processContent = {
  intro: "Every engagement follows a proven framework designed to minimize risk, maximize clarity, and deliver measurable results. No cookie-cutter approaches—this process adapts to your context.",
  steps: [
    {
      number: "01",
      title: "Discover & Diagnose",
      description: "Deep dive into your current operations, tools, team, and goals. I conduct stakeholder interviews, audit existing systems, and map the current state.",
      icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
      iconBg: "bg-accent/10",
      deliverables: [
        "Operational assessment report",
        "Current state process maps",
        "Tool stack audit with gaps",
        "Quick wins identification",
      ],
      duration: "1–2 weeks",
    },
    {
      number: "02",
      title: "Design & Plan",
      description: "Co-create the future state. We define target processes, select the right tools, design the architecture, and build a phased implementation roadmap with clear milestones.",
      icon: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17a4 4 0 01-4-4v-4",
      iconBg: "bg-blue-500/10",
      deliverables: [
        "Future state process designs",
        "Tool selection & architecture",
        "Phased implementation roadmap",
        "Resource & budget requirements",
      ],
      duration: "1–2 weeks",
    },
    {
      number: "03",
      title: "Build & Configure",
      description: "Hands-on implementation. I build the systems, configure the tools, create the automations, and document everything. You get working solutions, not slide decks.",
      icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
      iconBg: "bg-green-500/10",
      deliverables: [
        "Configured CRM / MarTech stack",
        "Automated workflows & agents",
        "SOP documentation library",
        "Dashboard & reporting setup",
      ],
      duration: "2–6 weeks",
    },
    {
      number: "04",
      title: "Train & Transition",
      description: "Knowledge transfer is non-negotiable. I train your team, create reference materials, run live sessions, and ensure everyone is confident operating the new systems.",
      icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
      iconBg: "bg-purple-500/10",
      deliverables: [
        "Team training sessions (recorded)",
        "Quick-reference guides",
        "Admin & power user docs",
        "Support transition plan",
      ],
      duration: "1–2 weeks",
    },
    {
      number: "05",
      title: "Optimize & Scale",
      description: "Systems need tuning. Post-launch, we monitor metrics, gather feedback, iterate on workflows, and plan the next phase of growth. Continuous improvement, not 'set and forget'.",
      icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
      iconBg: "bg-cyan-500/10",
      deliverables: [
        "30/60/90 day performance reviews",
        "Optimization recommendations",
        "Scaling roadmap",
        "Ongoing support options",
      ],
      duration: "Ongoing",
    },
  ],
  principles: [
    {
      title: "Clarity Over Complexity",
      description: "If it can't be explained simply, it's not ready. Every system I build passes the 'explain it to a new hire in 5 minutes' test.",
      icon: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
      iconBg: "bg-accent/10",
    },
    {
      title: "Build for the Maintainer",
      description: "You (or your team) will run this daily. Every workflow, automation, and document is designed for the person maintaining it—not the person building it.",
      icon: "M10 19l-7-7m0 0l7-7m-7 7h18",
      iconBg: "bg-green-500/10",
    },
    {
      title: "Measure What Matters",
      description: "Vanity metrics don't pay bills. Every system includes the right leading and lagging indicators so you know if it's actually working.",
      icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
      iconBg: "bg-blue-500/10",
    },
  ],
};

export const aiWorkflowsContent = {
  intro: "AI isn't a magic wand—it's a force multiplier. The difference between 'playing with ChatGPT' and 'deploying AI that saves 20 hours/week' is systematic prompt engineering, proper context management, and workflow integration.",
  platforms: [
    {
      id: "claude",
      name: "Claude (Anthropic)",
      category: "LLM - Reasoning & Analysis",
      description: "My go-to for complex reasoning, long-context analysis, coding, and strategic planning. Superior at following instructions and maintaining context across large conversations.",
      proficiency: 95,
      logo: "/icons/ai/claude.webp",
      icon: "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z",
      iconBg: "bg-orange-500/10",
      color: "#D97757",
      useCases: [
        "Strategic business planning & analysis",
        "Code review & architecture decisions",
        "Long-form content & documentation",
        "Complex problem decomposition",
        "Custom GPT/Claude Project creation",
        "API design & technical specifications",
      ],
      samplePrompts: [
        "Act as a fractional COO. Analyze this operational data and identify the top 3 bottlenecks with specific recommendations.",
        "Review this codebase for scalability issues. Focus on database queries, state management, and API patterns.",
      ],
      integrations: ["Anthropic API", "Claude Projects", "GoHighLevel", "Zapier", "Notion", "GitHub"],
      roiMetrics: { "Hours Saved/Week": "15+", "Quality Improvement": "40%" },
    },
    {
      id: "chatgpt",
      name: "ChatGPT (OpenAI)",
      category: "LLM - Creative & Iteration",
      description: "Best for creative writing, rapid iteration, plugin ecosystem, and custom GPTs. Excellent for brainstorming and first drafts.",
      proficiency: 90,
      logo: "/icons/ai/chatgpt.webp",
      icon: "M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10s10-4.477 10-10c0-5.523-4.477-10-10-10zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm3.5-13.5c0-.828-.672-1.5-1.5-1.5H10c-.828 0-1.5.672-1.5 1.5v7c0 .828.672 1.5 1.5 1.5h3.5c.828 0 1.5-.672 1.5-1.5v-7zm-3.5 2c0 .276-.224.5-.5.5h-2c-.276 0-.5-.224-.5-.5v-3c0-.276.224-.5.5-.5h2c.276 0 .5.224.5.5v3z",
      iconBg: "bg-green-500/10",
      color: "#10A37F",
      useCases: [
        "Creative copywriting & ad variations",
        "Rapid prototyping & idea validation",
        "Custom GPT development for clients",
        "Data analysis with Code Interpreter",
        "Plugin-powered workflows",
        "Multilingual content adaptation",
      ],
      samplePrompts: [
        "Generate 10 hook variations for this landing page headline targeting [audience].",
        "Create a custom GPT that follows our brand voice guide and outputs LinkedIn posts.",
      ],
      integrations: ["OpenAI API", "Custom GPTs", "Zapier", "GoHighLevel", "DALL-E", "Code Interpreter"],
      roiMetrics: { "Iteration Speed": "5x", "Content Volume": "10x" },
    },
    {
      id: "gemini",
      name: "Google Gemini",
      category: "LLM - Multimodal & Research",
      description: "Strong at multimodal tasks, long document analysis, code generation, and research with massive context windows.",
      proficiency: 85,
      logo: "/icons/ai/gemini.webp",
      icon: "M12 2a10 10 0 1010 10A10 10 0 0012 2zm0 18a8 8 0 11-8-8 8 8 0 018 8zM12 6v6l4 2",
      iconBg: "bg-blue-500/10",
      color: "#4285F4",
      useCases: [
        "Large document analysis (1000+ pages)",
        "Video & audio content understanding",
        "Code generation & debugging",
        "Deep research with citations",
        "Multimodal content processing",
        "Competitive intelligence gathering",
      ],
      samplePrompts: [
        "Analyze this 200-page PDF and extract all action items, decisions, and owner assignments.",
        "Watch this 45-min Loom and create a structured SOP with screenshots descriptions.",
      ],
      integrations: ["Google AI Studio", "Vertex AI", "Google Workspace", "NotebookLM"],
      roiMetrics: { "Doc Processing": "50x faster", "Research Depth": "3x" },
    },
    {
      id: "ghl",
      name: "GHL (GoHighLevel)",
      category: "CRM & Marketing Automation",
      description: "All-in-one sales and marketing platform for capturing leads, nurturing relationships, and closing deals. My primary engine for client management and marketing automation.",
      proficiency: 90,
      logo: "/icons/ai/ghl.jpg",
      icon: "M13 10V3L4 14h7v7l9-11h-7z",
      iconBg: "bg-blue-600/10",
      color: "#2A3BD7",
      useCases: [
        "End-to-end lead management pipelines",
        "Automated appointment booking & reminders",
        "Multichannel marketing automation (Email/SMS)",
        "Full CRM & pipeline visibility",
        "Custom landing pages & sales funnels",
        "Client communication centralization",
      ],
      samplePrompts: [
        "Build an automation: Form Submission → Tag 'New Lead' → Send Email/SMS → Create Opportunity.",
        "Configure a pipeline with custom stages and automated status updates based on client actions.",
      ],
      integrations: ["Zapier", "n8n", "Twilio", "Stripe", "Google/Meta Ads", "WordPress", "Mailgun"],
      roiMetrics: { "Conversion Rate": "+35%", "Response Time": "< 2 min" },
    },
    {
      id: "zapier",
      name: "Zapier",
      category: "Automation Platform",
      description: "Fast setup for quick integrations with 6000+ app connections. Great for team-friendly automations and simple workflows.",
      proficiency: 90,
      logo: "/icons/ai/zapier.png",
      icon: "M4 4h16v16H4zM12 4v16M4 12h16",
      iconBg: "bg-red-500/10",
      color: "#FF4A00",
      useCases: [
        "Quick CRM ↔ Email tool syncs",
        "Form submissions → Notion/Sheets",
        "Social media cross-posting",
        "Calendar ↔ CRM automation",
        "Notification routing (Slack, Email, SMS)",
        "Simple approval workflows",
      ],
      samplePrompts: [
        "Zap: Calendly booking → Create GHL contact → Add to campaign → Send confirmation email.",
        "Zap: New GHL opportunity → Create Asana task → Assign to PM → Post to #sales channel.",
      ],
      integrations: ["6000+ apps", "GoHighLevel", "HubSpot", "Slack", "Google Workspace", "Airtable"],
      roiMetrics: { "Setup Time": "< 15 min", "Apps Connected": "50+" },
    },
    {
      id: "n8n",
      name: "n8n",
      category: "Automation Platform",
      description: "Self-hosted, developer-friendly automation with custom nodes and AI-native workflows. For when you need full control.",
      proficiency: 75,
      logo: "/icons/ai/n8n.png",
      icon: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
      iconBg: "bg-amber-500/10",
      color: "#EA5B0C",
      useCases: [
        "Self-hosted data-sensitive workflows",
        "Custom API integrations",
        "AI agent orchestration (LangChain)",
        "Complex conditional logic",
        "Webhook-heavy architectures",
        "On-premise deployment requirements",
      ],
      samplePrompts: [
        "Build n8n workflow: Webhook → LangChain agent → Vector DB query → Format → Return response.",
        "Create custom node for proprietary CRM API with OAuth2 authentication.",
      ],
      integrations: ["LangChain", "Custom APIs", "PostgreSQL", "Redis", "Docker/K8s", "Ollama"],
      roiMetrics: { "Cost vs Cloud": "70% less", "Flexibility": "Unlimited" },
    },
  ],
  philosophy: "I treat AI like a junior team member with infinite patience and perfect memory—but zero context. My job is to give it the right context, constraints, and feedback loops so it produces reliable, on-brand output every time.",
  approachTags: [
    "Prompt Engineering",
    "Context Management",
    "Eval-Driven Development",
    "Human-in-the-Loop",
    "Modular Agent Design",
    "Cost Optimization",
  ],
};

export const whyWorkWithMeContent = {
  intro: "There are plenty of freelancers and agencies out there. Here's what makes working with me different:",
  valueProps: [
    {
      number: 1,
      title: "Operator First, Consultant Second",
      description: "I've built and run the systems I recommend. Every framework has been battle-tested in real businesses with real constraints—budgets, timelines, and team dynamics.",
      icon: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
      iconBg: "bg-accent/10",
      evidence: [
        "10+ years hands-on operations experience",
        "Managed teams of 50+ across 15 countries",
        "Built systems generating $1M+ ARR",
      ],
    },
    {
      number: 2,
      title: "AI-Native Approach",
      description: "AI isn't an add-on—it's embedded in how I work. From research to content to code to automation, I use AI to deliver 3–5x the output of traditional approaches.",
      icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.734-.988-2.386l-.548-.547z",
      iconBg: "bg-green-500/10",
      evidence: [
        "15+ custom AI agents deployed",
        "20+ hours/week saved per team member",
        "90% reduction in content production time",
      ],
    },
    {
      number: 3,
      title: "Systems Over Hours",
      description: "I don't sell time—I sell outcomes. Engagements are scoped around deliverables and milestones, not hourly buckets. You know exactly what you're getting and when.",
      icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
      iconBg: "bg-blue-500/10",
      evidence: [
        "Fixed-scope, milestone-based engagements",
        "Clear deliverables with acceptance criteria",
        "No surprise invoices or scope creep",
      ],
    },
    {
      number: 4,
      title: "Knowledge Transfer Built In",
      description: "My goal is to make you independent, not dependent. Every engagement includes documentation, training, and handoff so your team owns the systems when we're done.",
      icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
      iconBg: "bg-purple-500/10",
      evidence: [
        "Complete SOP libraries with every engagement",
        "Recorded training sessions for your team",
        "Admin documentation for all systems built",
      ],
    },
    {
      number: 5,
      title: "Global Perspective, Local Execution",
      description: "I've worked with clients across North America, Europe, APAC, and LATAM. I understand cross-cultural team dynamics, time zone management, and remote-first operations.",
      icon: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-2.343 3-5s-1.343-5-3-5",
      iconBg: "bg-cyan-500/10",
      evidence: [
        "Clients in 15+ countries across 4 continents",
        "Fluent in async, remote-first workflows",
        "Cultural sensitivity in team management",
      ],
    },
    {
      number: 6,
      title: "No Vendor Lock-In",
      description: "I recommend tools based on your needs, not my partnerships. If you outgrow a platform, I'll help you migrate. Your data and systems stay yours.",
      icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
      iconBg: "bg-amber-500/10",
      evidence: [
        "Platform-agnostic recommendations",
        "Migration support included in engagements",
        "You own all data, accounts, and IP",
      ],
    },
  ],
  differentiator: "Most consultants give you a playbook. I help you build the system, train your team, and stick around until it runs without me.",
  differentiatorAttribution: "Rey Pulgo, Operations & Digital Marketing Professional",
  cta: {
    text: "Let's Talk About Your Project",
    href: "#contact",
  },
};

export const contactContent = {
  intro: "Ready to build something? Let's start with a conversation.",
  description: "I take on a limited number of engagements at a time to ensure quality and attention. If we're a good fit, I'll send a proposal within 48 hours of our call.",
  methods: [
    {
      type: "email",
      label: "Email",
      value: "reypulgoworkhard@gmail.com",
      href: "mailto:reypulgoworkhard@gmail.com",
      icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      iconBg: "bg-blue-500/10",
    },
    {
      type: "calendly",
      label: "Book a Call",
      value: "30-min Discovery Call",
      href: "https://calendly.com/reypulgo",
      icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
      iconBg: "bg-accent/10",
    },
    {
      type: "linkedin",
      label: "LinkedIn",
      value: "Connect with me",
      href: "https://linkedin.com/in/reypulgo",
      icon: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z",
      iconBg: "bg-cyan-500/10",
    },
  ],
  availability: [
    "Typically responding within 24 hours on weekdays",
    "Based in PHT (GMT+8) but flexible for global clients",
    "Limited engagements to ensure quality",
    "Proposal within 48 hours of discovery call",
  ],
  formOptions: {
    projectTypes: [
      { label: "E-commerce Store Management", value: "ecommerce" },
      { label: "AI Automation & Workflows", value: "ai" },
      { label: "Project & Operations Management", value: "operations" },
      { label: "CRM & Funnel Setup", value: "crm" },
      { label: "Marketing & Social Media", value: "marketing" },
      { label: "Customer Support Operations", value: "support" },
      { label: "Something Else", value: "other" },
    ],
    services: [
      { label: "Digital Marketing & Social Media", value: "digital-marketing" },
      { label: "Project & Property Management", value: "project-property-management" },
      { label: "Customer Support Operations", value: "customer-support" },
      { label: "Medical & Clinical Admin Support", value: "medical-admin" },
      { label: "Creative Production & Content", value: "creative-production" },
      { label: "CRM, Automation & Tools", value: "crm-automation" },
      { label: "Logistics & Freight Coordination", value: "logistics-coordination" },
      { label: "Other / Not Sure Yet", value: "other" },
    ],
    timelines: [
      { label: "ASAP", value: "asap" },
      { label: "Within 2 weeks", value: "2-weeks" },
      { label: "Within 1 month", value: "1-month" },
      { label: "Within 3 months", value: "3-months" },
      { label: "Just exploring", value: "exploring" },
    ],
    budgets: [
      { label: "$5K–$15K (Project)", value: "5-15k-project" },
      { label: "$15K–$30K (Project)", value: "15-30k-project" },
      { label: "$30K–$50K (Project)", value: "30-50k-project" },
      { label: "$5K–$10K/mo (Retainer)", value: "5-10k-retainer" },
      { label: "$10K–$20K/mo (Retainer)", value: "10-20k-retainer" },
      { label: "Let's discuss", value: "discuss" },
    ],
    ecommercePlatforms: [
      { label: "Shopify", value: "shopify" },
      { label: "WooCommerce", value: "woocommerce" },
      { label: "Amazon", value: "amazon" },
      { label: "eBay", value: "ebay" },
      { label: "Etsy", value: "etsy" },
      { label: "Other platform", value: "other" },
    ],
    dataVolumes: [
      { label: "Small — under 1,000 records", value: "small" },
      { label: "Medium — 1,000 to 10,000 records", value: "medium" },
      { label: "Large — 10,000 to 100,000 records", value: "large" },
      { label: "Enterprise — over 100,000 records", value: "enterprise" },
      { label: "Not sure yet", value: "unsure" },
    ],
  },
};

export const socialLinks = [
  {
    platform: "LinkedIn",
    href: "https://linkedin.com/in/reypulgo",
    icon: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z",
    ariaLabel: "Connect on LinkedIn",
  },
  {
    platform: "Twitter / X",
    href: "https://twitter.com/reypulgo",
    icon: "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z",
    ariaLabel: "Follow on Twitter",
  },
  {
    platform: "GitHub",
    href: "https://github.com/reypulgo",
    icon: "M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0112 6.84c.85.004 1.7.115 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12c0-5.523-4.477-10-10-10z",
    ariaLabel: "View GitHub",
  },
  {
    platform: "Email",
    href: "mailto:reypulgoworkhard@gmail.com",
    icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
    ariaLabel: "Send Email",
  },
];

// ============================================================================
// PRICING - Transparent pricing & scope-change tracker (renders on /pricing)
// ============================================================================

export const pricingContent = {
  intro: "Clear scope, itemised estimates, and no surprise invoices. Pick a starting point below — every engagement is scoped line by line before we begin.",
  tabs: {
    breakdown: "Pricing Breakdown",
    tracker: "Scope-Change Tracker",
  },
  tiers: [
    {
      name: "Starter",
      price: "$2,500",
      priceNote: "starting from, per project",
      description: "For focused, well-defined projects: one system set up, one process fixed, one campaign launched.",
      features: [
        "One scoped deliverable (CRM setup, campaign, or workflow)",
        "Process documentation & handover",
        "2 revision rounds",
        "Email support for 30 days after delivery",
      ],
      featured: false,
      ctaLabel: "Start a Starter Project",
    },
    {
      name: "Professional",
      price: "$7,500",
      priceNote: "starting from, per project",
      description: "For growing teams that need operations, AI workflows, and marketing running as one system.",
      features: [
        "Multi-system setup (CRM + automation + AI workflows)",
        "SOP library & team training session",
        "Weekly progress reporting",
        "Unlimited revision rounds within scope",
        "60 days of post-delivery support",
      ],
      featured: true,
      ctaLabel: "Start a Professional Project",
    },
    {
      name: "Enterprise",
      price: "$15,000",
      priceNote: "starting from, per engagement",
      description: "A full operations partnership: audit, rebuild, and managed running of your back office.",
      features: [
        "Full business operations audit",
        "Custom AI workflow suite & dashboards",
        "Dedicated support channel & SLAs",
        "Monthly strategy reviews",
        "Retainer conversion option",
      ],
      featured: false,
      ctaLabel: "Book an Enterprise Call",
    },
  ],
  lineItems: [
    { service: "Business Operations Audit", range: "$500–$1,500", billing: "One-time" },
    { service: "Process Documentation & SOPs", range: "$300–$1,200", billing: "Per process" },
    { service: "CRM Setup & Migration (GoHighLevel, HubSpot)", range: "$800–$2,500", billing: "Per project" },
    { service: "Workflow Automation (Zapier, Make)", range: "$150–$600", billing: "Per workflow" },
    { service: "AI Content Pipeline Setup", range: "$600–$1,800", billing: "Per project" },
    { service: "Social Media Management", range: "$800–$2,000 / mo", billing: "Monthly retainer" },
    { service: "Paid Ads Management (Meta, Google)", range: "$500–$1,500 + 15% of spend", billing: "Setup + % of spend" },
    { service: "Customer Support Setup (helpdesk, macros, SLAs)", range: "$700–$2,000", billing: "Per project" },
    { service: "Virtual / Executive Assistance", range: "$10–$25 / hr", billing: "Hourly" },
    { service: "Data Entry, Cleanup & Enrichment", range: "$15–$35 / hr", billing: "Hourly" },
    { service: "Creative Production (design, video)", range: "$50–$150", billing: "Per asset" },
  ],
  principles: [
    {
      title: "No Surprises",
      description: "The estimate you approve is the invoice you pay. If a cost isn't in the estimate, it doesn't appear on the bill.",
    },
    {
      title: "Itemised Estimates",
      description: "Every quote breaks into line items you can add, remove, or rescope — so you only pay for the work you actually need.",
    },
    {
      title: "Value-Based",
      description: "Pricing reflects the outcome, not the hours logged. A workflow that saves your team 20 hours a week pays for itself.",
    },
  ],
  scopeChange: {
    intro: "Scope changes happen. Every change request is logged, assessed, and approved before any work starts — so the budget you agreed to is the budget you keep.",
    process: [
      { step: "1", title: "Submit", description: "Describe the change in the form below. You get a reference number instantly." },
      { step: "2", title: "Assess", description: "I map the impact on timeline and cost within 2 business days." },
      { step: "3", title: "Approve", description: "You approve the updated estimate — nothing proceeds without your sign-off." },
      { step: "4", title: "Deliver", description: "The change is built, documented, and added to the delivery log." },
    ],
    log: [
      { id: "CR-2026-001", date: "2026-09-30", change: "Added 3 follow-up email sequences to onboarding automation", impact: "+6 hrs, no timeline change", status: "Delivered" },
      { id: "CR-2026-002", date: "2026-10-17", change: "Refreshed ad creative set with new brand colors", impact: "+2 hrs, no timeline change", status: "Delivered" },
      { id: "CR-2026-003", date: "2026-11-05", change: "Added WhatsApp notification channel to lead-routing automation", impact: "+4 hrs, no timeline change", status: "Approved" },
      { id: "CR-2026-004", date: "2026-11-14", change: "Reduce reporting dashboard cadence from weekly to daily", impact: "Awaiting impact assessment", status: "Submitted" },
      { id: "CR-2026-005", date: "2026-11-21", change: "Expand CRM migration to include legacy ticket history", impact: "Estimating timeline & cost impact", status: "Assessing" },
      { id: "CR-2026-006", date: "2026-11-28", change: "Spanish-language macros for support helpdesk", impact: "Out of scope — new estimate issued", status: "Rejected" },
    ],
  },
  faq: [
    {
      question: "How does project pricing work?",
      answer: "Every engagement starts with a scoped, itemised estimate. You approve the line items before work begins, and the approved estimate is the price — no surprise invoices. Starter projects begin at $2,500, Professional at $7,500, and Enterprise engagements at $15,000.",
    },
    {
      question: "What happens if the scope changes mid-project?",
      answer: "Change requests are submitted through the scope-change tracker, assessed within 2 business days, and only proceed with your written approval. Approved changes update the estimate before any work starts.",
    },
    {
      question: "Do you offer monthly retainers?",
      answer: "Yes. Social media management, virtual assistance, and data work run on hourly or monthly retainers, and any project tier can convert to a retainer after delivery. Retainer rates are locked for 12 months.",
    },
  ],
};

// ============================================================================
// SLA - Public communication SLA & live status (renders on /sla)
// ============================================================================

export const slaContent = {
  intro:
    "A public, measurable service standard for how I communicate. Response times apply to business hours (Mon–Fri, 9:00–18:00 PHT), and performance is tracked against them.",
  hours: {
    title: "Business Hours",
    timezone: "PHT (UTC+8)",
    days: "Monday – Friday",
    schedule: "9:00 – 18:00",
    note: "Messages outside business hours are queued and answered the next business morning.",
  },
  commitments: [
    {
      metric: "First response",
      target: "< 4 business hours",
      description: "Every email, form inquiry, or DM gets a human reply within 4 business hours.",
    },
    {
      metric: "Status update cadence",
      target: "Every 48 hours",
      description: "Active projects receive a written progress update at least every 2 business days.",
    },
    {
      metric: "Scope-change assessment",
      target: "< 2 business days",
      description: "Change requests are assessed for cost and timeline impact within 2 business days.",
    },
    {
      metric: "Meeting scheduling",
      target: "< 3 business days",
      description: "Requested calls are booked within 3 business days via Calendly.",
    },
    {
      metric: "Post-delivery support reply",
      target: "< 1 business day",
      description: "Support questions after delivery are answered within one business day.",
    },
  ],
  escalation: {
    title: "If I Miss a Commitment",
    description:
      "If a response time is missed, the next invoice for that engagement is reduced by 10% — self-applied, no chasing required.",
    steps: [
      "Note the missed commitment with dates in a reply to the project thread.",
      "I confirm the miss and apply the credit on the next invoice.",
      "Repeated misses trigger a process review before the next project starts.",
    ],
  },
  currentStatus: {
    title: "Current Availability",
    status: "Open for new projects",
    detail: "Taking Starter and Professional tier projects with a ~2-week lead time. Enterprise engagements booked from January 2027.",
    asOf: "2026-12-07",
  },
};

// ============================================================================
// Privacy - what the site collects and how it is used (renders on /privacy)
// ============================================================================

export const privacyContent = {
  intro:
    "This is a personal portfolio site with no accounts, no databases, and no advertising. This page explains the small amount of data it handles and what happens to it.",
  lastUpdated: "2026-12-07",
  sections: [
    {
      title: "What I Collect",
      items: [
        "Contact and change-request forms: the name, email, phone number, and company you type into the form, plus your message.",
        "Nothing else. The site is static — form submissions are emailed to me and are not stored on the website itself.",
        "I do not collect data from visitors who never submit a form.",
      ],
    },
    {
      title: "Analytics",
      body: "This site uses Plausible Analytics, a privacy-friendly, cookieless analytics tool. Plausible sets no cookies, stores no personal data, does not fingerprint devices, and cannot identify individual visitors. No consent banner is needed because no personal data is processed.",
    },
    {
      title: "How Your Information Is Used",
      items: [
        "To reply to your inquiry or process your change request.",
        "To communicate with you about a project you engage me for.",
        "Your information is never sold, rented, or shared with third parties for marketing.",
      ],
    },
    {
      title: "Storage and Retention",
      body: "Form submissions land in my email inbox and exist only there and in my reply. I keep correspondence only as long as the inquiry or project needs it, and delete it sooner on request.",
    },
    {
      title: "Third-Party Services",
      items: [
        "Plausible Analytics — cookieless traffic statistics (see above).",
        "Calendly — the booking link opens Calendly's own service, governed by their privacy policy. Nothing is shared unless you choose to book a call.",
      ],
    },
    {
      title: "Your Choices",
      body: "You can ask me at any time to show you, correct, or delete the information you sent me. Just reply to any email from me or write to the address below — no forms, no verification hoops.",
    },
  ],
  contact: {
    title: "Privacy Questions",
    body: "For any question or request about your data, email me directly:",
  },
};

export const testimonialsContent = {
  intro: "What clients say about working with me. Every engagement below has a full case study.",
  testimonials: [
    {
      id: "ai-content-pipeline",
      name: "Miguel Santos",
      role: "Founder, Info-Product Business",
      project: "AI Content Production Pipeline",
      projectSlug: "ai-content-pipeline",
      quote: "Rey built us a content pipeline that went from research to published posts in a day. We tripled our output without hiring anyone, and the brand voice stays consistent on every platform.",
      rating: 5,
      avatar: "/images/logo-placeholder.png",
    },
    {
      id: "operations-framework",
      name: "Rachel Torres",
      role: "Operations Manager, Property Maintenance",
      project: "Operations & Property Maintenance OS",
      projectSlug: "operations-framework",
      quote: "The framework Rey set up runs our dispatch, job tickets, and invoicing tracking in one place. We finally stopped losing work orders between email threads.",
      rating: 5,
      avatar: "/images/logo-placeholder.png",
    },
    {
      id: "ghl-migration",
      name: "Daniel Cruz",
      role: "Owner, Services Agency",
      project: "GoHighLevel CRM & Funnel Setup",
      projectSlug: "ghl-migration",
      quote: "Lead nurture used to be manual follow-ups. Now every inquiry gets routed, tagged, and booked automatically. Rey consolidated our whole funnel into GoHighLevel in under two weeks.",
      rating: 5,
      avatar: "/images/logo-placeholder.png",
    },
    {
      id: "clinical-admin-support",
      name: "Grace Lim",
      role: "Practice Manager, Clinical Office",
      project: "Clinical Administration & Digital Operations",
      projectSlug: "clinical-admin-support",
      quote: "Patient intake, billing coordination, and our social media all run without me chasing anyone. Rey's SOPs are the reason our admin runs quietly in the background.",
      rating: 5,
      avatar: "/images/logo-placeholder.png",
    },
  ],
};
