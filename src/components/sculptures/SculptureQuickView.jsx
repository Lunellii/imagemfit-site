import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, ListPlus, Ruler, X } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { toast } from "@/components/ui/use-toast";
import { commercialClient } from "@/api/commercialClient";
import ShareArtworkButton from "@/components/portfolio/ShareArtworkButton";
import { SculptureColorPicker } from "@/components/sculptures/SculptureColors";
import { SCULPTURE_COLORS, colorLabel } from "@/data/sculptures";

const findColor = (code) => SCULPTURE_COLORS.find((color) => color.code === code);

// A cor escolhida vai no "title", que aparece na mensagem do WhatsApp ao lado do código.
const cartTitle = (item, colorCode) => {
  const color = findColor(colorCode);
  if (color) return `Cor ${colorLabel(color)}`;
  return item.set || item.code;
};

export const sculptureCartItem = (item, colorCode = "") => ({
  id: item.cartId,
  code: item.code,
  title: cartTitle(item, colorCode),
  color_code: findColor(colorCode)?.code || "",
  image_url: item.photos[0].full,
  category: item.category,
  size: item.size
});

export const sculptureTag = (item) => item.finish || item.set || "";

export default function SculptureQuickView({ item, onClose, onPrev, onNext }) {
  const { cart, addItem, updateItem, isInCart } = useCart();
  const [photoIndex, setPhotoIndex] = useState(0);
  const [colorCode, setColorCode] = useState("");
  const selected = item ? isInCart(item.cartId) : false;
  const savedColor = item ? cart.find((entry) => entry.id === item.cartId)?.color_code || "" : "";
  const colorChanged = selected && savedColor !== colorCode;

  useEffect(() => {
    if (!item) return;
    // Peça já na seleção: mostra a cor salva. Senão, sugere a cor da simulação, se estiver na cartela.
    const simulated = SCULPTURE_COLORS.find((color) => color.name === item.finish)?.code || "";
    setColorCode(isInCart(item.cartId) ? savedColor : item.hasColors ? simulated : "");
  }, [item]);

  useEffect(() => {
    setPhotoIndex(0);
    if (!item) return;
    commercialClient.analytics.track("product_view", { product_code: item.code, category: item.category });
  }, [item]);

  useEffect(() => {
    if (!item) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onPrev?.();
      if (event.key === "ArrowRight") onNext?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item, onClose, onPrev, onNext]);

  const addToSelection = () => {
    if (!item) return;
    if (selected) {
      if (!colorChanged) return;
      const { title, color_code } = sculptureCartItem(item, colorCode);
      updateItem(item.cartId, { title, color_code });
      toast({ title: `Cor de #${item.code} atualizada` });
      return;
    }
    addItem(sculptureCartItem(item, colorCode));
    toast({ title: `#${item.code} adicionado à sua seleção` });
  };

  const photo = item?.photos[photoIndex] || item?.photos[0];
  const photoColor = item?.hasColors ? SCULPTURE_COLORS.find((color) => color.name === item.finish) : null;
  const tag = photoColor ? `Foto na cor ${colorLabel(photoColor)}` : item ? sculptureTag(item) : "";
  const navButton =
    "absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/15 bg-black/60 text-white/70 backdrop-blur-sm transition-colors hover:border-gold hover:text-gold";

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] overflow-y-auto bg-black/96 p-3 backdrop-blur-xl sm:p-6"
          onClick={onClose}
        >
          <div className="flex min-h-full items-center justify-center">
            <motion.article
              role="dialog"
              aria-modal="true"
              aria-label={`Detalhes de ${item.code}`}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.28 }}
              className="grid w-full max-w-6xl overflow-hidden border border-white/10 bg-[#151515] shadow-2xl lg:grid-cols-[minmax(0,1fr)_340px]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative bg-[#090909] lg:min-h-[480px]">
                <img
                  key={photo.full}
                  src={photo.full}
                  alt={`${item.category} ${item.code} em ambiente decorado`}
                  draggable={false}
                  className="aspect-[3/2] w-full object-cover lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
                />
                {onPrev ? (
                  <button type="button" onClick={onPrev} className={`${navButton} left-3`} aria-label="Peça anterior">
                    <ChevronLeft size={20} />
                  </button>
                ) : null}
                {onNext ? (
                  <button type="button" onClick={onNext} className={`${navButton} right-3`} aria-label="Próxima peça">
                    <ChevronRight size={20} />
                  </button>
                ) : null}
                {item.photos.length > 1 ? (
                  <div className="absolute bottom-3 left-3 flex gap-2">
                    {item.photos.map((p, index) => (
                      <button
                        key={p.thumb}
                        type="button"
                        onClick={() => setPhotoIndex(index)}
                        aria-label={`Ver foto ${index + 1}`}
                        aria-pressed={index === photoIndex}
                        className={`h-12 w-[72px] overflow-hidden border-2 transition-colors ${index === photoIndex ? "border-gold" : "border-white/20 hover:border-white/50"}`}
                      >
                        <img src={p.thumb} alt="" className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="relative flex flex-col p-5 sm:p-7">
                <button
                  type="button"
                  onClick={onClose}
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center border border-white/15 text-white/55 transition-colors hover:border-gold hover:text-gold"
                  aria-label="Fechar detalhes"
                >
                  <X size={19} />
                </button>

                <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-gold">{item.category}</span>
                <h2 className="mt-4 pr-12 whitespace-nowrap font-mono text-2xl font-semibold tracking-wider text-white sm:text-3xl">#{item.code}</h2>
                {tag ? <p className="mt-2 text-sm text-white/60">{tag}</p> : null}

                <div className="mt-6 flex items-center gap-3 border-y border-white/10 py-5">
                  <Ruler size={18} className="shrink-0 text-gold" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">Medida</p>
                    <p className="mt-1 font-mono text-lg text-white">{item.size}</p>
                  </div>
                </div>

                {item.hasColors ? <SculptureColorPicker value={colorCode} onChange={setColorCode} /> : null}

                <p className="mt-5 text-xs italic leading-relaxed text-white/45">
                  Imagem ilustrativa: simulação da peça em ambiente decorado. Consulte outras medidas e cores pelo WhatsApp.
                </p>

                <div className="mt-auto grid grid-cols-2 gap-2 pt-6">
                  <button
                    type="button"
                    onClick={addToSelection}
                    disabled={selected && !colorChanged}
                    className={`flex min-h-11 items-center justify-center gap-2 px-2 text-[10px] font-bold uppercase tracking-[0.1em] transition-colors ${
                      selected && !colorChanged ? "border border-gold/50 bg-gold/10 text-gold" : "bg-gold text-black hover:bg-[#c9a85d]"
                    }`}
                  >
                    {selected && !colorChanged ? <Check size={15} /> : <ListPlus size={15} />}
                    {selected && !colorChanged ? "Na seleção" : selected ? "Atualizar cor" : "Selecionar"}
                  </button>
                  <ShareArtworkButton
                    image={{ image_url: photo.full, code: item.code }}
                    className="flex min-h-11 items-center justify-center gap-2 border border-gold/45 px-2 text-[10px] font-bold uppercase tracking-[0.1em] text-gold transition-colors hover:border-gold hover:bg-gold/10 disabled:opacity-50"
                  />
                </div>
              </div>
            </motion.article>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
