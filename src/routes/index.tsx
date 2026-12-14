import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";
import { projects } from "../data/projects";
import { ResumeDownload } from "../components/ResumeDownload";
import { AvatarPlaceholder, PlaceholderImage } from "../components/PlaceholderImage";
import { Reveal } from "../components/Reveal";
import { TypingTagline } from "../components/TypingTagline";
import { StackMarquee } from "../components/StackMarquee";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const PILLARS = [
  {
    id: "cnv",
    title: "CNV",
    slug: "cnv" as const,
    body: "CNV (formerly Canvassing) is the brand of CNV Labs KO XYZ Limited — a Celo-native research marketplace connecting African researchers with verified participants. Participants earn GoodDollar (G$) through Pax; researchers run studies via Rez. Founded 2024 at Build with Celo 7.",
    asset: "logo-cnv",
    cta: "Read case →",
  },
  {
    id: "celina",
    title: "Celina",
    slug: "celina" as const,
    body: "A solo-built Celo agent stack — TypeScript SDK, stdio MCP (116 tools), hosted MCP and A2A (50 tools), and Celeste wallet chat. DeFi, governance, GoodDollar, and on-chain reads. Published on npm as @cnvlabskoxyz/celina-sdk.",
    asset: "logo-celina",
    cta: "Read case →",
  },
  {
    id: "salamander",
    title: "Salamander",
    href: "https://github.com/Salamander-Tech-Hub",
    body: "Kenyan open-source tech hub I co-founded — Build. Burn. Evolve. Organized Wajenzi Hack 1.0, runs community programs, and supports builders across Kenya. 50+ active members.",
    asset: "logo-salamander",
    cta: "Visit →",
  },
];

const PARTNERS = [
  { id: "badge-celo", label: "Celo" },
  { id: "badge-gooddollar", label: "GoodDollar" },
  { id: "badge-prezenti", label: "Prezenti" },
  { id: "badge-bwc7", label: "Build with Celo 7" },
];

function HomePage() {
  const reduce = useReducedMotion();
  const featured = projects.filter((p) => p.featured).slice(0, 6);

  return (
    <div className="py-8 flex flex-col gap-16">
      {/* HERO */}
      <section className="grid md:grid-cols-[260px_1fr] gap-8 md:items-stretch">
        <motion.div
          initial={reduce ? false : { scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[280px] mx-auto md:mx-0 w-full"
        >
          <AvatarPlaceholder />
        </motion.div>
        <div className="flex flex-col gap-3 md:justify-between">
          <div className="flex flex-col gap-3">
            <motion.h1
              initial={reduce ? false : { y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.05, duration: 0.5 }}
              className="font-display font-extrabold text-4xl md:text-[2.75rem] text-foreground leading-[1.05] tracking-tight"
            >
              Andrew Kim Joseph
            </motion.h1>
            <motion.p
              initial={reduce ? false : { y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="text-lg text-foreground/85"
            >
              <TypingTagline />
            </motion.p>
            <motion.p
              initial={reduce ? false : { y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-base text-foreground/80 leading-relaxed"
            >
              I co-founded CNV at CNV Labs KO XYZ, built Celina from scratch, and co-lead
              Salamander Tech Hub in Kenya.
            </motion.p>
          </div>
          <motion.div
            initial={reduce ? false : { y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-5 mt-1 md:mt-0"
          >
            <Link to="/work" className="btn-hero-primary">View work</Link>
            <ResumeDownload />
            <Link to="/contact" className="btn-hero-tertiary">Get in touch</Link>
          </motion.div>
        </div>
      </section>

      {/* PILLARS */}
      <Reveal when="mount" delay={0.45}>
        <section className="flex flex-col gap-6">
          <span className="section-label-inverse w-fit">What I build</span>
          <div className="grid gap-8">
            {PILLARS.map((p) => {
              const inner = (
                <div className="flex gap-4 items-start">
                  <div className="w-16 shrink-0">
                    <PlaceholderImage assetId={p.asset} label={p.title} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-extrabold text-2xl">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed">{p.body}</p>
                    <p className="mt-3 font-display uppercase tracking-widest text-xs">{p.cta}</p>
                  </div>
                </div>
              );
              const className =
                "card-muted block hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg transition-transform";
              return "slug" in p ? (
                <Link
                  key={p.id}
                  to="/work/$slug"
                  params={{ slug: p.slug }}
                  className={className}
                >
                  {inner}
                </Link>
              ) : (
                <a
                  key={p.id}
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}
                >
                  {inner}
                </a>
              );
            })}
          </div>
        </section>
      </Reveal>

      {/* FEATURED PROJECTS */}
      <Reveal>
        <section className="flex flex-col gap-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <span className="section-label-inverse w-fit">Selected work</span>
            <Link to="/work" className="font-display uppercase tracking-widest text-xs text-foreground/85 underline underline-offset-4">
              See all →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-8">
            {featured.map((p) => (
              <Link
                key={p.id}
                to="/work/$slug"
                params={{ slug: p.id }}
                className="project-card h-full"
              >
                <div className="w-12">
                  <PlaceholderImage assetId={p.assetId} label={p.name} />
                </div>
                <h3 className="font-display font-bold text-xl">{p.name}</h3>
                <p className="text-sm">{p.tagline}</p>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {p.tags.slice(0, 4).map((t) => (
                    <span key={t} className="tech-badge">{t}</span>
                  ))}
                </div>
                <p className="mt-auto pt-2 font-display uppercase tracking-widest text-xs">Read case →</p>
              </Link>
            ))}
          </div>
        </section>
      </Reveal>

      {/* STACK MARQUEE */}
      <Reveal>
        <section className="flex flex-col gap-4">
          <span className="section-label-inverse w-fit">Stack</span>
          <div className="-mx-4">
            <StackMarquee />
          </div>
        </section>
      </Reveal>

      {/* ECOSYSTEM */}
      <Reveal>
        <section className="flex flex-col gap-4">
          <span className="section-label-inverse w-fit">Ecosystem</span>
          <div className="card">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {PARTNERS.map((p) => (
                <div key={p.id} className="w-full">
                  <PlaceholderImage assetId={p.id} label={p.label} aspect="video" />
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm">
              Supported by Prezenti grants. Default rewards in GoodDollar (G$).
              Building on Celo mainnet.
            </p>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
