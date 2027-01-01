import type { Metadata } from "next";
import Image from "next/image";
import Nav from "@/components/Nav";
import { links, patents, roles, skills } from "@/lib/profile";

export const metadata: Metadata = {
  title: "About",
  description:
    "Subhash Jha is a Senior Computer Scientist at Adobe, deploying generative AI models on Kubernetes after ten years building Photoshop, Illustrator, XD and Dreamweaver.",
};

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main className="shell page">
        <header className="about-head">
          <Image src="/images/subhash.jpg" alt="Illustrated portrait of Subhash Jha" width={1200} height={1200} sizes="320px" priority />
          <div>
            <h1>A developer who started with paint</h1>
            <p>
              Painting was my first love. I used Photoshop for matte painting long before I worked on it, so when the chance
              came in 2016 to build the tools I painted with, I took it. I&apos;ve been at Adobe since.
            </p>
            <p>
              I spent the first ten years in the apps: Photoshop, Illustrator, XD, Dreamweaver and a print engine, mostly in
              performance-critical C++. In June 2026 I moved to distributed systems. Now I deploy and manage generative AI
              models on Kubernetes, and build the services and agents around them.
            </p>
            <p>I&apos;m not an AI visionary, thought leader or transformation guru. I build things.</p>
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
        </header>

        <section className="about-block">
          <h2>Experience</h2>
          <ol className="roles">
            {roles.map((r) => (
              <li key={r.period}>
                <div>
                  <p className="role-period">{r.period}</p>
                  <p>{r.company}</p>
                </div>
                <div>
                  <h3>{r.title}</h3>
                  <ul>
                    {r.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <p className="role-stack">{r.stack}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="about-block">
          <h2>Approved patents</h2>
          <div className="about-rows">
            {patents.map((p) => (
              <div key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="about-block">
          <h2>Skills</h2>
          <dl className="about-skills">
            {skills.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="about-block">
          <h2>Education</h2>
          <div className="about-rows">
            <div>
              <h3>M.Tech, Computer Science, IIT Madras</h3>
              <p>
                2013 to 2015, CGPA 8.66. Thesis on strong rainbow connectivity in graphs. GATE 2013 All India Rank 124.
              </p>
            </div>
            <div>
              <h3>B.Tech, Information Technology, Heritage Institute of Technology</h3>
              <p>2009 to 2013, CGPA 8.2.</p>
            </div>
            <div>
              <h3>Certifications</h3>
              <p>
                Kubernetes Essentials, Fast &amp; Efficient LLM Inference with vLLM, How Diffusion Models Work, Neural
                Networks and Deep Learning, and Develop Generative AI Applications.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
