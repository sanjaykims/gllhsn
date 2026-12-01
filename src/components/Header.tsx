"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems } from "@/data/nav";
import { site } from "@/data/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-3.5">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group flex items-baseline gap-3"
        >
          <span className="font-myeongjo text-xl font-bold text-ink transition-colors group-hover:text-wine">
            {site.choirName}
          </span>
          <span className="text-xs text-ink-2">{site.churchName}</span>
        </Link>

        <nav aria-label="주요 메뉴" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`whitespace-nowrap border-b py-1 text-[15px] transition-colors ${
                      active
                        ? "border-wine font-semibold text-wine"
                        : "border-transparent text-ink hover:border-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
          aria-controls="tablet-menu"
          onClick={() => setOpen((v) => !v)}
          className="hidden h-10 items-center gap-2 border border-ink px-3 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-paper sm:flex lg:hidden"
        >
          {open ? "닫기" : "메뉴"}
        </button>
      </div>

      {open && (
        <nav
          id="tablet-menu"
          aria-label="주요 메뉴"
          className="border-t border-rule bg-paper lg:hidden"
        >
          <ul className="mx-auto grid max-w-6xl grid-cols-2 px-5 py-2">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href} className="border-b border-rule last:border-0 [&:nth-last-child(2)]:border-0">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block py-3 text-[15px] ${
                      active ? "font-semibold text-wine" : "text-ink hover:text-wine"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
