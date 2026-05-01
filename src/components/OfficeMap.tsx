import { useState } from "react";
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";

type Client = {
  id: string;
  name: string;
  city: string;
  country: string;
  flag: string;
  sector: string;
  project: string;
  coordinates: [number, number]; // [lng, lat]
};

const clients: Client[] = [
  { id: "c1", name: "Hudson Yards Tower", city: "New York", country: "USA", flag: "🇺🇸", sector: "Commercial", project: "Full HVAC design + LOD 400 BIM coordination for a 42-floor mixed-use tower.", coordinates: [-74.006, 40.7128] },
  { id: "c2", name: "Pacific Health Campus", city: "Los Angeles", country: "USA", flag: "🇺🇸", sector: "Healthcare", project: "Operating-room HVAC and full MEP BIM for a 220-bed hospital wing.", coordinates: [-118.2437, 34.0522] },
  { id: "c3", name: "Lakeside Logistics Hub", city: "Chicago", country: "USA", flag: "🇺🇸", sector: "Industrial", project: "Warehouse ventilation design and BIM clash detection across 1.2M sq ft.", coordinates: [-87.6298, 41.8781] },
  { id: "c4", name: "Maple Square Offices", city: "Toronto", country: "Canada", flag: "🇨🇦", sector: "Commercial", project: "Energy-efficient HVAC redesign and Revit MEP modeling.", coordinates: [-79.3832, 43.6532] },
  { id: "c5", name: "Westminster Retail Plaza", city: "London", country: "UK", flag: "🇬🇧", sector: "Retail", project: "Heat-load study and BIM coordination for 14-tenant retail block.", coordinates: [-0.1276, 51.5074] },
  { id: "c6", name: "Rheinpark Mixed-Use", city: "Frankfurt", country: "Germany", flag: "🇩🇪", sector: "Mixed-Use", project: "DIN-compliant HVAC design and clash-free BIM model.", coordinates: [8.6821, 50.1109] },
  { id: "c7", name: "Marina Bay Suites", city: "Dubai", country: "UAE", flag: "🇦🇪", sector: "Hospitality", project: "Chilled-water HVAC system design and Navisworks coordination.", coordinates: [55.2708, 25.2048] },
  { id: "c8", name: "Olaya Corporate Park", city: "Riyadh", country: "Saudi Arabia", flag: "🇸🇦", sector: "Commercial", project: "ASHRAE-90.1 compliant HVAC and BIM 360 collaboration.", coordinates: [46.6753, 24.7136] },
  { id: "c9", name: "Red Sea Resort", city: "Jeddah", country: "Saudi Arabia", flag: "🇸🇦", sector: "Hospitality", project: "Resort-wide HVAC zoning and full MEP BIM coordination.", coordinates: [39.1925, 21.4858] },
  { id: "c10", name: "West Bay Financial Center", city: "Doha", country: "Qatar", flag: "🇶🇦", sector: "Commercial", project: "High-rise HVAC engineering and clash-detection workflow.", coordinates: [51.5310, 25.2854] },
  { id: "c11", name: "BKC Tech Tower", city: "Mumbai", country: "India", flag: "🇮🇳", sector: "Commercial", project: "ISHRAE-compliant HVAC design and Revit BIM coordination.", coordinates: [72.8777, 19.0760] },
  { id: "c12", name: "Cyber City Phase 4", city: "Bangalore", country: "India", flag: "🇮🇳", sector: "IT Park", project: "Data-center cooling design and shop-drawing BIM modeling.", coordinates: [77.5946, 12.9716] },
  { id: "c13", name: "Marina Heights", city: "Singapore", country: "Singapore", flag: "🇸🇬", sector: "Residential", project: "VRF HVAC system and coordinated MEP BIM model.", coordinates: [103.8198, 1.3521] },
  { id: "c14", name: "Harbour One Mixed-Use", city: "Sydney", country: "Australia", flag: "🇦🇺", sector: "Mixed-Use", project: "NCC-compliant HVAC and BIM clash-free deliverables.", coordinates: [151.2093, -33.8688] },
  { id: "c15", name: "Sandton Business Park", city: "Johannesburg", country: "South Africa", flag: "🇿🇦", sector: "Commercial", project: "HVAC retrofit study and Revit BIM documentation.", coordinates: [28.0473, -26.2041] },
];

// Public-domain world map TopoJSON (world-atlas)
const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

export default function OfficeMap() {
  const [active, setActive] = useState<Client>(clients[0]);

  const sectors = Array.from(new Set(clients.map((c) => c.sector))).length;
  const countries = Array.from(new Set(clients.map((c) => c.country))).length;

  return (
    <section className="bg-surface py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Our Clients</span>
          <h2 className="mt-2 text-3xl font-bold text-heading md:text-4xl">Trusted on Projects Worldwide</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            From high-rises in New York to resorts on the Red Sea — Synfra Tech delivers HVAC &amp; BIM for clients across {countries} countries and {sectors} sectors. Click a marker to view a project.
          </p>
        </div>
      </div>

      {/* Full-width real map */}
      <div className="relative mt-12 w-full overflow-hidden border-y border-border bg-card">
        <ComposableMap
          projectionConfig={{ scale: 165 }}
          width={980}
          height={460}
          style={{ width: "100%", height: "auto" }}
        >
          <Geographies geography={GEO_URL}>
            {({ geographies }: { geographies: any[] }) =>
              geographies.map((geo: any) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="oklch(0.92 0.015 240)"
                  stroke="oklch(0.82 0.02 240)"
                  strokeWidth={0.4}
                  style={{
                    default: { outline: "none" },
                    hover: { outline: "none", fill: "oklch(0.88 0.02 240)" },
                    pressed: { outline: "none" },
                  }}
                />
              ))
            }
          </Geographies>

          {clients.map((c) => {
            const isActive = active.id === c.id;
            return (
              <Marker
                key={c.id}
                coordinates={c.coordinates}
                onClick={() => setActive(c)}
                onMouseEnter={() => setActive(c)}
                style={{ default: { cursor: "pointer" }, hover: { cursor: "pointer" }, pressed: { cursor: "pointer" } }}
              >
                {isActive && (
                  <circle r={12} fill="oklch(0.7 0.16 55)" fillOpacity={0.25}>
                    <animate attributeName="r" from="8" to="20" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" from="0.5" to="0" dur="2s" repeatCount="indefinite" />
                  </circle>
                )}
                <circle
                  r={isActive ? 5 : 3.5}
                  fill={isActive ? "oklch(0.7 0.16 55)" : "oklch(0.35 0.06 255)"}
                  stroke="white"
                  strokeWidth={1.2}
                />
                {isActive && (
                  <text
                    textAnchor="middle"
                    y={-10}
                    style={{
                      fontFamily: "Inter, system-ui, sans-serif",
                      fontSize: 9,
                      fontWeight: 700,
                      fill: "oklch(0.25 0.04 255)",
                      paintOrder: "stroke",
                      stroke: "white",
                      strokeWidth: 3,
                    }}
                  >
                    {c.city}
                  </text>
                )}
              </Marker>
            );
          })}
        </ComposableMap>
      </div>

      {/* Active client detail card */}
      <div className="mx-auto mt-10 max-w-7xl px-4 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[2fr_3fr]">
          {/* Selected client */}
          <div className="rounded-2xl border border-accent-pop bg-card p-6 shadow-brand">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-accent-pop" />
              <span className="text-xs font-semibold uppercase tracking-wider text-accent-pop">Featured Project</span>
            </div>
            <div className="mt-3 flex items-start gap-4">
              <span className="text-4xl" aria-hidden>{active.flag}</span>
              <div>
                <h3 className="text-xl font-bold text-heading">{active.name}</h3>
                <p className="text-sm text-muted-foreground">{active.city}, {active.country}</p>
                <span className="mt-2 inline-flex rounded-full bg-brand-light/60 px-3 py-1 text-xs font-semibold text-primary">
                  {active.sector}
                </span>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{active.project}</p>
          </div>

          {/* Client list */}
          <div className="rounded-2xl border border-border bg-card p-4">
            <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              All Clients ({clients.length})
            </p>
            <div className="grid max-h-72 grid-cols-1 gap-1 overflow-y-auto sm:grid-cols-2">
              {clients.map((c) => {
                const isActive = active.id === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setActive(c)}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                      isActive
                        ? "bg-brand-light/60 text-heading"
                        : "text-foreground hover:bg-surface"
                    }`}
                  >
                    <span className="text-xl" aria-hidden>{c.flag}</span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-medium">{c.name}</div>
                      <div className="truncate text-xs text-muted-foreground">{c.city} · {c.sector}</div>
                    </div>
                    {isActive && <span className="h-2 w-2 shrink-0 rounded-full bg-accent-pop" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
