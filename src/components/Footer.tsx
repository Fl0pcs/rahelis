import { Link } from "react-router-dom";
import { Instagram, Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/raheli-logo.png";

export const Footer = () => (
  <footer className="bg-primary text-primary-foreground mt-32">
    <div className="container py-20 grid md:grid-cols-4 gap-12">
      <div className="md:col-span-2">
        <div className="flex items-center gap-3 mb-6">
          <img src={logo} alt="Raheli" className="h-12 w-12 object-contain brightness-0 invert" />
          <div>
            <div className="font-serif text-2xl tracking-[0.3em]">RAHELI</div>
            <div className="text-[0.6rem] tracking-[0.4em] text-gold mt-1">DESIGN & DEVELOPMENT</div>
          </div>
        </div>
        <p className="text-primary-foreground/70 max-w-md leading-relaxed">
          Premium disainistuudio, mis loob veebilehti, brände ja kutseid armastusega detailide vastu.
          Iga projekt on käsitöö — viimistletud, läbimõeldud ja unustamatu.
        </p>
      </div>

      <div>
        <h4 className="text-sm uppercase tracking-[0.3em] text-gold mb-6">Lehed</h4>
        <ul className="space-y-3 text-sm text-primary-foreground/70">
          <li><Link to="/" className="hover:text-gold transition-colors">Avaleht</Link></li>
          <li><Link to="/teenused" className="hover:text-gold transition-colors">Teenused</Link></li>
          <li><Link to="/portfoolio" className="hover:text-gold transition-colors">Portfoolio</Link></li>
          <li><Link to="/kontakt" className="hover:text-gold transition-colors">Kontakt</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="text-sm uppercase tracking-[0.3em] text-gold mb-6">Kontakt</h4>
        <ul className="space-y-3 text-sm text-primary-foreground/70">
          <li className="flex items-center gap-3"><Mail className="w-4 h-4 text-gold" /> tere@raheli.ee</li>
          <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-gold" /> +372 5323 5044</li>
          <li className="flex items-center gap-3"><MapPin className="w-4 h-4 text-gold" /> Kuressaare, Eesti</li>
          <li className="flex items-center gap-3"><Instagram className="w-4 h-4 text-gold" /> @raheli.studio</li>
        </ul>
      </div>
    </div>

    <div className="border-t border-primary-foreground/10">
      <div className="container py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-primary-foreground/50 tracking-wider uppercase">
        <p>© {new Date().getFullYear()} Raheli — Kõik õigused kaitstud</p>
        <p>Loodud armastusega Eestis</p>
      </div>
    </div>
  </footer>
);
