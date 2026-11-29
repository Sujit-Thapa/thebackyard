import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";

const socials = [
  { Icon: FaInstagram, label: "Instagram", href: "#" },
  { Icon: FaFacebookF, label: "Facebook", href: "#" },
  { Icon: FaTiktok, label: "TikTok", href: "#" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div>
          <a href="#" className="logo">
            The Backyard
          </a>
          <p className="footer-info">123 Backyard Lane, Downtown District. Closed Mondays.</p>
        </div>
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
