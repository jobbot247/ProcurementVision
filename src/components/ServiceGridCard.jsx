export default function ServiceGridCard({ service }) {
  return (
    <article className="space-y-5">
      <img src={service.image} alt={service.title} className="h-40 w-full rounded-lg object-cover shadow-sm" />
      <div className="mx-auto h-1 w-28 rounded-full bg-cyan-400" />
      <h3 className="text-center text-2xl font-light text-slate-800">{service.title}</h3>
      <ul className="space-y-3 pl-6 text-[16px] leading-8 text-slate-600">
        {service.bullets.map((bullet) => (
          <li key={bullet} className="list-disc">
            {bullet}
          </li>
        ))}
      </ul>
    </article>
  );
}
