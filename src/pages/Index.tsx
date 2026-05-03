import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Globe, Palette, Mail as MailIcon, Printer, Star, Quote } from "lucide-react";
import { Layout } from "@/components/Layout";
import hero from "@/assets/hero-luxe.jpg";
import logo from "@/assets/raheli-logo.png";

const services = [
  { icon: Globe, title: "Veebilehed", desc: "Kiired, modernsed ja konverteerivad veebilehed teie brändile." },
  { icon: Palette, title: "Bränding & Logod", desc: "Eristuv visuaalne identiteet, mis jääb meelde aastakümneteks." },
  { icon: MailIcon, title: "Pulmakutsed", desc: "Käsitööna disainitud kutsed teie elu kõige tähtsamaks päevaks." },
  { icon: Printer, title: "Trükk & Print", desc: "Kvaliteetne trükk kuldfooliumi ja premium paberitega." },
];

const reasons = [
  { num: "01", title: "Käsitöö lähenemine", desc: "Iga projekt saab personaalse hoolitsuse ja läbimõeldud detaili." },
  { num: "02", title: "Premium kvaliteet", desc: "Töötame ainult parimate materjalide ja tehnoloogiatega." },
  { num: "03", title: "Strateegiline disain", desc: "Esteetika kohtub funktsiooniga — tulemus, mis töötab." },
  { num: "04", title: "Sõbralik koostöö", desc: "Avatud suhtlus ja kiire tagasiside igas projekti etapis." },
];

const Index = () => (
  <Layout>
    {/* HERO */}
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={hero} alt="Premium luksuslik disain" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
      </div>

      <div className="container relative z-10 grid md:grid-cols-2 gap-12 items-center pt-32 pb-20">
        <div className="animate-fade-in-up">
          <span className="gold-divider mb-8">Disain & Veebistuudio</span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[0.95] mb-8 font-light">
            Kus <em className="text-gold not-italic font-normal">elegants</em><br />
            kohtub <em className="text-gold not-italic font-normal">tehnoloogiaga</em>
          </h1>
          <p className="text-lg text-muted-foreground max-w-lg leading-relaxed mb-10">
            Raheli on premium disainistuudio, mis loob veebilehti, brände ja kutseid neile,
            kes hindavad detaili, esteetikat ja viimistletud käsitööd.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/portfoolio" className="btn-gold">
              Vaata portfooliot <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/kontakt" className="btn-outline-gold">Võta ühendust</Link>
          </div>
        </div>

        <div className="hidden md:flex justify-center animate-scale-in">
          <div className="relative">
            <div className="absolute -inset-8 bg-gold/10 blur-3xl rounded-full" />
            <img src={logo} alt="Raheli" className="relative w-80 h-80 object-contain" />
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.4em] text-muted-foreground animate-pulse">
        Keri allapoole
      </div>
    </section>

    {/* INTRO */}
    <section className="py-32">
      <div className="container max-w-4xl text-center">
        <span className="gold-divider mb-8">Tere tulemast</span>
        <h2 className="font-serif text-4xl md:text-6xl font-light leading-tight mb-8">
          Disain ei ole see, kuidas asi <em className="gradient-gold-text not-italic">välja näeb</em> —
          vaid kuidas see <em className="gradient-gold-text not-italic">tundub</em>.
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Meie loome kogemusi. Olgu see veebileht, mis muudab külalised klientideks, logo,
          mida tahetakse jagada, või kutse, mida hoitakse alles aastakümneid — Raheli juures
          sünnib iga detail mõttega.
        </p>
      </div>
    </section>

    {/* SERVICES */}
    <section className="py-24 bg-secondary/40 border-y border-border">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="gold-divider mb-6">Mida me teeme</span>
            <h2 className="font-serif text-4xl md:text-5xl font-light max-w-xl">
              Teenused, mis kannavad teie <em className="text-gold not-italic">visiooni</em>
            </h2>
          </div>
          <Link to="/teenused" className="btn-outline-gold self-start">
            Kõik teenused <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <div key={s.title} className="luxe-card p-8 group">
              <div className="w-14 h-14 mb-6 flex items-center justify-center border border-gold/40 group-hover:bg-gold group-hover:border-gold transition-all duration-500">
                <s.icon className="w-6 h-6 text-gold group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-serif text-2xl mb-3">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* WHY US */}
    <section className="py-32">
      <div className="container grid md:grid-cols-2 gap-16 items-start">
        <div className="md:sticky md:top-32">
          <span className="gold-divider mb-6">Miks Raheli</span>
          <h2 className="font-serif text-4xl md:text-6xl font-light leading-tight mb-6">
            Detailid, mis <em className="text-gold not-italic">eristavad</em>.
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8 max-w-md">
            Me ei usu kiirustamisse ega kompromissidesse. Iga joon, iga sõna, iga piksel
            on valitud ettevaatlikult, et luua midagi tõeliselt kestvat.
          </p>
          <Link to="/kontakt" className="btn-gold">
            Alustame koostööd <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-8">
          {reasons.map((r) => (
            <div key={r.num} className="border-l-2 border-gold pl-8 py-2 hover:pl-10 transition-all duration-500">
              <div className="text-gold text-sm tracking-[0.3em] mb-2">{r.num}</div>
              <h3 className="font-serif text-2xl mb-2">{r.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* TESTIMONIAL */}
    <section className="py-32 bg-primary text-primary-foreground relative overflow-hidden">
      <Quote className="absolute top-20 left-10 w-40 h-40 text-gold/10" />
      <div className="container max-w-4xl text-center relative">
        <div className="flex justify-center gap-1 mb-8 text-gold">
          {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
        </div>
        <p className="font-serif text-2xl md:text-4xl font-light leading-relaxed mb-10 italic">
          "Raheli muutis meie brändi täielikult. Iga detail oli läbi mõeldud,
          ja tulemus ületas meie ootusi mitmekordselt. Soovitan südamest."
        </p>
        <div className="text-sm uppercase tracking-[0.3em] text-gold">Maria Lepik</div>
        <div className="text-sm text-primary-foreground/60 mt-1">Õie Pulmakorraldus</div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-32">
      <div className="container max-w-4xl text-center">
        <Sparkles className="w-12 h-12 text-gold mx-auto mb-8" />
        <h2 className="font-serif text-4xl md:text-6xl font-light mb-6">
          Valmis looma midagi <em className="gradient-gold-text not-italic">erilist</em>?
        </h2>
        <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
          Räägime teie projektist. Saadame personaalse pakkumise 24 tunni jooksul.
        </p>
        <Link to="/kontakt" className="btn-gold">
          Küsi hinnapäring <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  </Layout>
);

export default Index;
