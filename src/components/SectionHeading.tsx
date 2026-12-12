interface Props {
  eyebrow: string
  title: string
  id?: string
}

export function SectionHeading({ eyebrow, title, id }: Props) {
  return (
    <div className="reveal mb-10">
      {id && <span id={id} className="block scroll-mt-24" aria-hidden="true" />}
      <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
    </div>
  )
}
