import catalogJson from "@/data/catalog.json";
import type { CatalogItem } from "./types";

export const catalog = catalogJson as CatalogItem[];
export const catalogById = new Map(catalog.map((c) => [c.id, c]));
