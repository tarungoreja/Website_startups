import { useState } from "react";
import { Mail, Phone, Globe, MapPin, Send, CheckCircle2 } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";
import { toast } from "sonner";
import { BRAND } from "@/lib/siteData";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in name, email and a short message.");
      return;
    }
    // Static form — no backend persistence. Open mailto so message reaches GridSafe inbox.
    const subject = encodeURIComponent(
      `Inquiry from ${form.name}${form.company ? ` (${form.company})` : ""}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\n\n${form.message}`
    );
    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
    setSent(true);
    toast.success("Thanks — your email client should now open. We'll be in touch.");
  };

  return (
    <div data-testid="contact-page">
      {/* HEADER */}
      <section className="relative overflow-hidden py-20 md:py-24">
        <div className="absolute inset-0 gs-grid-bg opacity-60" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl gs-fade-up">
            <SectionLabel>Get in touch</SectionLabel>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0F172A] tracking-tight leading-tight">
              Let's build something{" "}
              <span className="gs-text-gradient">intelligent</span> together.
            </h1>
            <p className="mt-6 text-slate-600 text-base sm:text-lg leading-relaxed">
              Whether you're modernising infrastructure, evaluating cloud or
              compliance platforms, or planning a smart-governance rollout —
              our team would love to hear about it.
            </p>
          </div>
        </div>
      </section>

      {/* SPLIT */}
      <section
        data-testid="contact-split-section"
        className="pb-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Info */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <h2 className="text-xl font-semibold text-[#0F172A]">
                Contact Information
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Reach us directly through any of these channels.
              </p>

              <ul className="mt-7 space-y-5">
                <li className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-[#2EA84E]/10 grid place-items-center flex-shrink-0">
                    <Mail size={18} className="text-[#2EA84E]" />
                  </div>
                  <div>
                    <div className="text-xs tracking-[0.18em] uppercase text-slate-500 font-medium">
                      Email
                    </div>
                    <a
                      href={`mailto:${BRAND.email}`}
                      data-testid="contact-email-link"
                      className="text-sm font-medium text-[#0F172A] hover:text-[#2EA84E] transition-colors"
                    >
                      {BRAND.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-[#1B6FB0]/10 grid place-items-center flex-shrink-0">
                    <Phone size={18} className="text-[#1B6FB0]" />
                  </div>
                  <div>
                    <div className="text-xs tracking-[0.18em] uppercase text-slate-500 font-medium">
                      Phone
                    </div>
                    <a
                      href={`tel:${BRAND.phone.replace(/\s|-/g, "")}`}
                      data-testid="contact-phone-link"
                      className="text-sm font-medium text-[#0F172A] hover:text-[#1B6FB0] transition-colors"
                    >
                      {BRAND.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-slate-100 grid place-items-center flex-shrink-0">
                    <Globe size={18} className="text-slate-700" />
                  </div>
                  <div>
                    <div className="text-xs tracking-[0.18em] uppercase text-slate-500 font-medium">
                      Website
                    </div>
                    <span
                      data-testid="contact-website"
                      className="text-sm font-medium text-[#0F172A]"
                    >
                      {BRAND.website}
                    </span>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-slate-100 grid place-items-center flex-shrink-0">
                    <MapPin size={18} className="text-slate-700" />
                  </div>
                  <div>
                    <div className="text-xs tracking-[0.18em] uppercase text-slate-500 font-medium">
                      Headquarters
                    </div>
                    <span className="text-sm font-medium text-[#0F172A]">
                      India · Serving Globally
                    </span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-6 rounded-2xl gs-bg-gradient p-8 text-white">
              <div className="text-xs tracking-[0.2em] uppercase font-semibold text-white/80">
                Building
              </div>
              <p className="mt-3 text-xl font-display font-medium leading-snug">
                Secure · Scalable · Intelligent technology ecosystems.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={onSubmit}
              data-testid="contact-form"
              className="rounded-2xl border border-slate-200 bg-white p-8 md:p-10"
            >
              <h2 className="text-xl font-semibold text-[#0F172A]">
                Send us a message
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                We typically respond within one business day.
              </p>

              {sent && (
                <div
                  data-testid="contact-success-banner"
                  className="mt-6 flex items-start gap-3 rounded-lg bg-[#2EA84E]/10 border border-[#2EA84E]/20 px-4 py-3"
                >
                  <CheckCircle2
                    size={18}
                    className="text-[#2EA84E] mt-0.5 flex-shrink-0"
                  />
                  <div className="text-sm text-[#0F172A]">
                    Your message has been prepared. Check your email client and
                    hit send — we'll get back to you shortly.
                  </div>
                </div>
              )}

              <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5">
                <Field label="Full Name" required>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    data-testid="contact-name-input"
                    placeholder="Your name"
                    className="gs-input"
                  />
                </Field>
                <Field label="Email" required>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={onChange}
                    data-testid="contact-email-input"
                    placeholder="you@company.com"
                    className="gs-input"
                  />
                </Field>
                <div className="md:col-span-2">
                  <Field label="Company">
                    <input
                      type="text"
                      name="company"
                      value={form.company}
                      onChange={onChange}
                      data-testid="contact-company-input"
                      placeholder="Organisation name (optional)"
                      className="gs-input"
                    />
                  </Field>
                </div>
                <div className="md:col-span-2">
                  <Field label="Message" required>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={onChange}
                      data-testid="contact-message-input"
                      rows={5}
                      placeholder="Tell us a bit about your project or question…"
                      className="gs-input resize-none"
                    />
                  </Field>
                </div>
              </div>

              <button
                type="submit"
                data-testid="contact-submit-button"
                className="mt-8 inline-flex items-center gap-2 bg-[#2EA84E] text-white font-medium px-6 py-3.5 rounded-md hover:bg-[#258B40] transition-colors"
              >
                Send Message <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </section>

      <style>{`
        .gs-input {
          width: 100%;
          background: #fff;
          border: 1px solid #E2E8F0;
          border-radius: 0.5rem;
          padding: 0.7rem 0.9rem;
          font-size: 0.9rem;
          color: #0F172A;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .gs-input::placeholder { color: #94A3B8; }
        .gs-input:focus {
          border-color: #2EA84E;
          box-shadow: 0 0 0 3px rgba(46, 168, 78, 0.15);
        }
      `}</style>
    </div>
  );
}

function Field({ label, required, children }) {
  return (
    <label className="block">
      <span className="block text-xs tracking-[0.15em] uppercase font-semibold text-slate-500 mb-2">
        {label} {required && <span className="text-[#2EA84E]">*</span>}
      </span>
      {children}
    </label>
  );
}
