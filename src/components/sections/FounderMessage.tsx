import { ArrowRight } from 'lucide-react'
import { useI18n } from '@/i18n'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { Picture } from '@/components/ui/Picture'

/**
 * Founder & CEO message (homepage and About). Uses logical start/end
 * utilities so it mirrors correctly in Arabic.
 */
export function FounderMessage() {
  const { t } = useI18n()
  const copy = t.founder

  return (
    <section
      id="founder"
      aria-labelledby="founder-heading"
      className="section relative overflow-hidden bg-navy-950 text-white"
    >

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <Reveal className="mx-auto w-full max-w-sm lg:max-w-none">
            <figure>
              <div className="overflow-hidden bg-navy-900">
                <Picture
                  src="/CEO.jpg"
                  alt={copy.portraitAlt}
                  sizes="(min-width: 1024px) 420px, 384px"
                  className="aspect-[4/5] w-full object-cover object-[50%_30%]"
                />
              </div>
              <figcaption className="mt-4">
                <p className="text-sm font-semibold text-white">{copy.name}</p>
                <p className="mt-0.5 text-sm text-gold-300">{copy.role}</p>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delayMs={120}>
            <p className="eyebrow text-gold-300">{copy.eyebrow}</p>
            <h2
              id="founder-heading"
              className="mt-3 text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl"
            >
              {copy.title}
            </h2>

            <blockquote className="mt-8">
              <div className="prose-measure space-y-5 text-base leading-relaxed text-navy-200 sm:text-lg">
                {copy.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p className="font-display text-xl font-semibold leading-snug text-gold-300 sm:text-2xl">{copy.closing}</p>
              </div>
            </blockquote>

            <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-xl font-semibold text-white">{copy.name}</p>
                <p className="mt-2 text-sm font-medium text-navy-300">
                  {copy.role} · {copy.company}
                </p>
                <p className="mt-1 text-sm font-medium text-gold-300">{t.common.slogan}</p>
              </div>
              <Button to="/contact" className="group shrink-0 self-start sm:self-auto">
                {t.common.letsWorkTogether}
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                />
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
