import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import servicesMep from "@/assets/services-mep.jpg";
import servicesHvac from "@/assets/services-hvac.jpg";
import servicesFire from "@/assets/services-fire.jpg";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import AnimatedCounter from "@/components/AnimatedCounter";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Our Projects — Synfra Tech | Global HVAC & BIM Portfolio" },
      { name: "description", content: "Explore Synfra Tech's HVAC and BIM portfolio — commercial towers, healthcare campuses, hospitality resorts, and hyperscale data centers across 15+ countries." },
      { property: "og:title", content: "Our Projects — Synfra Tech" },
      { property: "og:description", content: "Global HVAC & BIM portfolio — towers, hospitals, resorts, and data centers worldwide." },
    ],
  }),
  component: ProjectsPage,
});

type Project = {
  title: string;
  category: string;
  location: string;
  flag: string;
  image: string;
  desc: string;
  scale: string;
  scope: string[];
};

const projects: Project[] = [
  { title: "Hudson Yards Tower", category: "Commercial", location: "New York, USA", flag: "🇺🇸", image: project1, desc: "Full HVAC design and LOD 400 BIM coordination for a 42-floor mixed-use tower including chiller plant, VAV systems, and tenant fit-outs.", scale: "42 floors · 1.1M sq ft", scope: ["HVAC Design", "Revit MEP", "Clash Detection"] },
  { title: "Pacific Health Campus", category: "Healthcare", location: "Los Angeles, USA", flag: "🇺🇸", image: project2, desc: "Operating-room HVAC and full MEP BIM for a 220-bed hospital expansion with medical-gas, isolation rooms, and AHU coordination.", scale: "220 beds · 250k sq ft", scope: ["OR HVAC", "MEP BIM", "Med-Gas"] },
  { title: "Marina Bay Suites", category: "Hospitality", location: "Dubai, UAE", flag: "🇦🇪", image: project3, desc: "Chilled-water HVAC system design and Navisworks coordination for a luxury hospitality tower on the Dubai waterfront.", scale: "5★ · 380 keys", scope: ["Chilled Water", "Navisworks", "Shop Drawings"] },
  { title: "Olaya Corporate Park", category: "Commercial", location: "Riyadh, KSA", flag: "🇸🇦", image: servicesMep, desc: "ASHRAE 90.1 compliant HVAC and BIM 360 collaboration for a Grade-A office campus in central Riyadh.", scale: "3 towers · 600k sq ft", scope: ["ASHRAE 90.1", "BIM 360", "Energy Model"] },
  { title: "Lakeside Logistics Hub", category: "Industrial", location: "Chicago, USA", flag: "🇺🇸", image: servicesHvac, desc: "Warehouse ventilation design and BIM clash detection across a 1.2M sq ft distribution center with cold-storage zones.", scale: "1.2M sq ft", scope: ["Ventilation", "Clash Detection", "Cold Storage"] },
  { title: "Westminster Retail Plaza", category: "Retail", location: "London, UK", flag: "🇬🇧", image: servicesFire, desc: "Heat-load study and BIM coordination for a 14-tenant retail block, including landlord shell and tenant fit-out coordination.", scale: "14 units · 90k sq ft", scope: ["Heat Load", "Tenant Coord", "Shop DWG"] },
  { title: "Cyber City Data Center", category: "Data Center", location: "Bangalore, India", flag: "🇮🇳", image: project1, desc: "Precision cooling design and shop-drawing BIM modeling for a Tier-III data hall with N+1 redundancy and CRAH coordination.", scale: "Tier III · 12 MW", scope: ["Precision Cooling", "Shop DWG", "N+1"] },
  { title: "Red Sea Resort", category: "Hospitality", location: "Jeddah, KSA", flag: "🇸🇦", image: project3, desc: "Resort-wide HVAC zoning and full MEP BIM coordination across villas, F&B outlets, and central energy plant.", scale: "5★ · 240 villas", scope: ["HVAC Zoning", "MEP BIM", "CEP"] },
  { title: "Harbour One Mixed-Use", category: "Mixed-Use", location: "Sydney, Australia", flag: "🇦🇺", image: servicesMep, desc: "NCC-compliant HVAC and BIM clash-free deliverables for a mixed-use harbourfront development with retail podium.", scale: "2 towers · 500k sq ft", scope: ["NCC Code", "Clash-Free", "Podium Coord"] },
];

const allCats = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

const stats = [
  { v: "15+", l: "Countries Served", icon: "🌍" },
  { v: "8+", l: "Sectors Covered", icon: "🏗️" },
  { v: "100%", l: "Clash-Free Delivery", icon: "✅" },
  { v: "24h", l: "Quote Turnaround", icon: "⚡" },
];

function ProjectsPage() {
  const [filter, setFilter] = useState<string>("All");

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-heading py-32">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute -top-32 left-1/3 h-96 w-96 rounded-full bg-accent-pop/20 blur-3xl animate-blob" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-primary/30 blur-3xl animate-blob delay-300" />
        <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
          <span className="animate-fade-up inline-flex items-center gap-2 rounded-full bg-accent-pop/15 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-accent-pop">
            🌐 Global Portfolio
          </span>
          <h1 className="animate-fade-up delay-100 mt-4 text-4xl font-bold leading-tight text-background md:text-5xl lg:text-6xl">
            Trusted on Projects<br /><span className="text-gradient-accent">Across 15+ Countries</span>
          </h1>
          <p className="animate-fade-up delay-200 mt-6 max-w-2xl text-lg leading-relaxed text-background/75">
            From high-rises in New York and resorts on the Red Sea to data centers in Bangalore — explore how Synfra Tech delivers focused HVAC &amp; BIM across diverse sectors and geographies.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto -mt-16 max-w-6xl px-4 lg:px-8">
        <div className="grid grid-cols-2 gap-4 rounded-2xl bg-card p-6 shadow-xl md:grid-cols-4 md:gap-6 md:p-8">
          {stats.map((s, i) => {
            const num = parseInt(s.v.replace(/\D/g, ""), 10) || 0;
            const suffix = s.v.replace(/[0-9]/g, "");
            return (
              <Reveal key={s.l} delay={i * 80}>
                <div className="text-center">
                  <div className="text-3xl">{s.icon}</div>
                  <div className="mt-2 text-3xl font-bold text-primary md:text-4xl">
                    {num > 0 ? <AnimatedCounter to={num} suffix={suffix} /> : s.v}
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">{s.l}</div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Filters */}
      <section className="mx-auto max-w-7xl px-4 pt-16 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {allCats.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  active
                    ? "gradient-brand text-brand-foreground shadow-brand scale-105"
                    : "border border-border bg-card text-foreground hover:border-accent-pop hover:text-accent-pop"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 100} variant="scale">
              <TiltCard className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-2 hover:border-accent-pop hover:shadow-brand">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      width={800}
                      height={600}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-heading/80 via-heading/20 to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
                    <div className="absolute left-4 top-4">
                      <span className="rounded-full gradient-brand px-3 py-1 text-xs font-semibold text-brand-foreground shadow-lg">
                        {p.category}
                      </span>
                    </div>
                    <div className="absolute right-4 top-4 text-2xl drop-shadow-lg" aria-hidden>{p.flag}</div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="text-xs font-semibold uppercase tracking-wider text-accent-pop drop-shadow">
                        {p.scale}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-bold text-heading">{p.title}</h3>
                    <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                      {p.location}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border pt-4">
                      {p.scope.map((s) => (
                        <span key={s} className="rounded-md bg-brand-light/60 px-2 py-1 text-xs font-semibold text-primary">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonial-style banner */}
      <section className="bg-surface py-24">
        <div className="mx-auto max-w-5xl px-4 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-10 shadow-brand">
            <div className="absolute -right-10 -top-10 text-[12rem] leading-none text-accent-pop/10" aria-hidden>"</div>
            <div className="relative">
              <span className="text-xs font-semibold uppercase tracking-wider text-accent-pop">Why clients return</span>
              <p className="mt-4 text-xl leading-relaxed text-heading md:text-2xl">
                "Synfra Tech consistently delivers clash-free models on schedule. The pilot model offer let us evaluate quality with zero risk — and we've used them on every major project since."
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full gradient-brand text-sm font-bold text-brand-foreground">PM</div>
                <div>
                  <div className="text-sm font-semibold text-heading">Project Manager</div>
                  <div className="text-xs text-muted-foreground">International MEP Consultancy</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-brand py-20">
        <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
          <h2 className="text-3xl font-bold text-brand-foreground md:text-4xl">Have a Similar Project?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-brand-foreground/80">
            Tell us about your scope and we'll deliver a tailored HVAC or BIM proposal within 24 hours.
          </p>
          <Link to="/contact" className="mt-8 inline-flex rounded-xl bg-background px-8 py-3.5 text-sm font-semibold text-heading shadow-lg transition-transform hover:scale-105">
            Start Your Project
          </Link>
        </div>
      </section>
    </div>
  );
}
