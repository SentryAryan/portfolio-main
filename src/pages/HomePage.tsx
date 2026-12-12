import { ArrowDown, ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { experience, profile, projects, skills } from '../data/portfolio'
import { ProjectCard } from '../components/ProjectCard'
import { SectionHeading } from '../components/SectionHeading'
import { SocialLinks } from '../components/SocialLinks'

export function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-5 pt-20 pb-16 sm:pt-28">
        <p className="reveal inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1.5 text-xs font-medium text-ink-soft ring-1 ring-line">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          {profile.availability}
        </p>
        <h1 className="reveal mt-6 max-w-3xl text-4xl leading-[1.08] font-semibold tracking-tight sm:text-6xl">
          {profile.name} builds for the web.
        </h1>
        <p className="reveal mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{profile.tagline}</p>
        <div className="reveal mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-strong"
          >
            See my work <ArrowDown size={16} />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-surface px-5 py-2.5 text-sm font-medium ring-1 ring-line hover:ring-accent"
          >
            Get in touch
          </a>
          <SocialLinks />
        </div>
        <p className="reveal mt-6 inline-flex items-center gap-1.5 text-sm text-muted">
          <MapPin size={15} aria-hidden="true" /> {profile.location}
        </p>
      </section>

      {/* About */}
      <section aria-labelledby="about-heading" className="border-t border-line">
        <div className="mx-auto max-w-5xl px-5 py-20">
          <SectionHeading eyebrow="About" title="About me" id="about" />
          <div className="reveal max-w-2xl space-y-4 text-[17px] leading-relaxed text-ink-soft">
            {profile.bio.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="border-t border-line bg-surface/60">
        <div className="mx-auto max-w-5xl px-5 py-20">
          <SectionHeading eyebrow="Skills" title="What I work with" id="skills" />
          <div className="grid gap-6 sm:grid-cols-3">
            {skills.map((group) => (
              <div key={group.group} className="reveal rounded-2xl border border-line bg-surface p-6">
                <h3 className="font-mono text-xs font-medium tracking-widest text-muted uppercase">
                  {group.group}
                </h3>
                <ul className="mt-4 space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="text-[15px] text-ink-soft">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-5xl px-5 py-20">
          <SectionHeading eyebrow="Projects" title="Selected work" id="projects" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="border-t border-line bg-surface/60">
        <div className="mx-auto max-w-5xl px-5 py-20">
          <SectionHeading eyebrow="Experience" title="Where I have worked" id="experience" />
          <ol className="space-y-8">
            {experience.map((job) => (
              <li key={`${job.role}-${job.org}`} className="reveal border-l-2 border-line pl-6">
                <p className="font-mono text-xs text-muted">{job.period}</p>
                <h3 className="mt-1 text-lg font-semibold tracking-tight">
                  {job.role} <span className="font-normal text-muted">· {job.org}</span>
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] text-ink-soft marker:text-accent">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Contact */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-5xl px-5 py-20">
          <SectionHeading eyebrow="Contact" title="Say hello" id="contact" />
          <p className="reveal max-w-xl text-[17px] leading-relaxed text-ink-soft">
            Have a project, a role, or a question? The fastest way to reach me is email — I read every message
            and usually reply within a day or two.
          </p>
          <div className="reveal mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-strong"
            >
              <Mail size={16} /> {profile.email}
            </a>
            <a
              href="https://github.com/SentryAryan"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-surface px-5 py-2.5 text-sm font-medium ring-1 ring-line hover:ring-accent"
            >
              GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
