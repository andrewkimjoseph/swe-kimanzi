import { createFileRoute, Link } from "@tanstack/react-router";
import { PlaceholderImage } from "../components/PlaceholderImage";
import { Reveal } from "../components/Reveal";
import { ResumeDownload } from "../components/ResumeDownload";
import { education, experience, highlights } from "../data/profile";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Andrew Kim Joseph" },
      {
        name: "description",
        content:
          "Co-founder of CNV at CNV Labs KO XYZ Limited, creator of Celina, co-founder of Salamander Tech Hub. Building research marketplaces and AI agents on Celo.",
      },
      { property: "og:title", content: "About | Andrew Kim Joseph" },
      {
        property: "og:description",
        content: "Founder, builder, and community lead based in Kenya.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="py-8 flex flex-col gap-10">
      <header className="flex flex-col gap-3">
        <h1 className="font-display font-extrabold text-3xl md:text-4xl text-foreground tracking-tight">
          About
        </h1>
        <p className="text-sm text-foreground/80">
          Founder, builder, and community lead based in Kenya.
        </p>
      </header>

      {/* STORY */}
      <section className="flex flex-col gap-4">
        <span className="section-label-inverse w-fit">Story</span>

        <Reveal>
          <PlaceholderImage assetId="photo-team-cnv" label="CNV founders" aspect="video" />
        </Reveal>

        <Reveal delay={0.05}>
          <article className="card">
            <h2 className="font-display font-bold text-xl">Who I am</h2>
            <p className="mt-2 text-sm leading-relaxed">
              Andrew Kim Joseph is a Celo builder, Flutter and full-stack engineer, and
              founder of products at the intersection of research, rewards, and AI agents.
              He co-founded <strong>CNV</strong> (formerly Canvassing) in 2024 with{" "}
              <strong>Benedictors Ogada</strong> — a Kenyan developer-designer duo — and
              leads technical vision across mobile, web, and on-chain infrastructure at{" "}
              <strong>CNV Labs KO XYZ Limited</strong>.
            </p>
          </article>
        </Reveal>

        <Reveal delay={0.1}>
          <article className="card">
            <h2 className="font-display font-bold text-xl">
              <Link to="/work/$slug" params={{ slug: "cnv" }} className="underline underline-offset-4">
                CNV
              </Link>
            </h2>
            <p className="mt-2 text-sm leading-relaxed">
              CNV, formerly Canvassing, is the brand of{" "}
              <strong>CNV Labs KO XYZ Limited</strong>. It came out of the{" "}
              <strong>Build with Celo 7</strong> hackathon, where the theme was
              &ldquo;transform rewards and loyalty.&rdquo; About a year later, it
              evolved into an umbrella:
            </p>
            <ul className="mt-3 text-sm space-y-1 list-disc list-inside">
              <li><strong>CNV Insights</strong> — research marketplace (Rez + Pax + public insights)</li>
              <li><strong>CNV Intelligence</strong> — AI/agent tooling (Celina + Celeste)</li>
              <li><strong>CNV Sales</strong> — payments API and sales dashboard</li>
            </ul>
            <p className="mt-3 text-sm italic">
              Mission: Collect data, make it useful, and share it openly.
            </p>
            <p className="mt-3 text-sm leading-relaxed">
              Received support from <strong>Prezenti</strong> grants and partners with{" "}
              <strong>GoodDollar</strong>, using G$ as the default reward currency. Eight
              research reports published on the Celo Forum covering Nigeria, Kenya, and
              South Africa. Pax production wallet ops go through the Celina SDK, so
              Insights and Intelligence share one chain client, operated by{" "}
              <strong>CNV Labs KO XYZ Limited</strong>.
            </p>
          </article>
        </Reveal>

        <Reveal delay={0.15}>
          <article className="card">
            <h2 className="font-display font-bold text-xl">
              <Link to="/work/$slug" params={{ slug: "celina" }} className="underline underline-offset-4">
                Celina
              </Link>
            </h2>
            <p className="mt-2 text-sm leading-relaxed">
              Solo-built <strong>Celina</strong> — a Celo-native SDK and MCP stack that
              gives LLMs and AI agents a wallet on Celo. The stack includes 116 MCP tools
              on local stdio (50 on the hosted MCP and A2A endpoints), npm packages (
              <code className="text-xs">@cnvlabskoxyz/celina-sdk</code>,{" "}
              <code className="text-xs">@cnvlabskoxyz/celina-mcp</code>), and{" "}
              <strong>Celeste</strong> as a wallet-signed DeFAI reference app.
            </p>
          </article>
        </Reveal>

        <Reveal delay={0.2}>
          <article className="card">
            <h2 className="font-display font-bold text-xl">Salamander</h2>
            <p className="mt-2 text-sm leading-relaxed">
              Co-founded <strong>Salamander Tech Hub</strong> — a Kenyan open-source
              community with the motto <strong>Build. Burn. Evolve.</strong> Organized{" "}
              <strong>Wajenzi Hack 1.0</strong>, leads technical architecture, and
              supports community programs with 50+ active members and 100+
              contributions.
            </p>
          </article>
        </Reveal>

        <Reveal delay={0.25}>
          <PlaceholderImage assetId="photo-salamander-community" label="Salamander community" aspect="video" />
        </Reveal>
      </section>

      {/* EXPERIENCE */}
      <section className="flex flex-col gap-4">
        <span className="section-label-inverse w-fit">Experience</span>
        <Reveal>
          <div className="card p-0 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted font-display uppercase tracking-widest text-xs">
                <tr className="border-b border-border">
                  <th className="text-left p-3">Period</th>
                  <th className="text-left p-3">Role</th>
                  <th className="text-left p-3 hidden sm:table-cell">Organization</th>
                </tr>
              </thead>
              <tbody>
                {experience.map((e, i) => (
                  <tr key={i} className={i < experience.length - 1 ? "border-b border-border" : ""}>
                    <td className="p-3 font-display font-semibold whitespace-nowrap align-top">{e.period}</td>
                    <td className="p-3 align-top">
                      <div className="font-semibold">{e.role}</div>
                      <div className="sm:hidden text-xs text-foreground/70">{e.org}</div>
                      <div className="text-xs text-foreground/70 mt-1">{e.desc}</div>
                    </td>
                    <td className="p-3 hidden sm:table-cell align-top">{e.org}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      {/* EDUCATION */}
      <section className="flex flex-col gap-4">
        <span className="section-label-inverse w-fit">Education</span>
        <Reveal>
          <div className="card p-0 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted font-display uppercase tracking-widest text-xs">
                <tr className="border-b border-border">
                  <th className="text-left p-3">Year</th>
                  <th className="text-left p-3">Accomplishment</th>
                  <th className="text-left p-3 hidden sm:table-cell">Institution</th>
                </tr>
              </thead>
              <tbody>
                {education.map((e, i) => (
                  <tr key={i} className={i < education.length - 1 ? "border-b border-border" : ""}>
                    <td className="p-3 font-display font-semibold whitespace-nowrap align-top">{e.year}</td>
                    <td className="p-3 align-top">
                      <div className="font-semibold">{e.accomplishment}</div>
                      <div className="sm:hidden text-xs text-foreground/70">{e.institution}</div>
                    </td>
                    <td className="p-3 hidden sm:table-cell align-top">{e.institution}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      {/* HIGHLIGHTS */}
      <section className="flex flex-col gap-4">
        <span className="section-label-inverse w-fit">Highlights</span>
        <Reveal>
          <ul className="card space-y-2 text-sm list-disc list-inside">
            {highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
        </Reveal>
      </section>

      <div className="flex flex-col sm:flex-row gap-5">
        <Link to="/work" className="btn-hero-primary">View my work</Link>
        <ResumeDownload />
      </div>
    </div>
  );
}
