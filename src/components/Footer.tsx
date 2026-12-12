import { profile } from '../data/portfolio'
import { SocialLinks } from './SocialLinks'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-5 py-10 sm:flex-row sm:items-center">
        <p className="text-sm text-muted">
          © {CURRENT_YEAR} {profile.name}. Built with Vite, React &amp; TypeScript.
        </p>
        <SocialLinks />
      </div>
    </footer>
  )
}
