import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { projects } from '../data/portfolio'
import { GithubIcon } from '../components/BrandIcons'
import { ProjectCard } from '../components/ProjectCard'

export function ProjectPage() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return (
      <main className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h1 className="text-3xl font-semibold tracking-tight">Project not found</h1>
        <p className="mt-3 text-ink-soft">That project does not exist (yet).</p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-strong"
        >
          <ArrowLeft size={16} /> Back home
        </Link>
      </main>
    )
  }

  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 3)

  return (
    <main className="mx-auto max-w-5xl px-5 py-14">
      <Link to="/#projects" className="inline-flex items-center gap-1.5 text-sm text-ink-soft hover:text-ink">
        <ArrowLeft size={16} /> All projects
      </Link>

      <header className="mt-8 max-w-2xl">
        <p className="font-mono text-xs text-muted">{project.year}</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">{project.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">{project.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-ink-soft ring-1 ring-line"
            >
              {tag}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-strong"
            >
              Live site <ArrowUpRight size={16} />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-surface px-5 py-2.5 text-sm font-medium ring-1 ring-line hover:ring-accent"
            >
              <GithubIcon size={16} /> Source code
            </a>
          )}
        </div>
      </header>

      <div className="mt-12 max-w-2xl space-y-4 text-[17px] leading-relaxed text-ink-soft">
        {project.description.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      {others.length > 0 && (
        <section className="mt-20 border-t border-line pt-12" aria-label="More projects">
          <h2 className="text-2xl font-semibold tracking-tight">More projects</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
