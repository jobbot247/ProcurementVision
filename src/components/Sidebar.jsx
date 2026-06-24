import { ChevronRight, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { posts } from "../content/posts";
import { site } from "../data/site";

function SidebarCard({ title, children }) {
  return (
    <div className="border border-[#e8e8e8] bg-white p-4 shadow-none">
      <div className="inline-block bg-[#20b9ca] px-4 py-3 text-[17px] font-semibold text-white">
        {title}
      </div>
      <div className="mt-5">{children}</div>
    </div>
  );
}

function CalendarGrid() {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const blanks = [0, 0, 0, 0];
  const dates = Array.from({ length: 31 }, (_, index) => index + 1);

  return (
    <div>
      <div className="grid grid-cols-7 gap-y-4 text-center text-[14px] font-semibold text-slate-700">
        {days.map((day, index) => (
          <div key={`${day}-${index}`}>{day}</div>
        ))}

        {blanks.map((_, index) => (
          <div key={`blank-${index}`} />
        ))}

        {dates.map((date) => (
          <div key={date} className="text-[14px] text-slate-800">
            {date}
          </div>
        ))}
      </div>

      <div className="mt-6 text-[14px] font-semibold text-slate-700">May 2026</div>
      <div className="mt-3 text-[14px] text-cyan-500">&laquo; Jun</div>
    </div>
  );
}

export default function Sidebar() {
  return (
    <aside className="space-y-6">
      <div className="border border-[#e8e8e8] bg-white p-4">
        <div className="flex min-h-12 items-center bg-[#f3f3f3] px-4 py-3">
          <input
            placeholder="Search"
            className="min-h-11 w-full bg-transparent text-[16px] text-slate-700 outline-none placeholder:text-slate-400"
          />
          <Search size={16} className="text-slate-300" />
        </div>
      </div>

      <SidebarCard title="Recent Posts">
        <ul className="space-y-2 text-[14px] leading-8 text-slate-600">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                to={`/${post.slug}`}
                className="inline-flex min-h-11 items-start gap-2 py-1 hover:text-cyan-500"
              >
                <ChevronRight size={14} className="mt-[8px] shrink-0 text-cyan-400" />
                <span>{post.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </SidebarCard>

      <SidebarCard title="Important Links">
        <ul className="space-y-1 text-[14px] text-slate-600">
          {site.nav.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className="inline-flex min-h-11 items-center gap-2 hover:text-cyan-500"
              >
                <ChevronRight size={14} className="shrink-0 text-cyan-400" />
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </SidebarCard>

      <SidebarCard title="Calendar">
        <CalendarGrid />
      </SidebarCard>
    </aside>
  );
}
