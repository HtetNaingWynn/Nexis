"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createProductAction, updateProductAction } from "@/actions/admin.actions";
import type { Dictionary } from "@/lib/i18n";

interface Props {
  product?: {
    id: string;
    name: string;
    description: string;
    price: number;
    images: string;
    categoryId: string;
    stock: number;
    rating: number;
  };
  categories: { id: string; name: string; slug: string }[];
  dict: Dictionary;
}

export function ProductForm({ product, categories, dict }: Props) {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const a = dict.admin;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const result = await (product ? updateProductAction : createProductAction)(form);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border p-6 max-w-xl space-y-4">
      {product && <input type="hidden" name="id" value={product.id} />}

      {error && (
        <div className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm">{error}</div>
      )}

      <Input id="name" name="name" label={a.productName} defaultValue={product?.name} required />
      <Input id="description" name="description" label={a.description} defaultValue={product?.description} />

      <div className="grid grid-cols-2 gap-4">
        <Input id="price" name="price" type="number" step="0.01" label={a.priceLabel} defaultValue={product?.price.toString()} required />
        <Input id="stock" name="stock" type="number" label={a.stockLabel} defaultValue={product?.stock.toString()} required />
        <Input id="rating" name="rating" type="number" step="0.1" min="0" max="5" label={a.ratingLabel} defaultValue={product?.rating.toString()} />
        <Input id="images" name="images" label={a.imagesLabel} defaultValue={product?.images || '["/images/placeholder.jpg"]'} />
      </div>

      <div className="space-y-1">
        <label htmlFor="categoryId" className="block text-sm font-medium text-gray-700">
          {a.category}
        </label>
        <select
          id="categoryId"
          name="categoryId"
          defaultValue={product?.categoryId}
          required
          className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
        >
          <option value="">{a.selectCategory}</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {dict.categories[cat.slug as keyof typeof dict.categories] || cat.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-3">
        <Button type="submit" loading={loading}>
          {product ? a.saveChanges : a.addNewProduct}
        </Button>
        <Button variant="secondary" type="button" onClick={() => window.history.back()}>
          {dict.common.cancel}
        </Button>
      </div>
    </form>
  );
}
