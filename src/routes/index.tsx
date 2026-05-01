import { createFileRoute, Link } from "@tanstack/react-router";
import heroBg from "@/assets/hero-bg.jpg";
import servicesHvac from "@/assets/services-hvac.jpg";
import servicesMep from "@/assets/services-mep.jpg";
import StatsBar from "@/components/StatsBar";
import ServiceCard from "@/components/ServiceCard";
import OfficeMap from "@/components/OfficeMap";
import MepAnimation from "@/components/MepAnimation";
import Reveal from "@/components/Reveal";
import ClientMarquee from "@/components/ClientMarquee";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import TiltCard from "@/components/TiltCard";
import AnimatedCounter from "@/components/AnimatedCounter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Synfra Tech — HVAC & BIM Design Services" },
      { name: "description", content: "Synfra Tech is an HVAC and BIM design studio based in Pune, India, delivering precise HVAC engineering and clash-free BIM models for projects worldwide." },
      { property: "og:title", content: "Synfra Tech — HVAC & BIM Design Services" },
      { property: "og:description", content: "HVAC & BIM studio based in Pune, India — serving clients worldwide." },
    ],
  }),
  component: HomePage,
});

const services = [
  { title: "HVAC Design & Engineering", description: "Heat load calculations, ductwork design, equipment selection, and energy-efficient HVAC system layouts.", image: servicesHvac },
  { title: "BIM Modeling & Coordination", description: "LOD 100–500 BIM models, MEP coordination, clash detection, and construction-ready documentation.", image: servicesMep },
];

const whyChoose = [
  { title: "Focused Expertise", desc: "We do two things — HVAC and BIM — and we do them exceptionally well. No distractions, just deep specialization.", icon: "🎯" },
  { title: "Modern Workflows", desc: "We use the latest Revit, Navisworks, and AutoCAD MEP workflows for clean, coordinated, construction-ready output.", icon: "✨" },
  { title: "Global Standards", desc: "Models compliant with ASHRAE, SMACNA, ISHRAE, BS, and EN standards for projects in any region.", icon: "🌐" },
  { title: "Fast Turnaround", desc: "Lean teams, no bureaucracy. Quotes within 24 hours, drafts within days — not weeks.", icon: "⚡" },
  { title: "Transparent Pricing", desc: "Clear hourly and project-based rates. No hidden fees, no scope-creep surprises.", icon: "💰" },
  { title: "Direct Communication", desc: "Talk straight to the engineer working on your project — not a layer of account managers.", icon: "💬" },
];

const promises = [
  { title: "Free Pilot Model", desc: "New client? We'll model your first zone or floor at zero cost so you can judge our quality before you commit.", icon: "🎁" },
  { title: "Clash-Free Guarantee", desc: "Our coordinated models ship with a Navisworks clash report — or we fix it free until they do.", icon: "✅" },
  { title: "Worldwide Coverage", desc: "Working across time zones, we always align with your project schedule and deliver on your local hours.", icon: "🌗" },
  { title: "Fixed-Price Option", desc: "Prefer predictability? Lock in a flat project fee with no surprises, ever.", icon: "🔒" },
  { title: "NDA & IP-Safe", desc: "Every project is covered by NDA. Your drawings, your data, your IP — fully protected.", icon: "🛡️" },
  { title: "Same Engineer, Start to Finish", desc: "No handoffs, no lost context. The engineer who scopes your project delivers it.", icon: "👤" },
];

const process = [
  { step: "01", title: "Brief & Scope", desc: "Share drawings or scope. We respond within 24h with a detailed plan and quote." },
  { step: "02", title: "Pilot / Kickoff", desc: "Free pilot model or a structured kickoff for fixed-fee engagements." },
  { step: "03", title: "Design & Coordinate", desc: "HVAC modeling, MEP coordination, clash resolution to LOD 400+." },
  { step: "04", title: "Deliver & Support", desc: "Construction-ready drawings, RFIs, and post-issue support through site." },
];

function HomePage() {
  return (
    <div>
      {/* Hero — premium technical */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden">
        <img src={heroBg} alt="HVAC and BIM design" className="absolute inset-0 h-full w-full object-cover" width={1920} height={1080} />
        <div className="hero-overlay absolute inset-0" />
        <div className="absolute inset-0 bg-grid opacity-40" />
        {/* Floating blobs */}
        <div className="pointer-events-none absolute -top-20 -right-20 h-96 w-96 rounded-full bg-accent-pop/25 blur-3xl animate-blob" />
        <div className="pointer-events-none absolute -bottom-20 left-10 h-96 w-96 rounded-full bg-primary/40 blur-3xl animate-blob delay-300" />

        {/* Decorative blueprint frame */}
        <div className="pointer-events-none absolute inset-x-0 top-24 mx-auto hidden max-w-7xl px-8 lg:block">
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.3em] text-background/40">
            <span>◆ N: 18°31'13"</span>
            <span>SYNFRA-BIM-LOD-400</span>
            <span>E: 73°51'24" ◆</span>
          </div>
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-12 px-4 py-32 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-accent-pop/30 bg-accent-pop/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent-pop backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-pop opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-pop" />
              </span>
              Synfra Tech · HVAC &amp; BIM Studio
            </span>

            <h1 className="animate-fade-up delay-100 mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-background md:text-5xl lg:text-6xl xl:text-7xl">
              Engineering Precision
              <br />
              <span className="text-gradient-accent">HVAC &amp; BIM Design</span>
              <br />
              <span className="text-background/85">at a Global Scale</span>
            </h1>

            <p className="animate-fade-up delay-200 mt-6 max-w-xl text-lg leading-relaxed text-background/75">
              From Pune, India to clients across 15+ countries — Synfra Tech delivers accurate HVAC designs and clash-free BIM models that make construction predictable.
            </p>

            <div className="animate-fade-up delay-300 mt-9 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl gradient-brand px-8 py-3.5 text-sm font-semibold text-brand-foreground shadow-brand transition-transform hover:scale-105"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                Get a Free Quote
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                to="/services"
                className="rounded-xl glass px-8 py-3.5 text-sm font-semibold text-background transition-colors hover:bg-background/20"
              >
                Our Services
              </Link>
            </div>

            {/* Trust micro-row */}
            <div className="animate-fade-up delay-400 mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-background/20 pt-6 text-background/80">
              <div>
                <div className="text-2xl font-bold text-accent-pop">
                  <AnimatedCounter to={15} suffix="+" />
                </div>
                <div className="text-xs uppercase tracking-wider text-background/60">Countries</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent-pop">
                  <AnimatedCounter to={24} suffix="h" />
                </div>
                <div className="text-xs uppercase tracking-wider text-background/60">Quote SLA</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent-pop">
                  <AnimatedCounter to={100} suffix="%" />
                </div>
                <div className="text-xs uppercase tracking-wider text-background/60">Clash-Free</div>
              </div>
            </div>
          </div>

          {/* Floating spec card */}
          <div className="relative hidden lg:block">
            <div className="animate-fade-up delay-300 animate-float relative rounded-3xl glass p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-background/60">Live Project</span>
                <span className="flex items-center gap-1.5 text-xs text-accent-pop">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-pop animate-ping" /> Coordinating
                </span>
              </div>
              <h3 className="mt-3 text-xl font-bold text-background">Hyperscale Data Center · 1.2M sq ft</h3>
              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                {[
                  { k: "LOD", v: "400" },
                  { k: "Disciplines", v: "HVAC · ELE · PLB · FP" },
                  { k: "Clashes", v: "0 critical" },
                  { k: "Standards", v: "ASHRAE · SMACNA" },
                ].map((s) => (
                  <div key={s.k} className="rounded-lg border border-background/15 bg-background/5 p-3">
                    <div className="text-background/50">{s.k}</div>
                    <div className="mt-1 font-semibold text-background">{s.v}</div>
                  </div>
                ))}
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-background/15">
                <div className="h-full w-[78%] gradient-accent animate-shimmer" />
              </div>
              <div className="mt-2 flex justify-between text-xs text-background/60">
                <span>Coordination</span>
                <span>78%</span>
              </div>
            </div>

            {/* Decorative orbiting badge */}
            <div className="pointer-events-none absolute -right-6 -top-6 flex h-20 w-20 items-center justify-center">
              <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-accent-pop/40" />
              <span className="text-2xl">⚙️</span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-background/60">
          <div className="flex h-10 w-6 items-start justify-center rounded-full border border-background/30 p-1">
            <div className="h-2 w-1 animate-bounce rounded-full bg-accent-pop" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsBar />

      {/* Client marquee */}
      <ClientMarquee />

      {/* Global Map with clients */}
      <OfficeMap />

      {/* Services */}
      <section className="mx-auto max-w-7xl px-4 py-24 lg:px-8">
        <Reveal>
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-pop">◆ What We Do</span>
            <h2 className="mt-3 text-3xl font-bold text-heading md:text-4xl">
              Two Disciplines. <span className="text-gradient-accent">Done Right.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              We focus exclusively on HVAC engineering and BIM modeling — giving every project the depth of attention it deserves.
            </p>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 120} variant={i === 0 ? "left" : "right"}>
              <ServiceCard {...s} />
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-xl gradient-brand px-8 py-3.5 text-sm font-semibold text-brand-foreground shadow-brand transition-transform hover:scale-105"
          >
            Explore Our Services
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
          </Link>
        </div>
      </section>

      {/* MEP Animation Showcase */}
      <MepAnimation />

      {/* Before / After interactive */}
      <section className="bg-surface">
        <BeforeAfterSlider />
      </section>

      {/* Process */}
      <section className="relative overflow-hidden bg-blueprint py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-heading/30 via-transparent to-heading/30" />
        <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
          <Reveal>
            <div className="text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-pop">◆ How We Work</span>
              <h2 className="mt-3 text-3xl font-bold text-background md:text-4xl">
                A Predictable, 4-Step Delivery
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-background/70">
                Every engagement follows the same precise rhythm — so you always know what to expect.
              </p>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 100}>
                <div className="group relative h-full rounded-2xl border border-background/15 bg-background/5 p-6 backdrop-blur-sm transition-all hover:border-accent-pop hover:bg-background/10">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-black text-accent-pop">{p.step}</span>
                    <span className="h-px w-10 bg-accent-pop/40 transition-all group-hover:w-16" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-background">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-background/70">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Reveal>
            <div className="text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-pop">◆ Why Synfra Tech</span>
              <h2 className="mt-3 text-3xl font-bold text-heading md:text-4xl">Built Around How You Actually Work</h2>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <TiltCard className="h-full rounded-xl border border-border bg-card p-6 hover-lift">
                  <div className="text-3xl">{item.icon}</div>
                  <h3 className="mt-3 text-lg font-bold text-heading">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The Synfra Promise */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 -z-10 gradient-mesh opacity-90" />
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Reveal>
            <div className="text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-accent-pop/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent-pop">
                ✦ The Synfra Promise
              </span>
              <h2 className="mt-4 text-3xl font-bold text-heading md:text-4xl">
                Six Reasons Clients <span className="text-gradient-accent">Stay With Us</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                We don't just deliver drawings — we remove every reason to worry. These are the commitments that turn first projects into long partnerships.
              </p>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 70} variant="scale">
                <TiltCard className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-2 hover:border-accent-pop hover:shadow-brand">
                  <div className="absolute -right-6 -top-6 flex h-20 w-20 items-center justify-center rounded-full bg-accent-pop/10 text-2xl transition-transform group-hover:scale-110">
                    {p.icon}
                  </div>
                  <div className="text-xs font-bold text-accent-pop">0{i + 1}</div>
                  <h3 className="mt-2 text-lg font-bold text-heading">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          {/* Highlight banner */}
          <Reveal>
            <div className="mt-14 relative overflow-hidden rounded-3xl bg-heading p-8 md:p-12">
              <div className="absolute inset-0 bg-grid opacity-20" />
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent-pop/20 blur-3xl animate-blob" />
              <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent-pop">★ New Client Offer</span>
                  <h3 className="mt-2 text-2xl font-bold text-background md:text-3xl">
                    Try us with a free pilot model — no contract, no catch.
                  </h3>
                  <p className="mt-3 max-w-2xl text-background/70">
                    Send us a sample zone or floor plan. We'll deliver a fully coordinated BIM model or HVAC layout at zero cost so you can experience our quality before committing to a full project.
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-accent-pop px-7 py-3.5 text-sm font-semibold text-heading shadow-lg transition-transform hover:scale-105"
                >
                  Claim Your Pilot →
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden gradient-brand py-20">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative mx-auto max-w-4xl px-4 text-center lg:px-8">
          <Reveal>
            <h2 className="text-3xl font-bold text-brand-foreground md:text-4xl">Have an HVAC or BIM Project?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-brand-foreground/80">
              Send us your drawings or scope — we'll respond with a transparent quote within 24 hours.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex rounded-xl bg-background px-8 py-3.5 text-sm font-semibold text-heading shadow-lg transition-transform hover:scale-105"
            >
              Start a Conversation
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
