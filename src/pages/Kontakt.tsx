import { FormEvent, useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, Instagram } from "lucide-react";
import { z } from "zod";
import { Layout } from "@/components/Layout";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().trim().min(2, "Nimi on liiga lühike").max(100),
  email: z.string().trim().email("Vigane e-posti aadress").max(255),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  service: z.string().min(1, "Vali teenus"),
  message: z.string().trim().min(10, "Sõnum on liiga lühike").max(1500),
});

const services = [
  "Veebileht",
  "Veebidisain",
  "Logo / Bränding",
  "Pulmakutsed",
  "Sünnipäeva- või muu kutse",
  "Hinnapäring (mitu teenust)",
  "Muu",
];

const Kontakt = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.issues.forEach((i) => (errs[i.path[0] as string] = i.message));
      setErrors(errs);
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      const response = await fetch("https://formspree.io/f/mzdoeqar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          service: form.service,
          message: form.message,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Aitäh! Vastame teile 24 tunni jooksul.");
        setForm({ name: "", email: "", phone: "", service: "", message: "" });
      } else {
        toast.error(data.error || "Something went wrong. Please try again.");
      }
    } catch (error) {
      toast.error("Saatmine ebaõnnestus. Palun proovi uuesti.");
    } finally {
      setLoading(false);
    }
  };

  const update = (k: string, v: string) => setForm({ ...form, [k]: v });

  const inputCls =
    "w-full bg-transparent border-0 border-b border-border focus:border-gold focus:outline-none py-3 px-0 text-foreground placeholder:text-muted-foreground/60 transition-colors";

  return (
    <Layout>
      <section className="pt-40 pb-16">
        <div className="container max-w-4xl text-center">
          <span className="gold-divider mb-8">Võta ühendust</span>
          <h1 className="font-serif text-5xl md:text-7xl font-light leading-tight mb-8">
            Räägime teie <em className="gradient-gold-text not-italic">visioonist</em>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Iga suurepärane projekt algab vestlusest. Saatke meile sõnum ja vastame
            personaalse pakkumisega 24 tunni jooksul.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container grid lg:grid-cols-5 gap-16">
          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-8">
            <div>
              <label className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2 block">
                Nimi *
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                className={inputCls}
                placeholder="Teie nimi"
              />
              {errors.name && <p className="text-destructive text-xs mt-2">{errors.name}</p>}
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2 block">
                  E-post *
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  className={inputCls}
                  placeholder="teie@email.ee"
                />
                {errors.email && <p className="text-destructive text-xs mt-2">{errors.email}</p>}
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2 block">
                  Telefon
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  className={inputCls}
                  placeholder="+372 ..."
                />
              </div>
            </div>

            <div>
              <label className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2 block">
                Teenuse tüüp *
              </label>
              <select
                value={form.service}
                onChange={(e) => update("service", e.target.value)}
                className={inputCls + " cursor-pointer"}
              >
                <option value="">Vali teenus</option>
                {services.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              {errors.service && <p className="text-destructive text-xs mt-2">{errors.service}</p>}
            </div>

            <div>
              <label className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2 block">
                Sõnum / Hinnapäring *
              </label>
              <textarea
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
                rows={5}
                className={inputCls + " resize-none"}
                placeholder="Räägi oma projektist — tähtaeg, eelarve, soovid..."
              />
              {errors.message && <p className="text-destructive text-xs mt-2">{errors.message}</p>}
            </div>

            <button type="submit" disabled={loading} className="btn-gold disabled:opacity-50">
              {loading ? "Saadan..." : "Saada päring"} <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Info */}
          <aside className="lg:col-span-2 space-y-10">
            <div className="bg-primary text-primary-foreground p-10">
              <h3 className="font-serif text-2xl mb-6">Kontaktinfo</h3>
              <ul className="space-y-5 text-sm">
                <li className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-primary-foreground/60 text-xs uppercase tracking-wider mb-1">E-post</div>
                    tere@raheli.ee
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-primary-foreground/60 text-xs uppercase tracking-wider mb-1">Telefon</div>
                    +372 5555 5555
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-primary-foreground/60 text-xs uppercase tracking-wider mb-1">Asukoht</div>
                    Tallinn, Eesti
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-primary-foreground/60 text-xs uppercase tracking-wider mb-1">Vastame</div>
                    24 tunni jooksul
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Instagram className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-primary-foreground/60 text-xs uppercase tracking-wider mb-1">Instagram</div>
                    @raheli.studio
                  </div>
                </li>
              </ul>
            </div>

            <div className="border border-gold/40 p-10 bg-secondary/40">
              <span className="gold-divider mb-4">Hinnapäring</span>
              <h4 className="font-serif text-2xl mt-4 mb-3">Tasuta esmane konsultatsioon</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Iga päring saab personaalse vastuse. Pakkumised on detailsed ja läbipaistvad —
                ilma üllatusteta.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </Layout>
  );
};

export default Kontakt;
