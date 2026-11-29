export default function Navbar() {
  return (
    <header className="site-header">
      <div className="wrap">
        <p className="header-address">123 Backyard Lane, Downtown District</p>
        <nav className="site-nav" aria-label="Main">
          <a href="#menu">Menu</a>
          <a href="#week">Every week</a>
          <a href="#visit">Find us</a>
          <a href="#visit" className="button">
            Book a table
          </a>
        </nav>
      </div>
    </header>
  );
}
