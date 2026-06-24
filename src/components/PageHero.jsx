import { Link } from "react-router-dom";
import { site } from "../data/site";

export default function PageHero({ title, crumb }) {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,.54), rgba(0,0,0,.54)), url(${site.heroImage})`,
        backgroundPosition: "center",
        backgroundSize: "cover"
      }}
    >
      <div className="mx-auto flex min-h-[180px] max-w-[1500px] items-center justify-center px-4 py-11 text-center text-white sm:min-h-[224px] sm:py-[58px]">
        <div>
          <h1 className="text-[30px] font-light uppercase tracking-[0.01em] sm:text-[36px]">
            {title}
          </h1>

          <div className="mt-4 flex items-center justify-center gap-2 text-sm text-white/90">
            <Link to="/" className="inline-flex min-h-11 items-center hover:text-cyan-300">
              Home
            </Link>
            <span>{">"}</span>
            <span>{crumb}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
