import { ArrowRight } from 'lucide-react'
import { useSeo } from '@/hooks/useSeo'
import { useI18n } from '@/i18n'
import { Button } from '@/components/ui/Button'
import { PageHero } from '@/components/ui/PageHero'
import { Container, Section, SectionHeader } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { ProcessSteps } from '@/components/ui/ProcessSteps'
import { CtaBand } from '@/components/ui/CtaBand'
import { Capabilities } from '@/components/sections/Capabilities'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { FounderMessage } from '@/components/sections/FounderMessage'

export default function About() {
  const { t } = useI18n()
  const copy = t.about

  useSeo({
    title: copy.seoTitle,
    description: copy.seoDescription,
    path: '/about',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About Kavelis Solutions',
      url: 'https://kavelis.llc/about',
      description:
        'Kavelis Solutions is a focused software studio building custom software, automation, dashboards, and e-commerce for growing businesses.',
      mainEntity: {
        '@type': 'Organization',
        name: 'Kavelis Solutions',
        url: 'https://kavelis.llc/',
        email: 'info@kavelisllc.com',
        telephone: ['+971507221495', '+966559645341', '+923189049099'],
        founder: {
          '@type': 'Person',
          name: 'Asad Ullah Khan',
          jobTitle: 'Founder & CEO',
          image: 'https://kavelis.llc/CEO.jpg',
        },
      },
    },
  })

  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow">{copy.missionEyebrow}</p>
              <h2 className="section-heading mt-3">{copy.missionTitle}</h2>
            </Reveal>
            <Reveal delayMs={80} className="space-y-5">
              {copy.mission.map((paragraph) => (
                <p key={paragraph} className="prose-measure text-base leading-relaxed text-charcoal-700 sm:text-lg">
                  {paragraph}
                </p>
              ))}
              <Button to="/contact" className="group mt-2">
                {copy.workWithUs}
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                />
              </Button>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-navy-200 bg-white">
        <Container>
          <h2 className="section-heading">{copy.waysTitle}</h2>
          <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-3">
            {copy.ways.map((way) => (
              <div key={way.title} className="border-t-2 border-navy-950 pt-5">
                <h3 className="font-display text-xl font-semibold text-navy-950">{way.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-charcoal-700">{way.body}</p>
              </div>
            ))}
          </div>
          <ArrowLink to="/pricing" className="mt-10">{copy.waysLink}</ArrowLink>
        </Container>
      </Section>

      <FounderMessage />

      <Capabilities className="border-b border-navy-200" />

      <Section className="border-b border-navy-100 bg-white">
        <Container>
          <SectionHeader eyebrow={copy.teamEyebrow} title={copy.teamTitle} description={copy.teamDescription} />
          <ul className="mt-12">
            {copy.team.map((member) => (
              <li key={member.name} className="grid gap-x-10 gap-y-1 border-t border-navy-300 py-6 last:border-b md:grid-cols-[1fr_1fr_1.6fr] md:items-baseline">
                <h3 className="font-display text-xl font-semibold text-navy-950">{member.name}</h3>
                <p className="font-medium text-gold-700">{member.role}</p>
                <p className="text-base leading-relaxed text-charcoal-700">{member.bio}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeader
            eyebrow={copy.principlesEyebrow}
            title={copy.principlesTitle}
            description={copy.principlesDescription}
          />
          <dl className="mt-12 grid gap-x-14 gap-y-10 sm:grid-cols-2">
            {copy.principles.map((principle) => (
              <div key={principle.title} className="border-s-4 border-gold-500 ps-6">
                <dt className="font-display text-xl font-semibold text-navy-950">{principle.title}</dt>
                <dd className="mt-2 max-w-[52ch] text-base leading-relaxed text-charcoal-700">{principle.description}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section id="process" className="border-t border-navy-100 bg-white">
        <Container>
          <SectionHeader
            eyebrow={copy.deliveryEyebrow}
            title={copy.deliveryTitle}
            description={copy.deliveryDescription}
          />
          <ProcessSteps className="mt-12" />
        </Container>
      </Section>

      <CtaBand
        title={copy.ctaTitle}
        description={copy.ctaDescription}
        primaryLabel={t.common.startProject}
        secondaryLabel={copy.ctaSecondary}
        secondaryTo="/portfolio"
      />
    </>
  )
}
