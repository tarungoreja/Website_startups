import { Link } from "react-router-dom";
import {
  ArrowRight,
  Network,
  Cloud,
  ShieldCheck,
  LayoutGrid,
  Settings2,
  Sparkles,
  Landmark,
  HeartPulse,
  Factory,
  GraduationCap,
  Siren,
  Building2,
  Layers,
  Cpu,
  Server,
  CheckCircle2,
} from "lucide-react";
import SectionLabel from "@/components/SectionLabel";
import {
  BRAND,
  HERO_STATS,
  SERVICES,
  INDUSTRIES,
  DIFFERENTIATORS,
  IMAGES,
} from "@/lib/siteData";

const ICONS = {
  Network,
  Cloud,
  ShieldCheck,
  LayoutGrid,
  Settings2,
  Sparkles,
  Landmark,
  HeartPulse,
  Factory,
  GraduationCap,
  Siren,
  Building2,
  Layers,
  Cpu,
  Server,
};

export default function Home() {
  return (
    <div data-testid="home-page">
      {/* HERO */}
      <section
        data-testid="home-hero-section"
        className="relative overflow-hidden"
      >
        <div className="absolute inset-0 gs-grid-bg opacity-60" />
        <div className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-[#2EA84E]/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-[420px] h-[420px] rounded-full bg-[#1B6FB0]/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 md:pt-24 md:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 gs-fade-up">
              <SectionLabel>Intelligent Technology Partner</SectionLabel>
              <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0F172A] leading-[1.05]">
                Intelligent Digital{" "}
                <span className="gs-text-gradient">Infrastructure</span>
                <br />
                for Government & Enterprise.
              </h1>
              <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                GridSafe designs, deploys and manages enterprise IT
                infrastructure, cloud, cybersecurity and AI-enabled platforms —
                bridging traditional operations with next-generation digital
                ecosystems.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  data-testid="hero-cta-primary"
                  className="inline-flex items-center gap-2 bg-[#2EA84E] text-white font-medium px-6 py-3.5 rounded-md hover:bg-[#258B40] transition-colors"
                >
                  Schedule a Consultation
                  <ArrowRight size={18} />
                </Link>
                <Link
                  to="/services"
                  data-testid="hero-cta-secondary"
                  className="inline-flex items-center gap-2 bg-white text-[#0F172A] border border-slate-200 font-medium px-6 py-3.5 rounded-md hover:bg-slate-50 transition-colors"
                >
                  Explore Services
                </Link>
              </div>

              <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6">
                {HERO_STATS.map((s, i) => (
                  <div
                    key={s.label}
                    data-testid={`hero-stat-${i}`}
                    className={`gs-fade-up gs-delay-${i + 1}`}
                  >
                    <div className="text-3xl font-display font-bold text-[#0F172A]">
                      {s.value}
                    </div>
                    <div className="mt-1 text-xs tracking-wide uppercase text-slate-500 font-medium">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 gs-fade-up gs-delay-2">
              <div className="relative">
                <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-[#2EA84E]/20 to-[#1B6FB0]/20 blur-xl" />
                <div className="relative rounded-2xl overflow-hidden ring-1 ring-slate-200 shadow-2xl">
                  <img
                    src={IMAGES.cybersecurity}
                    alt="Cybersecurity & intelligent infrastructure"
                    className="w-full h-[460px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 bg-white/95 backdrop-blur rounded-xl p-4 ring-1 ring-slate-200">
                    <div className="h-10 w-10 rounded-lg gs-bg-gradient grid place-items-center">
                      <ShieldCheck size={20} className="text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#0F172A]">
                        Secure by design
                      </div>
                      <div className="text-xs text-slate-500">
                        Defence-in-depth across every layer
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DARK STATS BAND */}
      <section
        data-testid="home-stats-band"
        className="bg-[#0F172A] text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { k: "4+", v: "Industry Verticals" },
            { k: "360°", v: "Technology Partner" },
            { k: "AI", v: "Innovation Roadmap" },
            { k: "24×7", v: "Managed Operations" },
          ].map((s, i) => (
            <div
              key={s.v}
              data-testid={`stats-band-item-${i}`}
              className="border-l border-white/10 pl-5"
            >
              <div className="text-4xl font-display font-bold gs-text-gradient">
                {s.k}
              </div>
              <div className="mt-1 text-xs tracking-[0.2em] uppercase text-slate-400">
                {s.v}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section
        data-testid="home-services-grid"
        className="py-20 md:py-28"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <SectionLabel>What we deliver</SectionLabel>
            <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] tracking-tight">
              A full-stack technology partner for your digital ambitions.
            </h2>
            <p className="mt-5 text-slate-600 text-base sm:text-lg leading-relaxed">
              From the cabling closet to the cloud — and the compliance team
              upstairs — GridSafe brings infrastructure, security and
              intelligent platforms together under one roof.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s) => {
              const Icon = ICONS[s.icon];
              return (
                <div
                  key={s.id}
                  data-testid={`service-card-${s.id}`}
                  className="gs-card bg-white border border-slate-200 rounded-2xl p-7"
                >
                  <div className="h-12 w-12 rounded-xl gs-bg-gradient grid place-items-center mb-5">
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#0F172A]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-slate-600 text-sm leading-relaxed">
                    {s.blurb}
                  </p>
                  <Link
                    to="/services"
                    data-testid={`service-card-${s.id}-link`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#1B6FB0] hover:text-[#155a91]"
                  >
                    Learn more <ArrowRight size={14} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AUDITXPERT */}
      <section
        data-testid="home-auditxpert-section"
        className="py-20 md:py-28 bg-slate-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden ring-1 ring-slate-200 shadow-xl">
                <img
                  src={IMAGES.pharma}
                  alt="AuditXpert AI"
                  className="w-full h-[460px] object-cover"
                />
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 bg-white/95 backdrop-blur rounded-full px-3 py-1.5 text-xs font-medium text-[#0F172A] ring-1 ring-slate-200">
                  <span className="h-2 w-2 rounded-full bg-[#2EA84E] animate-pulse" />
                  Flagship AI Platform
                </div>
              </div>
            </div>
            <div className="lg:col-span-6">
              <SectionLabel>AuditXpert AI</SectionLabel>
              <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] tracking-tight">
                AI-powered audit readiness for{" "}
                <span className="gs-text-gradient">regulated industries</span>.
              </h2>
              <p className="mt-5 text-slate-600 text-base leading-relaxed">
                Purpose-built for pharmaceutical and regulated environments,
                AuditXpert AI continuously monitors SOP compliance, scores
                audit readiness, and orchestrates CAPA workflows — so your team
                walks into every inspection prepared.
              </p>
              <ul className="mt-7 space-y-3">
                {[
                  "Continuous SOP compliance monitoring",
                  "AI-driven audit readiness scoring",
                  "CAPA tracking with automated workflows",
                  "Intelligent batch-record validation",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <CheckCircle2
                      size={20}
                      className="text-[#2EA84E] flex-shrink-0 mt-0.5"
                    />
                    <span className="text-slate-700 text-sm">{t}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/services"
                data-testid="auditxpert-cta"
                className="mt-8 inline-flex items-center gap-2 bg-[#0F172A] text-white font-medium px-6 py-3 rounded-md hover:bg-slate-800 transition-colors"
              >
                See the platform <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section
        data-testid="home-industries-section"
        className="py-20 md:py-28"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <SectionLabel>Industries we serve</SectionLabel>
            <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] tracking-tight">
              Built for high-stakes, regulated environments.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-5">
            {INDUSTRIES.map((ind, i) => {
              const Icon = ICONS[ind.icon];
              return (
                <div
                  key={ind.name}
                  data-testid={`industry-card-${i}`}
                  className="gs-card bg-white border border-slate-200 rounded-xl p-6 flex items-center gap-4"
                >
                  <div className="h-12 w-12 rounded-lg bg-slate-50 ring-1 ring-slate-200 grid place-items-center">
                    <Icon size={22} className="text-[#1B6FB0]" />
                  </div>
                  <div className="text-[15px] font-medium text-[#0F172A]">
                    {ind.name}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY GRIDSAFE */}
      <section
        data-testid="home-why-us-section"
        className="py-20 md:py-28 bg-slate-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <SectionLabel>Why GridSafe</SectionLabel>
              <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] tracking-tight">
                One partner. Every layer. Built for outcomes.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-slate-600 text-base leading-relaxed">
                We combine deep engineering, infrastructure and software
                expertise with an innovation-led roadmap — so you get
                best-of-breed, vendor-neutral solutions without the integration
                headache.
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DIFFERENTIATORS.map((d, i) => {
              const Icon = ICONS[d.icon];
              return (
                <div
                  key={d.title}
                  data-testid={`differentiator-${i}`}
                  className="gs-card bg-white border border-slate-200 rounded-2xl p-7"
                >
                  <div className="h-11 w-11 rounded-lg bg-[#2EA84E]/10 grid place-items-center">
                    <Icon size={20} className="text-[#2EA84E]" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-[#0F172A]">
                    {d.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {d.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section
        data-testid="home-cta-banner"
        className="py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl gs-bg-gradient p-10 md:p-16">
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
            <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-8">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                  Ready to build a secure, intelligent technology ecosystem?
                </h2>
                <p className="mt-4 text-white/90 text-base sm:text-lg max-w-2xl">
                  Talk to our team about your infrastructure, cloud, security
                  or compliance roadmap.
                </p>
              </div>
              <div className="md:col-span-4 md:text-right">
                <Link
                  to="/contact"
                  data-testid="cta-banner-button"
                  className="inline-flex items-center gap-2 bg-white text-[#0F172A] font-semibold px-7 py-4 rounded-md hover:bg-slate-100 transition-colors"
                >
                  Talk to GridSafe <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
