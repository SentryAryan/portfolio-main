import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../data/portfolio'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="reveal group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition hover:border-accent/40 hover:shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold tracking-tight">
          <Link to={`/projects/${project.slug}`} className="hover:text-accent-strong">
            {project.title}
          </Link>
        </h3>
        <span className="font-mono text-xs text-muted">{project.year}</span>
      </div>
      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-soft">{project.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full bg-paper px-2.5 py-1 font-mono text-[11px] font-medium text-ink-soft ring-1 ring-line"
          >
            {tag}
          </li>
        ))}
      </ul>
      <Link
        to={`/projects/${project.slug}`}
        className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-strong"
      >
        View project
        <ArrowUpRight
          size={16}
          className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </Link>
    </article>
  )
}
