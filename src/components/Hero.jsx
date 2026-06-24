import { Link } from "react-router-dom";
import { site } from "../data/site";

export default function PageHero({ title, crumb }) {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,.42), rgba(0,0,0,.42)), url(${site.heroImage})`,
        backgroundPosition: "center",
        backgroundSize: "cover"
      }}
    >
      <div className="mx-auto flex min-h-[300px] items-center justify-center px-4 text-center text-white">
        <div>
          <h1 className="text-[56px] font-light tracking-wide">{title}</h1>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/12 px-8 py-3 text-[16px] text-white">
            <Link to="/" className="hover:text-cyan-300">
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