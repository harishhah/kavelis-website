import { useI18n } from '@/i18n'
import { homeCopy } from '@/i18n/pages/home'
import { worldsCopy } from '@/i18n/pages/worlds'
import { usePageCopy } from '@/i18n/localize'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Section'
import { Orrery } from '@/components/worlds/Orrery'

/** Headline beside a working system in orbit: a real ERP's modules around one record. */
export function Hero() {
  const { t } = useI18n()
  const copy = usePageCopy(homeCopy).hero
  const worlds = usePageCopy(worldsCopy)

  return (
    <section className="launch sky overflow-hidden bg-navy-950 text-white">
      <Container className="grid items-center gap-x-6 pb-14 pt-10 md:pt-14 lg:min-h-[min(calc(100svh-5rem),52rem)] lg:grid-cols-12 lg:py-10">
        <div className="relative z-raised lg:col-span-6">
          <h1 className="font-display text-[2.6rem] font-semibold !leading-[1.03] tracking-[-0.03em] sm:text-6xl xl:text-[4.4rem]">{copy.title}</h1>
          <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-navy-100">{copy.lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button to="/book-consultation" className="px-6 py-3.5 text-base">{t.common.bookConsultation}</Button>
            <ArrowLink to="/portfolio" onDark>{copy.secondary}</ArrowLink>
          </div>
          <p className="mt-9 max-w-[50ch] text-[15px] leading-relaxed text-navy-200">{copy.audience}</p>
        </div>
        <figure className="relative lg:col-span-6">
          <div className="launch-camera mx-[9%] -my-[12%] sm:mx-auto sm:max-w-xl lg:max-w-none lg:-my-[13%] lg:-me-6 lg:-ms-6">
            <Orrery />
          </div>
          <figcaption className="relative z-raised flex flex-wrap items-baseline gap-x-5 gap-y-2 text-[15px] text-navy-200 lg:justify-center">
            {worlds.heroCaption}
            <ArrowLink to="/work/hydroseal-erp" onDark>{worlds.heroLink}</ArrowLink>
          </figcaption>
        </figure>
      </Container>
    </section>
  )
}
