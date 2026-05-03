import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "@/assets/raheli-logo.png";

const links = [
  { to: "/", label: "Avaleht" },
  { to: "/teenused", label: "Teenused" },
  { to: "/portfoolio", label: "Portfoolio" },
  { to: "/kontakt", label: "Kontakt" },
];

export const Navigation = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/90 backdrop-blur-md border-b border-border/60 py-3" : "bg-transparent py-6"
      }`}
    >
      <div className="container flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <img src={logo} alt="Raheli logo" className="h-10 w-10 object-contain transition-transform duration-500 group-hover:scale-110" />
          <div className="leading-none">
            <div className="font-serif text-xl tracking-[0.3em]">RAHELI</div>
            <div className="text-[0.6rem] tracking-[0.4em] text-gold mt-1">DESIGN & DEVELOPMENT</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end className={({ isActive }) => `nav-link ${isActive ? "active text-foreground" : ""}`}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/kontakt" className="hidden md:inline-flex btn-gold !py-2.5 !px-6 text-xs">
          Hinnapäring
        </Link>

        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background border-t border-border mt-3 animate-fade-in">
          <div className="container py-6 flex flex-col gap-5">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end onClick={() => setOpen(false)} className="nav-link">
                {l.label}
              </NavLink>
            ))}
            <Link to="/kontakt" onClick={() => setOpen(false)} className="btn-gold mt-2 self-start">
              Hinnapäring
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
