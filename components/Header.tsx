"use client";

import Link from "next/link";
import { useState } from "react";
import { company } from "@/data/company";

const repairCategories = [
  {
    label: "Apple Service",
    items: ["iPhone", "iPad", "MacBook"],
  },
  { label: "Samsung Service", items: [] },
  { label: "Google Service", items: [] },
  { label: "Övriga tillverkare", items: [] },
  { label: "Mac & PC Service", items: [] },
];

export default function Header() {
  const [repairsOpen, setRepairsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--brand)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
          </svg>
          <span className="text-xl font-bold text-gray-900">TechCare</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm font-medium text-gray-700 hover:text-[var(--brand)]">
            Hem
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setRepairsOpen(true)}
            onMouseLeave={() => setRepairsOpen(false)}
          >
            <button
              type="button"
              className="text-sm font-medium text-gray-700 hover:text-[var(--brand)]"
              aria-expanded={repairsOpen}
            >
              Reparationer
            </button>
            {repairsOpen && (
              <div className="absolute left-0 top-full w-56 rounded-md border border-gray-200 bg-white py-2 shadow-lg">
                {repairCategories.map((category) => (
                  <div key={category.label} className="px-4 py-1.5">
                    <span className="text-sm font-semibold text-gray-900">
                      {category.label}
                    </span>
                    {category.items.length > 0 && (
                      <div className="mt-1 flex flex-col gap-1 pl-2">
                        {category.items.map((item) => (
                          <Link
                            key={item}
                            href="/reparationer/apple-service/iphone"
                            className="text-sm text-gray-600 hover:text-[var(--brand)]"
                          >
                            {item}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <Link href="/#kontakt" className="text-sm font-medium text-gray-700 hover:text-[var(--brand)]">
            Kontakt
          </Link>
        </nav>

        <a
          href={company.phoneHref}
          className="hidden rounded-md bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--brand-dark)] md:inline-block"
        >
          {company.phoneDisplay}
        </a>

        <button
          className="text-gray-700 md:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label="Öppna meny"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="flex flex-col gap-3 border-t border-gray-200 px-4 py-4 md:hidden">
          <Link href="/" className="text-sm font-medium text-gray-700">
            Hem
          </Link>
          <Link href="/#iphone-17-serien" className="text-sm font-medium text-gray-700">
            Reparationer
          </Link>
          <Link href="/#kontakt" className="text-sm font-medium text-gray-700">
            Kontakt
          </Link>
          <a href={company.phoneHref} className="text-sm font-semibold text-[var(--brand)]">
            {company.phoneDisplay}
          </a>
        </div>
      )}
    </header>
  );
}
