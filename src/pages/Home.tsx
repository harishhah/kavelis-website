import { useSeo } from '@/hooks/useSeo'
import { useI18n } from '@/i18n'
import { ORGANIZATION } from '@/lib/site'
import { Hero } from '@/components/sections/home/Hero'
import { Capabilities } from '@/components/sections/Capabilities'
import { Problems } from '@/components/sections/home/Problems'
import { Journey } from '@/components/worlds/Journey'
import { Practices } from '@/components/sections/home/Practices'
import { SelectedWork } from '@/components/sections/home/SelectedWork'
import { Process } from '@/components/sections/home/Process'
import { Industries } from '@/components/sections/home/Industries'
import { Team } from '@/components/sections/home/Team'
import { WhyKavelis } from '@/components/sections/home/WhyKavelis'
import { HomeFaq } from '@/components/sections/home/HomeFaq'
import { HomeContact } from '@/components/sections/home/HomeContact'

export default function Home() {
  const { t } = useI18n()

  useSeo({
    title: t.home.seoTitle,
    description: t.home.seoDescription,
    path: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Kavelis',
      alternateName: 'Kavelis Solutions',
      url: 'https://kavelis.llc/',
      publisher: ORGANIZATION,
      inLanguage: ['en', 'ar'],
    },
  })

  return (
    <>
      <Hero />
      <Journey />
      <Practices />
      <SelectedWork />
      <Problems />
      <Industries />
      <Capabilities className="border-t border-navy-200 bg-white" />
      <Process />
      <WhyKavelis />
      <Team />
      <HomeFaq />
      <HomeContact />
    </>
  )
}
