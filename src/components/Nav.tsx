"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

const items = [
  { href: "/#work", label: "Work" },
  { href: "/apps", label: "Apps" },
  { href: "/blog", label: "Writing" },
  { href: "/gallery", label: "Photos" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const pathname = usePathname();
  return (
    <nav className="site-nav" aria-label="Main">
      <div className="site-nav-inner">
        <Link href="/" className="site-nav-brand">
          Subhash Jha
        </Link>
        <ul className="site-nav-links">
          {items.map((item) => (
            <li key={item.href}>
              <Link href={item.href} aria-current={pathname.startsWith(item.href) ? "page" : undefined}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <ThemeToggle />
      </div>
    </nav>
  );
}
