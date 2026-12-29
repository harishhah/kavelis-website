import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { worlds } from '@/data/worlds'
import { useI18n } from '@/i18n'
import { usePageCopy } from '@/i18n/localize'
import { worldsCopy } from '@/i18n/pages/worlds'
import { Container } from '@/components/ui/Section'
import { Scene } from '@/components/worlds/scenes'
import { vars } from '@/components/worlds/Stage'
import { cn } from '@/lib/utils'

const night = '#111629'
const blend = (index: number) => (worlds[index] && worlds[index + 1] ? `color-mix(in srgb, ${worlds[index]?.sky} 50%, ${worlds[index + 1]?.sky})` : night)

/** Side navigation between worlds. A stop becomes a gold square while you are there. */
function Rail() {
  const copy = usePageCopy(worldsCopy)
  const [current, setCurrent] = useState<string>()
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setCurrent(entry.target.id)),
      { rootMargin: '-50% 0px -50% 0px' },
    )
    worlds.forEach(({ id }) => {
      const node = document.getElementById(`world-${id}`)
      if (node) observer.observe(node)
    })
    return () => observer.disconnect()
  }, [])
  return (
    <nav aria-label={copy.rail} className="rail pointer-events-none absolute bottom-[45svh] end-1 top-0 z-raised xl:end-4">
      <ul className="pointer-events-auto sticky top-[calc(50svh-5.5rem)] border-e border-white/20">
        {worlds.map(({ id }) => (
          <li key={id} className="-me-3.5">
            <a href={`#world-${id}`} aria-current={current === `world-${id}` ? 'location' : undefined} className="relative flex h-9 w-7 items-center justify-center text-white">
              <i aria-hidden="true" className="block h-2.5 w-2.5 rounded-full border border-navy-200 bg-navy-950" />
              <span className="pointer-events-none absolute end-full whitespace-nowrap bg-navy-950 px-2.5 py-1 text-sm font-medium">{copy.items[id].name}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** Six worlds in a row. Scrolling approaches each one, holds, then flies past it. */
export function Journey() {
  const { t } = useI18n()
  const copy = usePageCopy(worldsCopy)
  return (
    <section className="relative bg-navy-950 text-white">
      <Container className="pb-10 pt-20 md:pt-28">
        <h2 className="max-w-[20ch] font-display text-4xl font-semibold !leading-[1.06] tracking-[-0.025em] sm:text-5xl lg:text-6xl">{copy.title}</h2>
        <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-navy-200">{copy.intro}</p>
      </Container>
      <Rail />
      {worlds.map(({ id, sky, services }, index) => {
        const world = copy.items[id]
        const flip = index % 2 === 1
        return (
          <section key={id} id={`world-${id}`} aria-labelledby={`world-${id}-title`} className="world sky" style={vars({ '--from': blend(index - 1), '--sky': sky, '--to': blend(index) })}>
            <Container className="world-pin grid items-center gap-x-10 gap-y-6 py-14 lg:grid-cols-12 lg:py-6 xl:px-14">
              <div className={cn('relative z-raised lg:col-span-5', flip && 'lg:order-2')}>
                <h3 id={`world-${id}-title`}>
                  <span className="block text-lg font-semibold text-gold-300">{world.name}</span>
                  <span className="mt-3 block font-display text-3xl font-semibold !leading-[1.12] tracking-[-0.02em] sm:text-4xl xl:text-[2.75rem]">{world.title}</span>
                </h3>
                <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-navy-100">{world.body}</p>
                <ul className="mt-7 max-w-md">
                  {services.map((service) => (
                    <li key={service}>
                      <Link to={`/services/${service}`} className="group flex items-center gap-3 border-t border-white/20 py-3 font-semibold hover:text-gold-300">
                        <span aria-hidden="true" className="snap flex" />
                        {t.services[service].title}
                        <ArrowRight aria-hidden="true" className="ms-auto h-4 w-4 text-gold-400 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={cn('world-camera lg:col-span-7', flip && 'lg:order-1')}>
                <Scene id={id} className="mx-auto w-full max-w-[34rem] lg:max-w-[min(42rem,calc(100svh-7rem))]" />
              </div>
            </Container>
            {index === worlds.length - 1 ? <div aria-hidden="true" className="landing bg-white" /> : null}
          </section>
        )
      })}
    </section>
  )
}
