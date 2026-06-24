import PageHero from "../components/PageHero";
import ServiceGridCard from "../components/ServiceGridCard";
import { site } from "../data/site";

export default function ServicesPage() {
  return (
    <div>
      <PageHero title="Services" crumb="Services" />

      <section className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="text-center">
          <h2 className="text-[32px] font-light leading-tight text-slate-800 sm:text-5xl">
            Our Expertise & <span className="text-cyan-500">Services</span>
          </h2>
          <div className="mx-auto mt-6 max-w-4xl space-y-2 text-[16px] leading-8 text-slate-600 sm:mt-8 sm:text-[18px] sm:leading-9">
            {site.servicesPageIntro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-x-12 gap-y-10 sm:mt-18 sm:gap-y-14 lg:grid-cols-3">
          {site.services.map((service) => (
            <ServiceGridCard key={service.title} service={service} />
          ))}
        </div>

        <p className="mx-auto mt-12 max-w-5xl text-center text-[16px] leading-8 text-slate-600 sm:mt-16 sm:text-[18px] sm:leading-9">
          As an innovative business, Procurement Vision is focused on helping clients to succeed. Our review model following a procurement process assists organisations to improve future planning and achieve greater efficiencies.
        </p>
      </section>
    </div>
  );
}
