import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import Sidebar from "../components/Sidebar";
import { posts } from "../content/posts";
import { formatDate } from "../utils/formatDate";

export default function BlogPage() {
  return (
    <div>
      <PageHero title="Blogs" crumb="Blogs" />

      <section className="mx-auto grid max-w-[1180px] gap-9 bg-white px-4 py-14 lg:grid-cols-[minmax(0,1fr)_315px] lg:px-8">
        <div className="space-y-10">
          {posts.map((post) => (
            <article key={post.slug} className="border-b border-[#e5e5e5] pb-10 last:border-b-0">
              <h2 className="text-[27px] font-light leading-tight text-slate-900">
                <Link to={`/${post.slug}`} className="hover:text-cyan-500">
                  {post.title}
                </Link>
              </h2>

              <div className="mt-3 text-[13px] text-slate-500">{formatDate(post.date)}</div>

              {post.image ? (
                <img
                  src={post.image}
                  alt={post.title}
                  className="mt-6 h-auto w-full object-cover"
                />
              ) : null}

              <p className="mt-6 text-[16px] leading-8 text-slate-600">{post.excerpt}</p>

              <Link
                to={`/${post.slug}`}
                className="mt-5 inline-flex min-h-11 items-center text-[13px] font-medium text-[#20b9ca] hover:text-black"
              >
                Read More
              </Link>
            </article>
          ))}
        </div>

        <aside>
          <Sidebar />
        </aside>
      </section>
    </div>
  );
}
