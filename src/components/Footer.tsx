import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.png";

export default function Footer() {
  return (
    <footer className="bg-heading text-background">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <img src={logo} alt="Synfra Tech" className="h-10 w-10 object-contain brightness-0 invert" width={40} height={40} />
              <div>
                <span className="text-xl font-bold">Synfra</span>
                <span className="text-xl font-bold text-accent-pop"> Tech</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed opacity-70">
              Synfra Tech is an HVAC &amp; BIM design studio serving clients across the United States, Middle East, and worldwide with focused engineering expertise.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { to: "/" as const, label: "Home" },
                { to: "/about" as const, label: "About Us" },
                { to: "/services" as const, label: "Services" },
                { to: "/projects" as const, label: "Projects" },
                { to: "/contact" as const, label: "Contact Us" },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm opacity-70 transition-opacity hover:opacity-100 hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">Services</h3>
            <ul className="space-y-2 text-sm opacity-70">
              <li>HVAC Design &amp; Engineering</li>
              <li>Heat Load Calculations</li>
              <li>Ductwork &amp; Equipment Layouts</li>
              <li>Revit MEP BIM Modeling</li>
              <li>Clash Detection &amp; Coordination</li>
              <li>Shop Drawings &amp; Scan-to-BIM</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">Our Office</h3>
            <ul className="space-y-3 text-sm opacity-70">
              <li className="flex items-start gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="mt-0.5 h-4 w-4 shrink-0 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                <span><strong className="text-background">Pune, India</strong><br />Pune, Maharashtra 411001</span>
              </li>
              <li className="flex items-start gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="mt-0.5 h-4 w-4 shrink-0 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M3.6 9h16.8M3.6 15h16.8M12 3a15 15 0 010 18M12 3a15 15 0 000 18" /></svg>
                <span><strong className="text-background">Serving Worldwide</strong><br />15+ countries across the Americas, EMEA &amp; APAC</span>
              </li>
              <li className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                hello@synfratech.com
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-background/10 pt-8 text-center text-sm opacity-50">
          © {new Date().getFullYear()} Synfra Tech. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
