import {
  BarChart3,
  Blocks,
  Building2,
  Bot,
  Headphones,
  ShoppingCart,
  Code2,
  Workflow,
  Layers,
  Boxes,
  FileText,
  Gauge,
  Globe,
  LayoutTemplate,
  Megaphone,
  MousePointerClick,
  Plug,
  RefreshCw,
  Search,
  Share2,
  ShieldCheck,
  Store,
  Target,
  TerminalSquare,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react'
import { extraServices, serviceSeo } from '@/data/servicesExtra'
import { en } from '@/i18n/en'
import type { Service } from '@/types'

const coreServices: Service[] = [
  {
    id: 'custom-software-development',
    title: 'Custom Software Development',
    shortDescription: 'ERP and CRM systems, internal tools, and business applications built around your process.',
    description:
      'Some businesses outgrow spreadsheets. Others never fitted an off-the-shelf package. We build the system in between: one place for the records, approvals, and reports your teams depend on, shaped by how the work really moves.',
    icon: Building2,
    outcomes: [
      'One system of record instead of several spreadsheets',
      'Approvals and handovers that can be followed from start to finish',
      'Software that can grow one module at a time',
    ],
    deliverables: [
      'Process review and written scope',
      'Data model and system design',
      'Application development with role-based access',
      'Import of existing records where needed',
      'Testing, deployment, and documentation',
    ],
    useCases: [
      'ERP systems covering sales, finance, projects, stock, and staff',
      'CRM systems for contacts, quotes, and follow-ups',
      'Internal tools that replace shared spreadsheets',
    ],
    engagementOptions: [
      'Discovery-to-delivery project',
      'Phased build, one module at a time',
      'Improving or extending an existing system',
    ],
  },
  {
    id: 'saas-product-development',
    title: 'SaaS & Product Development',
    shortDescription: 'Design, build, and launch subscription software from concept to release.',
    description:
      'We help founders and product teams turn SaaS concepts into production-ready applications. From multi-tenant architecture and billing foundations to dashboards, onboarding flows, and admin tooling, we build products that are ready to sell, support, and scale.',
    icon: Layers,
    outcomes: [
      'A shippable SaaS product with clear release milestones',
      'Subscription-ready account, billing, and access structures',
      'Admin and customer-facing interfaces designed for daily use',
    ],
    deliverables: [
      'Product discovery and scope definition',
      'UX flows and interface design',
      'Full-stack application development',
      'Authentication, roles, and billing integrations',
      'Testing, deployment, and handover documentation',
    ],
    useCases: [
      'Launching a first commercial SaaS product',
      'Replacing spreadsheets and manual workflows with software',
      'Adding a subscription tier to an existing business',
    ],
    engagementOptions: [
      'Fixed-scope MVP build',
      'Dedicated product team (monthly)',
      'Architecture review and build support',
    ],
  },
  {
    id: 'business-automation',
    title: 'Workflow Automation',
    shortDescription: 'Remove repetitive work with reliable, observable workflows.',
    description:
      'We map the manual processes that slow your team down and automate them with well-designed workflows, internal tools, and integrations. The result is fewer errors, faster cycle times, and staff freed to focus on higher-value work.',
    icon: Workflow,
    outcomes: [
      'Fewer manual handoffs and copy-paste steps between systems',
      'Faster processing times for routine operations',
      'Clearer visibility into workflow status and exceptions',
    ],
    deliverables: [
      'Process audit and automation opportunity map',
      'Workflow design and approval logic',
      'Internal tools and operations dashboards',
      'Scheduled jobs, alerts, and reporting',
      'Team training and runbooks',
    ],
    useCases: [
      'Automating onboarding, invoicing, or reporting chains',
      'Connecting a CRM, ERP, and finance stack without custom glue code everywhere',
      'Standardizing operations across multiple locations or teams',
    ],
    engagementOptions: [
      'Automation discovery sprint',
      'Build and integrate engagement',
      'Ongoing optimization retainer',
    ],
  },
  {
    id: 'ecommerce-development',
    title: 'E-commerce Development',
    shortDescription: 'Digital commerce experiences built for conversion and operations.',
    description:
      'We build and improve online stores and commerce platforms — storefronts, product catalogs, checkout flows, promotions, and the operational tooling behind them. Every build balances customer experience with the realities of inventory, payments, and fulfilment.',
    icon: ShoppingCart,
    outcomes: [
      'A fast, accessible storefront that supports your catalog and brand',
      'Checkout flows integrated with your payment and shipping providers',
      'Operational tooling that keeps orders and inventory manageable',
    ],
    deliverables: [
      'Storefront design and development',
      'Product catalog and merchandising setup',
      'Payment, tax, and shipping integrations',
      'Promotions, discounts, and loyalty mechanics',
      'Analytics and conversion tracking setup',
    ],
    useCases: [
      'Launching a new direct-to-consumer store',
      'Replatforming a slow or hard-to-manage shop',
      'Adding B2B pricing, accounts, or portal features',
    ],
    engagementOptions: [
      'New store build',
      'Replatform and migration',
      'Conversion-focused improvement sprints',
    ],
  },
  {
    id: 'custom-web-applications',
    title: 'Web Application Development',
    shortDescription: 'Business portals, web applications, and professional websites.',
    description:
      'Customer portals, booking systems, partner platforms, and company websites that run in the browser and work on any screen. We design them around the people who will use them, then build them so they can be extended later.',
    icon: Code2,
    outcomes: [
      'Software shaped to your processes instead of forcing process around software',
      'Role-based experiences for staff, customers, or partners',
      'A maintainable codebase your team (or ours) can extend',
    ],
    deliverables: [
      'Requirements and domain modelling',
      'UX/UI design and interactive prototypes',
      'Frontend and backend development',
      'Role-based access and audit trails',
      'Deployment pipeline and documentation',
    ],
    useCases: [
      'Customer or partner self-service portals',
      'Professional company websites',
      'Industry-specific scheduling, booking, or case-management apps',
    ],
    engagementOptions: [
      'Discovery-to-delivery project',
      'Embedded engineering team',
      'Legacy rebuild in modern stack',
    ],
  },
  {
    id: 'api-system-integrations',
    title: 'System Integration & APIs',
    shortDescription: 'Connect the tools your business depends on.',
    description:
      'We design and build APIs and integrations that keep your systems in sync — payments, CRMs, ERPs, accounting, communications, and third-party services. Clean contracts, proper error handling, and monitoring included.',
    icon: Blocks,
    outcomes: [
      'Data flows reliably between systems without manual reconciliation',
      'Faster onboarding of new tools and partners through clear API contracts',
      'Fewer production incidents thanks to monitoring and retry strategies',
    ],
    deliverables: [
      'Integration architecture and data mapping',
      'REST/GraphQL API design and implementation',
      'Webhook and event-driven pipelines',
      'Third-party service integrations',
      'Documentation and monitoring dashboards',
    ],
    useCases: [
      'Syncing orders, customers, and inventory across platforms',
      'Building public or partner-facing APIs',
      'Modernizing legacy systems behind a stable API layer',
    ],
    engagementOptions: [
      'Focused integration project',
      'API platform build',
      'Ongoing integration support',
    ],
  },
  {
    id: 'ai-enabled-solutions',
    title: 'AI Solutions',
    shortDescription: 'Practical AI features embedded in real workflows.',
    description:
      'We apply AI where it creates measurable leverage — document processing, content assistance, intelligent search, summarization, and workflow triage. Every feature is scoped for reliability, reviewability, and cost control, not novelty.',
    icon: Bot,
    outcomes: [
      'Reduced time spent on repetitive reading, routing, and data entry',
      'Faster access to knowledge across documents and systems',
      'Human-in-the-loop controls so AI output stays accountable',
    ],
    deliverables: [
      'Opportunity assessment and feasibility review',
      'Prompt, retrieval, and model integration design',
      'AI-assisted features inside your product or internal tools',
      'Evaluation, guardrails, and usage monitoring',
      'Iteration based on real usage feedback',
    ],
    useCases: [
      'AI-assisted support triage and response drafting',
      'Document extraction and data entry automation',
      'Internal knowledge search over company content',
    ],
    engagementOptions: [
      'AI discovery workshop',
      'Pilot feature build',
      'Production rollout and monitoring',
    ],
  },
  {
    id: 'business-intelligence-analytics',
    title: 'Business Dashboards & Analytics',
    shortDescription: 'Dashboards, reporting, and analytics that make business data usable.',
    description:
      'Your business already generates data — in CRMs, spreadsheets, stores, and operations tools. We turn that data into dashboards, reports, and analytics your team can act on. From KPI scoreboards and sales analytics to custom reporting pipelines, every build starts with the decisions you need to make, not the tools we want to sell.',
    icon: BarChart3,
    outcomes: [
      'Faster access to the numbers that drive daily and monthly decisions',
      'Shared source of truth across teams instead of conflicting spreadsheets',
      'Clear visibility into trends, targets, and exceptions',
    ],
    deliverables: [
      'Metrics and KPI definition workshops',
      'Data source mapping and connection setup',
      'Interactive dashboards and scorecards',
      'Scheduled and on-demand reporting',
      'Team training and documentation',
    ],
    useCases: [
      'Replacing manual spreadsheet reporting with live dashboards',
      'Giving leadership a single view of revenue, pipeline, and operations',
      'Unifying data from multiple systems into consistent metrics',
    ],
    engagementOptions: [
      'BI discovery and data audit',
      'Dashboard build engagement',
      'Ongoing reporting and analytics support',
    ],
    offerings: [
      {
        title: 'Business dashboards',
        description:
          'Single-screen views of the KPIs your leadership and teams track daily, with filters and drill-downs.',
      },
      {
        title: 'Sales analytics and reporting',
        description:
          'Pipeline, revenue, win-rate, and team performance reports built around how you actually sell.',
      },
      {
        title: 'KPI and operational reporting',
        description:
          'Recurring operational metrics delivered through dashboards or scheduled reports — without manual assembly.',
      },
      {
        title: 'Data visualization',
        description:
          'Charts and views designed for readability: the right chart type, clear labels, no decorative noise.',
      },
      {
        title: 'ETL and data preparation',
        description:
          'Extracting, cleaning, and combining data from multiple systems so reports agree with each other.',
      },
      {
        title: 'Custom BI solutions',
        description:
          'Tailored analytics systems for complex data models that off-the-shelf BI tools handle poorly.',
      },
      {
        title: 'Dashboard design and implementation',
        description:
          'From information architecture to production dashboards your team can maintain and extend.',
      },
      {
        title: 'Analytics strategy and consultation',
        description:
          'Deciding what to measure, how often, and which data investments are worth making — before building anything.',
      },
    ],
  },
  {
    id: 'maintenance-support',
    title: 'Product Maintenance & Technical Support',
    shortDescription: 'Keep products stable, secure, and improving after launch.',
    description:
      'Launch is a milestone, not the finish line. We provide ongoing maintenance, monitoring, bug fixes, dependency updates, and iterative improvements so your product stays reliable as your business and user base grow.',
    icon: Headphones,
    outcomes: [
      'Predictable handling of bugs, incidents, and security updates',
      'Continuous small improvements instead of costly rewrites',
      'A clear support channel with defined response expectations',
    ],
    deliverables: [
      'Monitoring and alerting setup',
      'Bug triage and fix cycles',
      'Dependency and security updates',
      'Performance and reliability improvements',
      'Monthly reporting and roadmap input',
    ],
    useCases: [
      'Post-launch care for a product built by Kavelis',
      'Stabilizing a codebase inherited from another team',
      'Adding a reliable maintenance layer without hiring in-house yet',
    ],
    engagementOptions: [
      'Monthly support retainer',
      'Business-hours support plan',
      'Project-based modernization sprints',
    ],
  },
]

const extraIcons: Record<keyof typeof extraServices, LucideIcon> = {
  'erp-development': Boxes,
  'full-stack-development': TerminalSquare,
  'wordpress-development': Globe,
  'wordpress-plugin-development': Plug,
  'elementor-website-design': LayoutTemplate,
  'woocommerce-development': Store,
  'wordpress-website-redesign': RefreshCw,
  'wordpress-maintenance-security': ShieldCheck,
  'wordpress-speed-optimization': Gauge,
  'digital-marketing': TrendingUp,
  'seo-services': Search,
  'google-ads-management': Target,
  'meta-ads-management': Megaphone,
  'social-media-marketing': Share2,
  'content-marketing': FileText,
  'conversion-rate-optimization': MousePointerClick,
}

/** Every service, with its search title, description, and questions attached. */
export const services: Service[] = [
  ...coreServices,
  ...(Object.keys(extraServices) as (keyof typeof extraServices)[]).map((id) => ({
    id,
    title: en.services[id].title,
    shortDescription: en.services[id].short,
    icon: extraIcons[id],
    ...extraServices[id],
  })),
].map((service) => ({ ...service, ...serviceSeo[service.id] }))
