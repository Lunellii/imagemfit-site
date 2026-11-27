import { Link } from "react-router-dom";
import { ImageIcon } from "lucide-react";
import ShareCategoryButton from "@/components/portfolio/ShareCategoryButton";

// Miniatura de categoria: foto, nome e botão de compartilhar. "size" muda só a proporção da foto.
export default function CategoryTile({ category, size = "md" }) {
  const ratio = size === "lg" ? "aspect-[4/3]" : "aspect-square";

  return (
    <div className="group relative">
      <Link to={category.link} className="block">
        <div className={`relative overflow-hidden border border-white/10 bg-[#0c0c0c] transition-colors group-hover:border-gold/60 ${ratio}`}>
          {category.cover ? (
            <img
              src={category.cover}
              alt=""
              loading="lazy"
              decoding="async"
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(199,161,90,0.18),_rgba(0,0,0,0.95)_65%)]">
              <ImageIcon className="h-7 w-7 text-gold/40" />
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
          {category.isNew ? (
            <span className="absolute left-2 top-2 bg-gold px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-black">Novo</span>
          ) : null}
        </div>
        <p className="mt-2 font-heading text-[15px] leading-tight text-white transition-colors group-hover:text-gold sm:text-base">{category.name}</p>
      </Link>
      <div className="absolute right-1.5 top-1.5 opacity-90 sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100 sm:focus-within:opacity-100">
        <ShareCategoryButton compact name={category.name} path={category.link} />
      </div>
    </div>
  );
}
