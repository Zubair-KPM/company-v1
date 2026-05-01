import { createFileRoute, Link } from "@tanstack/react-router";
import servicesHvac from "@/assets/services-hvac.jpg";
import servicesMep from "@/assets/services-mep.jpg";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "HVAC & BIM Services — Synfra Tech | Worldwide Engineering" },
      { name: "description", content: "Synfra Tech delivers HVAC design and BIM modeling — heat-load calculations, ductwork, Revit MEP LOD 100–500, clash detection, shop drawings, and scan-to-BIM for clients in 15+ countries." },
      { property: "og:title", content: "HVAC & BIM Services — Synfra Tech" },
      { property: "og:description", content: "Focused HVAC engineering and BIM modeling for global projects — ASHRAE, SMACNA, BS/EN compliant." },
    ],
  }),
  component: ServicesPage,
});

const mainServices = [
  {
    title: "HVAC Design & Engineering",
    desc: "End-to-end HVAC design — from heat-load calculations and equipment selection to detailed ductwork layouts, energy analysis, and IAQ. Compliant with ASHRAE, SMACNA, ISHRAE, BS, EN, and local codes.",
    features: ["Heat Load Calculations", "Duct Routing & Sizing", "Equipment Selection", "Ventilation & IAQ", "Energy Analysis", "Psychrometrics", "Chilled Water Systems", "VRF / VAV Design"],
    image: servicesHvac,
    badge: "ASHRAE 90.1 · SMACNA",
  },
  {
    title: "BIM Modeling & Coordination",
    desc: "Coordinated, clash-free BIM models in Revit and Navisworks. From LOD 100 conceptual models through LOD 500 as-builts — multi-discipline coordination and construction-ready documentation.",
    features: ["Revit MEP (LOD 100–500)", "Clash Detection", "Multi-discipline Coordination", "Shop Drawings & Spools", "Scan-to-BIM", "4D / 5D BIM", "BIM 360 / ACC", "Family Creation"],
    image: servicesMep,
    badge: "Revit · Navisworks · BIM 360",
  },
];

const additionalServices = [
  { title: "Heat Load Calculations", desc: "Accurate cooling and heating load estimations using IES VE and proven manual methods aligned to ASHRAE standards.", icon: "🌡️" },
  { title: "Duct & Pipe Shop Drawings", desc: "Fabrication-ready shop drawings with spool sheets, hangers, and bills of material.", icon: "📋" },
  { title: "Clash Detection", desc: "Navisworks clash reports between MEP, structural, and architectural — with resolution tracking.", icon: "🔍" },
  { title: "Scan to BIM", desc: "Convert E57 / RCP point clouds into accurate as-built Revit models for retrofits and renovations.", icon: "📡" },
  { title: "Revit Family Creation", desc: "Custom parametric families for HVAC equipment, fittings, and project-specific accessories.", icon: "🧩" },
  { title: "Coordination Reports", desc: "Detailed weekly reports, RFIs, clash logs, and meeting minutes you can hand to the client.", icon: "📊" },
  { title: "Energy Modeling", desc: "Whole-building energy simulation for LEED, Estidama, and code-compliance pathways.", icon: "⚡" },
  { title: "MEP As-Builts", desc: "Field-verified record models that match the actual installed condition.", icon: "📐" },
  { title: "Quantity Take-Offs", desc: "Accurate BIM-driven QTOs for procurement, costing, and tender preparation.", icon: "🧮" },
];

const sectors = [
  { name: "Commercial", icon: "🏢", count: "5+ projects" },
  { name: "Healthcare", icon: "🏥", count: "Hospitals & labs" },
  { name: "Hospitality", icon: "🏨", count: "Hotels & resorts" },
  { name: "Data Centers", icon: "🖥️", count: "Hyperscale cooling" },
  { name: "Industrial", icon: "🏭", count: "Warehouses & plants" },
  { name: "Mixed-Use", icon: "🏙️", count: "Towers & podiums" },
  { name: "Retail", icon: "🛍️", count: "Malls & fit-outs" },
  { name: "Residential", icon: "🏘️", count: "High-rise & villas" },
];

const deliverables = [
  "Calculation reports (PDF)", "Revit models (.rvt)", "Navisworks files (.nwd / .nwc)",
  "PDF & DWG drawings", "Clash detection reports", "Shop drawings & spools",
  "BIM execution plan", "Coordination meeting minutes",
];

function ServicesPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-heading py-32">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute top-20 right-10 h-72 w-72 rounded-full bg-accent-pop/25 blur-3xl animate-blob" />
        <div className="absolute bottom-10 left-10 h-72 w-72 rounded-full bg-primary/30 blur-3xl animate-blob delay-300" />
        <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
          <span className="animate-fade-up inline-flex items-center gap-2 rounded-full bg-accent-pop/15 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-accent-pop">
            ⚙️ Our Services
          </span>
          <h1 className="animate-fade-up delay-100 mt-4 text-4xl font-bold leading-tight text-background md:text-5xl lg:text-6xl">
            Focused <span className="text-gradient-accent">HVAC &amp; BIM</span><br />Design Services
          </h1>
          <p className="animate-fade-up delay-200 mt-6 max-w-2xl text-lg leading-relaxed text-background/75">
            We specialize in two disciplines — HVAC engineering and BIM modeling — and bring deep expertise to every project, regardless of size, sector, or geography.
          </p>
          <div className="animate-fade-up delay-300 mt-8 flex flex-wrap gap-3">
            {["LOD 100–500", "ASHRAE / SMACNA", "BS / EN / DIN", "24h Quote"].map((b) => (
              <span key={b} className="rounded-full border border-background/20 bg-background/10 px-4 py-1.5 text-sm font-medium text-background backdrop-blur-sm">
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="mx-auto max-w-7xl px-4 py-24 lg:px-8">
        <div className="space-y-24">
          {mainServices.map((service, i) => (
            <div key={service.title} className="grid items-center gap-12 lg:grid-cols-2">
              <div className={`animate-fade-up ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <span className="inline-block rounded-full bg-accent-pop/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-pop">
                  {service.badge}
                </span>
                <h2 className="mt-3 text-3xl font-bold text-heading md:text-4xl">{service.title}</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{service.desc}</p>
                <ul className="mt-6 grid grid-cols-2 gap-3">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-foreground">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-pop/15 text-xs font-bold text-accent-pop">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-xl gradient-brand px-6 py-3 text-sm font-semibold text-brand-foreground shadow-brand transition-transform hover:scale-105">
                  Request a Quote →
                </Link>
              </div>
              <div className={`group relative overflow-hidden rounded-2xl shadow-brand ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <img src={service.image} alt={service.title} loading="lazy" width={800} height={600} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-tr from-heading/50 via-transparent to-transparent" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Additional Capabilities */}
      <section className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Capabilities</span>
            <h2 className="mt-2 text-3xl font-bold text-heading md:text-4xl">Everything We Deliver</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              From a single load calculation to a full multi-discipline BIM coordination program — pick what you need.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {additionalServices.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 100} variant="scale">
                <TiltCard className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 hover-lift hover:border-accent-pop">
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent-pop/5 transition-transform duration-500 group-hover:scale-150" />
                  <div className="relative text-3xl transition-transform duration-300 group-hover:scale-110">{s.icon}</div>
                  <h3 className="relative mt-3 text-lg font-bold text-heading">{s.title}</h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="mx-auto max-w-7xl px-4 py-24 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Sectors We Serve</span>
          <h2 className="mt-2 text-3xl font-bold text-heading md:text-4xl">Built for Every Project Type</h2>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {sectors.map((s, i) => (
            <Reveal key={s.name} delay={(i % 4) * 80}>
              <TiltCard className="group h-full rounded-2xl border border-border bg-card p-6 text-center hover-lift hover:border-accent-pop">
                <div className="text-4xl transition-transform duration-300 group-hover:scale-110">{s.icon}</div>
                <h3 className="mt-3 font-bold text-heading">{s.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{s.count}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">How We Work</span>
            <h2 className="mt-2 text-3xl font-bold text-heading md:text-4xl">Our Process</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">A predictable workflow that scales from a one-floor pilot to a multi-tower campus.</p>
          </div>
          <div className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="absolute left-0 right-0 top-8 hidden h-0.5 bg-gradient-to-r from-transparent via-accent-pop/40 to-transparent lg:block" />
            {[
              { step: "01", title: "Discovery", desc: "We review your drawings and scope, then send a transparent quote within 24 hours." },
              { step: "02", title: "Design / Modeling", desc: "Our engineers produce HVAC calculations or BIM models per your standards." },
              { step: "03", title: "Coordination", desc: "Clash detection, RFIs, and revisions until every discipline is approved." },
              { step: "04", title: "Delivery", desc: "Final drawings, models, and documentation handed over on schedule." },
            ].map((p, i) => (
              <div key={p.step} className={`animate-fade-up delay-${(i + 1) * 100} relative text-center`}>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full gradient-brand text-xl font-bold text-brand-foreground shadow-brand transition-transform hover:scale-110">
                  {p.step}
                </div>
                <h3 className="mt-4 text-lg font-bold text-heading">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="mx-auto max-w-7xl px-4 py-24 lg:px-8">
        <div className="rounded-3xl bg-heading p-10 md:p-14">
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-accent-pop">What You Receive</span>
              <h2 className="mt-2 text-3xl font-bold text-background">Every Deliverable, Documented.</h2>
              <p className="mt-4 text-background/70">
                We hand over a complete, organized package — every file, every report, every drawing — so your team can build with confidence.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {deliverables.map((d) => (
                <div key={d} className="flex items-center gap-3 rounded-lg border border-background/10 bg-background/5 p-3 text-sm text-background backdrop-blur-sm">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-pop text-xs font-bold text-heading">✓</span>
                  {d}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-brand py-20">
        <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
          <h2 className="text-3xl font-bold text-brand-foreground md:text-4xl">Need an HVAC or BIM Partner?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-brand-foreground/80">
            Tell us about your project and we'll send a tailored proposal within 24 hours.
          </p>
          <Link to="/contact" className="mt-8 inline-flex rounded-xl bg-background px-8 py-3.5 text-sm font-semibold text-heading shadow-lg transition-transform hover:scale-105">
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
}
