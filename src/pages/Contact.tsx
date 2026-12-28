import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getPlanById } from '@/data/pricing'
import { formatPrice, getMarketplaceProductById } from '@/data/marketplace'
import { useMarketplace } from '@/i18n/data/marketplace'
import { getInternalProductById } from '@/data/internalProducts'
import { useSeo } from '@/hooks/useSeo'
import { useI18n } from '@/i18n'
import { Button } from '@/components/ui/Button'
import { Accordion } from '@/components/ui/Accordion'
import { InquirySteps } from '@/components/ui/InquirySteps'
import { ContactLines } from '@/components/ui/ContactLines'
import { PageHero } from '@/components/ui/PageHero'
import { Container, Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { EnquiryForm } from '@/components/forms/EnquiryForm'

export default function Contact() {
  const { t } = useI18n()
  const copy = t.contactPage
  const f = t.form

  useSeo({
    title: copy.seoTitle,
    description: copy.seoDescription,
    path: '/contact',
    breadcrumbs: [{ name: t.nav.contact, path: '/contact' }],
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contact Kavelis',
        url: 'https://kavelis.llc/contact',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: t.home.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  })

  const [searchParams, setSearchParams] = useSearchParams()
  const { getProduct, internal } = useMarketplace()

  // Plan or product prefill from CTA links (?plan=growth or ?product=crm-software).
  // Product names stay as published; only the labels around them are translated.
  const reference = useMemo(() => {
    const planId = searchParams.get('plan')
    const plan = planId ? getPlanById(planId) : undefined
    if (plan) {
      return { label: `${plan.name} ${f.plan}`, detail: `${plan.price}${f.perMonth}`, inbox: `${plan.name} plan — ${plan.price}/month` }
    }

    const productId = searchParams.get('product')
    if (!productId) return null
    const product = getMarketplaceProductById(productId)
    if (product) {
      const price = formatPrice(product.startingPrice)
      return {
        label: getProduct(productId)?.name ?? product.name,
        detail: `${f.startingAt} ${price}`,
        inbox: `${product.name} — Starting at ${price}`,
      }
    }
    const pipeline = getInternalProductById(productId)
    if (pipeline) {
      return {
        label: pipeline.name,
        detail: `${internal.find((item) => item.id === pipeline.id)?.statusLabel ?? pipeline.statusLabel} — ${f.interest}`,
        inbox: `${pipeline.name} — ${pipeline.statusLabel} — interest registration`,
      }
    }
    return null
  }, [searchParams, f, getProduct, internal])

  const clearReference = () => {
    const next = new URLSearchParams(searchParams)
    next.delete('plan')
    next.delete('product')
    setSearchParams(next, { replace: true })
  }

  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} description={copy.description}>
        <Button to="/book-consultation" variant="secondary">{t.common.bookConsultation}</Button>
      </PageHero>

      <section className="border-b border-navy-200 bg-white py-10 md:py-12">
        <Container>
          <h2 className="sr-only">{copy.nextTitle}</h2>
          <InquirySteps />
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <Reveal>
              <EnquiryForm variant="full" reference={reference} onClearReference={clearReference} />
            </Reveal>

            <aside className="space-y-12">
              <div>
                <h2 className="text-xl font-semibold text-navy-950">{copy.emailTitle}</h2>
                <p className="mb-5 mt-2 text-base leading-relaxed text-charcoal-600">{copy.emailBody}</p>
                <ContactLines />
              </div>
              <div className="bg-ivory p-6">
                <h2 className="text-xl font-semibold text-navy-950">{copy.includeTitle}</h2>
                <ul className="mt-4 list-[square] space-y-2 ps-5 text-base text-charcoal-700 marker:text-gold-600">
                  {copy.include.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <Section id="faq" className="border-t border-navy-200 bg-white">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <h2 className="section-heading lg:col-span-4">{t.home.faq.title}</h2>
          <Accordion items={t.home.faq.items.map((item, index) => ({ id: `faq-${index}`, ...item }))} className="lg:col-span-8" />
        </Container>
      </Section>
    </>
  )
}
