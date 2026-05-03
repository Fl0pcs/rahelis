import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import invite1 from "@/assets/portfolio-invite-1.jpg";
import invite2 from "@/assets/portfolio-invite-2.jpg";
import invite3 from "@/assets/portfolio-invite-3.jpg";
import web1 from "@/assets/portfolio-web-1.jpg";
import web2 from "@/assets/portfolio-web-2.jpg";
import logo1 from "@/assets/portfolio-logo-1.jpg";
import brand1 from "@/assets/portfolio-brand-1.jpg";

type Cat = "kõik" | "veebilehed" | "kutsed" | "logod" | "bränding";

const items: { img: string; title: string; cat: Exclude<Cat, "kõik">; client: string }[] = [
  { img: invite1, title: "Botaaniline Pulmakutse", cat: "kutsed", client: "Liisa & Mart" },
  { img: web1, title: "Modernne Stuudio Veeb", cat: "veebilehed", client: "Atelier Nord" },
  { img: logo1, title: "Monogrammi Identiteet", cat: "logod", client: "Sofia & Co" },
  { img: invite2, title: "Kuldne Sünnipäevakutse", cat: "kutsed", client: "Eraviisiline" },
  { img: web2, title: "Boutique E-pood", cat: "veebilehed", client: "Corulins" },
  { img: brand1, title: "Premium Brändikomplekt", cat: "bränding", client: "Lentus Files" },
  { img: invite3, title: "Ristimiskutse", cat: "kutsed", client: "Pere Tamm" },
];

const cats: Cat[] = ["kõik", "veebilehed", "kutsed", "logod", "bränding"];

const Portfoolio = () => {
  const [active, setActive] = useState<Cat>("kõik");
  const filtered = active === "kõik" ? items : items.filter((i) => i.cat === active);

  return (
    <Layout>
      <section className="pt-40 pb-16 bg-secondary/40">
        <div className="container max-w-4xl text-center">
          <span className="gold-divider mb-8">Portfoolio</span>
          <h1 className="font-serif text-5xl md:text-7xl font-light leading-tight mb-8">
            Tööd, mis räägivad <em className="gradient-gold-text not-italic">enda eest</em>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Valitud kollektsioon meie viimastest projektidest — igaüks oma loo, oma karakteri ja oma armastusega tehtud.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-12 border-b border-border sticky top-[72px] bg-background/95 backdrop-blur z-30">
        <div className="container flex flex-wrap justify-center gap-3">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-6 py-2.5 text-xs uppercase tracking-[0.25em] border transition-all duration-300 ${
                active === c
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border hover:border-gold hover:text-gold"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="py-20">
        <div className="container">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, idx) => (
              <div
                key={item.title + idx}
                className={`group relative overflow-hidden bg-secondary cursor-pointer ${
                  idx % 5 === 0 ? "lg:col-span-2 lg:row-span-2" : ""
                }`}
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <span className="text-xs uppercase tracking-[0.3em] text-gold mb-3">{item.cat}</span>
                  <h3 className="font-serif text-3xl text-primary-foreground mb-2">{item.title}</h3>
                  <p className="text-primary-foreground/70 text-sm">{item.client}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-primary text-primary-foreground">
        <div className="container max-w-3xl text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-light mb-6">
            Tahad olla <em className="text-gold not-italic">järgmine</em>?
          </h2>
          <p className="text-primary-foreground/70 mb-10">Räägime teie projektist ja loome midagi unustamatut.</p>
          <Link to="/kontakt" className="btn-gold !bg-gold !border-gold !text-white hover:!bg-transparent hover:!text-gold">
            Alusta projekti <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Portfoolio;
