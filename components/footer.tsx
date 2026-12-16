import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";

const socials = [
  { Icon: FaInstagram, label: "Instagram", href: "#" },
  { Icon: FaFacebookF, label: "Facebook", href: "#" },
  { Icon: FaTiktok, label: "TikTok", href: "#" },
];

// Every page on the site, so visitors can reach any of them from anywhere.
const pages = [
  { name: "Home", href: "/" },
  { name: "Menu", href: "/menu" },
  { name: "Drinks", href: "/drinks" },
  { name: "Brunch", href: "/brunch" },
  { name: "Events", href: "/events" },
  { name: "Book a table", href: "/book" },
  { name: "Find us", href: "/visit" },
  { name: "Private dining", href: "/private-dining" },
  { name: "About us", href: "/about" },
  { name: "Questions", href: "/faq" },
  { name: "Gift cards", href: "/gift-cards" },
  { name: "Work with us", href: "/careers" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div>
          <Link href="/" className="logo">
            The Backyard
          </Link>
          <p className="footer-info">123 Backyard Lane, Downtown District. Closed Mondays.</p>
        </div>
        <nav className="footer-pages" aria-label="All pages">
          {pages.map((page) => (
            <Link key={page.href} href={page.href}>
              {page.name}
            </Link>
          ))}
        </nav>
        <div className="socials">
          {socials.map(({ Icon, label, href }) => (
            <a key={label} href={href} aria-label={label}>
              <Icon />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
