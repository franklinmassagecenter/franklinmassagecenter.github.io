import { useEffect, useRef, useState, type ReactNode } from "react";
import logoUrl from "../assets/logo.svg";
import { business, formatTime, hours, mapsUrl, smsHref, telHref } from "../data/business.ts";
import {
  ClockIcon,
  CloseIcon,
  FacebookIcon,
  MapPinIcon,
  MenuIcon,
  MessageIcon,
  PhoneIcon,
} from "./Icons.tsx";
import "./Layout.css";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/why-massage-therapy", label: "Why Massage Therapy" },
  { href: "/meet-your-therapist", label: "Meet Your Therapist" },
  { href: "/services", label: "Services & Pricing" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/partners", label: "Partners" },
  { href: "/contact", label: "Contact" },
];

interface LayoutProps {
  /** Path of the current page, used to highlight its nav link. */
  currentPath: string;
  children: ReactNode;
}

export function Layout({ currentPath, children }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      if (menu.current?.contains(document.activeElement)) menuToggle.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container site-header__inner">
          <a className="site-header__brand" href="/">
            <img src={logoUrl} alt={business.name} width={824} height={645} />
          </a>

          <button
            ref={menuToggle}
            type="button"
            className="site-header__toggle"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
            <span>Menu</span>
          </button>

          <nav ref={menu} id="site-nav" className="site-nav" data-open={menuOpen} aria-label="Main">
            <ul>
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} aria-current={item.href === currentPath ? "page" : undefined}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a className="btn btn--primary site-header__call" href={telHref}>
            <PhoneIcon />
            {business.phone.display}
          </a>
        </div>
      </header>

      <main id="main">{children}</main>

      <footer className="site-footer">
        <div className="container site-footer__grid">
          <div>
            <p className="site-footer__name">{business.name}</p>
            <p>{business.tagline}</p>
            <div className="btn-row site-footer__actions">
              <a className="btn btn--primary" href={telHref}>
                <PhoneIcon />
                Call
              </a>
              <a className="btn site-footer__btn" href={smsHref}>
                <MessageIcon />
                Text
              </a>
            </div>
          </div>

          <div>
            <h2 className="site-footer__heading">
              <MapPinIcon /> Visit
            </h2>
            <address>
              {business.address.street}
              <br />
              {business.address.city}, {business.address.region} {business.address.postalCode}
            </address>
            <p>
              <a href={mapsUrl}>Get directions</a>
            </p>
            <p>
              <a href={telHref}>{business.phone.display}</a>
            </p>
          </div>

          <div>
            <h2 className="site-footer__heading">
              <ClockIcon /> Hours
            </h2>
            <dl className="site-footer__hours">
              {hours.map((h) => (
                <div key={h.day}>
                  <dt>{h.day.slice(0, 3)}</dt>
                  <dd>
                    {formatTime(h.opens)} &ndash; {formatTime(h.closes)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <nav aria-label="Footer">
            <h2 className="site-footer__heading">Explore</h2>
            <ul className="site-footer__links">
              {navItems.slice(1).map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
              <li>
                <a href={business.giftCards} target="_blank" rel="noopener noreferrer">
                  Gift cards
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="container site-footer__bottom">
          <p>
            &copy; {__BUILD_YEAR__} {business.name}
          </p>
          <a
            className="site-footer__social"
            href={business.facebook}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FacebookIcon />
            Facebook
          </a>
        </div>
      </footer>

      <div className="mobile-cta" role="region" aria-label="Call or text to book">
        <a className="btn btn--primary" href={telHref}>
          <PhoneIcon />
          Call
        </a>
        <a className="btn btn--secondary" href={smsHref}>
          <MessageIcon />
          Text
        </a>
      </div>
    </>
  );
}
