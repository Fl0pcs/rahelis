import { Link } from "react-router-dom";
import { Globe, Palette, Heart, PartyPopper, Printer, Code2, ArrowRight, Check } from "lucide-react";
import { Layout } from "@/components/Layout";

const services = [
  {
    icon: Globe,
    title: "Veebilehed",
    desc: "Modernsed, kiired ja konverteerivad veebilehed, mis kannavad teie sõnumit ja müüvad. Optimeeritud nii mobiilile kui otsingumootoritele.",
    features: ["Kohandatud disain", "SEO optimeeritud", "Mobiilisõbralik", "Kiire laadimine"],
  },
  {
    icon: Code2,
    title: "Veebidisain",
    desc: "UX/UI disain, mis ühendab esteetika ja kasutajakogemuse. Loome liideseid, mida on rõõm kasutada.",
    features: ["UX/UI disain", "Wireframes & prototüübid", "Brand-juhitud lähenemine", "Konversioonifookus"],
  },
  {
    icon: Palette,
    title: "Logod & Bränding",
    desc: "Eristuv visuaalne identiteet — logo, värvid, tüpograafia ja brändi juhend, mis räägib teie loo elegantselt.",
    features: ["Logo disain", "Brändi juhend", "Värvipalett & font", "Visuaalsed elemendid"],
  },
  {
    icon: Heart,
    title: "Pulmakutsed",
    desc: "Käsitööna disainitud kutsed teie elu kõige tähtsamaks päevaks. Iga kutse on kordumatu kunstiteos.",
    features: ["Personaalne disain", "Kuldfoolium", "Premium paber", "Komplekt-lahendused"],
  },
  {
    icon: PartyPopper,
    title: "Sünnipäeva- & Peokutsed",
    desc: "Ristimised, sünnipäevad, juubelid, firmaüritused — iga sündmus väärib elegantselt disainitud kutset.",
    features: ["Sünnipäev & juubel", "Ristimine & sünnipäev", "Firmaüritused", "Eriüritused"],
  },
  {
    icon: Printer,
    title: "Trükk & Printimine",
    desc: "Kvaliteetne trükk premium materjalidel — kuldfoolium, reljeef, eriline paber. Detailid loevad.",
    features: ["Kuldfoolium & reljeef", "Erilised paberid", "Ümbrikud & lakkpitserid", "Komplekttellimused"],
  },
];

const process = [
  { num: "01", title: "Konsultatsioon", desc: "Räägime teie visioonist ja eesmärkidest. Tasuta esmane kohtumine." },
  { num: "02", title: "Kontseptsioon", desc: "Loome esialgse disaini ja brändi suuna teie projekti jaoks." },
  { num: "03", title: "Disain & Loomine", desc: "Töötame välja iga detaili — kuni te olete täiesti rahul." },
  { num: "04", title: "Üleandmine", desc: "Teie projekt on valmis. Toetame teid ka pärast valmimist." },
];

const Teenused = () => (
  <Layout>
    {/* Hero */}
    <section className="pt-40 pb-24 bg-secondary/40">
      <div className="container max-w-4xl text-center">
        <span className="gold-divider mb-8">Meie teenused</span>
        <h1 className="font-serif text-5xl md:text-7xl font-light leading-tight mb-8">
          Igale visioonile <em className="gradient-gold-text not-italic">oma lahendus</em>
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Olgu tegemist täisteenuse veebistuudio või väikese kutsetellimusega — meie töötame
          sama armastuse ja täpsusega.
        </p>
      </div>
    </section>

    {/* Services Grid */}
    <section className="py-24">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <div key={s.title} className="luxe-card p-10 group relative overflow-hidden">
              <div className="absolute top-6 right-8 font-serif text-7xl text-gold/10 group-hover:text-gold/20 transition-colors">
                0{i + 1}
              </div>
              <div className="w-16 h-16 mb-6 flex items-center justify-center border border-gold/40 group-hover:bg-gold transition-all duration-500">
                <s.icon className="w-7 h-7 text-gold group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-serif text-3xl mb-4">{s.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">{s.desc}</p>
              <ul className="space-y-2">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 text-gold flex-shrink-0" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Process */}
    <section className="py-24 bg-primary text-primary-foreground">
      <div className="container">
        <div className="text-center mb-20">
          <span className="gold-divider mb-6">Meie protsess</span>
          <h2 className="font-serif text-4xl md:text-5xl font-light">
            Lihtsalt, läbipaistvalt, <em className="text-gold not-italic">elegantselt</em>
          </h2>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {process.map((p) => (
            <div key={p.num} className="relative">
              <div className="text-gold font-serif text-6xl font-light mb-4">{p.num}</div>
              <h3 className="font-serif text-2xl mb-3">{p.title}</h3>
              <p className="text-primary-foreground/70 leading-relaxed text-sm">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-32">
      <div className="container max-w-3xl text-center">
        <h2 className="font-serif text-4xl md:text-5xl font-light mb-6">
          Ei leidnud sobivat? <em className="gradient-gold-text not-italic">Räägime.</em>
        </h2>
        <p className="text-muted-foreground mb-10">
          Iga projekt on omanäoline. Saadame personaalse pakkumise teie soovidest lähtuvalt.
        </p>
        <Link to="/kontakt" className="btn-gold">
          Küsi hinnapäring <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  </Layout>
);

export default Teenused;
