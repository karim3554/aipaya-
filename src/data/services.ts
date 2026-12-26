export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceDefinition {
  slug: string;
  number: string;
  shortTitle: string;
  quoteOption: string;
  title: string;
  searchTitle: string;
  headline: string;
  summary: string;
  startingPrice: string;
  timelineRange: string;
  pricingNote: string;
  metaDescription: string;
  heroVideo: string;
  heroPoster: string;
  featureImage: string;
  featureImageAlt: string;
  whoNeedsIt: { title: string; description: string }[];
  solutionsBuilt: string[];
  technologies: string[];
  problemsSolved: string[];
  deliverables: string[];
  useCases: { title: string; description: string }[];
  process: ServiceProcessStep[];
  relatedSlugs: string[];
  faqs: ServiceFaq[];
}

export const SERVICES: ServiceDefinition[] = [
  {
    slug: "website-development",
    number: "01",
    shortTitle: "Website Development",
    quoteOption: "Website Development",
    title: "Website Development and Redesign",
    searchTitle: "Custom Website Development & Business Website Redesign Services",
    headline: "Custom business websites built for clarity and mobile speed with direct inquiries",
    summary:
      "Custom business websites and corporate platforms alongside e-commerce storefronts and full website redesigns built on clean responsive web architecture",
    startingPrice: "Starting from $990",
    timelineRange: "Estimated 2 to 4 weeks",
    pricingNote: "Final investment depends on the written project scope",
    metaDescription:
      "AIPaya provides custom website development and business website redesign services, including responsive corporate websites, e-commerce storefronts, and high-speed landing pages.",
    heroVideo: "/videos/service-website-dev-v3.mp4",
    heroPoster: "/images/poster-website-dev-v3.jpg",
    featureImage: "/images/poster-website-dev-v3.jpg",
    featureImageAlt: "Editorial desktop and mobile responsive website showcase in warm studio lighting",
    whoNeedsIt: [
      {
        title: "Service and B2B companies",
        description: "Businesses whose current site feels dated or hides what they offer and makes it difficult for prospects to request a quote on mobile",
      },
      {
        title: "New brands launching online",
        description: "Founders who need a credible and fast search-ready website structure from day one rather than a brittle page-builder template",
      },
      {
        title: "Growing e-commerce sellers",
        description: "Retailers needing faster product browsing with clearer merchandising and reliable checkout integration",
      },
    ],
    solutionsBuilt: [
      "Custom multi-page business and corporate websites",
      "Full website redesign and UX modernization",
      "Campaign and product-launch landing pages",
      "E-commerce storefronts with secure payment integration",
      "Accessible and responsive marketing sites with structured contact flows",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Semantic HTML5", "Stripe Checkout", "Core Web Vitals Tuning"],
    problemsSolved: [
      "Outdated websites that reduce trust before a prospective customer ever gets in touch",
      "Slow and bloated legacy templates that lose mobile visitors and perform poorly in search",
      "Unclear page messaging that fails to explain services within the first few seconds",
      "Fragile drag-and-drop builders that break layouts whenever content needs to grow",
    ],
    deliverables: [
      "Custom business and corporate website architecture",
      "Full website redesign and UX modernization",
      "Focused landing pages and campaign microsites",
      "E-commerce storefronts with secure checkout integrations",
      "Responsive mobile-first engineering across phones and tablets and desktops",
      "Technical performance and accessibility with complete metadata setup",
    ],
    useCases: [
      {
        title: "Corporate and Service Business Redesign",
        description:
          "Replacing an outdated brochure site with clear service pages and readable mobile typography paired with structured inquiry capture",
      },
      {
        title: "E-Commerce and Direct Storefronts",
        description:
          "Fast and visually clear product catalogs built for smooth mobile browsing with organized categories and direct checkout",
      },
      {
        title: "High-Intent Campaign Landing Pages",
        description:
          "Focused landing pages engineered to answer buyer questions clearly and turn visits into qualified inquiries",
      },
    ],
    process: [
      {
        step: "01",
        title: "Discovery and Positioning",
        description: "Audit your current site and target audience intent along with key buyer questions and primary conversion paths",
      },
      {
        step: "02",
        title: "Structure and Visual Direction",
        description: "Define page hierarchy and responsive layout systems alongside typography and motion rules",
      },
      {
        step: "03",
        title: "Development and Optimization",
        description: "Build clean semantic and accessible frontend and server code tuned for fast mobile loading",
      },
      {
        step: "04",
        title: "QA Launch and Handover",
        description: "Test across screen sizes and verify forms and metadata before deploying cleanly with documentation",
      },
    ],
    relatedSlugs: ["web-application-development", "ai-business-automation", "ai-video-creative-production"],
    faqs: [
      {
        question: "Do you handle both brand-new websites and full redesigns of existing sites?",
        answer:
          "Yes website development and website redesign are handled as one unified service at AIPaya whether launching a new company presence or modernizing an established website while keeping important content and URL structure intact",
      },
      {
        question: "How is a custom website different from a standard template?",
        answer:
          "A custom site is structured specifically around your services and customer questions with fast mobile performance rather than forcing your content into bloated themes filled with unnecessary scripts",
      },
      {
        question: "Will our website perform smoothly on mobile devices?",
        answer:
          "Every website is designed and verified mobile-first by checking readable type sizes and touch-friendly navigation with zero horizontal overflow across phones and tablets and desktops",
      },
      {
        question: "Can we expand our website with new pages later?",
        answer:
          "Yes modular components and clean data structures make it straightforward to add new service pages or guides without breaking existing layouts",
      },
      {
        question: "How are website scope and project investment determined?",
        answer:
          "Every website is scoped individually after a written discovery brief based on page count and content readiness alongside custom integrations such as e-commerce or booking flows so you receive a clear milestone proposal before work begins",
      },
      {
        question: "What factors affect the delivery timeline for a website?",
        answer:
          "Timeline depends on the number of custom page templates and whether copy and brand assets are ready along with third-party integrations and stakeholder review speed with realistic milestone dates agreed in writing up front",
      },
      {
        question: "Who owns the website code and assets once the project is complete?",
        answer:
          "You receive full ownership of the custom source code and design assets alongside repository access and deployment configuration upon project completion with no proprietary platform lock-in",
      },
      {
        question: "What support and handover do we receive after launch?",
        answer:
          "Every launch includes deployment documentation and an architecture walkthrough so your team can operate the site independently alongside optional ongoing maintenance or iterative page additions when needed",
      },
    ],
  },
  {
    slug: "web-application-development",
    number: "02",
    shortTitle: "Web Applications",
    quoteOption: "Web Application Development",
    title: "Web Application and SaaS Development",
    searchTitle: "Custom Web Application & SaaS Platform Development Services",
    headline: "Custom SaaS platforms and client portals with internal dashboards built for real workflows",
    summary:
      "Full-stack engineering for custom web applications and multi-tenant SaaS products alongside business dashboards and API-connected operational platforms",
    startingPrice: "Starting from $4,900",
    timelineRange: "Estimated 6 to 10 weeks",
    pricingNote: "Final investment depends on the written project scope",
    metaDescription:
      "Custom web application development and SaaS platform engineering by AIPaya. Build dashboards, customer portals, booking systems, and API-integrated business software.",
    heroVideo: "/videos/service-webapp-dev-v2.mp4",
    heroPoster: "/images/poster-webapp-dev-v2.jpg",
    featureImage: "/images/poster-webapp-dev-v2.jpg",
    featureImageAlt: "SaaS operations console with live throughput analytics, webhook stream, and workflow pipeline",
    whoNeedsIt: [
      {
        title: "SaaS founders",
        description: "Entrepreneurs building subscription web software with user accounts and billing alongside dashboards and scalable database architecture",
      },
      {
        title: "Operations-driven businesses",
        description: "Companies outgrowing spreadsheets and disconnected tools that need a unified portal or internal workflow system",
      },
      {
        title: "Client-service organizations",
        description: "Businesses giving customers self-service access to invoices and booking schedules or shared documents and project status",
      },
    ],
    solutionsBuilt: [
      "Multi-tenant B2B and B2C SaaS applications",
      "Role-based internal operations dashboards",
      "Customer and partner self-service portals",
      "Booking and scheduling with resource management platforms",
      "Custom approval workflows and API integration hubs",
    ],
    technologies: ["Next.js App Router", "React", "TypeScript", "Node.js", "Python FastAPI", "PostgreSQL", "Prisma ORM", "REST and Webhooks", "Zod"],
    problemsSolved: [
      "Off-the-shelf software that forces teams into clumsy workarounds and scattered spreadsheets",
      "Disconnected tools that require manual re-entry across billing and CRM and operations",
      "Slow legacy web apps that create bottlenecks for staff productivity and customer self-service",
      "Early prototypes lacking validation or role permissions and structured database models",
    ],
    deliverables: [
      "Full-stack SaaS platform architecture and implementation",
      "Role-based business dashboards and operational consoles",
      "Self-service customer and partner portals",
      "Booking and scheduling with resource management systems",
      "Custom workflow applications and approval pipelines",
      "REST and webhook integrations with payment and CRM or ERP APIs",
    ],
    useCases: [
      {
        title: "B2B SaaS Product Engineering",
        description:
          "Taking a validated software concept from data modeling and authentication to a subscription-ready web application",
      },
      {
        title: "Client and Operations Portals",
        description:
          "Giving customers direct visibility into orders and invoices alongside milestones while reducing repetitive support emails",
      },
      {
        title: "Internal Workflow Systems",
        description:
          "Replacing error-prone spreadsheets with structured and permissioned web tools tailored to how your business operates",
      },
    ],
    process: [
      {
        step: "01",
        title: "Requirements and Data Modeling",
        description: "Map user roles and core workflows alongside database entities and third-party API dependencies",
      },
      {
        step: "02",
        title: "Interface and Interaction Design",
        description: "Design clear operational views and form flows with validation states and responsive layouts",
      },
      {
        step: "03",
        title: "Full-Stack Implementation",
        description: "Build typed APIs and PostgreSQL schemas with authentication and frontend interfaces in structured milestones",
      },
      {
        step: "04",
        title: "Testing Security and Deployment",
        description: "Verify critical flows and enforce server-side checks before deploying to production with documentation",
      },
    ],
    relatedSlugs: ["desktop-application-development", "mobile-app-development", "ai-business-automation"],
    faqs: [
      {
        question: "What technology stack do you use for custom web applications?",
        answer:
          "We primarily build with TypeScript and Next.js alongside React and Node.js or Python backends backed by PostgreSQL and Prisma ORM so your application stays straightforward to maintain",
      },
      {
        question: "Can a web application integrate with our existing CRM or payment systems?",
        answer:
          "Yes we build signed webhook handlers and REST integrations for payment processors such as Stripe alongside accounting tools and CRMs or custom internal APIs",
      },
      {
        question: "Do you implement authentication and role-based permissions?",
        answer:
          "Yes operational web applications are structured with secure session handling and explicit server-enforced role boundaries alongside input validation and audit-friendly database tables",
      },
      {
        question: "Can we start with a focused first release and expand later?",
        answer:
          "Yes we commonly scope an initial core workflow release on a clean schema and API foundation so additional modules can be added smoothly in future phases",
      },
      {
        question: "How do you scope and price a custom web application or SaaS build?",
        answer:
          "We scope each platform individually after reviewing user roles and core workflows alongside database complexity and third-party APIs so scope boundaries and milestone investment are defined clearly before engineering starts",
      },
      {
        question: "What determines how long web application development takes?",
        answer:
          "Delivery duration depends on the number of distinct workflows and role permissions along with external API integrations and QA requirements which we map into transparent build milestones during discovery",
      },
      {
        question: "Do we own the full source code and database schema after completion?",
        answer:
          "Yes upon completion your organization owns the entire custom codebase and database schema alongside infrastructure scripts and documentation with full repository handover",
      },
      {
        question: "How is post-launch support and ongoing feature work handled?",
        answer:
          "We deliver written technical documentation and deployment runbooks at handover so your internal engineers can run the platform while offering structured post-launch maintenance and phased feature iterations as your product grows",
      },
    ],
  },
  {
    slug: "desktop-application-development",
    number: "03",
    shortTitle: "Desktop Applications",
    quoteOption: "Desktop Application Development",
    title: "Desktop Software Development",
    searchTitle: "Custom Windows & macOS Desktop Application Development Services",
    headline: "Responsive Windows and macOS software built for local-first and demanding workflows",
    summary:
      "Native and cross-platform Windows and macOS desktop applications alongside offline-capable operational tools and custom business management software",
    startingPrice: "Starting from $3,900",
    timelineRange: "Estimated 6 to 10 weeks",
    pricingNote: "Final investment depends on the written project scope",
    metaDescription:
      "AIPaya develops custom Windows and macOS desktop applications, offline-first business software, local file processing tools, and internal desktop utilities.",
    heroVideo: "/videos/service-desktop-dev-v2.mp4",
    heroPoster: "/images/poster-desktop-dev-v2.jpg",
    featureImage: "/images/poster-desktop-dev-v2.jpg",
    featureImageAlt: "Windows and macOS desktop application workspace with local-first SQLite and command palette",
    whoNeedsIt: [
      {
        title: "Field and low-connectivity operations",
        description: "Teams needing software that works reliably without an active internet connection and syncs automatically later",
      },
      {
        title: "Data and file-heavy businesses",
        description: "Organizations handling large local files or batch imports and reporting workflows that exceed browser memory limits",
      },
      {
        title: "Companies replacing legacy tools",
        description: "Businesses running outdated Windows utilities that need modern interfaces with maintainability and reliable installers",
      },
    ],
    solutionsBuilt: [
      "Cross-platform Windows and macOS desktop apps",
      "Offline-first business management and inventory tools",
      "Local file conversion and batch processing with reporting utilities",
      "Internal desktop workstations connected to cloud APIs",
      "Signed installers with structured update channels",
    ],
    technologies: ["Electron and Tauri", "TypeScript", "React", "Python", "Local-First SQLite", "REST Sync APIs", "Signed Installers"],
    problemsSolved: [
      "Browser-only tools that stall when internet connectivity drops or slows down",
      "High-volume local file or hardware tasks restricted by browser sandbox limits",
      "Aging legacy Windows utilities that crash or break on newer OS releases",
      "Sensitive internal workflows requiring local-first storage with controlled synchronization",
    ],
    deliverables: [
      "Windows and macOS desktop application builds",
      "Offline-first architecture with optional cloud synchronization",
      "Business management and operational tracking software",
      "Local file processing and batch automation utilities",
      "Packaged installers and update delivery configuration",
      "Integration with local peripherals and remote databases",
    ],
    useCases: [
      {
        title: "Offline-Capable Field and Operations Software",
        description:
          "Applications that run continuously without internet access and synchronize queued records cleanly once connectivity returns",
      },
      {
        title: "Internal Management and Production Tools",
        description:
          "Keyboard-friendly and low-latency desktop workspaces built for staff managing large daily record sets or local files",
      },
      {
        title: "Modernizing Legacy Desktop Software",
        description:
          "Rebuilding outdated desktop tools on maintainable cross-platform foundations compatible with current Windows and macOS releases",
      },
    ],
    process: [
      {
        step: "01",
        title: "Workflow and OS Audit",
        description: "Confirm target operating systems and offline storage rules along with local file access and IT deployment policies",
      },
      {
        step: "02",
        title: "Architecture and UI Design",
        description: "Design clean desktop views and local SQLite schemas with conflict-safe sync rules and keyboard navigation",
      },
      {
        step: "03",
        title: "Engineering and Optimization",
        description: "Build fast startup flows with low memory overhead and clear local error recovery",
      },
      {
        step: "04",
        title: "Packaging and Release Delivery",
        description: "Produce Windows and macOS installers alongside update configuration and operational handover docs",
      },
    ],
    relatedSlugs: ["web-application-development", "ai-business-automation", "mobile-app-development"],
    faqs: [
      {
        question: "Can one desktop codebase target both Windows and macOS?",
        answer:
          "Yes depending on performance and OS integration needs we engineer cross-platform desktop software that runs cleanly on both Windows and macOS from one unified codebase",
      },
      {
        question: "Can the software work completely offline?",
        answer:
          "Yes using local-first SQLite storage users can create and query records offline with optional queued synchronization to a cloud server when online",
      },
      {
        question: "Can a desktop app sync with our existing web dashboard or database?",
        answer:
          "Yes desktop applications communicate securely with REST APIs and PostgreSQL-backed services or internal servers to keep records aligned across platforms",
      },
      {
        question: "How are updates distributed after installation?",
        answer:
          "Applications are packaged with signed installers and structured update workflows so users receive releases cleanly without manual re-installation",
      },
      {
        question: "How are desktop software scope and investment determined?",
        answer:
          "Desktop projects are scoped individually after reviewing target operating systems and offline data requirements alongside local hardware or cloud sync needs so every milestone and deliverable is transparent from the start",
      },
      {
        question: "What factors influence the timeline for building desktop software?",
        answer:
          "Timeline depends on whether both Windows and macOS are targeted alongside local storage and sync complexity and OS packaging or code-signing requirements with milestones confirmed after technical discovery",
      },
      {
        question: "Who owns the desktop application source code and installers?",
        answer:
          "Your organization receives full ownership of all custom source code and build scripts alongside installer packaging configurations and documentation upon project completion",
      },
      {
        question: "What documentation and post-release support are provided?",
        answer:
          "Handover includes build and release documentation plus operational guides for your IT team with optional ongoing maintenance for OS updates and new workflow modules",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    number: "04",
    shortTitle: "Mobile Apps",
    quoteOption: "Mobile App Development",
    title: "Mobile App Development",
    searchTitle: "Custom iOS & Android Mobile App Development Services",
    headline: "Polished iOS and Android applications engineered for everyday usability",
    summary:
      "Customer-facing mobile products and business companion apps built across iOS and Android for responsiveness and offline resilience",
    startingPrice: "Starting from $5,900",
    timelineRange: "Estimated 6 to 12 weeks",
    pricingNote: "Final investment depends on the written project scope",
    metaDescription:
      "Custom mobile app development for iOS and Android by AIPaya. Build cross-platform customer apps, SaaS mobile companions, and field workforce applications.",
    heroVideo: "/videos/service-mobile-dev-v2.mp4",
    heroPoster: "/images/poster-mobile-dev-v2.jpg",
    featureImage: "/images/poster-mobile-dev-v2.jpg",
    featureImageAlt: "Dual iOS and Android smartphone interfaces showing synchronized mobile product dashboards",
    whoNeedsIt: [
      {
        title: "Product startups",
        description: "Founders launching consumer or B2B mobile apps across iOS and Android without maintaining two separate codebases",
      },
      {
        title: "Existing web and SaaS platforms",
        description: "Companies extending their browser-based product into a responsive mobile companion with push notifications",
      },
      {
        title: "Mobile and field teams",
        description: "Businesses giving staff on-site tools to capture updates and photos or field records directly from a smartphone",
      },
    ],
    solutionsBuilt: [
      "Cross-platform iOS and Android customer applications",
      "Booking and account management with messaging mobile apps",
      "Field-service and mobile workforce companion tools",
      "SaaS mobile companions synced with web dashboards",
      "Backend APIs and admin consoles paired with mobile releases",
    ],
    technologies: ["React Native and Expo", "TypeScript", "iOS and Android Builds", "Offline Caching", "Push Notifications", "REST APIs and PostgreSQL"],
    problemsSolved: [
      "Sluggish mobile web wrappers that frustrate users with poor navigation and clunky gestures",
      "High costs from managing fragmented iOS and Android codebases early in a product lifecycle",
      "Mobile experiences that fail to stay synchronized with web dashboards and backend records",
      "Confusing onboarding flows that cause drop-off before users reach core functionality",
    ],
    deliverables: [
      "iOS and Android cross-platform mobile applications",
      "Customer-facing mobile products and companion apps",
      "Internal field-service and business mobile tools",
      "Push notifications with offline caching and secure authentication",
      "Backend API development and real-time data synchronization",
      "App Store and Google Play build and submission preparation",
    ],
    useCases: [
      {
        title: "Customer-Facing Mobile Products",
        description:
          "Intuitive consumer or B2B apps designed for repeat engagement and booking or direct account access",
      },
      {
        title: "Field and Mobile Workforce Apps",
        description:
          "Focused mobile tools enabling on-site staff to capture photos and update statuses while syncing records immediately",
      },
      {
        title: "SaaS Mobile Companions",
        description:
          "Extending an existing web platform to iOS and Android with shared authentication and timely notifications",
      },
    ],
    process: [
      {
        step: "01",
        title: "Product Scope and User Journeys",
        description: "Define core screens and offline behaviors alongside authentication and backend API requirements",
      },
      {
        step: "02",
        title: "Mobile UX and Prototyping",
        description: "Design thumb-friendly navigation with clear typography and predictable mobile interaction states",
      },
      {
        step: "03",
        title: "App and API Development",
        description: "Build resilient iOS and Android screens connected to validated low-latency backend services",
      },
      {
        step: "04",
        title: "Device Testing and Store Readiness",
        description: "Test across screen sizes and prepare release builds alongside privacy disclosures and store metadata",
      },
    ],
    relatedSlugs: ["web-application-development", "desktop-application-development", "ai-business-automation"],
    faqs: [
      {
        question: "Do you develop for both iOS and Android?",
        answer:
          "Yes we build cross-platform mobile applications targeting both iOS and Android from one unified codebase while adding native integrations wherever platform capabilities require them",
      },
      {
        question: "Can you also build the backend API and web admin console?",
        answer:
          "Yes we design the mobile app together with its API and database alongside authentication and a web admin panel so all parts operate as one coherent system",
      },
      {
        question: "Do you help prepare App Store and Google Play submissions?",
        answer:
          "Yes we prepare release builds and compliance checklists along with privacy disclosures and asset specifications for both Apple App Store and Google Play review",
      },
      {
        question: "Can the mobile app support offline usage?",
        answer:
          "Yes critical screens and actions can cache data locally and queue updates until network connectivity returns",
      },
      {
        question: "How do you scope and determine investment for a mobile app project?",
        answer:
          "Each mobile app is scoped individually after mapping core screens and backend API needs alongside native device features and store submission requirements so you get a clear written milestone plan before development begins",
      },
      {
        question: "What affects the delivery timeline of an iOS and Android app?",
        answer:
          "Timeline depends on screen complexity and whether a new backend API is being built alongside offline sync needs and App Store or Google Play review cycles with realistic milestone schedules agreed during discovery",
      },
      {
        question: "Do we receive full ownership of the mobile app codebase and store accounts?",
        answer:
          "Yes apps are published under your own Apple and Google developer accounts and you receive full ownership of the custom mobile codebase and backend services upon completion",
      },
      {
        question: "What happens after launch if we need updates or new features?",
        answer:
          "We provide complete build and release documentation at handover so your team owns deployment while offering ongoing maintenance for iOS and Android OS updates alongside planned feature releases",
      },
    ],
  },
  {
    slug: "ai-business-automation",
    number: "05",
    shortTitle: "AI and Automation",
    quoteOption: "AI & Business Automation",
    title: "AI Agent and Business Process Automation",
    searchTitle: "AI Automation Services & Custom AI Agent Development",
    headline: "Guarded AI agents and automated workflows built for daily operational reliability",
    summary:
      "Custom AI agents and grounded customer support assistants alongside document extraction pipelines and API-connected business process automation under human oversight",
    startingPrice: "Starting from $1,490",
    timelineRange: "Estimated 2 to 4 weeks",
    pricingNote: "Final investment depends on the written project scope",
    metaDescription:
      "AI automation services and custom AI agent development by AIPaya. Automate customer support triage, CRM updates, document extraction, and multi-step business workflows.",
    heroVideo: "/videos/service-ai-automation-v2.mp4",
    heroPoster: "/images/poster-ai-automation-v2.jpg",
    featureImage: "/images/poster-ai-automation-v2.jpg",
    featureImageAlt: "AI agent workflow orchestration graph with knowledge grounding, schema validation, and human approval",
    whoNeedsIt: [
      {
        title: "Support and service teams",
        description: "Businesses answering repetitive customer inquiries across email and chat and intake forms every day",
      },
      {
        title: "Sales and operations teams",
        description: "Teams losing hours manually qualifying leads or copying records into CRMs and processing incoming documents",
      },
      {
        title: "Growing software companies",
        description: "Organizations adding reliable AI features directly into an existing web platform or internal workflow",
      },
    ],
    solutionsBuilt: [
      "Tool-calling AI agents with explicit permission boundaries",
      "Knowledge-grounded customer support and intake assistants",
      "Automated lead routing and enrichment with CRM synchronization",
      "Document parsing and summarization with structured JSON extraction",
      "Multi-step backend automation with human approval queues",
    ],
    technologies: ["Python and TypeScript", "Tool-Calling LLMs", "Zod and Pydantic Schemas", "Webhook Orchestration", "PostgreSQL Logging", "REST API Integrations"],
    problemsSolved: [
      "Hours lost every week to repetitive manual triage and data entry or lead qualification",
      "Slow response times across email and chat and intake forms outside standard business hours",
      "Generic chat widgets that fabricate answers or cannot connect to real business records",
      "Fragile no-code automations that fail silently without validation or logging and human review",
    ],
    deliverables: [
      "Custom AI agents with allow-listed tool calling and guardrails",
      "Customer support and inquiry triage assistants grounded in verified documentation",
      "Automated lead enrichment and routing with CRM synchronization",
      "Document extraction and summarization with structured data pipelines",
      "Multi-step workflow automation across existing business APIs",
      "Human approval checkpoints and structured audit logging",
    ],
    useCases: [
      {
        title: "Intelligent Support and Intake Triage",
        description:
          "Answering routine questions from approved company documentation while escalating nuanced requests to staff with structured context",
      },
      {
        title: "Internal Operations and Research Agents",
        description:
          "Automating multi-step data gathering and drafting alongside record updates across internal tools with human sign-off gates",
      },
      {
        title: "Connected Business Workflows",
        description:
          "Linking intake forms and CRMs with invoicing and notifications inside monitored backend pipelines",
      },
    ],
    process: [
      {
        step: "01",
        title: "Bottleneck and Risk Mapping",
        description: "Identify repetitive workflows where automation saves real time without exposing sensitive operations",
      },
      {
        step: "02",
        title: "Grounding and Guardrail Design",
        description: "Define approved data sources and schema validation rules alongside escalation triggers and human approval boundaries",
      },
      {
        step: "03",
        title: "Pipeline and Agent Engineering",
        description: "Implement deterministic orchestration and API connectors with structured outputs and error handling",
      },
      {
        step: "04",
        title: "Testing and Monitoring",
        description: "Test against edge cases and deploy with clear logging and cost limits for ongoing refinement",
      },
    ],
    relatedSlugs: ["web-application-development", "website-development", "ai-video-creative-production"],
    faqs: [
      {
        question: "How do you prevent AI assistants from giving inaccurate or unsupported answers?",
        answer:
          "We ground responses in verified company documentation and validate inputs and outputs against strict schemas while restricting actions to allow-listed tools and human approval gates",
      },
      {
        question: "Can AI automation connect to the software we already use?",
        answer:
          "Yes we integrate directly with CRMs and helpdesks alongside email systems and custom REST APIs so workflows fit cleanly inside your existing stack",
      },
      {
        question: "Do you build custom automation code or only connect no-code apps?",
        answer:
          "We build maintainable server-side automation pipelines with proper validation and retry logic plus structured logging to avoid brittle setups and keep operating costs predictable",
      },
      {
        question: "Are AI actions logged for accountability?",
        answer:
          "Yes critical actions and tool calls alongside approval decisions are recorded in structured audit logs so you can inspect what ran and why",
      },
      {
        question: "How are AI automation scope and project investment determined?",
        answer:
          "We scope each automation individually after auditing your target workflows and existing APIs alongside data quality and human approval boundaries so investment reflects concrete deliverables rather than guesswork",
      },
      {
        question: "What factors affect the timeline for deploying an AI workflow?",
        answer:
          "Delivery time depends on the number of connected systems and documentation readiness alongside guardrail testing and edge-case validation with clear milestone targets defined after workflow mapping",
      },
      {
        question: "Who owns the automation code and prompts once deployed?",
        answer:
          "You own the custom orchestration code and prompt configurations alongside schema definitions and audit logs upon completion running cleanly under your own infrastructure and API keys",
      },
      {
        question: "What handover and ongoing refinement options exist after launch?",
        answer:
          "Every deployment includes operational runbooks and monitoring documentation so your team can oversee daily runs alongside optional ongoing tuning as your workflows and models evolve",
      },
    ],
  },
  {
    slug: "ai-video-creative-production",
    number: "06",
    shortTitle: "AI Video and Creative",
    quoteOption: "AI Video & Creative Production",
    title: "AI Video and Commercial Creative Production",
    searchTitle: "AI Video Production & Commercial Advertising Video Services",
    headline: "Art-directed AI commercial videos and product promos with social ad assets",
    summary:
      "AI-assisted advertising videos and product promotional films alongside social media video campaigns and cohesive brand storytelling mastered for every channel",
    startingPrice: "Starting from $690",
    timelineRange: "Estimated 1 to 2 weeks",
    pricingNote: "Final investment depends on the written project scope",
    metaDescription:
      "AI video production and commercial creative services by AIPaya. Create product promotional videos, paid social ad variations, and brand films in 16:9, 9:16, and 1:1 formats.",
    heroVideo: "/videos/service-ai-video-v2.mp4",
    heroPoster: "/images/poster-ai-video-v2.jpg",
    featureImage: "/images/poster-ai-video-v2.jpg",
    featureImageAlt: "Commercial AI video production suite with 16:9, 9:16, and 1:1 multi-format mastering timeline",
    whoNeedsIt: [
      {
        title: "E-commerce and product brands",
        description: "Brands needing polished product launch spots and multiple opening-hook variations for paid social testing",
      },
      {
        title: "Digital and SaaS companies",
        description: "Technology businesses wanting crisp visual storytelling and ambient hero reels without organizing traditional shoots",
      },
      {
        title: "Marketing and growth teams",
        description: "Teams needing consistent creative assets mastered simultaneously for websites and YouTube alongside Reels and TikTok",
      },
    ],
    solutionsBuilt: [
      "AI-generated commercial and brand promotional videos",
      "Product launch and feature showcase films",
      "Vertical social ad campaigns for Reels and TikTok and Shorts",
      "Website hero background loops and motion sequences",
      "Modular ad hook variations for structured campaign testing",
    ],
    technologies: ["Creative Direction and Storyboarding", "AI Video Generation", "Motion Graphics", "Color Grading", "Sound Design and Captions", "16:9 and 9:16 and 1:1 Mastering"],
    problemsSolved: [
      "Traditional commercial shoots requiring high studio budgets and months of scheduling",
      "Generic low-effort video templates that fail to hold attention or reflect brand quality",
      "Inconsistent visual tone across product launches and paid ads and website hero video",
      "Slow turnaround when marketers need fresh ad angles and aspect ratios quickly",
    ],
    deliverables: [
      "AI-generated commercial and brand promotional videos",
      "Product launch and feature showcase films",
      "Multi-format social media video campaigns in 16:9 and 9:16 and 1:1",
      "Website hero reels and ambient motion backgrounds",
      "Creative direction and storyboarding with pacing and sound design",
      "Ad variations for structured performance testing",
    ],
    useCases: [
      {
        title: "Product Promotional and Paid Ad Campaigns",
        description:
          "Commercial spots and hook variations tailored for paid social and YouTube alongside product landing pages",
      },
      {
        title: "Brand Launch and Website Cinema",
        description:
          "Art-directed visual stories and looping hero reels that give digital brands immediate visual presence",
      },
      {
        title: "Rapid Creative Concepting",
        description:
          "Bringing ambitious visual concepts to life quickly without multi-day location logistics",
      },
    ],
    process: [
      {
        step: "01",
        title: "Creative Brief and Concept",
        description: "Define campaign goal and target audience along with visual tone and target channel formats",
      },
      {
        step: "02",
        title: "Storyboarding and Visual Direction",
        description: "Establish shot sequence and lighting mood with typography treatment and brand color continuity",
      },
      {
        step: "03",
        title: "Generation Editing and Sound",
        description: "Produce curated visual sequences and refine pacing with color grading and crisp audio",
      },
      {
        step: "04",
        title: "Multi-Format Mastering",
        description: "Export web-optimized and platform-ready masters across desktop and mobile and social channels",
      },
    ],
    relatedSlugs: ["website-development", "ai-business-automation", "mobile-app-development"],
    faqs: [
      {
        question: "What video formats and aspect ratios do you deliver?",
        answer:
          "We deliver mastered files tailored to each channel including 16:9 widescreen for websites and YouTube alongside 9:16 vertical for Reels and TikTok and Shorts plus 1:1 or 4:5 for social feeds",
      },
      {
        question: "How do you keep AI-generated video aligned with our brand identity?",
        answer:
          "Every project starts with art direction that locks color palette and lighting mood alongside typography and pacing so the final film feels deliberate and consistent with your brand",
      },
      {
        question: "Can you produce multiple ad variations from one concept?",
        answer:
          "Yes videos are structured around modular opening hooks and calls to action across multiple lengths so marketing teams can test what performs best",
      },
      {
        question: "Are the delivered videos optimized for fast website loading?",
        answer:
          "Yes web hero loops are compressed and accompanied by matching poster frames so they play smoothly without hurting page load speed",
      },
      {
        question: "How are AI video production scope and investment determined?",
        answer:
          "Production is scoped individually from your creative brief based on total deliverables and runtime alongside the number of hook variations and target aspect ratios so pricing is clear before production starts",
      },
      {
        question: "What determines the turnaround timeline for a video campaign?",
        answer:
          "Turnaround depends on storyboard complexity and the number of format masters or ad variations alongside feedback rounds with clear review milestones established during pre-production",
      },
      {
        question: "Do we own full commercial usage rights to the final video assets?",
        answer:
          "Yes upon completion you receive full ownership and commercial rights to all final mastered video files and poster frames across your websites and paid ad channels",
      },
      {
        question: "Can we request future cutdowns or new campaign variations after delivery?",
        answer:
          "Yes we organize final masters and visual direction references cleanly at handover so follow-up seasonal edits or fresh ad hook variations can be produced efficiently whenever your campaigns expand",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
