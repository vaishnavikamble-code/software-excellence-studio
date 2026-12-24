import {
  BadgeCheck,
  Bot,
  Boxes,
  Cpu,
  Eye,
  Factory,
  FileText,
  Gamepad2,
  GraduationCap,
  LineChart,
  MessagesSquare,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export type PagePath =
  | "/"
  | "/services"
  | "/industries"
  | "/products"
  | "/approach"
  | "/about"
  | "/case-studies"
  | "/blog"
  | "/contact";

export interface NavChild {
  label: string;
  to: PagePath;
  hash?: string;
}
export interface NavItem {
  label: string;
  to: PagePath;
  children?: NavChild[];
}

export const company = {
  brand: "Xsemble",
  tagline: "Blueprint-led Software Development",
  legalName: "Acism Software Private Limited",
  cin: "U72900PN2001PTC131037",
  msme: "270252102910",
  phone: "+91 9730668830",
  phoneHref: "tel:+919730668830",
  email: "contact@acism.com",
  linkedin: "https://www.linkedin.com/company/acism-software",
  x: "https://x.com/acism",
};

export const nav: NavItem[] = [
  { label: "Home", to: "/" },
  {
    label: "Services",
    to: "/services",
    children: [
      { label: "Application Development", to: "/services", hash: "application-development" },
      { label: "Modernization", to: "/services", hash: "modernization" },
      { label: "Consulting", to: "/services", hash: "consulting" },
      { label: "AI & Generative AI", to: "/services", hash: "ai-solutions" },
    ],
  },
  {
    label: "Industries",
    to: "/industries",
    children: [
      { label: "EdTech", to: "/industries", hash: "edtech" },
      { label: "Manufacturing", to: "/industries", hash: "manufacturing" },
      { label: "Gaming", to: "/industries", hash: "gaming" },
      { label: "HR Tech", to: "/industries", hash: "hr-tech" },
      { label: "IoT", to: "/industries", hash: "iot" },
    ],
  },
  {
    label: "Products",
    to: "/products",
    children: [
      { label: "Xsemble Platform", to: "/products", hash: "xsemble" },
      { label: "How It Works", to: "/products", hash: "how-it-works" },
    ],
  },
  {
    label: "Approach",
    to: "/approach",
    children: [
      { label: "Blueprint-led Development", to: "/approach", hash: "blueprint" },
      { label: "Guarantee of Success", to: "/approach", hash: "guarantee" },
      { label: "Warranty", to: "/approach", hash: "warranty" },
      { label: "Transparency", to: "/approach", hash: "transparency" },
    ],
  },
  {
    label: "Company",
    to: "/about",
    children: [
      { label: "About Acism", to: "/about", hash: "about" },
      { label: "Our Philosophy", to: "/about", hash: "philosophy" },
      { label: "Case Studies", to: "/case-studies" },
      { label: "Testimonials", to: "/about", hash: "testimonials" },
    ],
  },
  { label: "Blog", to: "/blog" },
];

export interface Feature {
  id: string;
  icon: LucideIcon;
  title: string;
  text: string;
  detail?: string;
}

export const advantages: Feature[] = [
  {
    id: "guarantee",
    icon: ShieldCheck,
    title: "Guarantee of Success",
    text: "Important, as only 30% projects are known to succeed (T&C apply).",
    detail:
      "Most software projects miss their goals. We stand behind ours with a guarantee of success, so the risk of delivery sits with us and not with your business. Terms and conditions apply.",
  },
  {
    id: "warranty",
    icon: BadgeCheck,
    title: "Warranty",
    text: "Free bug fixes for 5 years (above a certain project size).",
    detail:
      "Software should keep working long after go-live. For projects above a certain size we fix bugs free of charge for five years, which reflects how confident we are in what we build.",
  },
  {
    id: "transparency",
    icon: Eye,
    title: "Transparency",
    text: "Up-to-date Visual Model aids in understanding the working.",
    detail:
      "Every application comes with a visual model that always matches the running software. Business and technical teams can see how the system works at any time, without digging through code.",
  },
  {
    id: "unique",
    icon: Sparkles,
    title: "Unique Offerings",
    text: "Based on Technology, Process Maturity & Long term focus.",
    detail:
      "Our offerings combine our own technology, a mature delivery process and a focus on the long-term life of your software rather than just the first release.",
  },
];

export const offerings: Feature[] = [
  {
    id: "application-development",
    icon: Boxes,
    title: "Application Development",
    text: "Tailor-made software is the only choice to meet one's needs 100% without compromise. We make it with guarantee.",
    detail:
      "We design and build custom web, cloud and enterprise applications from a visual blueprint. You get software shaped around your process, delivered with a guarantee and built to be extended for years.",
  },
  {
    id: "modernization",
    icon: RefreshCcw,
    title: "Modernization",
    text: "We re-engineer legacy applications and blow a new life into them. They then become easy to enhance and maintain.",
    detail:
      "Ageing systems slow a business down. We re-engineer legacy applications into a clean, well-understood structure so that changes become quick, safe and affordable again.",
  },
  {
    id: "consulting",
    icon: LineChart,
    title: "Consulting",
    text: "We turn around difficult software projects. We help businesses in not just execution but also in their tech strategy.",
    detail:
      "When a project is stuck or a technology decision is unclear, we step in. We review, plan and manage engagements, and help leadership teams shape a technology strategy that fits the business.",
  },
];

export const aiSolutions: Feature[] = [
  {
    id: "generative-ai",
    icon: Bot,
    title: "Generative AI Applications",
    text: "Build ChatGPT-like assistants, knowledge bots, and AI tools for enterprises.",
  },
  {
    id: "ai-automation",
    icon: Workflow,
    title: "AI Automation",
    text: "Automate repetitive workflows using AI models and intelligent agents.",
  },
  {
    id: "nlp",
    icon: FileText,
    title: "NLP & Document Intelligence",
    text: "Extract insights from contracts, PDFs, emails, and documents.",
  },
  {
    id: "chatbots",
    icon: MessagesSquare,
    title: "AI Chatbots",
    text: "Smart customer support bots integrated with websites and internal systems.",
  },
];

export interface CaseStudy {
  id: string;
  tag: string;
  title: string;
  text: string;
  detail: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "genai-edtech",
    tag: "Generative AI",
    title: "GenAI POC for EdTech",
    text: "An NGO in USA is experimenting with an innovative method of imparting education. We helped them with a POC that proved it.",
    detail:
      "We built a focused proof of concept using generative AI so the team could test their teaching method with real learners before committing to a full product.",
  },
  {
    id: "manufacturing",
    tag: "Digitalization",
    title: "Manufacturing",
    text: "Digitalization in Manufacturing needs simple, easy-to-use software that just works. It is not about fancy UI.",
    detail:
      "We delivered straightforward software for the shop floor, designed around how people actually work, with reliability and ease of use ahead of visual flourish.",
  },
  {
    id: "gaming-modernization",
    tag: "Modernization",
    title: "Gaming Modernization",
    text: "Quick n Easy development may have a side effect of increasing your cloud cost. We re-engineered an application for this reason.",
    detail:
      "We re-engineered the application's structure so it uses cloud resources efficiently, bringing running costs back under control while keeping the product moving.",
  },
  {
    id: "nlp-hr",
    tag: "NLP",
    title: "NLP for HR Intelligence",
    text: "An innovative HR consulting company develops competency frameworks that embody the HR intelligence digitally.",
    detail:
      "We applied natural language processing so the company's competency frameworks could be captured, searched and applied digitally across HR documents.",
  },
  {
    id: "turnaround-consulting",
    tag: "Consulting",
    title: "Turnaround Consulting",
    text: "We consulted a software services company on multiple engagements on and off. We were entrusted to manage those engagements completely.",
    detail:
      "What began as advice on individual engagements grew into full ownership: planning, managing and steering the engagements through to delivery.",
  },
  {
    id: "rad-iot",
    tag: "Rapid Development",
    title: "RAD for IoT",
    text: "How about developing 2 applications with just 2 developers within a 15 days deadline? Impossible, eh? We did that.",
    detail:
      "Using our blueprint-led, component-based approach, a two-person team delivered two working IoT applications inside a fifteen-day deadline.",
  },
];

export const testimonials = [
  {
    quote:
      "Acism is more than a service provider. They have become partners, a value that not all companies offer. The most valuable assets of a company are those that Acism is capable of delivering. Business excellence is achieved by communication, company values and mutual trust.",
    name: "Jesús Mutiloa Egüés",
    org: "Asociación Española de Abastecimientos de Agua y Saneamiento",
    country: "Spain",
  },
  {
    quote:
      "Acism is truly doing a wonderful job in the age of communications. As with our case, they helped and guided us to create a good website. As we were new to the field, they supported us and encouraged us to go online. Acism is really working professionally and helping other individuals and organisations by providing commendable help.",
    name: "Acism client",
    org: "Name to be confirmed",
    country: "",
  },
];

export const industries = [
  {
    id: "edtech",
    icon: GraduationCap,
    title: "EdTech",
    text: "Learning platforms and AI-assisted teaching tools, from early proofs of concept to full products.",
    caseId: "genai-edtech",
  },
  {
    id: "manufacturing",
    icon: Factory,
    title: "Manufacturing",
    text: "Simple, dependable software that digitalizes shop-floor and back-office processes.",
    caseId: "manufacturing",
  },
  {
    id: "gaming",
    icon: Gamepad2,
    title: "Gaming",
    text: "Re-engineering fast-grown applications so they scale without runaway cloud costs.",
    caseId: "gaming-modernization",
  },
  {
    id: "hr-tech",
    icon: Users,
    title: "HR Tech",
    text: "Language intelligence that turns HR knowledge and competency frameworks into digital assets.",
    caseId: "nlp-hr",
  },
  {
    id: "iot",
    icon: Cpu,
    title: "IoT",
    text: "Rapid development of connected applications when timelines and teams are tight.",
    caseId: "rad-iot",
  },
];

export const blogPosts = [
  {
    id: "entry-level-jobs",
    short: "Entry level jobs",
    title: "Entry level jobs in software: what really matters",
    summary:
      "The skills that help new engineers grow are not the ones most job listings ask for.",
    body: [
      "Entry level roles are often described as a list of languages and frameworks. In practice, the people who grow fastest are the ones who learn to understand a whole system: how a request travels through it, where the data lives and why it was designed that way.",
      "A visual model of the application makes that learning much quicker. When newcomers can see the structure, they contribute sooner and with more confidence.",
    ],
  },
  {
    id: "maintaining-legacy",
    short: "Maintaining legacy",
    title: "Maintaining legacy applications without fear",
    summary: "Why old systems become hard to change, and what makes them maintainable again.",
    body: [
      "Legacy applications are rarely bad software. They are successful software that has outlived the knowledge of how it works. Every change then becomes a risk, and teams slow down to stay safe.",
      "Re-engineering restores that knowledge. Once the structure is visible and well separated, enhancements become routine again instead of a gamble.",
    ],
  },
  {
    id: "project-estimation",
    short: "Project estimation",
    title: "Project estimation that holds up",
    summary: "Estimates fail when the work is not understood. A blueprint changes that.",
    body: [
      "Most estimates go wrong because the scope is described in words that each person reads differently. The gaps only show up once development is under way.",
      "Estimating from a blueprint breaks the work into visible, countable parts. Both sides can see what is included, which makes the estimate something you can hold a project to.",
    ],
  },
];
