import { Search } from "lucide-react";
import PageHero from "../components/PageHero";
import { posts } from "../content/posts";
import { site } from "../data/site";

export default function SearchPage() {
  return (
    <div>
      <PageHero title="Search" crumb="Search" />
      <section className="mx-auto max-w-[1180px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="-mt-8 rounded-[28px] bg-white p-2 shadow-xl sm:-mt-10 sm:rounded-full sm:p-3">
          <div className="flex items-center gap-2 rounded-[24px] bg-white px-4 py-2 sm:gap-3 sm:rounded-full sm:px-6 sm:py-3">
            <input
              placeholder="Search"
              className="min-h-12 w-full bg-transparent text-[16px] outline-none placeholder:text-slate-400 sm:text-lg"
            />
            <button className="flex h-12 w-14 shrink-0 items-center justify-center rounded-full bg-cyan-500 text-white sm:h-16 sm:w-20">
              <Search size={22} />
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-[0_36px_0_36px] bg-cyan-600 px-6 py-8 text-center text-white shadow-sm sm:rounded-[0_56px_0_56px] sm:px-8 sm:py-10">
            <div className="text-2xl font-light sm:text-3xl">Address</div>
            <div className="mt-4 text-base leading-8 sm:text-lg">{site.address}</div>
          </div>
          <div className="rounded-[0_36px_0_36px] bg-cyan-700 px-6 py-8 text-center text-white shadow-sm sm:rounded-[0_56px_0_56px] sm:px-8 sm:py-10">
            <div className="text-2xl font-light sm:text-3xl">Phone</div>
            <div className="mt-4 text-base leading-8 sm:text-lg">{site.phone}</div>
          </div>
          <div className="rounded-[0_36px_0_36px] bg-cyan-800 px-6 py-8 text-center text-white shadow-sm sm:rounded-[0_56px_0_56px] sm:px-8 sm:py-10">
            <div className="text-2xl font-light sm:text-3xl">Recent Posts</div>
            <div className="mt-4 space-y-2 text-left text-base leading-8 sm:space-y-3 sm:text-lg">
              {posts.map((post) => (
                <div key={post.slug}>{post.title}</div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
