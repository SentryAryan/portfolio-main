import { Mail } from 'lucide-react'
import type { ComponentType } from 'react'
import { profile, type SocialIcon } from '../data/portfolio'
import { GithubIcon, LinkedinIcon, XIcon } from './BrandIcons'

type IconComponent = ComponentType<{ size?: number }>

const icons: Record<SocialIcon, IconComponent> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  twitter: XIcon,
  mail: Mail,
}

export function SocialLinks() {
  return (
    <ul className="flex items-center gap-1" aria-label="Social links">
      {profile.socials.map((social) => {
        const Icon = icons[social.icon]
        const external = social.href.startsWith('http')
        return (
          <li key={social.label}>
            <a
              href={social.href}
              aria-label={social.label}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="inline-flex rounded-full p-2.5 text-ink-soft hover:bg-black/5 hover:text-ink"
            >
              <Icon size={19} />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
