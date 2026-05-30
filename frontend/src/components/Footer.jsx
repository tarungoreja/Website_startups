import { Link } from "react-router-dom";
import { Mail, Phone, Globe, MapPin } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/lib/siteData";

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="bg-[#0F172A] text-slate-300 mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src={BRAND.logo}
                alt="GridSafe"
                className="h-12 w-12 rounded-md object-cover ring-1 ring-white/10"
              />
              <div>
                <div className="font-display font-bold text-white text-xl">
                  <span className="text-[#3FCB6A]">Grid</span>
                  <span className="text-[#4FA3E0]">Safe</span>
                </div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-slate-400">
                  Technologies Pvt. Ltd.
                </div>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-slate-400 max-w-md">
              Building secure, scalable and intelligent technology ecosystems
              for government, enterprise and regulated industries.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs tracking-[0.2em] uppercase text-slate-500 font-semibold mb-4">
              Explore
            </div>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    data-testid={`footer-${l.label.toLowerCase()}-link`}
                    className="text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-xs tracking-[0.2em] uppercase text-slate-500 font-semibold mb-4">
              Get in Touch
            </div>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Mail size={16} className="mt-0.5 text-[#3FCB6A]" />
                <a
                  href={`mailto:${BRAND.email}`}
                  data-testid="footer-email-link"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {BRAND.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="mt-0.5 text-[#3FCB6A]" />
                <a
                  href={`tel:${BRAND.phone.replace(/\s|-/g, "")}`}
                  data-testid="footer-phone-link"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {BRAND.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Globe size={16} className="mt-0.5 text-[#4FA3E0]" />
                <span data-testid="footer-website" className="text-slate-300">
                  {BRAND.website}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 text-[#4FA3E0]" />
                <span className="text-slate-300">India · Serving Globally</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {BRAND.legal}. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">
            Building Secure · Scalable · Intelligent Technology Ecosystems
          </p>
        </div>
      </div>
    </footer>
  );
}
