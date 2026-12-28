import type { FaqItem } from '@/types'

/**
 * Text for the ERP, full-stack, WordPress, and digital marketing service pages.
 *
 * Honesty rules: no client counts, rankings, or results. Say what the work is,
 * what it depends on, and what nobody can promise.
 */
export interface ServiceText {
  description: string
  /** The problem the service solves, and who usually has it. */
  solves: string
  who: string
  outcomes: string[]
  deliverables: string[]
  useCases: string[]
  engagementOptions: string[]
  /** Longer guidance: how we approach the work and what to decide first. */
  details: { title: string; body: string }[]
}

export interface ServiceSeo {
  seoTitle: string
  seoDescription: string
  faqs: Omit<FaqItem, 'id'>[]
}

export const extraServices = {
  'erp-development': {
    description:
      'A custom ERP puts sales, purchasing, stock, projects, finance, and people in one system that follows your process. We design and build it module by module, so the first part is in use while the next is being planned.',
    solves: 'Departments keeping separate records of the same order, item, or project, with nobody sure which copy is right.',
    who: 'SMEs in trading, contracting, manufacturing, and services that have outgrown accounting software plus spreadsheets.',
    outcomes: ['One record for each customer, item, project, and employee', 'Approvals that follow your authority limits, with a history of who did what', 'Management reports that read directly from daily work'],
    deliverables: ['Process mapping for each department', 'Module plan and data model', 'Role-based access and approval workflows', 'Import and clean-up of existing records', 'Dashboards, printable documents, and exports', 'Staff training and written documentation'],
    useCases: ['Sales, quotations, and invoicing linked to stock', 'Purchase requests, approvals, and supplier records', 'Project costing with materials, labour, and progress', 'Employee records, attendance, and leave'],
    engagementOptions: ['Single-module start, then expand', 'Full ERP project in planned phases', 'Extension of an ERP you already run'],
    details: [
      { title: 'Start with the module that hurts most', body: 'Replacing everything at once is the riskiest way to introduce an ERP. We look for the point where wrong or late information costs you most, often stock, purchasing, or project costing, and build that first. It has to work with real data before the next module begins.' },
      { title: 'When a packaged ERP is the better choice', body: 'If your processes are standard and a product such as Odoo or ERPNext covers most of them, buying is usually faster and cheaper. Custom development makes sense when the way you work is part of your advantage, or when customising a package would cost as much as building the right thing. We will tell you which case you are in.' },
      { title: 'Local requirements belong in the first scope', body: 'VAT rules, e-invoicing, Arabic documents, and multiple currencies affect the data model, so they need to be agreed early. For Saudi e-invoicing we confirm the current ZATCA requirements for your business with your accountant before estimating an integration.' },
    ],
  },
  'full-stack-development': {
    description:
      'One team for the interface, the server, the database, and the deployment. We build with React, TypeScript, Node.js, and MongoDB, and take responsibility for how the parts work together.',
    solves: 'Front-end and back-end work split between suppliers, with gaps and delays wherever the two meet.',
    who: 'Companies and founders who need a complete web product built, or extra senior capacity for an existing one.',
    outcomes: ['One accountable team from database to interface', 'Typed, documented code another developer can pick up', 'Releases you can see and test at each milestone'],
    deliverables: ['Technical design and API contract', 'React and TypeScript front end', 'Node.js and Express back end', 'Database design, migrations, and backups', 'Authentication, roles, and permissions', 'Automated deployment and handover notes'],
    useCases: ['Customer portals and internal business systems', 'Replacing an ageing application one part at a time', 'Adding features to a React or Node.js codebase'],
    engagementOptions: ['Fixed-scope project', 'Monthly development subscription', 'Code review and technical audit'],
    details: [
      { title: 'Why one stack across the whole product', body: 'Using TypeScript on both sides means the front end and back end share the same definitions of an order, a user, or an invoice. A change that breaks something shows up while the code is being written, not after your customers find it.' },
      { title: 'Taking over an existing codebase', body: 'We begin with a short review: does it build, is it tested, where is it hosted, who holds the credentials, and what is most fragile. You receive the findings in writing, with a recommendation to extend, repair, or replace, before any larger commitment.' },
      { title: 'What you own at the end', body: 'The repository, the hosting accounts, and the documentation are yours. We work inside your accounts wherever possible, so changing supplier later never means losing access.' },
    ],
  },
  'wordpress-development': {
    description:
      'Business websites on WordPress that load quickly, are easy to edit, and are built properly for search. We plan the content structure first, then design and build around it.',
    solves: 'A website that is slow, hard to update, or no longer describes what the company does.',
    who: 'Companies that want to manage their own pages, news, and services without calling a developer each time.',
    outcomes: ['A site your team can update without breaking the layout', 'Search basics in place from launch: titles, headings, sitemap, and structured data', 'A short plugin list, each one there for a reason'],
    deliverables: ['Sitemap and content plan', 'Responsive design matched to your brand', 'Custom or carefully chosen theme', 'Contact forms and enquiry tracking', 'On-page SEO setup and redirects', 'Editor training and written guide'],
    useCases: ['Company and professional services websites', 'Content-led sites with blogs or resources', 'Arabic and English websites with right-to-left layouts'],
    engagementOptions: ['New website, fixed scope', 'Rebuild of an existing site', 'Ongoing care after launch'],
    details: [
      { title: 'Content before design', body: 'Most website projects are delayed by missing text, not by code. We agree the page list and the purpose of each page at the beginning, so writing and design move forward together and every page has something worth reading.' },
      { title: 'Theme, page builder, or custom build', body: 'A block-based theme suits most company sites. Elementor is useful when your marketing team builds landing pages often. A fully custom theme pays off when design or speed requirements are strict. We recommend the simplest option that will still suit you in three years.' },
      { title: 'When WordPress is the wrong tool', body: 'If the project is mainly accounts, workflows, or calculations, it is an application rather than a website, and forcing it into plugins becomes expensive. In that case we suggest a web application, with WordPress for the public pages if you still need them.' },
    ],
  },
  'wordpress-plugin-development': {
    description:
      'Custom WordPress plugins and themes for when no existing one does the job, or when five of them together do it badly. Written to WordPress coding standards, so core updates do not break them.',
    solves: 'Sites held together by overlapping plugins, or by edits to a theme that vanish with the next update.',
    who: 'Site owners, agencies, and online stores with a requirement the plugin directory does not cover.',
    outcomes: ['The exact function you need, without unused features', 'Changes that survive WordPress and theme updates', 'Fewer third-party plugins to license and patch'],
    deliverables: ['Written specification and edge cases', 'Plugin or theme code in version control', 'Admin settings your team can use', 'Escaping, validation, and permission checks', 'Testing on a staging copy of your site', 'Installation and usage notes'],
    useCases: ['Connecting WordPress to a CRM, ERP, or payment service', 'Custom post types, calculators, and booking logic', 'Bespoke block themes and WooCommerce extensions'],
    engagementOptions: ['Fixed-price plugin or theme', 'Repair of an abandoned plugin', 'Monthly development time'],
    details: [
      { title: 'We check whether you need one first', body: 'A well-maintained existing plugin is cheaper than a new one. We look at the options, their update history, and what they add to page weight. We only propose custom code when it is the better decision over time.' },
      { title: 'Security is part of the build', body: 'Many WordPress incidents begin with vulnerable plugins. Every input is validated, every output escaped, every action protected with permission and nonce checks, and data access goes through the WordPress APIs.' },
      { title: 'Themes separate from functions', body: 'Business logic belongs in a plugin and appearance belongs in a theme. Keeping them apart means you can redesign the site later without losing the features your team depends on.' },
    ],
  },
  'elementor-website-design': {
    description:
      'Elementor websites built as a system: global colours, fonts, and reusable templates, so your team can add pages that still look like your brand.',
    solves: 'Elementor sites where every page was styled by hand and each edit takes an afternoon.',
    who: 'Marketing teams and small businesses that want visual editing without giving up speed or consistency.',
    outcomes: ['New landing pages from templates, without a developer', 'Consistent spacing, type, and colour on every page', 'Lighter pages through fewer nested sections and add-ons'],
    deliverables: ['Global style and typography setup', 'Header, footer, and page templates', 'Responsive layouts checked on real screen sizes', 'Forms connected to your inbox or CRM', 'Performance and accessibility pass', 'Recorded editor walkthrough'],
    useCases: ['Campaign and lead-generation landing pages', 'Small business websites managed in-house', 'Cleaning up an existing Elementor site'],
    engagementOptions: ['Full Elementor website', 'Template and landing page set', 'Clean-up of an existing build'],
    details: [
      { title: 'Making Elementor fast enough', body: 'Page builders add markup and scripts, so discipline matters. We use containers instead of deeply nested sections, avoid add-on packs loaded for a single widget, size images correctly, and load only the font weights in use.' },
      { title: 'A system, not a set of pages', body: 'Styles are set once in the site settings and reused. When your brand colour changes, you change it in one place. This is the difference between a site that stays tidy and one that drifts with every edit.' },
      { title: 'Elementor or the block editor?', body: 'If your team publishes articles and rarely changes layouts, the native editor is lighter. If you build campaign pages every month, Elementor earns its place. We build with both and will recommend one based on who does the editing.' },
    ],
  },
  'woocommerce-development': {
    description:
      'WooCommerce stores set up around your catalogue, your payment and delivery options, and the people who process the orders. We handle setup, custom features, and integration with your other systems.',
    solves: 'A store that is awkward to buy from, or that creates manual work for every order it brings in.',
    who: 'Retailers, distributors, and brands that want an online store they own and can adapt.',
    outcomes: ['A checkout with only the steps it needs', 'Payment, tax, and shipping rules that match your markets', 'Orders and stock that reach your back office without re-typing'],
    deliverables: ['Catalogue structure and product import', 'Store design and checkout setup', 'Payment gateway and shipping configuration', 'Email, invoice, and order-status templates', 'Analytics and purchase tracking', 'Order-handling guide for your staff'],
    useCases: ['Moving from a marketplace to your own store', 'Trade pricing, minimum orders, and customer accounts', 'Connecting WooCommerce to stock or accounting software'],
    engagementOptions: ['New store build', 'Migration to WooCommerce', 'Custom features for an existing store'],
    details: [
      { title: 'WooCommerce or Shopify', body: 'WooCommerce gives you full control and no platform subscription, but you are responsible for hosting, updates, and security. Shopify handles those for a monthly fee, with less freedom in checkout and data. The stores in our portfolio run on Shopify and we work with both, so our advice is not tied to one platform.' },
      { title: 'Payments decide more than design', body: 'Which gateways are available depends on where your company is registered and where your customers live. We confirm this at the start, because it can change the platform choice, the currencies you show, and the checkout itself.' },
      { title: 'Speed at the moments that matter', body: 'Cart and checkout pages cannot be cached like ordinary pages, so slow hosting and heavy plugins hurt most exactly where customers pay. We test those steps with a realistic catalogue before launch.' },
    ],
  },
  'wordpress-website-redesign': {
    description:
      'A redesign that keeps what already works. We audit your current WordPress site, protect the pages that bring visitors, and rebuild the rest with a clearer structure and a modern design.',
    solves: 'A dated or confusing site, and the fear that changing it will lose the search traffic it has.',
    who: 'Established businesses whose website no longer reflects their services, their quality, or their markets.',
    outcomes: ['Existing search visibility protected with a redirect plan', 'Clear paths from landing page to enquiry', 'A design that works on phones first'],
    deliverables: ['Content, analytics, and SEO audit', 'Keep, merge, rewrite, or remove list for every page', 'New design and page templates', 'URL mapping and 301 redirects', 'Content migration', 'Post-launch crawl and error check'],
    useCases: ['Rebranding or a change in services', 'Merging several old sites into one', 'Replacing an unsupported theme or page builder'],
    engagementOptions: ['Full redesign', 'Page-by-page refresh', 'Design audit with recommendations'],
    details: [
      { title: 'The redirect map comes first', body: 'Traffic is usually lost in redesigns because old addresses stop working. Before design begins we list every indexed URL and decide where it goes. After launch we crawl the old list again to confirm that each one arrives in the right place.' },
      { title: 'Evidence before opinions', body: 'We look at which pages people enter through, where they leave, and which ones produce enquiries. That tells us what to protect and what to change, and it settles most debates about the homepage.' },
      { title: 'Built beside the live site', body: 'The new version is prepared on a private staging copy that search engines cannot index. Your current site stays online until you have approved the replacement.' },
    ],
  },
  'wordpress-maintenance-security': {
    description:
      'Regular updates, backups, monitoring, and security hardening for WordPress sites, carried out by people who can also fix what an update breaks.',
    solves: 'Outdated plugins, untested backups, and nobody responsible until something fails.',
    who: 'Businesses that depend on their website but have no one in-house to look after it.',
    outcomes: ['Core, theme, and plugin updates tested before they go live', 'Backups stored off the server and checked by restoring them', 'A known contact when something goes wrong'],
    deliverables: ['Initial health and security review', 'Scheduled updates with visual checks', 'Off-site backups and restore tests', 'Uptime and malware monitoring', 'Login, permission, and firewall hardening', 'Plain-language monthly report'],
    useCases: ['Ongoing care for a company site or store', 'Recovering a hacked WordPress site', 'Taking over from a developer who has left'],
    engagementOptions: ['Monthly care', 'One-time security clean-up', 'Pay-as-needed fixes'],
    details: [
      { title: 'Why updates need testing', body: 'Automatic updates protect you from known vulnerabilities, but they can also break a checkout overnight. We apply significant updates to a copy first, check the pages that matter, and then update the live site.' },
      { title: 'If your site has been hacked', body: 'We take a copy for investigation, remove the malicious code, replace core files, reset credentials, and close the route that was used. If Google shows a warning on your site, we help you request a review once it is clean.' },
      { title: 'No one can promise a site will never be attacked', body: 'What maintenance does is reduce the openings, shorten the time before a problem is noticed, and make recovery routine because a working backup exists.' },
    ],
  },
  'wordpress-speed-optimization': {
    description:
      'We find out why your WordPress or WooCommerce site is slow, fix the causes in order of impact, and show you measurements from before and after.',
    solves: 'Slow pages that lose visitors, and Core Web Vitals warnings in Search Console.',
    who: 'Site owners who have already tried a caching plugin and are still waiting for the page.',
    outcomes: ['Clear before-and-after measurements on mobile', 'Causes fixed, not hidden behind a cache', 'Guidance that keeps the site fast afterwards'],
    deliverables: ['Speed audit of key page types', 'Image, font, and script optimisation', 'Plugin and theme profiling', 'Database clean-up and query fixes', 'Caching and CDN configuration', 'Report with remaining recommendations'],
    useCases: ['Failing Core Web Vitals in Search Console', 'WooCommerce stores with a slow cart or checkout', 'Elementor sites with heavy pages'],
    engagementOptions: ['Audit only', 'Audit and fixes', 'Included in monthly care'],
    details: [
      { title: 'What we measure', body: 'Google looks at three Core Web Vitals: loading (LCP, good at 2.5 seconds or less), responsiveness (INP, good at 200 milliseconds or less), and visual stability (CLS, good at 0.1 or less). They are judged on real visits at the 75th percentile, so a high score in one lab test is not the goal.' },
      { title: 'The usual causes', body: 'Oversized images, slow hosting, page-builder add-ons, too many font files, and tracking scripts account for most slow WordPress sites. Profiling tells us which ones apply to yours, so you do not pay for fixes you do not need.' },
      { title: 'What we will not promise', body: 'We do not guarantee a perfect score, because third-party scripts and hosting limits are not always ours to change. We agree targets after the audit, and field data in Search Console can take about four weeks to reflect an improvement.' },
    ],
  },
  'digital-marketing': {
    description:
      'Search, advertising, social media, and content planned as one programme and measured by enquiries and sales. We start with your website and your numbers, then choose the channels.',
    solves: 'Money spent on separate campaigns that nobody can connect to actual customers.',
    who: 'B2B companies, service businesses, and online stores that need steady demand from Google and social platforms.',
    outcomes: ['One plan with priorities, budget, and responsibilities', 'Tracking that connects enquiries to their source', 'Regular decisions about what to stop, keep, and increase'],
    deliverables: ['Market, competitor, and website review', 'Channel plan and budget split', 'GA4, Search Console, and conversion setup', 'Campaign, landing page, and content production', 'Monthly report with next actions'],
    useCases: ['Entering the Saudi, UAE, UK, or US market', 'Launching a new service or store', 'Replacing several agencies with one plan'],
    engagementOptions: ['Strategy and setup', 'Monthly marketing programme', 'Single-channel support'],
    details: [
      { title: 'Which channel first?', body: 'If people already search for what you sell, begin with search: ads for immediate visibility and SEO for lasting traffic. If they do not know it exists, social and content have to create the demand. Most companies should do one or two channels properly before adding a third.' },
      { title: 'The website has to hold up its end', body: 'Advertising sends people to a page. If that page is slow or unclear, a larger budget only makes the waste bigger. Because we also build websites, we can fix the page instead of writing a report about it.' },
      { title: 'How we report', body: 'You see spend, enquiries, cost per enquiry, and what we changed. Ad accounts and analytics are opened in your name, so the history stays with you if we part ways.' },
    ],
  },
  'seo-services': {
    description:
      'Technical fixes, keyword research, page improvements, and content that help the right people find you on Google. We work in the site itself, not only in a report.',
    solves: 'A website that exists but does not appear for the services you offer.',
    who: 'Companies that depend on being found: service providers, B2B firms, and stores selling in one country or several.',
    outcomes: ['Pages that Google can crawl, render, and index', 'One clear page for each service and search intent', 'Growth you can follow in Search Console, query by query'],
    deliverables: ['Technical SEO audit with fixes', 'Keyword research mapped to pages', 'Titles, headings, content, and internal links', 'Structured data and XML sitemap', 'Arabic and English setup with hreflang', 'Ethical link and mention outreach plan'],
    useCases: ['Pages missing from Google’s index', 'Traffic lost after a redesign or migration', 'Bilingual sites for Saudi Arabia and the UAE'],
    engagementOptions: ['One-time SEO audit and fixes', 'Monthly SEO', 'SEO support for a new website'],
    details: [
      { title: 'We fix indexing before writing content', body: 'New articles cannot help a site that Google cannot read. We check rendering, redirects, canonical tags, duplicate addresses, and the sitemap first. These faults are common, usually quick to correct, and hold back everything else.' },
      { title: 'How long SEO takes', body: 'Technical corrections can show within weeks of Google revisiting the pages. Competitive service keywords normally take several months, and longer for a new domain. We watch impressions first, then positions, then enquiries.' },
      { title: 'What we do not sell', body: 'Nobody can guarantee a position on Google, so we do not. We also do not buy links, copy pages for every city, or publish text written only for search engines. Those shortcuts put the whole domain at risk.' },
    ],
  },
  'google-ads-management': {
    description:
      'Google Ads campaigns built around searches that show intent to buy, with landing pages and tracking in place before the budget is spent.',
    solves: 'Ad spend going to irrelevant searches, with no reliable count of the enquiries it produces.',
    who: 'Service businesses and stores that need enquiries now, while organic search is still growing.',
    outcomes: ['Budget focused on searches with commercial intent', 'Conversions you can trust: forms, calls, WhatsApp, and purchases', 'A search-term list that gets cleaner every week'],
    deliverables: ['Account audit or new account setup', 'Keyword, match type, and negative keyword plan', 'Ad copy and extensions', 'Conversion tracking', 'Landing page recommendations or build', 'Regular optimisation and reporting'],
    useCases: ['Lead generation for local and B2B services', 'Shopping campaigns for online stores', 'English and Arabic campaigns in the Gulf'],
    engagementOptions: ['Account audit', 'Campaign setup', 'Monthly management'],
    details: [
      { title: 'Tracking before traffic', body: 'Automated bidding learns from the conversions you record. If every button click counts as a lead, Google will find you more button clicks. We define what a real enquiry is, test the tracking, and only then launch.' },
      { title: 'Choosing a sensible budget', body: 'Budget depends on the cost per click in your market and how many visits it takes to win an enquiry. We estimate both from keyword data and tell you plainly if the planned amount is too small to learn anything useful.' },
      { title: 'Your account, your data', body: 'Campaigns run in an account you own and pay Google for directly. Our fee is separate from ad spend, so you can always see what goes where.' },
    ],
  },
  'meta-ads-management': {
    description:
      'Facebook and Instagram advertising with a clear offer, tested creative, and tracking that tells you which ads bring customers and which bring only likes.',
    solves: 'Boosted posts that collect reactions but no enquiries or orders.',
    who: 'Consumer brands, online stores, and service companies whose customers respond to what they see.',
    outcomes: ['A structured account in place of scattered boosted posts', 'Creative tested on purpose, one idea at a time', 'Follow-up audiences built from real site activity'],
    deliverables: ['Business Manager, Pixel, and Conversions API setup', 'Audience and offer plan', 'Ad copy and creative direction', 'Prospecting and retargeting campaigns', 'Lead form or landing page setup', 'Creative testing log and reports'],
    useCases: ['Product launches and seasonal offers', 'Lead generation through forms or WhatsApp', 'Bringing back visitors who did not buy'],
    engagementOptions: ['Account setup and audit', 'Campaign launch', 'Monthly management'],
    details: [
      { title: 'Creative does most of the targeting', body: 'Meta’s delivery system now finds audiences largely by who responds to the ad. That makes the message, the image, and the first seconds of a video more important than detailed interest settings. We plan several distinct ideas instead of small variations of one.' },
      { title: 'Lead quality needs attention', body: 'Instant forms produce many leads cheaply, but some will be casual. We add qualifying questions, or send people to a landing page, when your team is spending too long on contacts that go nowhere.' },
      { title: 'Google or Meta?', body: 'Google captures people already looking. Meta introduces you to people who are not. For urgent or specialist services we normally start with Google, and for visual products we normally start with Meta.' },
    ],
  },
  'social-media-marketing': {
    description:
      'A steady, on-brand presence on the platforms your customers use, with a content plan, production, publishing, and a view of what it achieves.',
    solves: 'Accounts that go quiet for weeks, or post often without saying anything a customer needs.',
    who: 'Companies whose buyers check LinkedIn, Instagram, or Facebook before getting in touch.',
    outcomes: ['A realistic publishing rhythm you can sustain', 'Posts that answer customer questions and show real work', 'Messages and comments that reach the right person'],
    deliverables: ['Platform and competitor review', 'Content themes and monthly calendar', 'Post copy and branded designs', 'Scheduling and publishing', 'Community management guidelines', 'Monthly performance review'],
    useCases: ['LinkedIn presence for B2B companies', 'Instagram for retail and hospitality', 'Company pages in English and Arabic'],
    engagementOptions: ['Strategy and templates', 'Monthly content and publishing', 'Launch campaign'],
    details: [
      { title: 'Fewer platforms, done well', body: 'You do not need to be everywhere. We choose one or two platforms by looking at where your buyers are and what your team can realistically supply, whether that is photos, expertise, or project updates.' },
      { title: 'Your material makes the difference', body: 'Stock images and generic tips are easy to ignore. We ask your team for short inputs such as a finished job, a common question, or a lesson learned, and turn them into posts only your company could publish.' },
      { title: 'What to measure', body: 'Follower counts say little. We look at profile visits, saves, link clicks, and messages, and at whether new enquiries mention what they saw.' },
    ],
  },
  'content-marketing': {
    description:
      'Articles, guides, case studies, and service pages that answer what buyers ask before they contact a supplier. Researched, written, and maintained for both readers and search.',
    solves: 'A blog full of short posts that nobody reads and that never lead to an enquiry.',
    who: 'Companies with real expertise that is not yet visible on their website.',
    outcomes: ['Topics chosen from real searches and sales questions', 'Articles linked to the services they support', 'Older pages updated instead of abandoned'],
    deliverables: ['Topic and keyword research', 'Editorial calendar', 'Interviews with your specialists', 'Articles, case studies, and guides', 'On-page SEO and internal linking', 'Quarterly content review'],
    useCases: ['Building authority in a specialist B2B field', 'Supporting SEO for new service pages', 'Turning finished projects into case studies'],
    engagementOptions: ['Content strategy', 'Monthly articles', 'Website copy project'],
    details: [
      { title: 'Expertise comes from your people', body: 'We interview the person who does the work, then write it clearly. That is how an article ends up with details a reader cannot find on ten other sites, which is also what Google’s guidance on helpful content asks for.' },
      { title: 'Every piece has a job', body: 'Some articles attract people early in their research, others help a buyer compare options. Each one is planned with a search intent, a next step, and links to the relevant service.' },
      { title: 'Updating beats adding', body: 'A useful article from two years ago often gains more from a careful update than a new article would. We review what exists before planning what to write next.' },
    ],
  },
  'conversion-rate-optimization': {
    description:
      'More enquiries and sales from the visitors you already have. We study where people hesitate, change the page, and measure whether it helped.',
    solves: 'Good traffic with too few enquiries, and no clear idea why.',
    who: 'Stores and service businesses with regular traffic, or anyone about to increase their advertising budget.',
    outcomes: ['A ranked list of what stops visitors from acting', 'Clearer forms, calls to action, and checkout steps', 'Decisions based on behaviour, not preference'],
    deliverables: ['Analytics and funnel review', 'Form, mobile, and checkout walkthrough', 'Heatmap and session review where consent allows', 'Prioritised list of changes', 'Design and development of the changes', 'Before-and-after or A/B measurement'],
    useCases: ['Landing pages for paid campaigns', 'Long or abandoned enquiry forms', 'WooCommerce and Shopify checkouts'],
    engagementOptions: ['Conversion audit', 'Audit and implementation', 'Ongoing monthly testing'],
    details: [
      { title: 'Fix the obvious before testing', body: 'Broken mobile layouts, unclear offers, and forms that ask for too much do not need an experiment. We correct those first, then test the changes where the right answer is genuinely uncertain.' },
      { title: 'A/B tests need enough visitors', body: 'With a few hundred visits a month, a split test can take many months to say anything reliable. For smaller sites we use customer interviews, session reviews, and before-and-after comparison, and we explain how certain each result is.' },
      { title: 'No tricks', body: 'Fake countdowns and hidden costs may lift a number for a week and cost you trust for longer. We improve clarity, speed, and reassurance.' },
    ],
  },
} satisfies Record<string, ServiceText>

export const serviceSeo: Record<string, ServiceSeo> = {
  'custom-software-development': {
    seoTitle: 'Custom Software Development Services',
    seoDescription: 'Custom software development for SMEs and growing companies in Saudi Arabia, the UAE, the UK, and the USA. Internal tools, CRM, and business systems.',
    faqs: [
      { question: 'How much does custom software cost?', answer: 'It depends on scope: the number of user roles, integrations, and existing records to move. We agree a written scope first and then quote it. Starting with one module keeps the first commitment small.' },
      { question: 'How do you work with international clients?', answer: 'Remotely, with written scopes, scheduled demos, and shared project tracking. We can work in English and Arabic, and we agree meeting times that suit your time zone.' },
      { question: 'Can you replace our spreadsheets without losing data?', answer: 'Yes. We review the spreadsheets, agree which records are correct, and import them into the new system with checks before the switch-over.' },
    ],
  },
  'erp-development': {
    seoTitle: 'Custom ERP Development for SMEs',
    seoDescription: 'Custom ERP software development for SMEs: sales, stock, purchasing, projects, finance, and HR in one system, built module by module around your process.',
    faqs: [
      { question: 'How long does it take to build a custom ERP?', answer: 'A focused first module takes far less time than a full ERP. We estimate each module separately after mapping your process, and put the first one into use before starting the next.' },
      { question: 'Can the ERP work in Arabic and English?', answer: 'Yes. We build bilingual interfaces with full right-to-left layouts, and documents can be printed in either language when that is part of the scope.' },
      { question: 'Can it connect to our accounting software?', answer: 'Usually, if the accounting software offers an API or a reliable import format. We check this before proposing the integration.' },
      { question: 'Do you have an ERP example?', answer: 'Yes. HydroSeal ERP, in our portfolio, covers sales, finance, projects, inventory, procurement, and employee management.' },
    ],
  },
  'full-stack-development': {
    seoTitle: 'Full Stack Development Services (React, Node)',
    seoDescription: 'Full stack web development with React, TypeScript, Node.js, and MongoDB. One team for interface, API, database, and deployment, with code you own.',
    faqs: [
      { question: 'Which technologies do you use?', answer: 'Mainly React, TypeScript, Node.js, Express, and MongoDB. If your product already uses something else, we review it and tell you whether we are the right team for it.' },
      { question: 'Can you join our existing developers?', answer: 'Yes. We can work in your repository, follow your review process, and take ownership of a defined part of the product.' },
      { question: 'Do we own the code?', answer: 'Yes. The source code, documentation, and infrastructure credentials belong to you.' },
    ],
  },
  'saas-product-development': {
    seoTitle: 'SaaS Development Services & MVP Builds',
    seoDescription: 'SaaS product development from MVP to launch: multi-tenant architecture, subscriptions and billing, dashboards, onboarding, and admin tools.',
    faqs: [
      { question: 'What should a SaaS MVP include?', answer: 'The one workflow customers would pay for, plus sign-up, access control, and a way to charge. Reports, settings, and extra roles can usually wait until people are using it.' },
      { question: 'Can you add subscription billing?', answer: 'Yes. We integrate a payment provider available in your country and handle plans, trials, failed payments, and cancellations.' },
      { question: 'Who hosts the product?', answer: 'It runs in accounts you own. We set up the environment, backups, and monitoring, and document how it works.' },
    ],
  },
  'business-automation': {
    seoTitle: 'Business Process Automation Services',
    seoDescription: 'Business process and workflow automation: approvals, invoicing, reporting, and data entry moved between your systems without manual copying.',
    faqs: [
      { question: 'Which processes should we automate first?', answer: 'Those that happen often, follow clear rules, and cause trouble when someone forgets. Invoice approvals, recurring reports, and copying orders between systems are common starting points.' },
      { question: 'Will automation replace our current software?', answer: 'Not necessarily. Many automations connect the tools you already have. We suggest replacing one only when it blocks the process.' },
      { question: 'What happens when an automation fails?', answer: 'It should tell someone. We build in logging, retries, and alerts, with a manual path for exceptions.' },
    ],
  },
  'ecommerce-development': {
    seoTitle: 'E-commerce Development Services',
    seoDescription: 'E-commerce website development with live Shopify stores you can visit. Storefronts, catalogues, checkout, payments, and order management.',
    faqs: [
      { question: 'Which e-commerce platforms do you work with?', answer: 'Shopify and WooCommerce. The four stores in our portfolio run on Shopify and are open to the public.' },
      { question: 'Can you move our store without losing search rankings?', answer: 'We map every old address to its new one, keep valuable content, and check redirects after launch. Some movement in rankings is normal after a migration, and this work is what limits it.' },
      { question: 'Can you improve a store we already have?', answer: 'Yes. We can begin with a short review of speed, checkout, and product pages, and then fix the items with the most effect.' },
    ],
  },
  'custom-web-applications': {
    seoTitle: 'Web Application Development Services',
    seoDescription: 'Web application development for customer portals, booking systems, and partner platforms. Role-based, responsive, and built to be extended.',
    faqs: [
      { question: 'What is the difference between a website and a web application?', answer: 'A website mainly presents information. A web application lets people do something: log in, submit, approve, book, or manage records.' },
      { question: 'Will it work on mobile phones?', answer: 'Yes. Everything we build is responsive and tested on small screens. If you also need an app-store app, we discuss that separately.' },
      { question: 'Can users have different permissions?', answer: 'Yes. Roles for staff, customers, and partners are defined during scoping and enforced on the server.' },
    ],
  },
  'api-system-integrations': {
    seoTitle: 'API Integration & Development Services',
    seoDescription: 'API development and system integration for CRM, ERP, accounting, payments, and online stores, with error handling, retries, and monitoring.',
    faqs: [
      { question: 'Can you integrate software that has no API?', answer: 'Sometimes. A scheduled export, database access, or file import can work. We check what the system allows and explain the limits before quoting.' },
      { question: 'How do you prevent duplicate or lost records?', answer: 'Each record has a stable identifier, failed messages are retried, and mismatches are logged so that someone can review them.' },
      { question: 'Who maintains the integration?', answer: 'You receive the code and documentation. We can also monitor and update it under a support agreement, since third-party APIs change.' },
    ],
  },
  'ai-enabled-solutions': {
    seoTitle: 'AI Solutions & Development for Business',
    seoDescription: 'Practical AI development for business: document processing, internal knowledge search, and support triage, with human review and cost control.',
    faqs: [
      { question: 'Where does AI help a small business most?', answer: 'In reading and sorting: extracting data from documents, routing messages, drafting replies, and finding answers in your own files.' },
      { question: 'Is our data used to train AI models?', answer: 'That depends on the provider and plan. We review the data terms with you before choosing one and avoid sending anything that is not needed.' },
      { question: 'What if the AI gets something wrong?', answer: 'It will sometimes. We measure accuracy on your own examples and keep a person in charge of decisions that matter.' },
    ],
  },
  'business-intelligence-analytics': {
    seoTitle: 'Power BI Dashboards & Business Analytics',
    seoDescription: 'Power BI dashboard development and business analytics: KPI scorecards, sales reporting, and data modelling. See two published reports.',
    faqs: [
      { question: 'Do we need Power BI licences?', answer: 'To share reports inside your organisation, usually yes. We confirm the current Microsoft licensing for your number of users before you commit.' },
      { question: 'Can you combine data from several systems?', answer: 'Yes. We connect or import each source, resolve differences in names and dates, and build one model that every report uses.' },
      { question: 'How often is the data refreshed?', answer: 'On a schedule that suits the decision, commonly daily. More frequent refresh is possible when the source and licence allow it.' },
    ],
  },
  'maintenance-support': {
    seoTitle: 'Software Maintenance & Support Services',
    seoDescription: 'Software maintenance and technical support: bug fixes, security updates, monitoring, and steady improvements, including for code we did not write.',
    faqs: [
      { question: 'Can you support software built by someone else?', answer: 'Yes, after a short review of the code, hosting, and access. You receive the findings before agreeing to ongoing support.' },
      { question: 'What does monthly support include?', answer: 'Monitoring, bug fixes, dependency and security updates, and an agreed amount of improvement work. Response times are written into the agreement.' },
      { question: 'Can we stop at any time?', answer: 'Notice terms are set out in the agreement. Your code, accounts, and documentation remain yours throughout.' },
    ],
  },
  'wordpress-development': {
    seoTitle: 'WordPress Development Services',
    seoDescription: 'Custom WordPress website development: fast, editable, and search-ready business websites in English and Arabic, with training and support.',
    faqs: [
      { question: 'How much does a WordPress website cost?', answer: 'It depends on the number of page types, languages, and special features. Our product page lists a starting price for a standard business website, and larger projects are quoted after a short scope.' },
      { question: 'Will we be able to edit the site ourselves?', answer: 'Yes. That is the main reason to choose WordPress. We train your editors and leave a written guide.' },
      { question: 'Can you build a bilingual Arabic and English site?', answer: 'Yes, with a proper right-to-left layout and separate addresses for each language, so that both can appear in search.' },
    ],
  },
  'wordpress-plugin-development': {
    seoTitle: 'WordPress Plugin & Theme Development',
    seoDescription: 'Custom WordPress plugin and theme development to coding standards. New features, CRM and payment integrations, and repair of abandoned plugins.',
    faqs: [
      { question: 'Will a custom plugin break when WordPress updates?', answer: 'It should not, if it uses the official APIs. We build it that way and can test it against new releases as part of monthly care.' },
      { question: 'Can you modify an existing plugin?', answer: 'Usually through its hooks or a small companion plugin, so that you can keep receiving updates. We avoid editing third-party plugin files directly.' },
      { question: 'Do we own the plugin?', answer: 'Yes. You receive the source code and can use it on your sites without a licence fee to us.' },
    ],
  },
  'elementor-website-design': {
    seoTitle: 'Elementor Website Design & Development',
    seoDescription: 'Elementor website design with reusable templates, global styles, and clean responsive layouts. New sites, landing pages, and clean-up of slow builds.',
    faqs: [
      { question: 'Do we need Elementor Pro?', answer: 'For custom headers, footers, forms, and templates, normally yes. The licence is paid to Elementor and should be in your name.' },
      { question: 'Is Elementor bad for SEO?', answer: 'Not in itself. Problems come from heavy pages and poor heading structure, and both can be avoided in the way the site is built.' },
      { question: 'Can you fix our existing Elementor site?', answer: 'Yes. We review it first and tell you whether cleaning it up or rebuilding the templates is better value.' },
    ],
  },
  'woocommerce-development': {
    seoTitle: 'WooCommerce Development Services',
    seoDescription: 'WooCommerce store development, migration, and custom features. Payments, shipping, trade pricing, and integration with stock or accounting.',
    faqs: [
      { question: 'Which payment gateways can you set up?', answer: 'Those available for your company’s country that offer a WooCommerce extension or an API. We confirm availability and fees with you before building.' },
      { question: 'Can you migrate our store to WooCommerce?', answer: 'Yes. Products, customers, and order history can normally be moved. Customer passwords usually cannot, so customers are asked to set a new one.' },
      { question: 'How many products can WooCommerce handle?', answer: 'Thousands, with suitable hosting and a clean setup. Very large catalogues need more attention to search, filters, and database performance.' },
    ],
  },
  'wordpress-website-redesign': {
    seoTitle: 'WordPress Website Redesign Services',
    seoDescription: 'WordPress website redesign that protects your search traffic: content audit, modern mobile-first design, redirect mapping, and post-launch checks.',
    faqs: [
      { question: 'Will a redesign hurt our Google rankings?', answer: 'It can when addresses change or content disappears. We map redirects, keep pages that perform, and check for errors after launch to limit that risk.' },
      { question: 'Can we keep our current content?', answer: 'Yes, where it still serves you. We mark each page to keep, merge, rewrite, or remove, and you approve the list.' },
      { question: 'Will the site go offline?', answer: 'The new site is built on a private copy. The switch itself is normally brief and planned for a quiet time.' },
    ],
  },
  'wordpress-maintenance-security': {
    seoTitle: 'WordPress Maintenance & Security Services',
    seoDescription: 'WordPress maintenance and security: tested updates, off-site backups, monitoring, hardening, and hacked-site recovery with plain monthly reports.',
    faqs: [
      { question: 'How often should WordPress be updated?', answer: 'Security releases should go on as soon as they can be tested. Routine plugin and theme updates are commonly handled weekly or every two weeks.' },
      { question: 'Can you fix a hacked WordPress site?', answer: 'Yes. We remove the malicious code, close the way in, reset access, and set up monitoring. How long it takes depends on the damage and on whether clean backups exist.' },
      { question: 'Do you need our hosting login?', answer: 'We need suitable access, ideally through a separate account you can remove at any time. Please never send passwords through the contact form.' },
    ],
  },
  'wordpress-speed-optimization': {
    seoTitle: 'WordPress Speed Optimization Service',
    seoDescription: 'WordPress and WooCommerce speed optimization: find the causes of slow pages, improve Core Web Vitals, and see before-and-after measurements.',
    faqs: [
      { question: 'Do you guarantee a PageSpeed score of 100?', answer: 'No. The score is a lab estimate and depends on hosting and third-party scripts. We agree realistic targets after the audit and focus on Core Web Vitals.' },
      { question: 'Will optimisation change how the site looks?', answer: 'It should not. We work on a staging copy and compare pages before anything goes live.' },
      { question: 'Do we need better hosting?', answer: 'Sometimes. If the server takes too long to respond, no plugin will hide it. The audit shows whether hosting is the limit.' },
    ],
  },
  'digital-marketing': {
    seoTitle: 'Digital Marketing Services for B2B & SMEs',
    seoDescription: 'Digital marketing services for B2B companies and SMEs: SEO, Google Ads, Meta Ads, social media, and content, measured by enquiries and sales.',
    faqs: [
      { question: 'How much should we spend on digital marketing?', answer: 'Enough to learn from the first channel you choose. We estimate this from click costs and your sales value, and recommend starting with one or two channels.' },
      { question: 'Do you work with companies outside your region?', answer: 'Yes. We serve clients internationally, including Saudi Arabia, the UAE, the wider GCC, the UK, and the USA.' },
      { question: 'Do you guarantee results?', answer: 'No honest provider can. We commit to the work, to clear tracking, and to telling you early when something is not performing.' },
    ],
  },
  'seo-services': {
    seoTitle: 'SEO Services: Technical, On-Page & Content',
    seoDescription: 'SEO services that fix crawling and indexing, map keywords to pages, and improve content, in English and Arabic. No guaranteed-ranking promises.',
    faqs: [
      { question: 'Why does my website not appear on Google?', answer: 'Common causes are pages that need JavaScript to show any content, redirect or canonical errors, thin pages, and a new domain with few links to it. Search Console shows which applies, and an audit confirms it.' },
      { question: 'How long before we see results?', answer: 'Technical fixes can show within weeks. Competitive keywords usually take several months of steady work, and longer on a new domain.' },
      { question: 'Can you guarantee first place?', answer: 'No, and Google itself warns against anyone who does. We report on impressions, positions, and enquiries so you can judge progress.' },
    ],
  },
  'google-ads-management': {
    seoTitle: 'Google Ads Management Services',
    seoDescription: 'Google Ads management for service businesses and online stores: high-intent keywords, reliable conversion tracking, and accounts you own.',
    faqs: [
      { question: 'What budget do we need for Google Ads?', answer: 'It depends on click prices in your industry and country. We estimate it from keyword data first and tell you if the amount is too small to give a useful answer.' },
      { question: 'Who owns the ad account?', answer: 'You do. We work through manager access, and all campaign history stays with you.' },
      { question: 'How soon will we get enquiries?', answer: 'Ads can appear within days of approval. The first few weeks are for collecting search terms and conversions, so expect performance to change during that time.' },
    ],
  },
  'meta-ads-management': {
    seoTitle: 'Meta Ads Management (Facebook & Instagram)',
    seoDescription: 'Meta Ads management for Facebook and Instagram: campaign structure, creative testing, retargeting, lead forms, and conversion tracking.',
    faqs: [
      { question: 'Do you create the ad images and videos?', answer: 'We provide copy, creative direction, and static designs. For video we work with your footage, or agree production separately.' },
      { question: 'Is boosting posts enough?', answer: 'It can extend reach, but gives you little control over goals, testing, and tracking. A structured campaign costs the same in media and teaches you more.' },
      { question: 'Can leads go directly to WhatsApp?', answer: 'Yes. Click-to-WhatsApp ads work well where customers prefer messaging, as long as someone is ready to reply.' },
    ],
  },
  'social-media-marketing': {
    seoTitle: 'Social Media Marketing Services',
    seoDescription: 'Social media marketing for businesses: content strategy, monthly calendar, design, and publishing on LinkedIn, Instagram, and Facebook.',
    faqs: [
      { question: 'How often should we post?', answer: 'As often as you can be useful. For most companies, two or three good posts a week are better than one weak post a day.' },
      { question: 'Do we approve posts before they go out?', answer: 'Yes. You receive the calendar in advance and approve it before anything is scheduled.' },
      { question: 'Can you post in Arabic and English?', answer: 'Yes. We plan which posts need both languages and which are better written for one audience.' },
    ],
  },
  'content-marketing': {
    seoTitle: 'Content Marketing & SEO Writing Services',
    seoDescription: 'Content marketing for B2B companies: articles, guides, case studies, and service pages based on real searches and your team’s own expertise.',
    faqs: [
      { question: 'Do you use AI to write articles?', answer: 'AI tools may help with research and outlines. A person writes, checks, and takes responsibility for the finished piece, and facts are verified with your specialists.' },
      { question: 'How many articles do we need each month?', answer: 'Two strong articles are usually more useful than eight thin ones. The right number depends on the topics that matter and the time your specialists can give.' },
      { question: 'Can you rewrite our existing pages?', answer: 'Yes, and it is often the best place to begin, since those pages already have some history with Google.' },
    ],
  },
  'conversion-rate-optimization': {
    seoTitle: 'Conversion Rate Optimization Services',
    seoDescription: 'Conversion rate optimization for websites and stores: find where visitors hesitate, fix forms and checkout, and measure whether it worked.',
    faqs: [
      { question: 'What is a good conversion rate?', answer: 'It varies with industry, price, and traffic source, so averages mislead. Comparing your own pages and months is more useful.' },
      { question: 'How much traffic do we need?', answer: 'For reliable A/B tests, usually thousands of visits per version. With less, we use reviews and before-and-after comparison.' },
      { question: 'Do you make the changes or only recommend them?', answer: 'We can do both. Our developers can implement changes on WordPress, Shopify, or a custom site.' },
    ],
  },
}
