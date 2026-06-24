import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  CircleDollarSign,
  Handshake,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  UserRound
} from "lucide-react";
import { site } from "../data/site";

const valueIcons = [ShieldCheck, Handshake, Sparkles];
const featureIcons = [UserRound, Handshake, RefreshCw];
const serviceIcons = [
  BriefcaseBusiness,
  Handshake,
  CircleDollarSign,
  ShieldCheck,
  BriefcaseBusiness,
  Sparkles
];

function SectionTitle({ title, accent, dark = false }) {
  return (
    <h2
      className={[
        "text-center text-[28px] font-light sm:text-[30px]",
        dark ? "text-white" : "text-slate-800"
      ].join(" ")}
    >
      {title} <span className="text-cyan-500">{accent}</span>
    </h2>
  );
}

function ReviewArrow({ onClick, children, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-full bg-cyan-500 text-white transition hover:bg-cyan-600"
    >
      {children}
    </button>
  );
}

export default function HomePage() {
  const reviews = useMemo(
    () => [
      {
        quote:
          "Arveen Sharma has been a diligent, reliable team member with excellent work ethics and up-to-date knowledge of procurement policies and processes, hence the quality output delivered in a timely manner.",
        name: "George Rozycki",
        location: "Sydney",
        avatar: "/images/review-george.jpg"
      },
      {
        quote:
          "Thoroughly impressed with Arveen's management of his workload, which demonstrated effective time management and prioritising skills to deliver services in a busy environment with multiple projects with strict deadlines.",
        name: "Ian Whatmore",
        location: "Sydney",
        avatar: "/images/review-ian.jpg"
      }
    ],
    []
  );

  const [reviewIndex, setReviewIndex] = useState(0);
  const activeReview = reviews[reviewIndex];

  const previousReview = () => {
    setReviewIndex((current) => (current === 0 ? reviews.length - 1 : current - 1));
  };

  const nextReview = () => {
    setReviewIndex((current) => (current === reviews.length - 1 ? 0 : current + 1));
  };

  return (
    <div>
      <section className="bg-[#f6f6f6] pb-12 pt-0">
        <div className="overflow-hidden">
          <div className="mx-auto max-w-[1180px] px-4 pt-10 text-center sm:pt-12 lg:px-8">
            <h2 className="text-[28px] font-semibold leading-tight text-[#20b9ca] sm:text-[36px]">
              {site.home.skylineLabel}
            </h2>

            <p className="mt-2 text-[16px] leading-[1.55] text-black sm:text-[18px]">
              {site.home.skylineQuote}
            </p>
          </div>

          <div className="mt-3 h-[190px] overflow-hidden bg-[#f6f6f6] sm:h-[clamp(315px,27vw,500px)]">
            <img
              src="/images/skyline.svg"
              alt="Sydney skyline"
              className="mobile-skyline-image"
            />
          </div>

        </div>

        <div className="mx-auto mt-8 max-w-[1180px] px-4 sm:mt-12 lg:mt-14 lg:px-8">
          <div className="home-feature-grid grid grid-cols-1 gap-4 lg:grid-cols-3">
            {site.home.featurePills.map((item, index) => {
              const Icon = featureIcons[index];

              return (
                <div
                  key={item}
                  className="flex items-center justify-center gap-4 rounded-sm bg-[#20b9ca] px-6 py-7 text-center text-[15px] font-semibold text-white shadow-sm"
                >
                  <Icon size={28} strokeWidth={2} />
                  <span>{item}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="relative overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.55)), url(/images/banner.jpg)",
          backgroundPosition: "center",
          backgroundSize: "cover"
        }}
      >
        <div className="mx-auto max-w-[1180px] px-6 py-16 text-white lg:px-8">
          <h2 className="text-[34px] font-light sm:text-[36px]">
            Business Communication <span className="text-cyan-400">Skills</span>
          </h2>
          <p className="mt-4 text-[13px] font-semibold uppercase tracking-[0.02em]">
            {site.home.communicationSubtitle}
          </p>
          <div className="mt-6 max-w-3xl space-y-3 text-[15px] leading-8 text-white/90">
            {site.home.communicationBody.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-4 py-18 lg:px-8">
        <SectionTitle title="Our" accent="Values" />
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {site.home.values.map((item, index) => {
            const Icon = valueIcons[index];

            return (
              <article
                key={item.title}
                className="relative rounded-2xl bg-cyan-500 px-8 pb-10 pt-18 text-center text-white shadow-sm"
              >
                <div className="absolute left-1/2 top-0 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[8px] border-[#f6f6f6] bg-white text-cyan-500 shadow-sm">
                  <Icon size={30} />
                </div>
                <h3 className="text-[18px] font-semibold leading-tight">{item.title}</h3>
                <p className="mt-5 text-[14px] leading-7 text-white/90">{item.body}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section
        className="relative overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.72), rgba(0,0,0,.72)), url(/images/service-bg.jpg)",
          backgroundPosition: "center",
          backgroundSize: "cover"
        }}
      >
        <div className="mx-auto max-w-[1180px] px-6 py-18 text-white lg:px-8">
          <SectionTitle title="Our" accent="Services" dark />
          <div className="mt-14 grid gap-10 md:grid-cols-2 xl:grid-cols-3">
            {site.home.serviceHighlights.map((item, index) => {
              const Icon = serviceIcons[index];

              return (
                <article key={item.title} className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center text-white">
                    <Icon size={28} />
                  </div>
                  <h3 className="mt-4 text-[18px] font-medium">{item.title}</h3>
                  <p className="mt-4 text-[14px] leading-8 text-white/85">{item.body}</p>
                  <Link
                    to="/services"
                    className="mt-4 inline-flex min-h-11 items-center gap-2 text-[13px] text-cyan-400 hover:text-cyan-300"
                  >
                    Read More <ArrowRight size={16} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-4 py-18 lg:px-8">
        <SectionTitle title="Stakeholder" accent="Reviews" />
        <div className="mt-10 rounded-[999px] border-[4px] border-[#20b9ca] bg-white px-8 py-9 text-center shadow-sm md:px-16">
          <div className="mx-auto flex max-w-[360px] items-center justify-center gap-9 sm:gap-12">
            <ReviewArrow onClick={previousReview} label="Previous review">
              <ArrowLeft size={16} />
            </ReviewArrow>

            <div className="h-16 w-16 overflow-hidden rounded-full border-4 border-white shadow">
              <img
                src={activeReview.avatar}
                alt={activeReview.name}
                className="h-full w-full object-cover"
              />
            </div>

            <ReviewArrow onClick={nextReview} label="Next review">
              <ArrowRight size={16} />
            </ReviewArrow>
          </div>

          <p className="mx-auto mt-7 max-w-4xl text-[16px] italic leading-8 text-slate-600">
            {activeReview.quote}
          </p>
          <div className="mt-4 text-[18px] font-semibold text-slate-900">{activeReview.name}</div>
          <div className="mt-1 text-[14px] text-slate-500">{activeReview.location}</div>
        </div>
      </section>
    </div>
  );
}
