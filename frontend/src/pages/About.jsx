import { Link } from "react-router-dom";
import { ArrowRight, Target, Compass } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";
import { TEAM, IMAGES } from "@/lib/siteData";

export default function About() {
  return (
    <div data-testid="about-page">
      {/* HERO */}
      <section
        data-testid="about-hero"
        className="relative overflow-hidden py-20 md:py-28"
      >
        <div className="absolute inset-0 gs-grid-bg opacity-60" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl gs-fade-up">
            <SectionLabel>About GridSafe</SectionLabel>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0F172A] tracking-tight leading-tight">
              Bridging traditional industries with{" "}
              <span className="gs-text-gradient">next-generation digital</span>{" "}
              ecosystems.
            </h1>
            <p className="mt-6 text-slate-600 text-base sm:text-lg leading-relaxed">
              GridSafe Technologies is a technology-driven company focused on
              enterprise IT infrastructure, cloud transformation, cybersecurity,
              digital modernisation and AI-enabled business solutions for
              government, enterprise and regulated industries.
            </p>
          </div>
        </div>
      </section>

      {/* MISSION / VISION */}
      <section
        data-testid="about-mission-vision"
        className="pb-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-10 gs-card">
            <div className="h-12 w-12 rounded-xl gs-bg-gradient grid place-items-center">
              <Target size={22} className="text-white" />
            </div>
            <div className="mt-5 text-xs tracking-[0.2em] uppercase font-semibold text-slate-500">
              Our Mission
            </div>
            <p className="mt-3 text-xl sm:text-2xl font-display font-medium text-[#0F172A] leading-snug">
              To bridge the gap between traditional infrastructure deployment
              and intelligent, technology-enabled operations.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#0F172A] text-white p-10 gs-card">
            <div className="h-12 w-12 rounded-xl bg-white/10 ring-1 ring-white/20 grid place-items-center">
              <Compass size={22} className="text-[#3FCB6A]" />
            </div>
            <div className="mt-5 text-xs tracking-[0.2em] uppercase font-semibold text-slate-400">
              Our Vision
            </div>
            <p className="mt-3 text-xl sm:text-2xl font-display font-medium leading-snug">
              To become a trusted technology transformation partner enabling
              intelligent infrastructure, secure digital ecosystems and
              AI-powered operational excellence across government, enterprise
              and regulated industries.
            </p>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section
        data-testid="about-team-grid"
        className="py-20 md:py-24 bg-slate-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <SectionLabel>Leadership</SectionLabel>
            <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] tracking-tight">
              Meet the Co-Founders.
            </h2>
            <p className="mt-5 text-slate-600 leading-relaxed">
              A multi-disciplinary leadership team combining engineering,
              infrastructure, finance and technology expertise — committed to
              building intelligent, secure and scalable digital ecosystems.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM.map((m, i) => (
              <article
                key={m.name}
                data-testid={`team-card-${i}`}
                className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col gs-card"
              >
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-2xl gs-bg-gradient grid place-items-center text-white font-display font-bold text-xl">
                    {m.initials}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#0F172A]">
                      {m.name}
                    </h3>
                    <div className="text-sm text-[#1B6FB0] font-medium">
                      {m.role}
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-3 text-sm text-slate-600 leading-relaxed">
                  {m.bio.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {m.placeholder && (
                  <div className="mt-6 inline-flex items-center gap-2 self-start rounded-full bg-amber-50 text-amber-700 text-xs font-medium px-3 py-1 ring-1 ring-amber-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                    Profile updating soon
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* COMPANY IMAGE / CTA */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden ring-1 ring-slate-200 shadow-xl">
                <img
                  src={IMAGES.team}
                  alt="Enterprise collaboration"
                  className="w-full h-[460px] object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <SectionLabel>Why partner with us</SectionLabel>
              <h2 className="mt-5 text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
                A 360° technology partner — engineered for outcomes.
              </h2>
              <p className="mt-5 text-slate-600 leading-relaxed">
                We bring together deep enterprise architecture experience,
                government project delivery and an AI-first innovation
                roadmap to help you modernise without the typical integration
                friction.
              </p>
              <Link
                to="/contact"
                data-testid="about-cta-button"
                className="mt-8 inline-flex items-center gap-2 bg-[#2EA84E] text-white font-medium px-6 py-3.5 rounded-md hover:bg-[#258B40] transition-colors"
              >
                Start a Conversation <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
