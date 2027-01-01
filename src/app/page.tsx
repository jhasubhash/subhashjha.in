import Image from "next/image";
import Link from "next/link";
import AppCard from "@/components/AppCard";
import FilterPortrait from "@/components/FilterPortrait";
import Nav from "@/components/Nav";
import PostList from "@/components/PostList";
import { getApps } from "@/lib/apps";
import { getAllPosts } from "@/lib/posts";
import { agentWork, links, otherProducts, patents, photoshopWork, servingWork } from "@/lib/profile";

export default function HomePage() {
  const posts = getAllPosts();
  const apps = getApps();

  return (
    <>
      <Nav />
      <main>
        <header className="intro shell">
          <div className="intro-copy">
            <h1>Subhash Jha</h1>
            <p>
              Senior Computer Scientist at Adobe, in Bangalore. I work on distributed systems: deploying generative AI
              models on Kubernetes and keeping them running. Before that, I spent six years building Photoshop.
            </p>
            <ul className="intro-links">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} {...(l.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="intro-band" aria-hidden="true" />
          <FilterPortrait />
          <p className="intro-quote">
            <span>I build things.</span> <span>I break things.</span> <span>I profile things.</span>{" "}
            <span>I stare at logs.</span> I occasionally blame the compiler and later apologize to it.
          </p>
        </header>

        <section className="shell section" id="work">
          <h2>Work</h2>

          <div className="feature feature-now">
            <div className="feature-name">
              <h3>AI model serving</h3>
              <p>Adobe, June 2026 to now</p>
            </div>
            <dl className="feature-list">
              {servingWork.map((w) => (
                <div key={w.title}>
                  <dt>{w.title}</dt>
                  <dd>{w.text}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="feature">
            <div className="feature-name">
              <h3>Photoshop</h3>
              <p>Adobe, 2020 to 2026</p>
            </div>
            <dl className="feature-list">
              {photoshopWork.map((w) => (
                <div key={w.title}>
                  <dt>{w.title}</dt>
                  <dd>{w.text}</dd>
                </div>
              ))}
            </dl>
          </div>

          <ul className="ledger-list">
            {otherProducts.map((p) => (
              <li key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <span>{p.years}</span>
              </li>
            ))}
          </ul>

          <div className="patents">
            <h3>Three approved patents</h3>
            <ul>
              {patents.map((p) => (
                <li key={p.title}>
                  <h4>{p.title}</h4>
                  <p>{p.text}</p>
                </li>
              ))}
            </ul>
          </div>

          <Link className="more" href="/about">
            Full work history
          </Link>
        </section>

        <section className="agents">
          <div className="shell section">
            <h2>Lately, agents</h2>
            <div className="agents-grid">
              {agentWork.map((a) => (
                <article key={a.title}>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                  {a.href &&
                    (a.href.startsWith("/") ? (
                      <Link className="more" href={a.href}>
                        {a.cta}
                      </Link>
                    ) : (
                      <a className="more" href={a.href} target="_blank" rel="noopener noreferrer">
                        {a.cta}
                      </a>
                    ))}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="shell section" id="apps">
          <div className="section-head">
            <h2>Apps I built</h2>
            <p>
              Small, sharp and native. They live at{" "}
              <a href="https://www.onesyntax.in/" target="_blank" rel="noopener noreferrer">
                OneSyntax
              </a>
              , and they&apos;re free.
            </p>
          </div>
          <div className="app-shelf">
            {apps.slice(0, 5).map((app, i) => (
              <AppCard
                key={app.name}
                app={app}
                sizes={i < 2 ? "(max-width: 720px) 100vw, 580px" : "(max-width: 720px) 100vw, 380px"}
              />
            ))}
          </div>
          <Link className="more" href="/apps">
            What each one does
          </Link>
        </section>

        <section className="corner" id="writing">
          <div className="corner-art">
            <Image
              src="/images/desk.jpg"
              alt="Ink drawing of Subhash typing at a desk crowded with an old monitor, circuit boards and joysticks"
              width={1536}
              height={1024}
              sizes="(max-width: 860px) 100vw, 1536px"
            />
          </div>
          <div className="corner-copy">
            <h2>Code &amp; Coffee</h2>
            <p>My writing corner: C++, machine learning, system design, and what it&apos;s like to work in software.</p>
            <PostList posts={posts.slice(0, 5)} />
            <Link className="more" href="/blog">
              All {posts.length} posts
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
