import { definePageCopy } from '@/i18n/localize'

/** Consultation page and the extra fields its form uses. */
export const bookingCopy = definePageCopy(
  {
    seoTitle: 'Book a Consultation',
    seoDescription: 'Book a consultation with Kavelis about custom software, ERP, WordPress, or digital marketing. Choose a day and time and we will confirm by email.',
    eyebrow: 'Consultation',
    title: 'Talk it through before you commit to anything',
    description: 'Pick a day and a part of the day that suits you. We will confirm the exact time by email, phone, or WhatsApp.',
    coverTitle: 'What we cover',
    cover: ['What you are trying to fix or build', 'What you use today, and what has to stay', 'Realistic options, including not building anything', 'A sensible first step and what it would involve'],
    whatsappTitle: 'Prefer to message first?',
    whatsappBody: 'Send a short WhatsApp message and we will take it from there.',
    form: {
      date: 'Preferred date',
      time: 'Preferred time (your time zone)',
      times: [
        { value: 'Morning', label: 'Morning' },
        { value: 'Afternoon', label: 'Afternoon' },
        { value: 'Evening', label: 'Evening' },
      ],
      dateError: 'Please choose today or a later date.',
      submit: 'Request consultation',
    },
  },
  {
    seoTitle: 'احجز استشارة مع فريقنا',
    seoDescription: 'احجز استشارة مع Kavelis حول البرمجيات المخصّصة أو ERP أو ووردبريس أو التسويق الرقمي. اختر اليوم والوقت وسنؤكّد الموعد بالبريد.',
    eyebrow: 'استشارة',
    title: 'لنتحدث قبل أن تلتزم بأي شيء',
    description: 'اختر يومًا وفترة تناسبك، وسنؤكّد الوقت المحدّد بالبريد أو الهاتف أو واتساب.',
    coverTitle: 'ما الذي نناقشه',
    cover: ['ما تحاول إصلاحه أو بناءه', 'ما تستخدمه اليوم وما يجب أن يبقى', 'خيارات واقعية، منها عدم بناء أي شيء', 'خطوة أولى معقولة وما تتطلبه'],
    whatsappTitle: 'تفضّل المراسلة أولًا؟',
    whatsappBody: 'أرسل رسالة واتساب قصيرة وسنتابع معك من هناك.',
    form: {
      date: 'التاريخ المفضّل',
      time: 'الوقت المفضّل (بتوقيتك)',
      times: [
        { value: 'Morning', label: 'صباحًا' },
        { value: 'Afternoon', label: 'بعد الظهر' },
        { value: 'Evening', label: 'مساءً' },
      ],
      dateError: 'يرجى اختيار اليوم أو تاريخ لاحق.',
      submit: 'طلب استشارة',
    },
  },
)
