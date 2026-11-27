import { Check } from "lucide-react";
import { SCULPTURE_COLORS, SCULPTURE_COLOR_SAMPLE_PHOTO, SCULPTURE_PALETTE_NAME } from "@/data/sculptures";

const swatchStyle = (color) => ({
  backgroundColor: color.hex,
  backgroundImage: `url("${color.swatch}")`,
  backgroundSize: "cover",
  backgroundPosition: "center"
});

export function SculpturePalette() {
  return (
    <div className="mb-10 border border-white/10 bg-[#161616] p-5 sm:p-6">
      <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-gold">Cartela de cores</span>
          <h3 className="mt-1 font-heading text-2xl font-semibold text-white">{SCULPTURE_PALETTE_NAME}</h3>
        </div>
        <p className="text-xs text-white/45">As esculturas são feitas em qualquer uma destas cores.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_220px] lg:grid-cols-[minmax(0,1fr)_260px]">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4">
          {SCULPTURE_COLORS.map((color) => (
            <li key={color.code}>
              <div className="h-16 w-full border border-white/10" style={swatchStyle(color)} role="img" aria-label={`Cor ${color.name}`} />
              <p className="mt-2 font-mono text-[11px] text-gold">{color.code}</p>
              <p className="text-xs leading-snug text-white/75">{color.name}</p>
            </li>
          ))}
        </ul>
        <figure>
          <img
            src={SCULPTURE_COLOR_SAMPLE_PHOTO}
            alt="Foto da amostra real com as sete cores e a textura do acabamento"
            loading="lazy"
            decoding="async"
            draggable={false}
            className="aspect-square w-full border border-white/10 object-cover"
          />
          <figcaption className="mt-2 text-[11px] text-white/45">Amostra real do acabamento, com a textura das peças.</figcaption>
        </figure>
      </div>
      <p className="mt-5 text-[11px] italic text-white/35">Amostras fotografadas do acabamento real. O tom pode variar um pouco conforme a tela.</p>
    </div>
  );
}

export function SculptureColorPicker({ value, onChange }) {
  const current = SCULPTURE_COLORS.find((color) => color.code === value);

  return (
    <div className="border-b border-white/10 py-5">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">Cor</h3>
        <p className="truncate text-xs text-white/75">{current ? `${current.code} · ${current.name}` : "Escolha uma cor (opcional)"}</p>
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {SCULPTURE_COLORS.map((color) => {
          const active = color.code === value;
          return (
            <button
              key={color.code}
              type="button"
              onClick={() => onChange(active ? "" : color.code)}
              aria-pressed={active}
              aria-label={`${color.code} ${color.name}`}
              title={`${color.code} ${color.name}`}
              className={`relative aspect-square border-2 transition-colors ${active ? "border-gold" : "border-white/15 hover:border-white/50"}`}
              style={swatchStyle(color)}
            >
              {active ? (
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold text-black">
                    <Check size={12} strokeWidth={3} />
                  </span>
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
