"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/admin", label: "Özet", exact: true },
  { href: "/admin/talepler", label: "Talepler" },
  { href: "/admin/firmalar", label: "Firmalar" },
];

export function AdminNav({ newCount }: { newCount: number }) {
  const pathname = usePathname();
  return (
    <nav className="flex items-center gap-1">
      {items.map((i) => {
        const active = i.exact ? pathname === i.href : pathname.startsWith(i.href);
        return (
          <Link
            key={i.href}
            href={i.href}
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-semibold ${active ? "bg-white/10 text-white" : "text-slate-300 hover:text-white"}`}
          >
            {i.label}
            {i.href === "/admin/talepler" && newCount > 0 && (
              <span className="rounded-full bg-amber-400 px-1.5 text-xs leading-5 font-bold text-slate-950">{newCount}</span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
