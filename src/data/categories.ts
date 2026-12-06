/** Kategori produk, dipakai di tab Galeri Produksi dan form upload admin. */
export const CATEGORIES = [
    "PDH",
    "Kaos Polos",
    "Jersey",
    "Training",
    "Kolor",
    "Rompi",
    "Jaket",
] as const;

export type Category = (typeof CATEGORIES)[number];

/** True if `value` is one of the known product categories. */
export function isCategory(value: unknown): value is Category {
    return CATEGORIES.includes(value as Category);
}
