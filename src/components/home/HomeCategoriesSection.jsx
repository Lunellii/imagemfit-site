import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import CategoryTile from "@/components/home/categories/CategoryTile";
import { useHomeCategories } from "@/components/home/categories/useHomeCategories";

// Categorias da Home: abas por grupo (Todas, Abstratos, Natureza...) e as fotos do grupo escolhido.
export default function HomeCategoriesSection() {
  const { groups, categories } = useHomeCategories();
  const [active, setActive] = useState("todas");
  const tabs = [{ id: "todas", title: "Todas", items: categories }, ...groups.map((group) => ({ id: group.id, title: group.title, items: group.items }))];
  const current = tabs.find((tab) => tab.id === active) || tabs[0];

  return (
    <section className="bg-[#111] px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-5 border-b border-white/10 pb-6 md:flex-row md:items-end">
          <div>
            <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.4em] text-gold">Categorias</span>
            <h2 className="font-heading text-4xl font-semibold leading-tight text-white md:text-5xl">
              Encontre a <span className="italic text-gold">categoria</span>
            </h2>
          </div>
          <Link to="/portfolio" className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-gold transition-all hover:gap-4">
            Ver catálogo completo <ArrowRight size={13} />
          </Link>
        </div>

        <div className="-mx-4 mb-8 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="group" aria-label="Filtrar categorias por grupo">
          <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActive(tab.id)}
                aria-pressed={tab.id === current.id}
                className={`h-11 whitespace-nowrap border px-5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                  tab.id === current.id ? "border-gold bg-gold text-black" : "border-white/20 text-white/70 hover:border-gold hover:text-gold"
                }`}
              >
                {tab.title} <span className={tab.id === current.id ? "text-black/60" : "text-gold"}>{tab.items.length}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {current.items.map((item) => (
            <CategoryTile key={item.id} category={item} size="lg" />
          ))}
        </div>
      </div>
    </section>
  );
}
