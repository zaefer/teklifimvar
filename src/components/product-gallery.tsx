"use client";

import { useState } from "react";
import type { ProductImage } from "@/lib/products";

/** Ürün görselleri: büyük görsel ve altında küçük resimler (tıklayınca değişir). */
export function ProductGallery({ images, name }: { images: ProductImage[]; name: string }) {
  const [i, setI] = useState(0);
  const main = images[i];
  return (
    <div>
      <div className="flex aspect-[16/10] items-center sm:aspect-[4/3] justify-center overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-sm lg:aspect-square">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={main.src} alt={main.alt} width={main.w} height={main.h} className="max-h-full max-w-full rounded-2xl object-contain" />
      </div>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-5 gap-2" role="group" aria-label={`${name} görselleri`}>
          {images.map((im, n) => (
            <button
              key={im.src}
              type="button"
              onClick={() => setI(n)}
              aria-label={`Görsel ${n + 1}: ${im.alt}`}
              aria-pressed={n === i}
              className={`flex aspect-square items-center justify-center overflow-hidden rounded-xl border bg-white p-1 transition ${
                n === i ? "border-brand-500 ring-2 ring-brand-500/40" : "border-slate-200 hover:border-slate-400"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={im.src} alt="" width={im.w} height={im.h} loading="lazy" className="max-h-full max-w-full rounded-lg object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
