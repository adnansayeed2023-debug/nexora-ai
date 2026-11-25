// Central content for NEXORA AI. Pages, the chatbot and SEO all read from here,
// so updating copy in one place keeps the whole site consistent.

export const site = {
  name: "NEXORA AI",
  tagline: "Smart Business Solutions",
  description:
    "NEXORA AI designs and builds AI-powered websites, chatbots and automation that help growing businesses win more customers and work faster.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nexora-ai.example.com",
  email: "hello@nexora-ai.example.com",
  phone: "+1 (415) 555-0142",
  address: "450 Market Street, Suite 1200, San Francisco, CA",
  hours: "Mon to Fri, 9:00 AM to 6:00 PM (PT)",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/ai-solutions", label: "AI Solutions" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
] as const;

export type IconName =
  | "code"
  | "palette"
  | "bot"
  | "workflow"
  | "chart"
  | "shield"
  | "rocket"
  | "search"
  | "smartphone"
  | "database"
  | "sparkles"
  | "message"
  | "file"
  | "eye"
  | "mic"
  | "target";

export const services: {
  slug: string;
  icon: IconName;
  title: string;
  summary: string;
  points: string[];
}[] = [
  {
    slug: "web-development",
    icon: "code",
    title: "Website Development",
    summary:
      "Fast, secure and scalable websites built with Next.js and modern cloud infrastructure.",
    points: ["Next.js and React", "Headless CMS", "Core Web Vitals tuning", "API integrations"],
  },
  {
    slug: "ui-ux-design",
    icon: "palette",
    title: "UI/UX Design",
    summary:
      "Research-led interfaces that turn visitors into customers, from wireframes to design systems.",
    points: ["User research", "Wireframes and prototypes", "Design systems", "Accessibility audits"],
  },
  {
    slug: "ai-chatbots",
    icon: "bot",
    title: "AI Chatbots",
    summary:
      "Conversational assistants that answer questions, qualify leads and book meetings around the clock.",
    points: ["Website and WhatsApp bots", "Knowledge-base answers", "Lead capture", "Human handoff"],
  },
  {
    slug: "automation",
    icon: "workflow",
    title: "Business Automation",
    summary:
      "Connect your tools and remove repetitive work with reliable, monitored automation pipelines.",
    points: ["CRM and email workflows", "Document processing", "Reporting pipelines", "Zapier and custom APIs"],
  },
  {
    slug: "ecommerce",
    icon: "smartphone",
    title: "E-commerce and Web Apps",
    summary:
      "Online stores, dashboards and customer portals designed for conversion on every device.",
    points: ["Stripe payments", "Customer portals", "Admin dashboards", "Mobile-first UX"],
  },
  {
    slug: "seo-growth",
    icon: "chart",
    title: "SEO and Growth",
    summary:
      "Technical SEO, analytics and conversion optimization that compound your traffic every month.",
    points: ["Technical SEO", "Analytics setup", "A/B testing", "Content strategy"],
  },
];

export const aiSolutions: {
  icon: IconName;
  title: string;
  description: string;
  outcome: string;
}[] = [
  {
    icon: "message",
    title: "Customer Support Assistant",
    description:
      "An AI agent trained on your FAQs, policies and product docs that resolves common questions instantly and hands complex cases to your team.",
    outcome: "Up to 60% fewer support tickets",
  },
  {
    icon: "target",
    title: "Lead Qualification Bot",
    description:
      "Engages every website visitor, asks the right questions, scores intent and books qualified meetings directly into your calendar.",
    outcome: "3x more booked calls",
  },
  {
    icon: "file",
    title: "Document Intelligence",
    description:
      "Extracts data from invoices, contracts and forms, validates it and pushes it into your accounting or CRM system.",
    outcome: "Hours of manual entry saved weekly",
  },
  {
    icon: "search",
    title: "Smart Knowledge Search",
    description:
      "Lets your staff ask questions in plain language across internal wikis, PDFs and drives, with answers that cite their sources.",
    outcome: "Answers in seconds, not hours",
  },
  {
    icon: "sparkles",
    title: "AI Content Studio",
    description:
      "Generates on-brand product descriptions, emails and social posts with human review built into the workflow.",
    outcome: "5x faster content production",
  },
  {
    icon: "chart",
    title: "Predictive Insights",
    description:
      "Turns your sales and operations data into forecasts and alerts, so you can act before problems appear.",
    outcome: "Clearer decisions every week",
  },
];

export const processSteps = [
  {
    title: "Discover",
    description: "We learn your goals, customers and workflows in a focused strategy session.",
  },
  {
    title: "Design",
    description: "We map the experience and present clickable prototypes for your feedback.",
  },
  {
    title: "Build",
    description: "We develop in weekly sprints with a live preview link you can test anytime.",
  },
  {
    title: "Launch and Grow",
    description: "We deploy, monitor and keep improving with data from real users.",
  },
];

export const stats = [
  { value: 120, suffix: "+", label: "Projects delivered" },
  { value: 98, suffix: "%", label: "Client satisfaction" },
  { value: 24, suffix: "/7", label: "AI assistant uptime" },
  { value: 18, suffix: "", label: "Countries served" },
];

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: "Website" | "AI" | "E-commerce" | "Web App";
  summary: string;
  results: string[];
  stack: string[];
  palette: [string, string];
};

export const projects: Project[] = [
  {
    slug: "medicore",
    title: "Patient Support Assistant",
    client: "MediCore Clinics",
    category: "AI",
    summary:
      "A secure AI assistant that answers appointment and insurance questions for a network of 14 clinics.",
    results: ["52% fewer front-desk calls", "4.8/5 patient rating"],
    stack: ["Next.js", "Claude API", "PostgreSQL"],
    palette: ["#10b981", "#0f2140"],
  },
  {
    slug: "luxe-living",
    title: "Luxury Real Estate Platform",
    client: "Luxe Living Realty",
    category: "Website",
    summary:
      "A premium property showcase with map search, virtual tours and an AI concierge for buyer enquiries.",
    results: ["2.4x more enquiries", "1.1s average load time"],
    stack: ["Next.js", "Sanity CMS", "Mapbox"],
    palette: ["#d4a73a", "#0a1628"],
  },
  {
    slug: "greenbasket",
    title: "Organic Grocery Store",
    client: "GreenBasket",
    category: "E-commerce",
    summary:
      "A mobile-first online store with subscriptions, delivery slots and personalized recommendations.",
    results: ["+68% mobile conversion", "35% repeat customers"],
    stack: ["Shopify Hydrogen", "Stripe", "Tailwind"],
    palette: ["#34d399", "#047857"],
  },
  {
    slug: "finpulse",
    title: "Finance Analytics Dashboard",
    client: "FinPulse Capital",
    category: "Web App",
    summary:
      "A real-time portfolio dashboard with forecasting and AI-written weekly summaries for advisors.",
    results: ["10 hours saved per advisor weekly", "99.95% uptime"],
    stack: ["React", "TypeScript", "Python API"],
    palette: ["#26467d", "#050b1a"],
  },
  {
    slug: "atlas-legal",
    title: "Contract Review Automation",
    client: "Atlas Legal Group",
    category: "AI",
    summary:
      "Document intelligence that flags risky clauses and extracts key dates from incoming contracts.",
    results: ["70% faster first review", "Zero missed renewal dates"],
    stack: ["Claude API", "Node.js", "AWS"],
    palette: ["#e8c25a", "#18305a"],
  },
  {
    slug: "skyline-fitness",
    title: "Fitness Studio Website",
    client: "Skyline Fitness",
    category: "Website",
    summary:
      "A bold brand website with class booking, membership plans and an AI coach for new member questions.",
    results: ["+41% trial sign-ups", "95 Lighthouse score"],
    stack: ["Next.js", "Framer Motion", "Mindbody API"],
    palette: ["#059669", "#0a1628"],
  },
];

export const testimonials = [
  {
    quote:
      "NEXORA rebuilt our website and launched an AI assistant in six weeks. Our team finally stopped answering the same questions all day.",
    name: "Sarah Mitchell",
    role: "Operations Director, MediCore Clinics",
  },
  {
    quote:
      "The design quality is on par with the biggest agencies we have worked with, and the communication was excellent from day one.",
    name: "Daniel Okafor",
    role: "Founder, Luxe Living Realty",
  },
  {
    quote:
      "Our online sales grew every month since launch. They understood both the technology and our business goals.",
    name: "Priya Raman",
    role: "CEO, GreenBasket",
  },
];

export type Plan = {
  name: string;
  monthly: number;
  yearly: number;
  description: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Starter",
    monthly: 499,
    yearly: 399,
    description: "For small businesses that need a professional online presence.",
    features: [
      "Up to 5 page responsive website",
      "Basic AI FAQ chatbot",
      "On-page SEO setup",
      "Contact form and analytics",
      "Monthly maintenance",
      "Email support",
    ],
    cta: "Start with Starter",
  },
  {
    name: "Growth",
    monthly: 1299,
    yearly: 1049,
    description: "For growing teams ready to automate and scale with AI.",
    features: [
      "Up to 15 pages with CMS",
      "Advanced AI assistant with lead capture",
      "2 automation workflows",
      "CRM and calendar integration",
      "Conversion optimization",
      "Priority support",
    ],
    cta: "Choose Growth",
    featured: true,
  },
  {
    name: "Enterprise",
    monthly: 2999,
    yearly: 2399,
    description: "For organizations that need custom AI systems and dedicated support.",
    features: [
      "Custom web applications",
      "Custom AI agents on your data",
      "Unlimited automation workflows",
      "Security review and SSO",
      "Dedicated project manager",
      "24/7 SLA support",
    ],
    cta: "Talk to Sales",
  },
];

export const faqs = [
  {
    q: "How long does a typical project take?",
    a: "A business website usually takes 3 to 5 weeks. AI assistants and automation projects take 2 to 8 weeks depending on integrations.",
  },
  {
    q: "Do I own the website and code?",
    a: "Yes. Once the project is paid, you own the code, design files and content. We can hand everything over or keep maintaining it for you.",
  },
  {
    q: "Which AI models do you use?",
    a: "We choose the right model for each job and connect it through secure server-side APIs. Your API keys and customer data never reach the browser.",
  },
  {
    q: "Can you work with my existing website?",
    a: "Absolutely. We can redesign, add an AI assistant to, or automate processes around your current site without starting over.",
  },
  {
    q: "Is there a contract or setup fee?",
    a: "Plans are billed monthly or yearly with no long-term contract. Custom projects get a fixed quote after a free discovery call.",
  },
];

export const team = [
  { name: "Adrian Cole", role: "Founder and Lead Engineer", initials: "AC" },
  { name: "Lina Haddad", role: "Head of Product Design", initials: "LH" },
  { name: "Marcus Chen", role: "AI Solutions Architect", initials: "MC" },
  { name: "Sofia Romero", role: "Client Success Lead", initials: "SR" },
];

export const values = [
  {
    icon: "target" as IconName,
    title: "Outcome first",
    description: "Every design and line of code is tied to a measurable business result.",
  },
  {
    icon: "shield" as IconName,
    title: "Secure by default",
    description: "Server-side AI, encrypted data and privacy-first architecture on every project.",
  },
  {
    icon: "eye" as IconName,
    title: "Radical transparency",
    description: "Weekly demos, a live preview link and clear pricing with no surprises.",
  },
  {
    icon: "rocket" as IconName,
    title: "Built to grow",
    description: "Clean, documented code that scales with your traffic and your team.",
  },
];
