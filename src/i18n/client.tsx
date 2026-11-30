"use client";

import { createContext, use } from "react";
import type { Lang } from "./config";
import { getDict, type Dict } from "./index";

const LangContext = createContext<Lang>("tr");

/** Sayfa dilini istemci bileşenlerine iletir. */
export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <LangContext value={lang}>{children}</LangContext>;
}

export function useLang(): Lang {
  return use(LangContext);
}

export function useDict(): Dict {
  return getDict(use(LangContext));
}
