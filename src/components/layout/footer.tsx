"use client";

import { useLanguage } from "@/contexts/language-context";

export function Footer() {
  const { dict } = useLanguage();
  const f = dict.footer;

  return (
    <footer className="bg-gray-800 text-gray-300 mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold text-white mb-3">Nexis</h3>
            <p className="text-sm">{f.tagline}</p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-3">{f.links}</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/products" className="hover:text-orange-400">{f.allProducts}</a></li>
              <li><a href="/cart" className="hover:text-orange-400">{f.cart}</a></li>
              <li><a href="/orders" className="hover:text-orange-400">{f.orders}</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-3">{f.contact}</h3>
            <ul className="space-y-2 text-sm">
              <li>{f.email}</li>
              <li>{f.phone}</li>
              <li>{f.line}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Nexis. {f.rights}.
        </div>
      </div>
    </footer>
  );
}
