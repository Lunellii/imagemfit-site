import { useEffect, useState } from "react";
import { localClient } from "@/api/localClient";
import { withDisplayCategory } from "@/utils/categoryText";
import { allSculptureItems } from "@/data/sculptures";

export const normalizeKey = (value) =>
  String(value || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

const ARTISTA_KEYS = new Set(["pinturasmanuais", "pinturamanual", "tridimensional", "tridmensional"]);

// Grupos pensados para quem procura rápido na loja: estilo, natureza, ambiente, tema e peças especiais.
export const CATEGORY_GROUPS = [
  {
    id: "abstratos",
    title: "Abstratos",
    keys: ["abstratoarquitetonico", "abstratofluidoemarmore", "abstratogeometrico", "abstratoestilopintura", "abstratominimalista", "estilo3d"]
  },
  { id: "natureza", title: "Natureza e paisagens", keys: ["natureza", "arvores", "floresefolhas", "marepraia", "animais", "pontes", "urbano"] },
  { id: "ambientes", title: "Por ambiente", keys: ["cozinha", "infantil", "saladejogos"] },
  { id: "temas", title: "Temas e frases", keys: ["frases", "espiritualidade", "vida", "diversos"] },
  { id: "especiais", title: "Peças especiais", keys: ["esculturas", "espelhos", "pinturasmanuais", "tridimensional"] }
];

const groupIdFor = (key) => CATEGORY_GROUPS.find((group) => group.keys.includes(key))?.id || "temas";

const sculptureEntry = () => ({
  id: "esculturas",
  key: "esculturas",
  name: "Esculturas",
  description: "Esculturas de parede em relevo e quadros escultura.",
  link: "/esculturas",
  cover: allSculptureItems[0]?.photos[0]?.thumb || "",
  isNew: true
});

export function useHomeCategories() {
  const [state, setState] = useState({ loading: true, categories: [] });

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const raw = await localClient.entities.Category.list("order", 100);
        const list = raw.map(withDisplayCategory).filter((category) => category?.name);
        const grouped = await localClient.entities.PortfolioImage.groupedByCategory(
          "-created_date",
          1,
          list.map((category) => category.id)
        );
        const categories = list.map((category) => {
          const key = normalizeKey(category.name);
          return {
            id: category.id,
            key,
            name: category.name,
            description: category.description || "",
            link: ARTISTA_KEYS.has(key) ? "/artista" : `/portfolio/categoria/${category.id}`,
            cover: grouped?.[category.id]?.[0]?.image_url || ""
          };
        });
        categories.push(sculptureEntry());
        categories.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
        if (mounted) setState({ loading: false, categories });
      } catch {
        if (mounted) setState({ loading: false, categories: [sculptureEntry()] });
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, []);

  const groups = CATEGORY_GROUPS.map((group) => ({
    ...group,
    items: state.categories
      .filter((category) => groupIdFor(category.key) === group.id)
      .sort((a, b) => group.keys.indexOf(a.key) - group.keys.indexOf(b.key))
  })).filter((group) => group.items.length);

  return { ...state, groups };
}
