"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { useLanguage } from "@/contexts/language-context";

interface NavbarProps {
  user: { id: string; name: string; role: string } | null;
  cartCount: number;
}

export function Navbar({ user, cartCount }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const pathname = usePathname();
  const router = useRouter();
  const { dict } = useLanguage();
  const n = dict.nav;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/products?search=${encodeURIComponent(search.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="text-xl font-bold text-orange-500 shrink-0">
            Nexis
          </Link>

          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={n.searchPlaceholder}
              className="w-full rounded-l-lg border border-r-0 border-gray-300 px-4 py-2 text-sm focus:outline-none focus:border-orange-500"
            />
            <button
              type="submit"
              className="rounded-r-lg bg-orange-500 px-4 text-white text-sm hover:bg-orange-600"
            >
              {n.searchButton}
            </button>
          </form>

          <nav className="flex items-center gap-2">
            {/* <Link
              href="/products"
              className="hidden sm:inline-flex text-sm text-gray-600 hover:text-orange-500 px-2"
            >
              {n.products}
            </Link> */}

            {/* Language switcher */}
            <LanguageSwitcher />

            <Link
              href="/cart"
              className="relative p-2 text-gray-600 hover:text-orange-500"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="flex items-center gap-1 p-2 text-sm text-gray-600 hover:text-orange-500"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </button>
                {menuOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                    <div className="absolute right-0 z-20 mt-2 w-48 rounded-lg bg-white shadow-lg border py-1">
                      <div className="px-4 py-2 text-sm text-gray-500 border-b">{user.name}</div>
                      <Link href="/orders" className="block px-4 py-2 text-sm hover:bg-gray-50" onClick={() => setMenuOpen(false)}>
                        {n.myOrders}
                      </Link>
                      {user.role === "ADMIN" && (
                        <Link href="/admin" className="block px-4 py-2 text-sm hover:bg-gray-50" onClick={() => setMenuOpen(false)}>
                          {n.manageStore}
                        </Link>
                      )}
                      <form action="/api/auth/logout" method="POST">
                        <button type="submit" className="block w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-50">
                          {n.logout}
                        </button>
                      </form>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 bg-orange-500 text-white hover:bg-orange-600 px-3 py-1.5 text-sm"
              >
                {n.login}
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
