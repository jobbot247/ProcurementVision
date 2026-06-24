import PageHero from "../components/PageHero";
import { site } from "../data/site";

export default function ProjectsPage() {
  return (
    <div>
      <PageHero title="Projects" crumb="Projects" />

      <section className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="space-y-12 sm:space-y-16">
          {site.projects.map((project) => (
            <article key={project.title}>
              <h2 className="text-[28px] font-semibold leading-tight text-slate-900 sm:text-4xl">{project.title}</h2>
              {project.body?.map((paragraph) => (
                <p key={paragraph} className="mt-5 text-[16px] leading-8 text-slate-600 sm:mt-6 sm:text-[18px] sm:leading-9">
                  {paragraph}
                </p>
              ))}
              <ul className="mt-5 space-y-3 pl-5 text-[16px] leading-8 text-slate-600 sm:pl-6 sm:text-[18px] sm:leading-9">
                {project.bullets.map((bullet) => (
                  <li key={bullet} className="list-disc">
                    {bullet}
                  </li>
                ))}
              </ul>
              {project.closing ? (
                <p className="mt-6 text-[16px] leading-8 text-slate-600 sm:text-[18px] sm:leading-9">{project.closing}</p>
              ) : null}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
