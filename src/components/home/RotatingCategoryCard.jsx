import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ImageIcon } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import ShareCategoryButton from "@/components/portfolio/ShareCategoryButton";

const ROTATION_MS = 30000;

export default function RotatingCategoryCard({ category, linkTo, coverImages = [], className = "", imageHeight = "h-36 sm:h-44 md:h-52", shareable = true }) {
  const availableImages = useMemo(
    () => coverImages.filter((image) => typeof image?.image_url === "string" && image.image_url.length > 0),
    [coverImages]
  );
  const coverEnabled = category?.cover_enabled ?? true;
  const canShowCover = coverEnabled && availableImages.length > 0;
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    setImageIndex(0);
  }, [category?.id, availableImages.length]);

  useEffect(() => {
    if (!canShowCover || availableImages.length < 2) return undefined;

    const timer = window.setInterval(() => {
      setImageIndex((current) => (current + 1) % availableImages.length);
    }, ROTATION_MS);

    return () => window.clearInterval(timer);
  }, [canShowCover, availableImages.length]);

  const activeImage = canShowCover ? availableImages[imageIndex] : null;

  return (
    <div className="relative h-full">
    <Link to={linkTo} className={`group block border border-border bg-card h-full hover:border-gold/50 transition-colors ${className}`}>
      <div className={`relative overflow-hidden border-b border-border ${imageHeight}`}>
        {activeImage ? (
          <>
            <AnimatePresence mode="wait">
              <motion.div
                key={`${category.id}-${activeImage.id || imageIndex}`}
                className="absolute inset-0"
                initial={{ opacity: 0.2, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <img
                  src={activeImage.image_url}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  onContextMenu={(event) => event.preventDefault()}
                  className="absolute inset-0 w-full h-full object-cover scale-110 blur-[2px] opacity-45"
                />
                <img
                  src={activeImage.image_url}
                  alt={`${category.name} - capa`}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  onContextMenu={(event) => event.preventDefault()}
                  className="absolute inset-0 w-full h-full object-contain p-2 sm:p-3"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />
          </>
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(199,161,90,0.18),_rgba(0,0,0,0.95)_60%)] flex flex-col items-center justify-center">
            <ImageIcon className="w-8 h-8 text-gold/45 mb-2" />
            <span className="font-heading text-white/70 text-4xl">{String(category?.name || "?").charAt(0)}</span>
          </div>
        )}
      </div>

      <div className="p-3 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="hidden sm:block text-[11px] uppercase tracking-[0.3em] text-gold/70 mb-2">Categoria</p>
            <h3 className="font-heading text-base sm:text-xl text-white leading-tight">{category.name}</h3>
            {category.description ? <p className="hidden sm:block text-white/55 text-xs mt-2 leading-relaxed">{category.description}</p> : null}
          </div>
          <div className="w-8 h-8 sm:w-9 sm:h-9 border border-gold/40 flex items-center justify-center opacity-60 group-hover:opacity-100 group-hover:bg-gold group-hover:text-black transition-all">
            <ArrowRight size={14} />
          </div>
        </div>
        <div className="mt-3 sm:mt-5 h-px bg-gradient-to-r from-gold/60 to-transparent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
      </div>
    </Link>
      {shareable ? (
        <div className="absolute right-2 top-2 z-10">
          <ShareCategoryButton compact name={category.name} path={linkTo} />
        </div>
      ) : null}
    </div>
  );
}
