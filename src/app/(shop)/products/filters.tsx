"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Dictionary } from "@/lib/i18n";

interface Props {
  categories: { id: string; name: string; slug: string }[];
  current: { search?: string; category?: string; sort?: string };
  dict: Dictionary;
}

export function ProductFilters({ categories, current, dict }: Props) {
  const router = useRouter();
  const [search, setSearch] = useState(current.search || "");
  const p = dict.products;

  const updateParams = (updates: Record<string, string | undefined>) => {
    const params = new URLSearchParams();
    const merged = { ...current, ...updates };
    Object.entries(merged).forEach(([k, v]) => {
      if (v && v !== "newest") params.set(k, v);
    });
    router.push(`/products${params.toString() ? `?${params.toString()}` : ""}`);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateParams({ search });
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      <form onSubmit={handleSearch} className="flex-1">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={p.searchPlaceholder}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:border-orange-500"
        />
      </form>

      <select
        value={current.category || ""}
        onChange={(e) => updateParams({ category: e.target.value || undefined })}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
      >
        <option value="">{p.filterAll}</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.slug}>
            {dict.categories[cat.slug as keyof typeof dict.categories] || cat.name}
          </option>
        ))}
      </select>

      <select
        value={current.sort || "newest"}
        onChange={(e) => updateParams({ sort: e.target.value })}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
      >
        <option value="newest">{p.sortNewest}</option>
        <option value="price_asc">{p.sortPriceAsc}</option>
        <option value="price_desc">{p.sortPriceDesc}</option>
        <option value="rating">{p.sortRating}</option>
      </select>
    </div>
  );
}
