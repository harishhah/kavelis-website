import { useSeo } from '@/hooks/useSeo'
import { useI18n } from '@/i18n'
import { bookingCopy } from '@/i18n/pages/booking'
import { usePageCopy } from '@/i18n/localize'
import { siteConfig } from '@/lib/site'
import { EnquiryForm } from '@/components/forms/EnquiryForm'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { PageHero } from '@/components/ui/PageHero'
import { Container, Section } from '@/components/ui/Section'

export default function BookConsultation() {
  const { t } = useI18n()
  const copy = usePageCopy(bookingCopy)
  useSeo({
    title: copy.seoTitle,
    description: copy.seoDescription,
    path: '/book-consultation',
    breadcrumbs: [{ name: t.common.bookConsultation, path: '/book-consultation' }],
  })
  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <EnquiryForm variant="consultation" />
          <aside className="space-y-10">
            <div className="bg-ivory p-7">
              <h2 className="text-xl font-semibold text-navy-950">{copy.coverTitle}</h2>
              <ul className="mt-4 list-[square] space-y-3 ps-5 text-base leading-relaxed text-charcoal-700 marker:text-gold-600">
                {copy.cover.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-navy-950">{copy.whatsappTitle}</h2>
              <p className="mb-4 mt-2 text-base leading-relaxed text-charcoal-700">{copy.whatsappBody}</p>
              <ArrowLink href={`${siteConfig.whatsapps[0].url}?text=${encodeURIComponent(t.common.whatsappMessage)}`}>{t.common.whatsappChat}</ArrowLink>
            </div>
          </aside>
        </Container>
      </Section>
    </>
  )
}
