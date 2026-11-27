// Esculturas e quadros escultura exibidos em /esculturas.
// As fotos ficam em public/esculturas/full (ampliada) e public/esculturas/thumb (miniatura),
// com o mesmo nome listado em "photos". A primeira foto de cada item e a capa.

const photoUrl = (folder, name) => `${import.meta.env.BASE_URL}esculturas/${folder}/${name}.webp`;

// Cartela "Essência Natural": cores em que as esculturas são produzidas.
// "swatch" é o recorte da foto da amostra real (com textura); "hex" é o tom médio, usado como reserva.
export const SCULPTURE_PALETTE_NAME = "Essência Natural";
export const SCULPTURE_COLORS = [
  { code: "602", name: "Oliva Imperial", hex: "#474336" },
  { code: "552", name: "Terracota Toscana", hex: "#784730" },
  { code: "920", name: "Areia Natural", hex: "#c9c2af" },
  { code: "668", name: "Névoa de Linho", hex: "#bab6ae" },
  { code: "633", name: "Cinza Sereno", hex: "#979b9b" },
  { code: "600", name: "Sálvia Mineral", hex: "#8b8a78" },
  { code: "2149", name: "Verde Orvalho", hex: "#98a888" }
].map((color) => ({ ...color, swatch: `${import.meta.env.BASE_URL}esculturas/cores/${color.code}.webp` }));

export const SCULPTURE_COLOR_SAMPLE_PHOTO = `${import.meta.env.BASE_URL}esculturas/cores/amostra-real.webp`;

export const colorLabel = (color) => `${color.code} ${color.name}`;

const SCULPTURES = [
  { id: "ESC-1000-130x48", code: "ESC-1000", size: "130 x 48 cm", photos: ["esc-1000-130x48"] },
  { id: "ESC-1001-20x110", code: "ESC-1001", size: "20 x 110 cm", photos: ["esc-1001-20x110"] },
  { id: "ESC-1001-20x124", code: "ESC-1001", size: "20 x 124 cm", photos: ["esc-1001-20x124"] },
  { id: "ESC-1002-120x30", code: "ESC-1002", size: "120 x 30 cm", photos: ["esc-1002-120x30"] },
  { id: "ESC-1002-40x100", code: "ESC-1002", size: "40 x 100 cm", photos: ["esc-1002-40x100"] },
  { id: "ESC-1003-20x95", code: "ESC-1003", size: "20 x 95 cm", photos: ["esc-1003-20x95"] },
  { id: "ESC-1004-90x20", code: "ESC-1004", size: "90 x 20 cm", photos: ["esc-1004-90x20"] },
  { id: "ESC-1005-20x90", code: "ESC-1005", size: "20 x 90 cm", photos: ["esc-1005-20x90"] },
  { id: "ESC-1006-30x100", code: "ESC-1006", size: "30 x 100 cm", photos: ["esc-1006-30x100"] },
  { id: "ESC-1006-1-30x100", code: "ESC-1006-1", size: "30 x 100 cm", photos: ["esc-1006-1-30x100"] },
  { id: "ESC-1006-2-30x100", code: "ESC-1006-2", size: "30 x 100 cm", photos: ["esc-1006-2-30x100"] },
  { id: "ESC-1006-3-30x100", code: "ESC-1006-3", size: "30 x 100 cm", photos: ["esc-1006-3-30x100"] },
  { id: "ESC-1007-30x100", code: "ESC-1007", size: "30 x 100 cm", photos: ["esc-1007-30x100"] },
  { id: "ESC-1007-1-30x100", code: "ESC-1007-1", size: "30 x 100 cm", photos: ["esc-1007-1-30x100"] },
  { id: "ESC-1007-2-30x100", code: "ESC-1007-2", size: "30 x 100 cm", photos: ["esc-1007-2-30x100"] },
  { id: "ESC-1008-30x80", code: "ESC-1008", size: "30 x 80 cm", photos: ["esc-1008-30x80-2", "esc-1008-30x80"] },
  { id: "ESC-1008-1-30x80", code: "ESC-1008-1", size: "30 x 80 cm", photos: ["esc-1008-1-30x80"] },
  { id: "ESC-1008-2-30x80", code: "ESC-1008-2", size: "30 x 80 cm", photos: ["esc-1008-2-30x80"] },
  { id: "ESC-1009-40x80", code: "ESC-1009", size: "40 x 80 cm", photos: ["esc-1009-40x80"] },
  { id: "ESC-1010-25x25", code: "ESC-1010", size: "25 x 25 cm", photos: ["esc-1010-25x25"] },
  { id: "ESC-1011-20x20", code: "ESC-1011", size: "20 x 20 cm", photos: ["esc-1011-20x20"] },
  { id: "ESC-1012-50x200", code: "ESC-1012", size: "50 x 200 cm", photos: ["esc-1012-50x200"] },
  { id: "ESC-1013-60x180", code: "ESC-1013", size: "60 x 180 cm", photos: ["esc-1013-60x180"] },
  { id: "ESC-1014-55x160", code: "ESC-1014", size: "55 x 160 cm", photos: ["esc-1014-55x160"] },
  { id: "ESC-1015-50x190", code: "ESC-1015", size: "50 x 190 cm", photos: ["esc-1015-50x190"] },
  { id: "ESC-1015-60x190", code: "ESC-1015", size: "60 x 190 cm", photos: ["esc-1015-60x190"] },
  { id: "ESC-1016-25x90", code: "ESC-1016", size: "25 x 90 cm", finish: "Areia Natural", photos: ["esc-1016-25x90"] },
  { id: "ESC-1016-1-92x25", code: "ESC-1016-1", size: "92 x 25 cm", finish: "Sunderland", photos: ["esc-1016-1-92x25"] },
  { id: "ESC-1017-32x90", code: "ESC-1017", size: "32 x 90 cm", finish: "Areia Natural", photos: ["esc-1017-32x90"] },
  { id: "ESC-1017-1-35x95", code: "ESC-1017-1", size: "35 x 95 cm", finish: "Sunderland", photos: ["esc-1017-1-35x95"] },
  { id: "ESC-1018-38x90", code: "ESC-1018", size: "38 x 90 cm", finish: "Areia Natural", photos: ["esc-1018-38x90"] },
  { id: "ESC-1018-1-40x100", code: "ESC-1018-1", size: "40 x 100 cm", finish: "Sunderland", photos: ["esc-1018-1-40x100"] },
  { id: "ESC-1019-40x85", code: "ESC-1019", size: "40 x 85 cm", finish: "Areia Natural", photos: ["esc-1019-40x85"] },
  { id: "ESC-1019-1-40x85", code: "ESC-1019-1", size: "40 x 85 cm", finish: "Sunderland", photos: ["esc-1019-1-40x85"] }
];

const SCULPTURE_FRAMES = [
  { id: "QD-07481-38x38", code: "QD-07481", size: "38 x 38 cm", photos: ["qd-07481-38x38"] },
  { id: "QD-07527-83x103", code: "QD-07527", size: "83 x 103 cm", set: "Trio", photos: ["qd-07527-83x103"] },
  { id: "QD-07542-98x123", code: "QD-07542", size: "98 x 123 cm", photos: ["qd-07542-98x123"] },
  { id: "QD-07543-83x123", code: "QD-07543", size: "83 x 123 cm", set: "Dupla", photos: ["qd-07543-83x123"] },
  { id: "QD-07544-53x63", code: "QD-07544", size: "53 x 63 cm", set: "Dupla", photos: ["qd-07544-53x63"] },
  { id: "QD-07545-82x82", code: "QD-07545", size: "82 x 82 cm", set: "Dupla", photos: ["qd-07545-82x82"] },
  { id: "QD-07578-68x103", code: "QD-07578", size: "68 x 103 cm", set: "Dupla", photos: ["qd-07578-68x103"] },
  { id: "QD-07585-83x123", code: "QD-07585", size: "83 x 123 cm", set: "Dupla", photos: ["qd-07585-83x123"] },
  { id: "QD-07585-1-83x123", code: "QD-07585-1", size: "83 x 123 cm", set: "Dupla", photos: ["qd-07585-1-83x123"] },
  { id: "QD-07591-68x103", code: "QD-07591", size: "68 x 103 cm", set: "Dupla", photos: ["qd-07591-68x103"] },
  { id: "QD-07591-1-68x103", code: "QD-07591-1", size: "68 x 103 cm", set: "Dupla", photos: ["qd-07591-1-68x103"] },
  { id: "QD-07616-43x43", code: "QD-07616", size: "43 x 43 cm", set: "Dupla", photos: ["qd-07616-43x43"] },
  { id: "QD-07617-53x53", code: "QD-07617", size: "53 x 53 cm", set: "Dupla", photos: ["qd-07617-53x53"] },
  { id: "QD-07618-43x43", code: "QD-07618", size: "43 x 43 cm", set: "Dupla", photos: ["qd-07618-43x43"] },
  { id: "QD-07619-63x103", code: "QD-07619", size: "63 x 103 cm", set: "Dupla", photos: ["qd-07619-63x103"] }
];

const withPhotos = (category, hasColors = false) => (item) => ({
  ...item,
  category,
  hasColors,
  cartId: `escultura:${item.id}`,
  photos: item.photos.map((name) => ({ full: photoUrl("full", name), thumb: photoUrl("thumb", name) }))
});

export const sculptureSections = [
  {
    id: "esculturas",
    title: "Esculturas",
    eyebrow: "Peças de parede",
    hasColors: true,
    description: "Esculturas de parede em relevo que trazem volume e movimento ao ambiente. Ficam bem sozinhas, em dupla ou ao lado de quadros.",
    items: SCULPTURES.map(withPhotos("Esculturas", true))
  },
  {
    id: "quadros-escultura",
    title: "Quadros escultura",
    eyebrow: "Relevo emoldurado",
    description: "Quadros com relevo esculpido, que unem a moldura ao volume da escultura. Simulados avulsos, em dupla ou em trio.",
    items: SCULPTURE_FRAMES.map(withPhotos("Quadros escultura"))
  }
];

export const allSculptureItems = sculptureSections.flatMap((section) => section.items);
