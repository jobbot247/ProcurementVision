import { Link, useLocation, useParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import Sidebar from "../components/Sidebar";
import { getPostBySlug } from "../content/posts";
import { formatDate } from "../utils/formatDate";

export default function BlogPostPage() {
  const { slug } = useParams();
  const location = useLocation();
  const resolvedSlug = slug ?? location.pathname.replace(/^\//, "");
  const post = getPostBySlug(resolvedSlug);

  if (!post) {
    return (
      <div className="mx-auto max-w-[900px] px-6 py-24 text-center">
        <h1 className="text-5xl font-semibold text-slate-900">Post not found</h1>
        <Link to="/news" className="mt-8 inline-flex rounded-full bg-cyan-500 px-6 py-3 text-white">
          Back to blog
        </Link>
      </div>
    );
  }

  return (
    <div>
      <PageHero title={post.title} crumb="Blogs" />
      <section className="mx-auto grid max-w-[1180px] gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_360px] lg:px-8">
        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:rounded-3xl">
          <img src={post.image} alt={post.title} className="h-56 w-full object-cover sm:h-80" />
          <div className="p-5 sm:p-8">
            <div className="text-sm uppercase tracking-[0.2em] text-cyan-500">{formatDate(post.date)}</div>
            <h1 className="mt-4 text-[28px] font-semibold leading-tight text-slate-900 sm:text-4xl">{post.title}</h1>
            <div className="mt-6 space-y-5 text-[16px] leading-8 text-slate-600 sm:mt-8 sm:space-y-6 sm:text-[18px] sm:leading-9">
              {post.content.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </article>

        <Sidebar />
      </section>
    </div>
  );
}
