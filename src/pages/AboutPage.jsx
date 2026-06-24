import PageHero from "../components/PageHero";
import { site } from "../data/site";

function SectionHeading({ title, accent }) {
  return (
    <h2 className="text-[32px] font-light text-slate-900 sm:text-[34px]">
      {title} <span className="text-cyan-500">{accent}</span>
    </h2>
  );
}

function AboutImage({ src, alt, className = "" }) {
  return (
    <div className={className}>
      <img src={src} alt={alt} className="h-auto w-full rounded-lg object-cover shadow-sm" />
      <div className="mx-auto mt-5 h-1 w-28 rounded-full bg-cyan-400" />
    </div>
  );
}

export default function AboutPage() {
  return (
    <div>
      <PageHero title="ABOUT" crumb="About" />

      <section className="mx-auto max-w-[1180px] px-4 py-12 sm:py-16 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading title="About" accent="Us" />

            <div className="mt-6 space-y-5 text-[16px] leading-8 text-slate-600 lg:mt-10 lg:space-y-7">
              {site.about.intro.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>

          <div className="pt-0 lg:pt-20">
            <SectionHeading title="Our" accent="Vision" />

            <p className="mt-6 text-[16px] leading-8 text-slate-600 lg:mt-10">{site.about.vision}</p>

            <AboutImage src="/images/vision.jpg" alt="Our Vision" className="mt-8 lg:mt-10" />
          </div>
        </div>

        <div className="mt-14 grid gap-10 lg:mt-18 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading title="Key" accent="Personnel" />

            <p className="mt-10 text-[16px] leading-8 text-slate-600">
              {site.about.keyPersonnelIntro}
            </p>

            <div className="mt-10">
              <h3 className="text-[17px] font-semibold text-slate-700">Procurement Qualifications</h3>

              <ul className="mt-3 space-y-1 text-[16px] leading-7 text-slate-600">
                {site.about.qualifications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <AboutImage src="/images/team3.jpg" alt="Arveen Sharma" className="mt-10" />

            <div className="mt-8">
              <h3 className="text-[17px] font-semibold text-slate-700">Experience</h3>

              <div className="mt-3 space-y-5 text-[16px] leading-8 text-slate-600">
                {site.about.experience.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-0 lg:pt-20">
            <SectionHeading title="Our" accent="Mission" />

            <p className="mt-6 text-[16px] leading-8 text-slate-600 lg:mt-10">{site.about.mission}</p>

            <AboutImage src="/images/mision.jpg" alt="Our Mission" className="mt-8 lg:mt-10" />
          </div>
        </div>
      </section>
    </div>
  );
}
