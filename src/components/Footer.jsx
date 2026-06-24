import { ChevronRight, Linkedin, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import { posts } from "../content/posts";
import { formatDate } from "../utils/formatDate";
import { site } from "../data/site";

export default function Footer() {
  return (
    <footer className="mt-0">
      <div className="bg-[#080a0d] text-white">
        <div className="mx-auto grid max-w-[1180px] gap-9 px-4 py-14 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div>
            <h3 className="text-[19px] font-normal text-white">About Us</h3>
            <p className="mt-6 max-w-[235px] text-[14px] leading-8 text-white/85">
              Procurement Vision promotes consultative approach and teamwork,
              together with industry experience and qualifications to obtain the
              best solution for client requirements.
            </p>
          </div>

          <div>
            <h3 className="text-[19px] font-normal text-white">Extra Links</h3>
            <ul className="mt-6 space-y-2 text-[14px] text-white/90">
              {site.externalLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-3 hover:text-[#20b9ca]"
                  >
                    <ChevronRight size={14} className="text-[#20b9ca]" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[19px] font-normal text-white">Recent News</h3>
            <div className="mt-6 space-y-6">
              {posts.map((post) => (
                <div key={post.slug}>
                  <Link
                    to={`/${post.slug}`}
                    className="flex min-h-11 max-w-[240px] items-center text-[14px] leading-7 text-white hover:text-[#20b9ca]"
                  >
                    {post.title}
                  </Link>
                  <div className="mt-1 text-[13px] text-[#20b9ca]">
                    {formatDate(post.date)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[19px] font-normal text-white">Procurement Vision</h3>
            <div className="mt-6 space-y-2 text-[14px] leading-8 text-white/90">
              <div>{site.email}</div>
              <div>{site.phone}</div>
              <div>{site.abn}</div>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <a
                href={site.social.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#20b9ca] text-white transition hover:bg-white hover:text-[#20b9ca]"
              >
                <Youtube size={16} />
              </a>

              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#20b9ca] text-white transition hover:bg-white hover:text-[#20b9ca]"
              >
                <Linkedin size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#20b9ca] px-4 py-4 text-center text-[14px] text-white">
        Designed by edigitalfutures.com
      </div>
    </footer>
  );
}
