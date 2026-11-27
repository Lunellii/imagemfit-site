import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { allSculptureItems } from "@/data/sculptures";

const FEATURED_IDS = ["ESC-1012-50x200", "ESC-1006-1-30x100", "QD-07542-98x123"];

export default function SculpturesHighlight() {
  const featured = FEATURED_IDS.map((id) => allSculptureItems.find((item) => item.id === id)).filter(Boolean);
  if (!featured.length) return null;
  const [main, ...side] = featured;

  return (
    <section className="relative overflow-hidden bg-[#0d0d0d] px-6 py-20 md:py-28">
      <div className="absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-gold/5 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="order-2 lg:order-1">
          <Link to="/esculturas" className="group relative block overflow-hidden border border-white/10">
            <img
              src={main.photos[0].full}
              alt={`Escultura ${main.code} em ambiente decorado`}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute bottom-4 left-4 bg-black/80 px-3 py-2 font-mono text-xs font-semibold tracking-wider text-white backdrop-blur-sm">#{main.code}</span>
          </Link>
          {side.length ? (
            <div className="mt-3 grid grid-cols-2 gap-3">
              {side.map((item) => (
                <Link key={item.id} to="/esculturas" className="group relative block overflow-hidden border border-white/10">
                  <img
                    src={item.photos[0].thumb}
                    alt={`${item.category} ${item.code} em ambiente decorado`}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
              ))}
            </div>
          ) : null}
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="order-1 lg:order-2">
          <span className="inline-flex items-center gap-2 bg-gold px-3 py-2 text-xs font-bold uppercase tracking-[0.16em] text-black">
            <Sparkles size={14} /> Novidade
          </span>
          <h2 className="mt-5 font-heading text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Esculturas que completam a <span className="italic text-gold">decoração.</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/70">
            Esculturas de parede em relevo e quadros escultura emoldurados. Veja as simulações em ambiente, com código e medida de cada peça.
          </p>
          <Link
            to="/esculturas"
            className="mt-8 inline-flex items-center justify-center gap-3 border border-gold px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-gold transition-colors hover:bg-gold hover:text-black"
          >
            Ver esculturas <ArrowRight size={15} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
