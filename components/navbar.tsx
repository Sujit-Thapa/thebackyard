import Link from "next/link";

const links = [
  { name: "Menu", href: "/#menu" },
  { name: "Every week", href: "/#week" },
  { name: "Find us", href: "/#visit" },
];

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="logo">
          The Backyard
        </Link>
        <nav className="site-nav" aria-label="Main">
          {links.map((link) => (
            <Link key={link.name} href={link.href}>
              {link.name}
            </Link>
          ))}
          <Link href="/#visit" className="button">
            Book a table
          </Link>
        </nav>
      </div>
    </header>
  );
}
