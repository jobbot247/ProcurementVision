import { useEffect, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { site } from "../data/site";

const SCROLL_THRESHOLD = 24;

function NavItem({ to, label, onClick, mobile = false }) {
  return (
    <NavLink
      to={to}
      end={to === "/"}
      onClick={onClick}
      className={({ isActive }) =>
        [
          "nav-link",
          mobile
            ? "block px-4 py-3 text-[14px] font-normal"
            : "text-[13px] font-normal leading-none transition-colors duration-200",
          isActive ? "is-active" : ""
        ].join(" ")
      }
    >
      {label}
    </NavLink>
  );
}

export default function Header() {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [location.pathname]);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 overflow-visible border-t border-[#1d1d1d] bg-white shadow-[0_1px_0_rgba(0,0,0,0.08)]">
      <div
        className={[
          "mx-auto flex w-full max-w-[1170px] items-center justify-between px-4 transition-[height] duration-300",
          isScrolled ? "h-[64px] sm:h-[70px]" : "h-[72px] sm:h-[82px]"
        ].join(" ")}
      >
        <Link to="/" className="relative -mt-px inline-flex shrink-0 self-start">
          <div
            className={[
              "relative flex items-center justify-center bg-[#22b7c8] transition-all duration-300",
              isScrolled ? "h-[64px] w-[64px] sm:h-[88px] sm:w-[88px]" : "h-[78px] w-[78px] sm:h-[122px] sm:w-[122px]"
            ].join(" ")}
          >
            <img
              src="/images/live-logo.png"
              alt="Procurement Vision"
              className={[
                "bg-white object-contain transition-all duration-300",
                isScrolled ? "h-[42px] w-[42px] sm:h-[58px] sm:w-[58px]" : "h-[52px] w-[52px] sm:h-[82px] sm:w-[82px]"
              ].join(" ")}
            />
          </div>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          <nav className="flex items-center gap-[34px]">
            {site.nav.map((item) => (
              <NavItem key={item.to} to={item.to} label={item.label} />
            ))}
          </nav>

          <div className="flex items-center gap-4 text-[#08b5c8]">
            <Link
              to="/search"
              aria-label="Search"
              className={["nav-link flex h-11 w-11 items-center justify-center", location.pathname === "/search" ? "is-active" : ""].join(" ")}
            >
              <Search size={16} strokeWidth={2.4} />
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-4 text-[#08b5c8] lg:hidden">
          <Link
            to="/search"
            aria-label="Search"
            className={["nav-link flex h-11 w-11 items-center justify-center", location.pathname === "/search" ? "is-active" : ""].join(" ")}
          >
            <Search size={18} strokeWidth={2.4} />
          </Link>

          <button
            type="button"
            className="nav-link flex h-11 w-11 items-center justify-center transition"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <nav
        className={[
          "absolute inset-x-0 top-full border-t border-slate-100 bg-white shadow-[0_8px_18px_rgba(0,0,0,0.08)] lg:hidden",
          isMenuOpen ? "block" : "hidden"
        ].join(" ")}
      >
        <div className="mx-auto max-w-[1170px] py-2">
          {site.nav.map((item) => (
            <NavItem key={item.to} to={item.to} label={item.label} mobile />
          ))}
        </div>
      </nav>
    </header>
  );
}
