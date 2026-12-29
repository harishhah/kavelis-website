import { definePageCopy } from '@/i18n/localize'

/**
 * Copy for the worlds journey. `labels` name the parts of each diagram, in the
 * order its scene draws them. The diagrams explain; they never show results.
 */
export const worldsCopy = definePageCopy(
  {
    title: 'Six kinds of engineering, each a world of its own.',
    intro: 'Scroll to travel through them. Each drawing shows how that kind of system works.',
    rail: 'Worlds on this page',
    modules: { sales: 'Sales', finance: 'Finance', projects: 'Projects', inventory: 'Inventory', procurement: 'Procurement', people: 'Employees' },
    heroCaption: 'HydroSeal ERP, drawn as an orbit: six modules around one shared record.',
    heroLink: 'See the case study',
    items: {
      software: {
        name: 'Software engineering',
        title: 'Under every simple screen, layers are holding it up.',
        body: 'Interface, API, business rules, data. We keep each layer separate, so one can change without breaking the others.',
        labels: ['Interface', 'API', 'Business rules', 'Data'],
      },
      ai: {
        name: 'Artificial intelligence',
        title: 'An answer is only useful if you can see where it came from.',
        body: 'AI can search your own documents by meaning. It finds the closest passages first, answers from those, and shows its sources so a person can check.',
        labels: ['Your question', 'Closest passages', 'Answer with sources'],
      },
      saas: {
        name: 'SaaS',
        title: 'One product, with a separate space for every customer.',
        body: 'Accounts, roles, and billing share one core, while each customer’s data stays inside its own walls. A new release goes out to everyone at once.',
        labels: ['One core', 'Each customer’s own data'],
      },
      automation: {
        name: 'Automation',
        title: 'Routine work should move by itself, and stop when it needs a person.',
        body: 'We map the steps, connect the tools you already use, and give every exception somewhere to go. If something fails, someone hears about it.',
        labels: ['Received', 'Checked', 'Approved', 'Invoiced', 'A person decides'],
      },
      data: {
        name: 'Data intelligence',
        title: 'Scattered records become useful once they share a centre.',
        body: 'We arrange data as a star: what happened in the middle, with customers, products, dates, and branches around it. Every report then counts the same way.',
        labels: ['Customers', 'Products', 'Dates', 'Branches', 'Sales'],
      },
      innovation: {
        name: 'Digital innovation',
        title: 'Launch something small, then raise the orbit.',
        body: 'A product, a website, or a store can start with one useful release. What people do with it decides what comes next.',
        labels: ['Prototype', 'First release', 'What users ask for next'],
      },
    },
  },
  {
    title: 'ستة أنواع من الهندسة، ولكل منها عالمه.',
    intro: 'مرّر للأسفل لتنتقل بينها. يوضّح كل رسم كيف يعمل هذا النوع من الأنظمة.',
    rail: 'العوالم في هذه الصفحة',
    modules: { sales: 'المبيعات', finance: 'المالية', projects: 'المشاريع', inventory: 'المخزون', procurement: 'المشتريات', people: 'الموظفون' },
    heroCaption: 'نظام HydroSeal ERP مرسومًا كمدار: ست وحدات حول سجل واحد مشترك.',
    heroLink: 'اطّلع على دراسة الحالة',
    items: {
      software: {
        name: 'هندسة البرمجيات',
        title: 'خلف كل شاشة بسيطة طبقات تحملها.',
        body: 'واجهة، وواجهة برمجية، وقواعد عمل، وبيانات. نفصل بين الطبقات حتى تتغيّر إحداها دون أن تتعطّل الأخرى.',
        labels: ['الواجهة', 'API', 'قواعد العمل', 'البيانات'],
      },
      ai: {
        name: 'الذكاء الاصطناعي',
        title: 'لا تفيد الإجابة إلا إذا عرفت مصدرها.',
        body: 'يستطيع الذكاء الاصطناعي البحث في مستنداتك بحسب المعنى. يجد أقرب المقاطع أولًا، ويجيب منها، ويعرض مصادره ليتحقّق منها شخص.',
        labels: ['سؤالك', 'أقرب المقاطع', 'إجابة مع مصادرها'],
      },
      saas: {
        name: 'منتجات SaaS',
        title: 'منتج واحد، ومساحة مستقلة لكل عميل.',
        body: 'تشترك الحسابات والصلاحيات والفوترة في نواة واحدة، وتبقى بيانات كل عميل داخل حدودها. ويصل الإصدار الجديد إلى الجميع دفعة واحدة.',
        labels: ['نواة واحدة', 'بيانات كل عميل على حدة'],
      },
      automation: {
        name: 'الأتمتة',
        title: 'ينبغي أن يسير العمل المتكرر وحده، وأن يتوقف حين يحتاج إلى إنسان.',
        body: 'نرسم الخطوات، ونربط الأدوات التي تستخدمها، ونجعل لكل استثناء مسارًا. وإذا تعطّل شيء، يصل التنبيه إلى شخص.',
        labels: ['استلام', 'تدقيق', 'اعتماد', 'فوترة', 'قرار بشري'],
      },
      data: {
        name: 'ذكاء البيانات',
        title: 'تصبح السجلات المتفرقة مفيدة حين يجمعها مركز واحد.',
        body: 'نرتّب البيانات على شكل نجمة: ما حدث في الوسط، وحوله العملاء والمنتجات والتواريخ والفروع. فتحسب كل التقارير بالطريقة نفسها.',
        labels: ['العملاء', 'المنتجات', 'التواريخ', 'الفروع', 'المبيعات'],
      },
      innovation: {
        name: 'الابتكار الرقمي',
        title: 'أطلق شيئًا صغيرًا، ثم ارفع المدار.',
        body: 'قد يبدأ المنتج أو الموقع أو المتجر بإصدار واحد مفيد. وما يفعله الناس به يحدّد الخطوة التالية.',
        labels: ['نموذج أولي', 'الإصدار الأول', 'ما يطلبه المستخدمون لاحقًا'],
      },
    },
  },
)
