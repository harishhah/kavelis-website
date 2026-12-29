import { homeCopy } from '@/i18n/pages/home'
import { usePageCopy } from '@/i18n/localize'
import { Arcs } from '@/components/worlds/Arcs'
import { Container } from '@/components/ui/Section'
import { ContactLines } from '@/components/ui/ContactLines'
import { EnquiryForm } from '@/components/forms/EnquiryForm'

/** Closing enquiry section with the live form. */
export function HomeContact() {
  const copy = usePageCopy(homeCopy).contact
  return (
    <section id="start" className="section sky overflow-hidden bg-navy-950 text-white">
      <Arcs className="-bottom-[26rem] -end-48 w-[50rem] opacity-60" bodies />
      <Container className="relative grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="flex flex-col justify-between gap-12 lg:col-span-5">
          <div>
            <h2 className="text-4xl font-semibold leading-[1.06] tracking-[-0.025em] sm:text-5xl">{copy.title}</h2>
            <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-navy-200">{copy.body}</p>
          </div>
          <div>
            <p className="mb-4 text-gold-300">{copy.direct}</p>
            <ContactLines onDark />
          </div>
        </div>
        <div className="lg:col-span-7">
          <EnquiryForm onDark />
        </div>
      </Container>
    </section>
  )
}
