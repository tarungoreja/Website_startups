import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/lib/siteData";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      data-testid="site-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-white/85 border-b border-slate-200"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link
            to="/"
            data-testid="nav-logo-link"
            className="flex items-center gap-3 group"
          >
            <img
              src={BRAND.logo}
              alt="GridSafe Technologies"
              className="h-11 w-11 rounded-md object-cover ring-1 ring-slate-200"
            />
            <div className="leading-tight">
              <div className="font-display font-bold text-[#0F172A] text-lg tracking-tight">
                <span className="text-[#2EA84E]">Grid</span>
                <span className="text-[#1B6FB0]">Safe</span>
              </div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-slate-500 font-medium">
                Technologies
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                data-testid={`nav-${l.label.toLowerCase()}-link`}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[#0F172A] bg-slate-100"
                      : "text-slate-600 hover:text-[#0F172A] hover:bg-slate-50"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center">
            <Link
              to="/contact"
              data-testid="nav-cta-button"
              className="inline-flex items-center justify-center bg-[#2EA84E] text-white font-medium px-5 py-2.5 rounded-md hover:bg-[#258B40] transition-colors text-sm"
            >
              Talk to Us
            </Link>
          </div>

          <button
            data-testid="nav-mobile-toggle"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden p-2 rounded-md text-slate-700 hover:bg-slate-100"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          data-testid="nav-mobile-panel"
          className="md:hidden bg-white border-t border-slate-200"
        >
          <div className="px-4 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                data-testid={`nav-mobile-${l.label.toLowerCase()}-link`}
                className={({ isActive }) =>
                  `px-3 py-3 rounded-md text-sm font-medium ${
                    isActive
                      ? "bg-slate-100 text-[#0F172A]"
                      : "text-slate-700 hover:bg-slate-50"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              data-testid="nav-mobile-cta-button"
              className="mt-2 inline-flex items-center justify-center bg-[#2EA84E] text-white font-medium px-5 py-3 rounded-md hover:bg-[#258B40] transition-colors text-sm"
            >
              Talk to Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
