import { useState } from "react";
import { BUSINESS } from "../data/business";

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#why", label: "Why call" },
  { href: "#estimate", label: "Estimate" },
  { href: "#contact", label: "Contact" },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#top">
          {BUSINESS.name}
        </a>

        <nav className="site-nav" aria-label="Primary">
          <button
            className="menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
          <ul id="site-menu" className={menuOpen ? "site-menu is-open" : "site-menu"}>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="header-call" href={BUSINESS.phoneTel}>
          {BUSINESS.phoneDisplay}
        </a>
      </div>
    </header>
  );
}
