import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check, ListPlus } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { toast } from "@/components/ui/use-toast";
import { allSculptureItems, sculptureSections } from "@/data/sculptures";
import { SculpturePalette } from "@/components/sculptures/SculptureColors";
import ShareCategoryButton from "@/components/portfolio/ShareCategoryButton";
import SculptureQuickView, { sculptureCartItem, sculptureTag } from "@/components/sculptures/SculptureQuickView";

const PAGE_TITLE = "Esculturas de parede | Imagem Fit Quadros";

function SculptureCard({ item, index, onOpen }) {
  const { addItem, isInCart } = useCart();
  const selected = isInCart(item.cartId);
  const tag = sculptureTag(item);

  const addToSelection = (event) => {
    event.stopPropagation();
    if (selected) return;
    addItem(sculptureCartItem(item));
    toast({ title: `#${item.code} adicionado à sua seleção` });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: (index % 4) * 0.05 }}
      className="group flex flex-col border border-white/10 bg-[#161616] transition-colors hover:border-gold/40"
    >
      <button type="button" onClick={() => onOpen(item)} className="relative block overflow-hidden text-left" aria-label={`Ver ${item.code} ampliado`}>
        <img
          src={item.photos[0].thumb}
          alt={`${item.category} ${item.code} em ambiente decorado`}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        {tag ? (
          <span className="absolute left-2 top-2 bg-black/70 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/85 backdrop-blur-sm">{tag}</span>
        ) : null}
        {item.photos.length > 1 ? (
          <span className="absolute right-2 top-2 bg-black/70 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-gold backdrop-blur-sm">
            {item.photos.length} fotos
          </span>
        ) : null}
      </button>
      <div className="flex flex-1 flex-col gap-3 p-3 sm:p-4">
        <button type="button" onClick={() => onOpen(item)} className="text-left">
          <p className="font-mono text-sm font-semibold tracking-wider text-gold">#{item.code}</p>
          <p className="mt-1 text-xs text-white/55">{item.size}</p>
        </button>
        <button
          type="button"
          onClick={addToSelection}
          disabled={selected}
          className={`mt-auto flex h-9 items-center justify-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.12em] transition-colors sm:text-[10px] ${
            selected ? "border border-gold/50 bg-gold/10 text-gold" : "border border-gold/40 text-gold hover:bg-gold hover:text-black"
          }`}
        >
          {selected ? <Check size={13} /> : <ListPlus size={13} />}
          {selected ? "Na seleção" : "Selecionar"}
        </button>
      </div>
    </motion.article>
  );
}

export default function Esculturas() {
  const [openIndex, setOpenIndex] = useState(-1);
  const openItem = openIndex >= 0 ? allSculptureItems[openIndex] : null;

  useEffect(() => {
    const previousTitle = document.title;
    document.title = PAGE_TITLE;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const openById = useCallback((item) => setOpenIndex(allSculptureItems.findIndex((entry) => entry.id === item.id)), []);
  const close = useCallback(() => setOpenIndex(-1), []);
  const prev = useCallback(() => setOpenIndex((index) => (index > 0 ? index - 1 : allSculptureItems.length - 1)), []);
  const next = useCallback(() => setOpenIndex((index) => (index < allSculptureItems.length - 1 ? index + 1 : 0)), []);

  return (
    <div className="min-h-screen bg-[#111] pb-24 pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.header initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="mb-12 max-w-3xl">
          <span className="mb-3 inline-block bg-gold px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-black">Novidade</span>
          <h1 className="font-heading text-4xl font-semibold text-white md:text-6xl">
            Esculturas que dão <span className="italic text-gold">volume</span> à parede.
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-white/60 md:text-base">
            Peças em relevo e quadros escultura para salas, quartos e halls. Abra uma peça para ver a simulação ampliada, adicione à sua seleção e envie os
            códigos pelo WhatsApp.
          </p>
          <nav className="mt-7 flex flex-wrap gap-3" aria-label="Seções da página">
            {sculptureSections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="inline-flex items-center gap-2 border border-white/20 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75 transition-colors hover:border-gold hover:text-gold"
              >
                {section.title} <span className="text-gold">{section.items.length}</span>
              </a>
            ))}
            <ShareCategoryButton name="Esculturas" path="/esculturas" label="Compartilhar" />
          </nav>
          <p className="mt-5 text-xs italic text-white/40">Imagens ilustrativas: simulações das peças em ambientes decorados.</p>
        </motion.header>

        {sculptureSections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-28 border-t border-white/10 pt-10 [&+section]:mt-20">
            <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between md:gap-10">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-gold">{section.eyebrow}</span>
                <h2 className="mt-2 font-heading text-3xl font-semibold text-white md:text-4xl">{section.title}</h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-white/50 md:text-right">{section.description}</p>
            </div>
            {section.hasColors ? <SculpturePalette /> : null}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
              {section.items.map((item, index) => (
                <SculptureCard key={item.id} item={item} index={index} onOpen={openById} />
              ))}
            </div>
          </section>
        ))}

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border border-gold/25 bg-gold/5 p-6 sm:p-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-heading text-2xl font-semibold text-white">Precisa de outra medida ou combinação?</h2>
            <p className="mt-2 text-sm text-white/55">Fale com a gente e montamos a composição para o seu ambiente.</p>
          </div>
          <Link
            to="/contato"
            className="inline-flex shrink-0 items-center gap-3 border border-gold px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-gold transition-colors hover:bg-gold hover:text-black"
          >
            Falar com a Imagem Fit <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      <SculptureQuickView item={openItem} onClose={close} onPrev={prev} onNext={next} />
    </div>
  );
}
