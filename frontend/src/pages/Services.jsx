import { Link } from "react-router-dom";
import {
  ArrowRight,
  Network,
  Cloud,
  ShieldCheck,
  LayoutGrid,
  Settings2,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import SectionLabel from "@/components/SectionLabel";
import { SERVICES, ROADMAP, AUDITXPERT_FEATURES, IMAGES } from "@/lib/siteData";

const ICONS = { Network, Cloud, ShieldCheck, LayoutGrid, Settings2, Sparkles };

export default function Services() {
  return (
    <div data-testid="services-page">
      {/* HEADER */}
      <section
        data-testid="services-header"
        className="relative overflow-hidden py-20 md:py-28"
      >
        <div className="absolute inset-0 gs-grid-bg opacity-60" />
        <div className="absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-[#1B6FB0]/10 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl gs-fade-up">
            <SectionLabel>Services & innovations</SectionLabel>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0F172A] tracking-tight leading-tight">
              Engineering the{" "}
              <span className="gs-text-gradient">complete stack</span> — from
              network to AI.
            </h1>
            <p className="mt-6 text-slate-600 text-base sm:text-lg leading-relaxed">
              Our service portfolio is designed to deliver measurable outcomes
              for government, enterprise and regulated industries — covering
              infrastructure, cloud, security, platforms and AI-driven
              innovation.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICE PORTFOLIOS — alternating */}
      <section
        data-testid="services-portfolio-list"
        className="pb-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {SERVICES.map((s, idx) => {
            const Icon = ICONS[s.icon];
            const reverse = idx % 2 === 1;
            return (
              <div
                key={s.id}
                data-testid={`service-row-${s.id}`}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-center ${
                  reverse ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="lg:col-span-5">
                  <div className="relative rounded-2xl gs-bg-gradient-soft border border-slate-200 p-10">
                    <div className="h-16 w-16 rounded-2xl gs-bg-gradient grid place-items-center mb-6">
                      <Icon size={28} className="text-white" />
                    </div>
                    <div className="text-xs tracking-[0.2em] uppercase text-slate-500 font-semibold">
                      0{idx + 1} · Portfolio
                    </div>
                    <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0F172A]">
                      {s.title}
                    </h3>
                  </div>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                    {s.blurb}
                  </p>
                  <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {s.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-3 bg-white border border-slate-200 rounded-lg px-4 py-3"
                      >
                        <CheckCircle2
                          size={18}
                          className="text-[#2EA84E] mt-0.5 flex-shrink-0"
                        />
                        <span className="text-sm text-slate-700">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* INNOVATION ROADMAP */}
      <section
        data-testid="services-innovation-roadmap"
        className="py-20 md:py-28 bg-slate-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <SectionLabel>Innovation roadmap</SectionLabel>
            <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] tracking-tight">
              Turning traditional deployments into data-driven ecosystems.
            </h2>
            <p className="mt-5 text-slate-600 leading-relaxed">
              GridSafe is building a family of intelligent platforms that
              transform IT operations into measurable, AI-augmented business
              outcomes.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ROADMAP.map((r) => (
              <div
                key={r.num}
                data-testid={`roadmap-${r.num}`}
                className="gs-card bg-white border border-slate-200 rounded-2xl p-7"
              >
                <div className="text-sm font-display font-bold gs-text-gradient">
                  {r.num}
                </div>
                <h3 className="mt-3 text-lg font-semibold text-[#0F172A]">
                  {r.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {r.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AUDITXPERT DEEP DIVE */}
      <section
        data-testid="services-auditxpert-deep-dive"
        className="py-20 md:py-28 bg-[#0F172A] text-white relative overflow-hidden"
      >
        <div className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-[#2EA84E]/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-[420px] h-[420px] rounded-full bg-[#1B6FB0]/20 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-semibold text-slate-300">
                <span className="h-px w-8 bg-gradient-to-r from-[#3FCB6A] to-[#4FA3E0]" />
                Featured platform
              </div>
              <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                AuditXpert <span className="gs-text-gradient">AI</span>
              </h2>
              <p className="mt-5 text-slate-300 leading-relaxed">
                An AI-powered audit readiness and compliance platform purpose
                built for pharmaceutical and regulated industries — keeping
                your operations always inspection-ready.
              </p>
              <div className="mt-8 rounded-2xl overflow-hidden ring-1 ring-white/10">
                <img
                  src={IMAGES.pharma}
                  alt="AuditXpert AI"
                  className="w-full h-72 object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {AUDITXPERT_FEATURES.map((f) => (
                <div
                  key={f.num}
                  data-testid={`auditxpert-feature-${f.num}`}
                  className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 flex gap-5 hover:bg-white/10 transition-colors"
                >
                  <div className="text-2xl font-display font-bold gs-text-gradient w-12 flex-shrink-0">
                    {f.num}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {f.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                      {f.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/contact"
              data-testid="auditxpert-deep-cta"
              className="inline-flex items-center gap-2 bg-[#2EA84E] text-white font-medium px-7 py-3.5 rounded-md hover:bg-[#258B40] transition-colors"
            >
              Request a Demo <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
