import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { resumeFile } from "../data/profile";
import { socialLinks } from "../data/social";

function NotFoundComponent() {
  return (
    <div className="app-shell items-center justify-center">
      <div className="card my-auto text-center">
        <h1 className="font-display font-extrabold text-6xl">404</h1>
        <p className="mt-2 font-display uppercase tracking-widest text-xs">Page not found</p>
        <Link to="/" className="btn-hero-primary mt-6">Go home</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="app-shell items-center justify-center">
      <div className="card my-auto text-center">
        <h1 className="font-display font-bold text-2xl">Something broke</h1>
        <p className="mt-2 text-sm">Try again or head home.</p>
        <div className="mt-6 flex gap-2 flex-col">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="btn-hero-primary"
          >
            Try again
          </button>
          <a href="/" className="btn-hero-tertiary">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0c0c18" },
      { title: "Andrew Kim Joseph | Founder & Builder on Celo" },
      {
        name: "description",
        content:
          "Co-founder of CNV at CNV Labs KO XYZ Limited, creator of Celina, and co-founder of Salamander Tech Hub. Research marketplaces, AI agents, and open-source communities in Africa.",
      },
      { name: "author", content: "Andrew Kim Joseph" },
      { property: "og:title", content: "Andrew Kim Joseph | Founder & Builder on Celo" },
      {
        property: "og:description",
        content:
          "Co-founder of CNV at CNV Labs KO XYZ Limited, creator of Celina, and co-founder of Salamander Tech Hub. Research marketplaces, AI agents, and open-source communities in Africa.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Andrew Kim Joseph" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@andrewkimjoseph" },
      { name: "twitter:title", content: "Andrew Kim Joseph | Founder & Builder on Celo" },
      { name: "twitter:description", content: "Co-founder of CNV at CNV Labs KO XYZ Limited, creator of Celina, and co-founder of Salamander Tech Hub. Research marketplaces, AI agents, and open-source communities in Africa." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/c0a4376e-6752-4dfc-a851-83bf85ac0ff7/id-preview-35d832e5--db3652a8-5083-4f7f-9f98-120518b86d0e.lovable.app-1783683993946.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/c0a4376e-6752-4dfc-a851-83bf85ac0ff7/id-preview-35d832e5--db3652a8-5083-4f7f-9f98-120518b86d0e.lovable.app-1783683993946.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Hanken+Grotesk:wght@400..800&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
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

const NAV = [
  { to: "/", label: "Home" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

function Header() {
  const reduce = useReducedMotion();
  return (
    <motion.header
      initial={reduce ? false : { y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="header-bar flex-wrap"
    >
      <Link to="/" className="shrink-0">
        <img src="/logo.png" alt="Andrew Kim Joseph" className="h-8 w-auto" />
      </Link>
      <nav className="nav-segmented">
        {NAV.map((n) => (
          <Link
            key={n.to}
            to={n.to}
            className="nav-segmented-item"
            activeProps={{ className: "nav-segmented-item-active" }}
            activeOptions={{ exact: n.to === "/" }}
          >
            {n.label}
          </Link>
        ))}
        <a href={resumeFile.href} download={resumeFile.filename} className="nav-segmented-item">
          Resume
        </a>
      </nav>
    </motion.header>
  );
}

function Footer() {
  return (
    <footer className="mt-16 mb-8 pt-8 border-t border-border text-center text-foreground/60 text-xs font-display">
      <p className="uppercase tracking-widest">Andrew Kim Joseph — CNV Labs KO XYZ, building on Celo</p>
      <div className="mt-3 flex justify-center gap-4 text-foreground/85">
        <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary underline underline-offset-4">GitHub</a>
        <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary underline underline-offset-4">LinkedIn</a>
        <a href={socialLinks.x} target="_blank" rel="noopener noreferrer" className="hover:text-primary underline underline-offset-4">X</a>
        <a href={`mailto:${socialLinks.email}`} className="hover:text-primary underline underline-offset-4">Email</a>
      </div>
    </footer>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <div className="app-shell">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </QueryClientProvider>
  );
}
