import { Skill, Experience, ImpactHighlight, Service, PersonalFact } from "./types";

export const IMPACT_HIGHLIGHTS: ImpactHighlight[] = [
  {
    metric: "Nearly 4×",
    metricLabel: "Membership Growth",
    headline: "Creating an enterprise growth engine.",
    story: "Inherited a product that had been deprioritized for years. As a 4 person team, we rebuilt the go-to-market motion - redesigning and training on pricing methodologies, training 30+ sales teams on consultative strategies, and leading cross-functional coordination across dozens of teams. Membership has nearly quadrupled over 4 years, alongside brag-worthy profitability figures.",
    category: "GTM & Growth"
  },
  {
    metric: "1,000+",
    metricLabel: "Hours Saved",
    headline: "Modernized an entire post-sale process.",
    story: "Took on a post-sale process that was manual, inconsistent, and bogged down by legacy paperwork — creating friction for sales, clients, and brokers alike. Led a cross-functional overhaul across legal, compliance, sales, and implementation teams spanning 14+ markets: cut redundancies and page count, standardized documentation across states, and drove DocuSign adoption against real internal resistance. Result: 1,000+ hours saved annually across 30+ teams, and a faster experience for every client and broker in the process.",
    category: "Process & Change Management"
  },
  {
    metric: "500+",
    metricLabel: "Enabled Peers",
    headline: "Turned product knowledge into a company-wide capability.",
    story: "Served as a product expert for 500+ employees through a central support inbox, turning recurring questions into training and product fixes. The result: teams that can clearly explain our value proposition and simplify complex conversations with external partners.",
    category: "Product Enablement"
  },
  {
    metric: "2×",
    metricLabel: "Market Scale",
    headline: "Grew and managed a $15M+ portfolio.",
    story: "Joined Elevance Health to help launch the Colorado level-funded market. Built robust pricing frameworks, trained sales teams on level funding and ASO concepts, developed broker-specific strategies, and personally managed a $15M+ portfolio — all while the market more than doubled in size and continuously exceeded profitability targets.",
    category: "Risk Management & Finance"
  }
];

export const SKILL_CATEGORIES = [
  {
    title: "Strategy & Market Intelligence",
    skills: [
      "Competitive Analysis",
      "Go-To-Market Strategy",
      "Pricing Strategy",
      "Market Research",
      "Financial Analysis",
      "Business Case Development",
      "Competitive Positioning"
    ]
  },
  {
    title: "Product Operations",
    skills: [
      "Cross-Functional Program Management",
      "Requirements Gathering",
      "Roadmapping",
      "New Program/Pilot Launch",
      "QA & Testing",
      "Product Ownership",
      "Scrum Master (Certified)",
      "Sales Enablement"
    ]
  },
  {
    title: "Cross-Functional Leadership",
    skills: [
      "Matrix Management",
      "Stakeholder Alignment",
      "Executive Presentations",
      "Change Management",
      "Process Mapping & Workflow Redesign",
      "Operational Excellence",
      "Influencing Without Authority"
    ]
  },
  {
    title: "Data & Analytics",
    skills: [
      "Risk Assessment & Segmentation",
      "Predictive Model Evaluation",
      "Claims Data Analysis",
      "Attrition Analysis",
      "Google Data Analytics (Certified)",
      "Data Storytelling",
      "Anomaly Detection"
    ]
  },
  {
    title: "Tools & Platforms",
    skills: [
      "Salesforce Lightning",
      "Smartsheet",
      "Airtable",
      "Notion",
      "Microsoft Visio",
      "Adobe Creative Suite",
      "Microsoft Suite",
      "Google Workspace",
      "Lucidcharts",
      "SharePoint",
      "HTML/CMS"
    ]
  },
  {
    title: "AI & Emerging Tech",
    skills: [
      "Claude Co-work",
      "Claude Code",
      "ChatGPT",
      "NotebookLM",
      "Gemini",
      "AI Context and Prompt Engineering",
      "AI Prototyping & Development",
      "AI Workflow Automation"
    ]
  }
];

export const CAREER_TIMELINE: Experience[] = [
  {
    company: "Elevance Health",
    title: "Senior Business Change Manager",
    dates: "November 2025 – Present",
    location: "Denver, CO (Remote)",
    bullets: [
      "As a 4-person team, nearly quadrupled product membership over 4 years by rebuilding the go-to-market strategy, transforming pricing methodologies, building tools across departments, process improvements, and sales enablement across 14+ markets.",
      "Refreshed and significantly expanded the team's competitive analysis in 2026, drawing on six focus markets and 60+ Sales and Underwriting partners — the leadership presentation helped elevate billing and plan flexibility as strategic priorities.",
      "Ran an attrition analysis across 98 terminated accounts — cleaning and reclassifying the underlying data, then presenting findings to leadership, who built training and communication action plans from the recommendations.",
      "Coordinate execution across 30+ teams and 10+ departments — Legal, Compliance, Finance, Sales, Engineering, Actuarial, and Underwriting — reporting progress, risks, and KPI outcomes directly to the Senior Leadership Team.",
      "Automated the data gathering and file preparation behind account renewals with an AI and Power Automate workflow, now adopted by risk analyst teams across the nation."
    ]
  },
  {
    company: "Elevance Health",
    title: "Business Change Manager",
    dates: "September 2022 – November 2025",
    location: "Denver, CO (Remote)",
    bullets: [
      "Led a post-sale process redesign across 14 markets and 28 sales support teams — cutting paperwork from 22 pages to 14, implementing DocuSign with Salesforce, and saving roughly 1 hour per new client for 80+ internal employees.",
      "Built the organization's first competitive intelligence model, benchmarking pricing, offerings, and GTM against national competitors, and presented it to VPs and state leadership. This became the team's strategy reference, driving changes to billing terms, pricing guidance, sales training, and client-experience processes.",
      "Redirected two proposed growth strategies, including a new-state expansion, with data-backed analysis of provider costs, chronic illness prevalence, claims volatility, and physician density — avoiding large-scale profit losses.",
      "Aligned 42 teams on a single enterprise discount program, consolidating 14 state versions and marketing flyers into one and ending an annual state-by-state update cycle.",
      "Guided engineers as one of two primary end users of a new enterprise rating platform, translating pricing logic into technical requirements — now used daily by about 100 analysts."
    ]
  },
  {
    company: "Elevance Health",
    title: "Lead Risk & Underwriting Analyst",
    dates: "November 2019 – September 2022",
    location: "Denver, CO",
    bullets: [
      "Managed a rapidly growing, $15M+ block of business in the Colorado market, which doubled in scale during tenure, while exceeding profitability targets through data-informed pricing and continuous competitive analysis.",
      "Caught a systemic pharmacy claims underpricing flaw in a third-party predictive risk model that no one else, internal or external, had caught first — independently investigated 20+ affected cases, quantified the financial exposure, and escalated a formal analysis directly to the vendor, who confirmed the issue and shipped a patch.",
      "Built a broker tracking and evaluation framework connecting underwriting and sales that was adopted organically across the company and embedded in renewal workflows.",
      "Launched two new product offerings based on original market analysis, serving as the market's go-to product expert."
    ]
  },
  {
    company: "Cigna Healthcare",
    title: "Risk & Underwriting Analyst",
    dates: "January 2017 – November 2019",
    location: "Denver, CO",
    bullets: [
      "Applied advanced analytics to optimize profitability and retention for a multi-million-dollar book of commercial health insurance in the competitive Northern California market.",
      "Collaborated and negotiated with 20+ business partners daily to achieve new business goals while managing financial risk across groups under 500 lives."
    ]
  }
];

export const EDUCATION = {
  degree: "Bachelor of Science in Finance",
  school: "University of Kansas (School of Business)",
  additional: [
    "Certified ScrumMaster (CSM)",
    "Google Data Analytics Certificate",
    "40+ hours Project Management & Leadership Coursework"
  ]
};

export const PERSONAL_FACTS: PersonalFact[] = [
  { icon: "🌍", label: "8 countries, 25 states and counting" },
  { icon: "🐾", label: "Foster parent to 40+ dogs and cats" },
  { icon: "💰", label: "Financial independence advocate" }
];

export const SERVICES: Service[] = [
  {
    id: "project",
    title: "Project Execution & Operational Management",
    headline: "Enterprise-level rigor for your most important business and personal initiatives.",
    body: "Big ideas rarely fail from a lack of vision—they stall out under too many moving parts. My day job is leading cross-functional teams through complex, high-stakes enterprise initiatives. I bring that exact operational discipline, timeline clarity, and execution speed to your small business or personal life. Whether you're launching something new, overhauling a messy workflow, or staring down a massive life transition, I step in to map the plan, set up the right tools and automations, manage the milestones, and carry the project across the finish line.",
    whatsIncluded: [
      "Launching a new product, course, or service",
      "Untangling messy workflows into repeatable team SOPs",
      "Setting up clean Notion, Asana, or ClickUp boards",
      "Managing website redesigns from kickoff to launch",
      "Quarterbacking a complex move or home renovation",
      "Automating repetitive admin tasks across your tools",
      "Turning a stalled side hustle into reality",
      "Organizing scattered family records and digital files"
    ],
    iconName: "CheckSquare"
  },
  {
    id: "finance",
    title: "Personal Finance Coaching",
    headline: "Clarity on your money — without the jargon.",
    body: "With a Finance degree, years of corporate underwriting experience, and a personal milestone of reaching Coast FIRE (Financial Independence, Retire Early), I'm passionate about helping people build financial strategies that actually serve their lives. Whether you want to build a budget that makes sense, demystify your investment landscape, stress-test a major financial decision, or just get organized, I provide clean, objective spreadsheets and clear plans to help you move forward with confidence.\n\nNote: I am not a licensed financial advisor; I offer educational support, financial literacy, and strategic organization.",
    whatsIncluded: [
      "Building a realistic, jargon-free household budget",
      "Modeling the math behind a career pivot",
      "Mapping out a custom Coast FIRE roadmap",
      "Creating clean cash-flow trackers in Google Sheets",
      "Organizing scattered retirement and investment accounts",
      "Building a stress-free debt payoff timeline",
      "Merging finances cleanly before marriage or cohabitation",
      "Separating business and personal cash flow cleanly"
    ],
    iconName: "Coins"
  },
  {
    id: "creative",
    title: "Creative & Special Projects",
    headline: "Visual polish and structured materials, made with care.",
    body: "Great ideas deserve presentation that matches their impact. Whether you need donor-ready fundraising packets, eye-catching event flyers, custom digital graphics, or a beautifully formatted handbook, I pair structural clarity with clean, modern design. I love helping non-profits, local initiatives, and creative individuals translate messy drafts and raw ideas into cohesive, polished materials you're proud to share.",
    whatsIncluded: [
      "Designing donor-ready fundraising packets and one-pagers",
      "Turning rough notes into polished digital handbooks",
      "Creating eye-catching flyers for local community events",
      "Building clean, modern pitch decks for founders",
      "Designing cohesive social media and event graphics",
      "Formatting training manuals and client welcome guides",
      "Refreshing outdated brochures, menus, or program booklets",
      "Polishing presentations so your message lands clearly"
    ],
    iconName: "Sparkles"
  },
  {
    id: "travel",
    title: "Travel Planning",
    headline: "Trips that actually come together.",
    body: "I've planned international trips for groups of 2 to 12 across Portugal, Spain, Costa Rica, Mexico, Canada, Hawaii, and dozens of US destinations — including a 10-day micro-wedding in a remote corner of Costa Rica. I research obsessively, build detailed itineraries, and establish the right contingencies so things go smoothly even when travel plans pivot. If you have an adventure on the horizon and you want someone to handle the heavy lifting so you can just show up and enjoy, let's talk.",
    whatsIncluded: [
      "Building day-by-day itineraries for international group trips",
      "Planning logistics for destination weddings and milestones",
      "Coordinating multi-generational family vacations without the stress",
      "Mapping out scenic, multi-stop road trip routes",
      "Researching accommodations, transfers, and local hidden gems",
      "Organizing small company retreats or team offsites",
      "Creating backup plans so travel pivots smoothly",
      "Designing custom solo adventures or sabbatical trips"
    ],
    iconName: "Compass"
  }
];
