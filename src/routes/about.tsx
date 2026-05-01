import { createFileRoute, Link } from "@tanstack/react-router";
import aboutTeam from "@/assets/about-team.jpg";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import AnimatedCounter from "@/components/AnimatedCounter";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Synfra Tech — HVAC & BIM Studio Serving Clients Worldwide" },
      { name: "description", content: "Synfra Tech is a focused HVAC and BIM design studio based in Pune, India, delivering precise engineering and clash-free models to clients across 15+ countries." },
      { property: "og:title", content: "About Synfra Tech — HVAC & BIM Studio" },
      { property: "og:description", content: "Focused HVAC & BIM engineering. Based in Pune, India. Serving 15+ countries worldwide." },
    ],
  }),
  component: AboutPage,
});

const values = [
  { title: "Precision", desc: "Every duct run, every clash, every calculation — modeled with the rigor a real construction site demands.", icon: "🎯" },
  { title: "Focus", desc: "Two disciplines. No distractions. We do HVAC and BIM, and we go deeper than firms that try to do everything.", icon: "🧭" },
  { title: "Transparency", desc: "Clear scope, clear pricing, clear timelines. You always know exactly where your project stands.", icon: "🔍" },
  { title: "Partnership", desc: "We work as an embedded extension of your team — not a faceless vendor halfway across the world.", icon: "🤝" },
];

const milestones = [
  { tag: "Founded", title: "A Focused Studio Is Born", desc: "Synfra Tech founded in Pune with a single belief — that focus on HVAC & BIM beats trying to do everything average." },
  { tag: "Studio", title: "Pune Office Established", desc: "Set up our design studio in Pune, Maharashtra — a single, tightly-knit team delivering HVAC & BIM from one location." },
  { tag: "Worldwide", title: "15+ Countries Served", desc: "Today we deliver projects across the Americas, EMEA, and APAC — from healthcare to hyperscale data centers." },
  { tag: "Next", title: "Always Raising the Bar", desc: "Investing in scan-to-BIM, AI-assisted clash resolution, and lean delivery so quality keeps climbing." },
];

const standards = ["ASHRAE", "SMACNA", "ISHRAE", "BS / EN", "NFPA", "DIN", "NCC", "DEWA", "SBC"];
const tools = ["Revit", "Navisworks", "AutoCAD MEP", "IES VE", "BIM 360", "AutoCAD"];

const team = [
  { role: "HVAC Lead Engineers", count: "PE / CEng certified", desc: "Heat-load specialists with 10+ years on commercial, healthcare, and industrial projects." },
  { role: "BIM Coordinators", count: "Revit / Navisworks experts", desc: "Run multi-discipline coordination, RFIs, and clash resolution to LOD 400+." },
  { role: "Modelers & Drafters", count: "Construction-ready output", desc: "Produce shop drawings, spool sheets, and fabrication documentation that contractors trust." },
];

function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-heading py-32">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-accent-pop/20 blur-3xl animate-blob" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-primary/30 blur-3xl animate-blob delay-300" />
        <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
          <span className="animate-fade-up inline-flex items-center gap-2 rounded-full bg-accent-pop/15 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-accent-pop">
            ✦ About Synfra Tech
          </span>
          <h1 className="animate-fade-up delay-100 mt-4 text-4xl font-bold leading-tight text-background md:text-5xl lg:text-6xl">
            A Studio Built for<br /><span className="text-gradient-accent">HVAC &amp; BIM Excellence</span>
          </h1>
          <p className="animate-fade-up delay-200 mt-6 max-w-2xl text-lg leading-relaxed text-background/75">
            Synfra Tech is an engineering studio based in Pune, India, focused exclusively on HVAC design and BIM modeling for clients across 15+ countries and 8+ sectors.
          </p>
          <div className="animate-fade-up delay-300 mt-8 flex flex-wrap gap-3">
            {["🇮🇳 Pune, India", "🌍 Serving Worldwide"].map((loc) => (
              <span key={loc} className="rounded-full border border-background/20 bg-background/10 px-4 py-1.5 text-sm font-medium text-background backdrop-blur-sm">
                {loc}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-7xl px-4 py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="animate-fade-up">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Our Story</span>
            <h2 className="mt-2 text-3xl font-bold text-heading md:text-4xl">Two Disciplines. Total Focus.</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Synfra Tech was founded on a clear belief — that focus beats breadth. Instead of spreading thin across every engineering discipline, we chose to do two things exceptionally well: HVAC design and BIM modeling.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Operating from our Pune studio, our team brings modern thinking, the latest tools, and direct communication. We work with consultants, contractors, and developers worldwide — from boutique fit-outs to 1.2M sq ft hyperscale data centers.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { v: 15, suffix: "+", l: "Global Clients" },
                { v: 24, suffix: "h", l: "Quote Response" },
                { v: 15, suffix: "+", l: "Countries Served" },
              ].map((s, i) => (
                <Reveal key={s.l} delay={i * 100} variant="scale">
                  <TiltCard className="rounded-xl border border-border bg-card p-4 text-center hover-lift">
                    <div className="text-3xl font-bold text-accent-pop">
                      <AnimatedCounter to={s.v} suffix={s.suffix} />
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">{s.l}</div>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-2xl shadow-brand">
            <img src={aboutTeam} alt="Synfra Tech team" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" width={1200} height={800} />
            <div className="absolute inset-0 bg-gradient-to-tr from-heading/40 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">What Drives Us</span>
            <h2 className="mt-2 text-3xl font-bold text-heading md:text-4xl">Our Core Values</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 100} variant="scale">
                <TiltCard className="group h-full rounded-2xl border border-border bg-card p-6 text-center hover-lift hover:border-accent-pop">
                  <div className="text-4xl transition-transform duration-300 group-hover:scale-110">{v.icon}</div>
                  <h3 className="mt-3 text-lg font-bold text-heading">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.desc}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Standards & Tools */}
      <section className="mx-auto max-w-7xl px-4 py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="rounded-3xl border border-border bg-card p-8">
            <span className="text-sm font-semibold uppercase tracking-wider text-accent-pop">Standards</span>
            <h3 className="mt-2 text-2xl font-bold text-heading">Compliant for any region</h3>
            <p className="mt-3 text-sm text-muted-foreground">
              We deliver to the codes and standards your AHJ requires — whichever region you build in.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {standards.map((s) => (
                <span key={s} className="rounded-lg bg-brand-light/60 px-3 py-1.5 text-sm font-semibold text-primary transition-transform hover:scale-105">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-border bg-card p-8">
            <span className="text-sm font-semibold uppercase tracking-wider text-accent-pop">Software Stack</span>
            <h3 className="mt-2 text-2xl font-bold text-heading">Modern tools, modern workflows</h3>
            <p className="mt-3 text-sm text-muted-foreground">
              We invest in our toolchain so your project benefits from the latest capabilities — not legacy bottlenecks.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {tools.map((t) => (
                <span key={t} className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm font-semibold text-heading transition-transform hover:scale-105 hover:border-accent-pop">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Our People</span>
            <h2 className="mt-2 text-3xl font-bold text-heading md:text-4xl">A Lean, Senior Team</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              No layers, no handoffs. The engineer who scopes your project is the one who delivers it.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {team.map((t, i) => (
              <div key={t.role} className={`animate-fade-up delay-${(i + 1) * 100} rounded-2xl border border-border bg-card p-6 hover-lift`}>
                <div className="text-xs font-semibold uppercase tracking-wider text-accent-pop">{t.count}</div>
                <h3 className="mt-2 text-lg font-bold text-heading">{t.role}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-4xl px-4 py-24 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Our Journey</span>
          <h2 className="mt-2 text-3xl font-bold text-heading md:text-4xl">Milestones</h2>
        </div>
        <div className="relative mt-12">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent-pop to-primary" />
          {milestones.map((m, i) => (
            <div key={m.tag} className={`animate-fade-up delay-${(i + 1) * 100} relative flex gap-6 pb-10`}>
              <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full gradient-brand text-xs font-bold text-brand-foreground shadow-brand">
                {m.tag}
              </div>
              <div className="flex-1 rounded-xl border border-border bg-card p-5 hover-lift">
                <h3 className="font-bold text-heading">{m.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-brand py-20">
        <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
          <h2 className="text-3xl font-bold text-brand-foreground md:text-4xl">Let's Work Together</h2>
          <p className="mx-auto mt-4 max-w-2xl text-brand-foreground/80">
            Partner with Synfra Tech for your next HVAC or BIM project — and experience focused engineering done right.
          </p>
          <Link to="/contact" className="mt-8 inline-flex rounded-xl bg-background px-8 py-3.5 text-sm font-semibold text-heading shadow-lg transition-transform hover:scale-105">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
