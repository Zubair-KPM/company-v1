import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Synfra Tech — Mechanical BIM Design Services" },
      { name: "description", content: "Synfra Tech delivers precision Mechanical BIM Design Services including MEP, HVAC, piping, and fire protection." },
      { name: "author", content: "Synfra Tech" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { property: "og:title", content: "Synfra Tech — Mechanical BIM Design Services" },
      { name: "twitter:title", content: "Synfra Tech — Mechanical BIM Design Services" },
      { property: "og:description", content: "Synfra Tech delivers precision Mechanical BIM Design Services including MEP, HVAC, piping, and fire protection." },
      { name: "twitter:description", content: "Synfra Tech delivers precision Mechanical BIM Design Services including MEP, HVAC, piping, and fire protection." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/71986d9f-16ca-4537-8abc-a4c928f2edde/id-preview-d062232a--a26d34cf-883c-4608-9c11-5f2f0f8e3986.lovable.app-1777004317706.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/71986d9f-16ca-4537-8abc-a4c928f2edde/id-preview-d062232a--a26d34cf-883c-4608-9c11-5f2f0f8e3986.lovable.app-1777004317706.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main className="pt-[60px]">
        <Outlet />
      </main>
      <BackToTop />
      <Footer />
    </>
  );
}
