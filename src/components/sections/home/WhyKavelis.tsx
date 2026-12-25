import { useI18n } from '@/i18n'
import { homeCopy } from '@/i18n/pages/home'
import { usePageCopy } from '@/i18n/localize'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { Container } from '@/components/ui/Section'
import { Picture } from '@/components/ui/Picture'

export function WhyKavelis() {
  const { t } = useI18n()
  const copy = usePageCopy(homeCopy).why
  return (
    <section className="bg-ivory">
      <Container className="grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-14">
        <figure className="lg:col-span-4">
          <Picture
            src="/CEO.jpg"
            alt={t.founder.portraitAlt}
            sizes="(min-width: 1024px) 400px, 100vw"
            className="aspect-[4/3] w-full object-cover object-[50%_25%] lg:aspect-[4/5]"
          />
          <blockquote className="mt-6 text-[17px] leading-relaxed text-navy-950">{copy.founderQuote}</blockquote>
          <figcaption className="mt-4 text-sm text-charcoal-600">
            <span className="font-semibold text-navy-950">{t.founder.name}</span>, {t.founder.role}
          </figcaption>
          <ArrowLink to="/about#founder" className="mt-5">{copy.founderLink}</ArrowLink>
        </figure>
        <div className="lg:col-span-8">
          <h2 className="section-heading">{copy.title}</h2>
          <dl className="mt-10 grid gap-x-12 sm:grid-cols-2">
            {copy.items.map((item) => (
              <div key={item.title} className="border-t border-navy-300 py-6">
                <dt className="font-display text-lg font-semibold text-navy-950">{item.title}</dt>
                <dd className="mt-1.5 text-base leading-relaxed text-charcoal-700">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  )
}
