import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Shield } from "lucide-react";

const links = [
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Hall of Fame", href: "/hall-of-fame" },
  { label: "Writeups", href: "/writeups" },
  { label: "Certs", href: "/certs" },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const handleClick = () => {
    setOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-40 bg-background/80 backdrop-blur-md border-b border-foreground/5">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-primary font-bold text-sm">
          <Shield className="w-4 h-4" />
          <span className="tracking-wider">Pranit Magan Patil</span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-5">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.href}
              onClick={handleClick}
              className={`text-xs tracking-wider uppercase transition-colors ${
                location.pathname === l.href
                  ? "text-primary"
                  : "text-muted-foreground hover:text-primary"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-primary" onClick={() => setOpen(!open)}>
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-background border-t border-foreground/5 px-4 py-4 space-y-3">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.href}
              onClick={handleClick}
              className={`block text-sm transition-colors ${
                location.pathname === l.href
                  ? "text-primary"
                  : "text-muted-foreground hover:text-primary"
              }`}
            >
              {`> ${l.label}`}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
