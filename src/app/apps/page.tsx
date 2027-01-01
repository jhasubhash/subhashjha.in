import type { Metadata } from "next";
import Image from "next/image";
import Nav from "@/components/Nav";
import { getApps } from "@/lib/apps";

export const metadata: Metadata = {
  title: "Apps",
  description: "Native apps and tools built by Subhash Jha: OnePaper, OneCast, OnePulse, OneGazette and OnePrompt.",
};

export default function AppsPage() {
  return (
    <>
      <Nav />
      <main className="shell page">
        <header className="page-head">
          <h1>Apps I built</h1>
          <p>
            Mostly things I wanted for myself. They&apos;re free, and they all live at{" "}
            <a href="https://www.onesyntax.in/" target="_blank" rel="noopener noreferrer">
              OneSyntax
            </a>
            .
          </p>
        </header>

        <div className="app-rows">
          {getApps().map((app, i) => (
            <article key={app.name} className="app-row">
              {app.image && (
                <div className="app-tile-shot">
                  <Image
                    src={app.image}
                    alt={`${app.name} on screen`}
                    width={1381}
                    height={861}
                    sizes="(max-width: 860px) 100vw, 640px"
                    priority={i === 0}
                  />
                </div>
              )}
              <div>
                <h2>{app.name}</h2>
                <p className="app-row-tagline">{app.tagline}</p>
                <p>{app.description}</p>
                {app.install && <code className="app-row-install">{app.install}</code>}
                <p className="app-row-meta">
                  {app.platforms}. {app.stack}.
                </p>
                <p className="app-row-links">
                  <a className="more" href={app.url} target="_blank" rel="noopener noreferrer">
                    Get {app.name}
                  </a>
                  {app.source && (
                    <a className="more" href={app.source} target="_blank" rel="noopener noreferrer">
                      Source
                    </a>
                  )}
                </p>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
