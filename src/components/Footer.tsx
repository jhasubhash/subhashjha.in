import { links } from "@/lib/profile";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <a className="site-footer-mail" href="mailto:contact@subhashjha.in">
          contact@subhashjha.in
        </a>
        <ul>
          {links
            .filter((l) => l.label !== "Email")
            .map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.label}
                </a>
              </li>
            ))}
          <li>
            <a href="https://www.onesyntax.in/" target="_blank" rel="noopener noreferrer">
              OneSyntax
            </a>
          </li>
          <li>
            <a href="/feed.xml">RSS</a>
          </li>
        </ul>
        <p>© {new Date().getFullYear()} Subhash Jha</p>
      </div>
    </footer>
  );
}
