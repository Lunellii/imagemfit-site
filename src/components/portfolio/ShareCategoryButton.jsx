import { Share2 } from "lucide-react";
import { toast } from "@/components/ui/use-toast";
import { commercialClient } from "@/api/commercialClient";

const SITE_ORIGIN = "https://imagemfitquadros.com.br";

const categoryUrl = (path) => {
  const origin = /localhost|127\.0\.0\.1/.test(window.location.hostname) ? window.location.origin : SITE_ORIGIN;
  return `${origin}${path}`;
};

const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};

// Compartilha o link da categoria: no celular abre a folha de compartilhamento;
// no computador abre o WhatsApp com o texto pronto e também copia o link.
export default function ShareCategoryButton({ name, path, className = "", compact = false, label = "Compartilhar categoria" }) {
  const handleShare = async (event) => {
    event.preventDefault();
    event.stopPropagation();
    const url = categoryUrl(path);
    const text = `Veja a categoria ${name} no catálogo da Imagem Fit Quadros:`;
    commercialClient.analytics.track("share_category", { category: name });

    const isTouchDevice = window.matchMedia?.("(pointer: coarse)").matches || navigator.maxTouchPoints > 1;
    if (isTouchDevice && typeof navigator.share === "function") {
      try {
        await navigator.share({ title: `${name} | Imagem Fit Quadros`, text, url });
        return;
      } catch (error) {
        if (error?.name === "AbortError") return;
      }
    }

    const copied = await copyText(url);
    window.open(`https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`, "_blank", "noopener");
    toast({
      title: copied ? "Link da categoria copiado" : "Abrindo o WhatsApp",
      description: copied ? "O WhatsApp abriu com o link pronto. Se preferir, cole o link em outro aplicativo." : "Escolha o contato para enviar o link."
    });
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label={`${label}: ${name}`}
      title={label}
      className={
        className ||
        (compact
          ? "flex h-8 w-8 items-center justify-center border border-white/20 bg-black/60 text-white/80 backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
          : "inline-flex items-center gap-2 border border-gold/45 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold transition-colors hover:border-gold hover:bg-gold/10")
      }
    >
      <Share2 size={compact ? 14 : 14} />
      {compact ? null : label}
    </button>
  );
}
