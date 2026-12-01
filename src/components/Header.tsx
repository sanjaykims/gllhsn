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
    <header className="sticky top-0 z-50 border-b border-line/70 bg-canvas/95 backdrop-blur-sm supports-[backdrop-filter]:bg-canvas/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group -my-2 flex items-baseline gap-2.5 py-2"
        >
          <span className="text-lg font-semibold tracking-[-0.02em] text-ink transition-colors group-hover:text-stole">
            {site.choirName}
          </span>
          <span className="text-[13px] text-ink-2">{site.churchName}</span>
        </Link>

        <nav aria-label="주요 메뉴" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`block whitespace-nowrap px-3.5 py-2.5 text-[15px] transition-colors ${
                      active
                        ? "font-semibold text-stole underline decoration-stole decoration-2 underline-offset-[6px]"
                        : "text-ink-2 hover:text-ink"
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
          className="hidden h-10 items-center rounded-md border border-line px-4 text-sm font-medium text-ink transition-colors hover:border-ink sm:flex lg:hidden"
        >
          {open ? "닫기" : "메뉴"}
        </button>
      </div>

      {open && (
        <nav
          id="tablet-menu"
          aria-label="주요 메뉴"
          className="border-t border-line bg-canvas lg:hidden"
        >
          <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-8 px-5 py-3">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block py-3 text-base ${
                      active ? "font-semibold text-stole" : "text-ink hover:text-stole"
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
