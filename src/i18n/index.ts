import type { Lang } from "./config";
import { tr, type Dict } from "./dict-tr";
import { en } from "./dict-en";

export type { Dict };
export * from "./config";

const DICTS: Record<Lang, Dict> = { tr, en };

export function getDict(lang: Lang): Dict {
  return DICTS[lang];
}
