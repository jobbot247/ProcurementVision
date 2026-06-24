export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="space-y-4">
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-700">{eyebrow}</p>
      ) : null}
      <h2 className="text-3xl font-black tracking-tight text-slate-950 md:text-4xl">{title}</h2>
      {description ? <p className="max-w-2xl text-lg leading-8 text-slate-600">{description}</p> : null}
    </div>
  )
}
