/**
 * English dictionary — the source of truth for every translated string.
 * `ar.ts` is type-checked against this shape, so a missing Arabic key fails
 * the build instead of rendering blank text.
 *
 * Copy rules: only verified facts. No invented metrics, clients, testimonials,
 * partnerships, or results.
 */
export const en = {
  common: {
    skipToContent: 'Skip to content',
    loading: 'Loading page',
    startProject: 'Discuss Your Project',
    exploreWork: 'Explore Our Work',
    letsWorkTogether: 'Let’s Work Together',
    previous: 'Previous',
    next: 'Next',
    goToSlide: 'Go to slide',
    of: 'of',
    switchTo: 'العربية',
    switchLabel: 'Switch language to Arabic',
    slogan: 'Build smarter. Automate better. Scale faster.',
  },

  nav: {
    primary: 'Primary',
    mobile: 'Mobile',
    home: 'Home',
    services: 'Services',
    solutions: 'Solutions',
    work: 'Portfolio',
    about: 'About',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    homeLabel: 'Kavelis home',
    allServices: 'View all services',
    servicesIntro: 'From a single integration to a full business system.',
    solutionsIntro: 'Ready-made systems and reusable platforms, deployed and configured for you.',
    solutionLinks: {
      hr: { title: 'HR Management', description: 'Employee records, leave approvals, onboarding.' },
      inventory: { title: 'Inventory Management', description: 'Stock levels, locations, low-stock alerts.' },
      kpi: { title: 'Business KPI Dashboards', description: 'The numbers that matter, on one screen.' },
      saas: { title: 'Custom SaaS & Business Platforms', description: 'Subscription products built to sell and scale.' },
    },
    solutionsFooter: {
      catalog: 'Product catalogue',
      industries: 'Industries we serve',
      pricing: 'Pricing',
    },
  },

  /** Localized names for the existing service pages (URLs unchanged). */
  services: {
    'custom-software-development': {
      title: 'Custom Software Development',
      short: 'ERP and CRM systems, internal tools, and business applications built around your process.',
      outcomes: ['One system of record instead of several spreadsheets', 'Approvals and handovers that can be followed from start to finish'],
      engagement: ['Discovery-to-delivery project', 'Phased build, one module at a time'],
    },
    'saas-product-development': {
      title: 'SaaS & Product Development',
      short: 'Design, build, and launch subscription software from concept to release.',
      outcomes: [
        'A shippable SaaS product with clear release milestones',
        'Subscription-ready account, billing, and access structures',
      ],
      engagement: ['Fixed-scope MVP build', 'Dedicated product team (monthly)'],
    },
    'business-automation': {
      title: 'Workflow Automation',
      short: 'Remove repetitive work with reliable, observable workflows.',
      outcomes: [
        'Fewer manual handoffs and copy-paste steps between systems',
        'Faster processing times for routine operations',
      ],
      engagement: ['Automation discovery sprint', 'Build and integrate engagement'],
    },
    'ecommerce-development': {
      title: 'E-commerce Development',
      short: 'Digital commerce experiences built for conversion and operations.',
      outcomes: [
        'A fast, accessible storefront that supports your catalog and brand',
        'Checkout flows integrated with your payment and shipping providers',
      ],
      engagement: ['New store build', 'Replatform and migration'],
    },
    'custom-web-applications': {
      title: 'Web Application Development',
      short: 'Purpose-built platforms for operations, customers, and internal teams.',
      outcomes: [
        'Software shaped to your processes instead of forcing process around software',
        'Role-based experiences for staff, customers, or partners',
      ],
      engagement: ['Discovery-to-delivery project', 'Embedded engineering team'],
    },
    'api-system-integrations': {
      title: 'System Integration & APIs',
      short: 'Connect the tools your business depends on.',
      outcomes: [
        'Data flows reliably between systems without manual reconciliation',
        'Faster onboarding of new tools and partners through clear API contracts',
      ],
      engagement: ['Focused integration project', 'API platform build'],
    },
    'ai-enabled-solutions': {
      title: 'AI Solutions',
      short: 'Practical AI features embedded in real workflows.',
      outcomes: [
        'Reduced time spent on repetitive reading, routing, and data entry',
        'Faster access to knowledge across documents and systems',
      ],
      engagement: ['AI discovery workshop', 'Pilot feature build'],
    },
    'business-intelligence-analytics': {
      title: 'Business Dashboards & Analytics',
      short: 'Dashboards, reporting, and analytics that make business data usable.',
      outcomes: [
        'Faster access to the numbers that drive daily and monthly decisions',
        'Shared source of truth across teams instead of conflicting spreadsheets',
      ],
      engagement: ['BI discovery and data audit', 'Dashboard build engagement'],
    },
    'maintenance-support': {
      title: 'Product Maintenance & Technical Support',
      short: 'Keep products stable, secure, and improving after launch.',
      outcomes: [
        'Predictable handling of bugs, incidents, and security updates',
        'Continuous small improvements instead of costly rewrites',
      ],
      engagement: ['Monthly support retainer', 'Business-hours support plan'],
    },
  },

  footer: {
    positioning:
      'Kavelis Solutions designs, builds, and maintains custom software, business automation, data dashboards, and e-commerce — built to keep working long after launch.',
    services: 'Services',
    solutions: 'Solutions',
    company: 'Company',
    contact: 'Contact',
    legal: 'Legal',
    language: 'Language',
    portfolio: 'Portfolio',
    products: 'Products',
    pricing: 'Pricing',
    careers: 'Careers',
    founder: 'Founder & leadership',
    process: 'Our process',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    hiring: 'Hiring inquiries',
    whatsapp: 'Message us on WhatsApp',
    uae: 'United Arab Emirates',
    ksa: 'Saudi Arabia',
    pk: 'Pakistan',
    rights: 'All rights reserved.',
  },

  home: {
    seoTitle: 'Custom Software Development, Dashboards & Automation',
    seoDescription:
      'Kavelis builds custom business software, ERP systems, dashboards, and automation that help companies simplify operations and connect their systems.',
    whatWeDo: {
      pillars: {
        software: {
          title: 'Custom Software Development',
          description: 'ERP and CRM systems, internal tools, and business applications built around the way your team already works.',
          who: 'Teams whose process no longer fits an off-the-shelf tool, or never did.',
          solves: 'Work held together by workarounds, side files, and one person who knows how it all fits.',
        },
        web: {
          title: 'Web Application Development',
          description: 'Business portals, web applications, online stores, and professional websites that work on any screen.',
          who: 'Companies whose customers, partners, or staff need to get things done online.',
          solves: 'Requests handled by phone and email that people could complete themselves.',
        },
        data: {
          title: 'Business Dashboards & Analytics',
          description: 'Your business data brought into one model, then into reports people can read without help.',
          who: 'Owners and managers who wait for someone else to prepare the numbers.',
          solves: 'Reports that take days to assemble and are out of date when they arrive.',
        },
        automation: {
          title: 'Workflow Automation',
          description: 'Repeated steps handed to software, with approvals and exceptions left to the people who own them.',
          who: 'Operations, finance, and admin teams repeating the same steps every week.',
          solves: 'Copying, chasing, and re-typing between tools.',
        },
        saas: {
          title: 'SaaS & Product Development',
          description: 'First versions, subscription platforms, and digital products built for release.',
          who: 'Founders with a product idea, and companies turning internal know-how into a product.',
          solves: 'An idea that needs a working first version before it needs a long feature list.',
        },
        integration: {
          title: 'System Integration & APIs',
          description: 'Business systems, third-party services, and databases connected so records move between them.',
          who: 'Companies running several systems that do not talk to each other.',
          solves: 'The same record maintained in more than one place.',
        },
        ai: {
          title: 'AI Solutions',
          description: 'AI applied to a specific step in a real process, with a person still reviewing what matters.',
          who: 'Teams that read, sort, or summarise a lot of documents and messages.',
          solves: 'Hours spent moving information out of documents by hand.',
        },
      },
    },
    process: {
      steps: {
        understand: { title: 'Understand the business', description: 'We start with how work moves today: who does what, in which tool, and where it stalls.' },
        identify: { title: 'Identify the real problem', description: 'The request and the cause are often different. We find the cause before anyone writes code.' },
        define: { title: 'Define a practical solution', description: 'A written scope with priorities, trade-offs, and a sensible first release.' },
        build: { title: 'Design and build', description: 'Short cycles, with working software for you to try at each milestone.' },
        deploy: { title: 'Test and deploy', description: 'Checked against real scenarios, then released with a plan for the switch-over.' },
        support: { title: 'Document and support', description: 'Documentation, credentials, and source code handed over. We stay available after launch.' },
      },
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Questions businesses ask before they start',
      items: [
        {
          question: 'What types of software does Kavelis build?',
          answer:
            'Custom business software such as ERP and CRM systems, web applications and portals, dashboards and reports, workflow automation, SaaS products, integrations between systems, and online stores. The portfolio shows the projects we have published.',
        },
        {
          question: 'Can you develop custom ERP or CRM systems?',
          answer:
            'Yes. HydroSeal ERP, in our portfolio, brings sales, finance, projects, inventory, procurement, and employee management into one system. We usually suggest starting with the module that solves the most urgent problem.',
        },
        {
          question: 'Can you improve or extend existing software?',
          answer:
            'Yes. We first review the code, the data, and how the system is hosted. Then we tell you whether extending it makes sense or whether a rebuild would cost less over time.',
        },
        {
          question: 'Can you integrate with existing business applications?',
          answer:
            'Usually. It depends on whether the application offers an API, an export, or database access. We check that before proposing an integration.',
        },
        {
          question: 'How does project pricing work?',
          answer:
            'Custom projects are quoted after we agree the scope. Monthly subscriptions and ready-made products have published prices on the pricing page. Hosting, licences, and other third-party costs are listed separately.',
        },
        {
          question: 'How do you estimate project timelines?',
          answer:
            'We break the agreed scope into milestones and estimate each one. You receive a range rather than a single date, along with what could change it, such as access to data or outside approvals.',
        },
        {
          question: 'Will I own the source code?',
          answer:
            'Yes. Source code, documentation, and infrastructure credentials belong to you, and handover is planned from the start.',
        },
        {
          question: 'Do you provide deployment and documentation?',
          answer:
            'Yes. We test against real scenarios, deploy with a plan for the switch-over, and hand over documentation and credentials.',
        },
        {
          question: 'Is maintenance available after launch?',
          answer:
            'Yes. Support can cover monitoring, bug fixes, dependency and security updates, and planned improvements. It is optional and agreed separately.',
        },
        {
          question: 'Can I start with a smaller MVP?',
          answer:
            'Yes, and we often recommend it. A first release that solves one real problem shows what the next version should include.',
        },
        {
          question: 'How do I discuss a project with Kavelis?',
          answer:
            'Use the project form, email info@kavelisllc.com, call our UAE or Saudi Arabia numbers, or message us on WhatsApp. A rough description is enough to start.',
        },
      ],
    },
  },

  form: {
    name: 'Full name',
    email: 'Business email',
    company: 'Company name',
    optional: 'optional',
    service: 'Project type',
    contactMethod: 'Preferred contact method',
    contactMethods: { email: 'Email', phone: 'Phone call', whatsapp: 'WhatsApp' },
    phone: 'Phone number',
    phoneHint: 'Include the country code.',
    budget: 'Estimated budget',
    timeline: 'Timeline',
    message: 'Project description',
    messagePlaceholder:
      'What are you trying to build or improve? Who is it for? Are there deadlines or systems it needs to work with?',
    selectService: 'Select a project type',
    notSure: 'Not sure yet',
    selectBudget: 'Select a range (optional)',
    budgetUnder: 'Under $1,000',
    selectTimeline: 'Select a timeline (optional)',
    timelines: {
      asap: 'As soon as possible',
      short: '1 – 3 months',
      medium: '3 – 6 months',
      long: '6+ months',
      exploring: 'Exploring options',
    },
    submit: 'Send Project Details',
    submitting: 'Sending…',
    privacyNote: 'Your details are used only to respond to this enquiry.',
    errors: {
      name: 'Please enter your name.',
      email: 'Please enter your business email.',
      emailInvalid: 'Please enter a valid email address.',
      service: 'Please select a project type.',
      phone: 'Please enter a phone number so we can reach you.',
      message: 'Please describe your project.',
      messageShort: 'Please add a little more detail (at least 20 characters).',
    },
    status: {
      success: {
        title: 'Enquiry received',
        body: 'Thank you — your project details have been submitted. We will review them and contact you to discuss the requirements.',
      },
      error: {
        title: 'Something went wrong',
        body: 'Your enquiry could not be sent. Please try again, or email info@kavelisllc.com directly.',
      },
      unconfigured: {
        title: 'Form delivery is not connected',
        body: 'This deployment has no submission endpoint configured, so nothing was sent. Please email info@kavelisllc.com directly.',
      },
    },
    selection: 'Your selection',
    clearSelection: 'Clear selection and send a general enquiry',
    startingAt: 'Starting at',
    perMonth: '/month',
    interest: 'interest registration',
    plan: 'plan',
  },

  contactPage: {
    seoTitle: 'Discuss a Software Project',
    seoDescription:
      'Discuss custom software, automation, dashboards, or e-commerce with Kavelis Solutions. Email info@kavelisllc.com, call our UAE and Saudi Arabia numbers, or message us on WhatsApp.',
    eyebrow: 'Contact',
    title: 'Let’s build something your business actually needs.',
    description:
      'Have a workflow that needs improvement, a product idea to bring to life, or software that needs a better approach? Let’s talk about it.',
    nextTitle: 'What happens next',
    next: [
      { title: 'Tell us about your project', body: 'Describe what you need in the form. A rough outline is enough.' },
      { title: 'Discuss requirements', body: 'We go through goals, scope, priorities, and technical constraints with you.' },
      { title: 'Receive a proposal', body: 'A written scope, our approach, a timeline range, and an estimate.' },
      { title: 'Start development', body: 'Once agreed, we plan the milestones, then build, test, and deploy.' },
    ],
    emailTitle: 'Reach us directly',
    emailBody: 'Email, call, or send a WhatsApp message. Whichever you use, include as much context as you can.',
    includeTitle: 'Good to include',
    include: [
      'The business problem, not just the feature list',
      'Who will use the product',
      'Existing tools or systems involved',
      'Any hard deadlines or budget boundaries',
    ],
  },

  founder: {
    eyebrow: 'Leadership',
    title: 'A Message from the Founder',
    name: 'Asad Ullah Khan',
    role: 'Founder & CEO',
    company: 'Kavelis Solutions',
    portraitAlt: 'Portrait of Asad Ullah Khan, Founder & CEO of Kavelis Solutions',
    paragraphs: [
      'I founded Kavelis Solutions with a simple vision: to help businesses turn complex challenges into smarter, practical technology solutions.',
      'I believe technology should do more than support business operations. It should simplify workflows, eliminate repetitive tasks, improve decision-making, and create opportunities for growth.',
      'At Kavelis Solutions, we focus on building custom software, business automation systems, web applications, and intelligent dashboards that solve real business problems.',
      'My goal is to build long-term partnerships based on trust, innovation, transparency, and delivering solutions that create measurable value.',
      'We are committed to helping businesses work smarter, automate better, and scale with confidence.',
    ],
    closing: 'Let’s build something meaningful together.',
  },

  about: {
    seoTitle: 'About Our Software Company',
    seoDescription:
      'Kavelis Solutions is a focused software studio building custom software, automation, dashboards, and e-commerce — led by founder and CEO Asad Ullah Khan.',
    eyebrow: 'About',
    title: 'A small software company that starts with the business problem',
    description:
      'Kavelis builds custom software, dashboards, and automation for companies whose work has outgrown spreadsheets, inboxes, and disconnected tools.',
    missionEyebrow: 'Mission',
    missionTitle: 'Engineering that serves the business',
    mission: [
      'Too much software is built to impress rather than to work. Kavelis takes the opposite approach: understand the business problem first, design the smallest system that genuinely solves it, then build it with the quality needed to operate it for years.',
      'We work with founders, product teams, and operators — as a focused engineering partner rather than a body shop. That means caring about architecture, delivery discipline, and the day-to-day experience of the people who will use what we ship.',
    ],
    waysTitle: 'Three ways to work together',
    waysLink: 'Compare pricing',
    ways: [
      { title: 'A custom project', body: 'We agree a written scope, then build it in milestones. Best when you know the problem that needs solving.' },
      { title: 'Monthly development', body: 'A steady queue of improvements, features, and integrations. Best when the work is ongoing.' },
      { title: 'A listed product', body: 'A system with a defined base scope and a published starting price, configured for your business.' },
    ],
    workWithUs: 'Work with us',
    teamEyebrow: 'The team',
    teamTitle: 'Built by the people you talk to',
    teamDescription:
      'Kavelis is a small, senior studio. The team stays close to the work — from the first scoping conversation to support after launch.',
    team: [
      { name: 'Asad Ullah Khan', role: 'Founder & CEO', bio: 'Founded Kavelis Solutions to help businesses turn complex challenges into practical technology solutions.', initials: 'AK' },
      { name: 'Haris Shah', role: 'Senior Full Stack Developer', bio: 'Architecture, full-stack delivery, and client communication — working directly with clients.', initials: 'HS' },
      { name: 'Ihtisham', role: 'Web Developer', bio: 'Building and maintaining the web applications and storefronts Kavelis delivers.', initials: 'I' },
    ],
    principlesEyebrow: 'Principles',
    principlesTitle: 'How we work',
    principlesDescription: 'Four commitments that shape every engagement.',
    principles: [
      { title: 'Clarity over jargon', description: 'Technical decisions are explained in business terms. You should always understand the trade-offs you are paying for.' },
      { title: 'Scope honesty', description: 'If a request will not move the metric it is meant to move, we say so before it becomes an invoice.' },
      { title: 'Craft in the details', description: 'Accessibility, performance, error states, and documentation are part of the work — not extras added at the end.' },
      { title: 'Respect for your time', description: 'Async-first communication, prepared demos, and fewer but better meetings keep projects moving.' },
    ],
    deliveryEyebrow: 'Delivery',
    deliveryTitle: 'Collaboration without the black box',
    deliveryDescription: 'You are never guessing where a project stands. Here is the process every engagement follows.',
    ctaTitle: 'Let’s build something that lasts',
    ctaDescription:
      'Whether you are launching a new product or fixing a system that has outgrown its foundations, we would like to hear about it.',
    ctaSecondary: 'See our work',
  },

  servicesPage: {
    seoTitle: 'Software Development Services',
    seoDescription:
      'Custom software and ERP development, web applications, business dashboards, workflow automation, SaaS products, API integrations, and practical AI.',
    eyebrow: 'Services',
    title: 'What we build, and when you need it',
    description:
      'Seven areas of work. Take one on its own, or combine them in a single project.',
    viewPricing: 'View pricing',
    viewService: 'View service',
    processEyebrow: 'How we work',
    processTitle: 'The same six steps on every project',
    processLink: 'Full process details',
    ctaTitle: 'Not sure which service fits?',
    ctaDescription:
      'Describe the business problem — we will tell you whether it needs a product build, an integration, automation, or something simpler.',
    ctaSecondary: 'See solutions',
  },
}

/** Recursively widens literal types so translations are not pinned to English text. */
export type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends (...args: infer A) => infer R
      ? (...args: A) => Widen<R>
      : T extends readonly (infer U)[]
        ? Widen<U>[]
        : { [K in keyof T]: Widen<T[K]> }

export type Dictionary = Widen<typeof en>
