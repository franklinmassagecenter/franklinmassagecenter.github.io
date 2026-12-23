import type { ReactNode } from "react";

const navItems = [
  { id: "nav-01", href: "/", label: "Home" },
  { id: "nav-02", href: "/why-massage-therapy", label: "Why Massage Therapy" },
  { id: "nav-03", href: "/meet-your-therapist", label: "Meet Your Therapist" },
  { id: "nav-04", href: "/services", label: "Services" },
  { id: "nav-05", href: "/testimonials", label: "Testimonials" },
  { id: "nav-06", href: "/partners", label: "Partners" },
  { id: "nav-07", href: "/contact", label: "Contact" },
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div id="wrapper">
      <div id="bgLeft" />
      <div id="bgRight" />
      <h2 id="call">Call Today! (901) 767-6727</h2>
      <p id="tag">Specializing in Sports Massage</p>

      <ul id="nav">
        {navItems.map((item) => (
          <li key={item.id} id={item.id}>
            <a href={item.href}>
              <span>{item.label}</span>
            </a>
          </li>
        ))}
      </ul>

      <div id="content">{children}</div>

      <div id="footer">
        <p id="ft1">&copy; 2025 Franklin Massage Center</p>
        <a
          id="fb"
          href="https://www.facebook.com/profile.php?id=100063680374590"
          target="_blank"
          rel="noopener noreferrer"
        >
          Facebook
        </a>
      </div>
    </div>
  );
}
