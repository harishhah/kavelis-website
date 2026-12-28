import { useI18n } from '@/i18n'
import { Picture } from '@/components/ui/Picture'
import { cn } from '@/lib/utils'

/** Photographs exactly as supplied. Each id must stay matched to its own person. */
export const teamPhotos: Record<string, { src: string; position?: string }> = {
  asad: { src: '/CEO.jpg', position: 'object-[50%_25%]' },
  haris: { src: '/team/haris-shah.png', position: 'object-top' },
  sohaib: { src: '/team/sohaib-khan.png', position: 'object-top' },
  ihtesham: { src: '/team/ihtesham-ulhaq.png', position: 'object-[47%_0%]' },
}

export function TeamCards({ ids, className }: { ids: string[]; className?: string }) {
  const { t } = useI18n()
  return (
    <ul className={cn('grid gap-x-10 gap-y-12 sm:grid-cols-2', ids.length === 3 && 'lg:grid-cols-3', ids.length > 3 && 'lg:grid-cols-4 lg:gap-x-8', className)}>
      {ids.map((id) => {
        const member = t.about.team.find((person) => person.id === id)
        const photo = teamPhotos[id]
        if (!member || !photo) return null
        return (
          <li key={id}>
            <Picture
              src={photo.src}
              alt={`${member.name}, ${member.role}, Kavelis`}
              sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
              className={cn('aspect-square w-full bg-navy-100 object-cover', photo.position)}
            />
            <div className="border-t-4 border-gold-500 pt-5">
              <h3 className="font-display text-2xl font-semibold text-navy-950">{member.name}</h3>
              <p className="mt-1 font-semibold text-gold-700">{member.role}</p>
              <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-charcoal-700">{member.bio}</p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
