import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Synfra Tech — Get a Free HVAC & BIM Quote in 24h" },
      { name: "description", content: "Reach Synfra Tech's office in Pune, India. Get a free HVAC or BIM consultation and a transparent quote within 24 hours." },
      { property: "og:title", content: "Contact Synfra Tech" },
      { property: "og:description", content: "Free HVAC & BIM consultation — quote within 24 hours. Based in Pune, India." },
    ],
  }),
  component: ContactPage,
});

type Office = {
  city: string;
  country: string;
  flag: string;
  address: string;
  phone: string;
  hours: string;
  tz: string;
};

const offices: Office[] = [
  {
    city: "Pune",
    country: "India",
    flag: "🇮🇳",
    address: "Pune, Maharashtra 411001, India",
    phone: "+91 20 5550 0142",
    hours: "Mon–Sat · 9am–7pm IST",
    tz: "IST · UTC+5:30",
  },
];

const faqs = [
  { q: "How fast do you respond to quote requests?", a: "We respond to every quote request within 24 hours — usually faster. With offices across three time zones, someone is always online." },
  { q: "Do you really offer a free pilot model?", a: "Yes. New clients receive a free pilot — typically a single zone or floor — so you can judge our quality before committing to a full project." },
  { q: "Which standards do you work to?", a: "ASHRAE, SMACNA, ISHRAE, BS, EN, NFPA, DIN, NCC, DEWA, and SBC. Tell us your AHJ and we'll match." },
  { q: "Can you sign an NDA before we share drawings?", a: "Absolutely. We sign NDAs as standard before any project documentation is exchanged." },
  { q: "Do you offer fixed-price contracts?", a: "Yes — both hourly and fixed-price options are available. We'll recommend the right model based on your scope." },
];

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-heading py-32">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute top-10 right-10 h-72 w-72 rounded-full bg-accent-pop/20 blur-3xl animate-blob" />
        <div className="absolute bottom-10 left-10 h-72 w-72 rounded-full bg-primary/30 blur-3xl animate-blob delay-300" />
        <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
          <span className="animate-fade-up inline-flex items-center gap-2 rounded-full bg-accent-pop/15 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-accent-pop">
            ✉️ Contact Us
          </span>
          <h1 className="animate-fade-up delay-100 mt-4 text-4xl font-bold leading-tight text-background md:text-5xl lg:text-6xl">
            Let's Discuss Your<br /><span className="text-gradient-accent">HVAC &amp; BIM Project</span>
          </h1>
          <p className="animate-fade-up delay-200 mt-6 max-w-2xl text-lg leading-relaxed text-background/75">
            Free consultation. Transparent quote within 24 hours. Based in Pune, India — serving clients worldwide.
          </p>
        </div>
      </section>

      {/* Offices grid */}
      <section className="mx-auto -mt-16 max-w-7xl px-4 lg:px-8">
        <div className="grid gap-4 md:mx-auto md:max-w-md">
          {offices.map((o, i) => (
            <div
              key={o.city}
              className={`animate-fade-up delay-${(i + 1) * 100} rounded-2xl border border-border bg-card p-6 shadow-xl hover-lift hover:border-accent-pop`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-3xl" aria-hidden>{o.flag}</div>
                  <h3 className="mt-2 text-lg font-bold text-heading">{o.city}, {o.country}</h3>
                </div>
                <span className="rounded-full bg-accent-pop/15 px-2.5 py-1 text-xs font-semibold text-accent-pop">{o.tz}</span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{o.address}</p>
              <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
                <div className="flex items-center gap-2 text-foreground">
                  <span className="text-accent-pop">📞</span>
                  <a href={`tel:${o.phone.replace(/\s/g, "")}`} className="hover:text-primary">{o.phone}</a>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="text-accent-pop">🕐</span>
                  {o.hours}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact form + side */}
      <section className="mx-auto max-w-7xl px-4 py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Side info */}
          <div className="lg:col-span-2">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Get in Touch</span>
            <h2 className="mt-2 text-3xl font-bold text-heading">Talk Directly to an Engineer</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              No call centers, no account managers. Your message goes straight to the engineer who'll scope and deliver your project.
            </p>

            <div className="mt-8 space-y-4">
              <a href="mailto:hello@synfratech.com" className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 hover-lift hover:border-accent-pop">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-pop/15 text-xl">✉️</div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-accent-pop">Email</div>
                  <div className="font-semibold text-heading group-hover:text-primary">hello@synfratech.com</div>
                  <div className="text-xs text-muted-foreground">projects@synfratech.com</div>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-pop/15 text-xl">⚡</div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-accent-pop">Response Time</div>
                  <div className="font-semibold text-heading">Within 24 hours</div>
                  <div className="text-xs text-muted-foreground">Often within a few hours</div>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-pop/15 text-xl">🎁</div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-accent-pop">New Clients</div>
                  <div className="font-semibold text-heading">Free pilot model</div>
                  <div className="text-xs text-muted-foreground">First zone/floor at zero cost</div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="animate-fade-up flex flex-col items-center justify-center rounded-2xl border border-accent-pop bg-card p-12 text-center shadow-brand">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent-pop/15 text-4xl animate-float">✅</div>
                <h3 className="mt-4 text-2xl font-bold text-heading">Thank You!</h3>
                <p className="mt-2 text-muted-foreground">We've received your message. An engineer will reach out within 24 hours.</p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-lg border border-border px-5 py-2 text-sm font-semibold text-foreground hover:border-accent-pop hover:text-accent-pop"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-8 shadow-brand">
                <h3 className="text-xl font-bold text-heading">Request a Free Quote</h3>
                <p className="mt-1 text-sm text-muted-foreground">Fill in the details and we'll respond within 24 hours.</p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-heading">Full Name *</label>
                    <input required type="text" placeholder="John Doe" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-all focus:border-accent-pop focus:ring-2 focus:ring-accent-pop/20" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-heading">Email *</label>
                    <input required type="email" placeholder="john@company.com" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-all focus:border-accent-pop focus:ring-2 focus:ring-accent-pop/20" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-heading">Phone</label>
                    <input type="tel" placeholder="+1 (555) 000-0000" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-all focus:border-accent-pop focus:ring-2 focus:ring-accent-pop/20" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-heading">Company</label>
                    <input type="text" placeholder="Company Name" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-all focus:border-accent-pop focus:ring-2 focus:ring-accent-pop/20" />
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-heading">Service Required *</label>
                    <select required defaultValue="" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-all focus:border-accent-pop focus:ring-2 focus:ring-accent-pop/20">
                      <option value="" disabled>Select a service</option>
                      <option>HVAC Design &amp; Engineering</option>
                      <option>Heat Load Calculations</option>
                      <option>Revit MEP BIM Modeling</option>
                      <option>Clash Detection &amp; Coordination</option>
                      <option>Shop Drawings</option>
                      <option>Scan to BIM</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-heading">Project Region</label>
                    <select defaultValue="" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-all focus:border-accent-pop focus:ring-2 focus:ring-accent-pop/20">
                      <option value="" disabled>Select a region</option>
                      <option>North America</option>
                      <option>Middle East / GCC</option>
                      <option>Europe</option>
                      <option>Asia / APAC</option>
                      <option>Africa</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label className="mb-1.5 block text-sm font-medium text-heading">Project Details *</label>
                  <textarea required rows={4} placeholder="Tell us about your project — type, size, timeline, standards required..." className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-all focus:border-accent-pop focus:ring-2 focus:ring-accent-pop/20" />
                </div>

                <button type="submit" className="group mt-6 flex w-full items-center justify-center gap-2 rounded-xl gradient-brand px-8 py-3.5 text-sm font-semibold text-brand-foreground shadow-brand transition-transform hover:scale-[1.02]">
                  Submit Request
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </button>
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  🛡️ NDA-ready · IP-safe · No spam, ever
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-24">
        <div className="mx-auto max-w-4xl px-4 lg:px-8">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">FAQ</span>
            <h2 className="mt-2 text-3xl font-bold text-heading md:text-4xl">Quick Answers</h2>
          </div>
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => (
              <details
                key={f.q}
                className={`animate-fade-up delay-${(i + 1) * 100} group rounded-xl border border-border bg-card p-5 transition-all hover:border-accent-pop`}
              >
                <summary className="flex cursor-pointer items-center justify-between font-semibold text-heading">
                  {f.q}
                  <span className="ml-4 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-pop/15 text-accent-pop transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
