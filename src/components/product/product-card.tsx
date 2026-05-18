"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { formatBaht } from "@/lib/utils";
import { useLanguage } from "@/contexts/language-context";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    images: string[];
    stock: number;
    rating: number;
    category: { name: string; slug: string };
  };
}

export function ProductCard({ product }: ProductCardProps) {
  const { dict } = useLanguage();
  const [imgError, setImgError] = useState(false);
  const imgSrc = !imgError && product.images?.[0] ? product.images[0] : null;

  return (
    <Link
      href={`/products/${product.id}`}
      className="group bg-white rounded-xl border hover:shadow-lg transition-all duration-200 overflow-hidden"
    >
      {/* Image area */}
      <div className="aspect-square bg-gray-50 relative overflow-hidden">
        {imgSrc ? (
          <Image
            src={imgSrc}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-orange-50 to-gray-100 flex items-center justify-center text-gray-300">
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}

        {/* Out-of-stock overlay */}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-white text-gray-900 px-3 py-1 rounded-full text-sm font-medium">
              {dict.products.outOfStock}
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="text-xs text-gray-400 mb-1">
          {dict.categories[product.category.slug as keyof typeof dict.categories] || product.category.name}
        </p>
        <h3 className="text-sm font-medium text-gray-900 line-clamp-2 mb-1 group-hover:text-orange-500 transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center gap-1 mb-1">
          <span className="text-yellow-400 text-xs">★</span>
          <span className="text-xs text-gray-500">{product.rating.toFixed(1)}</span>
        </div>
        <p className="text-base font-bold text-orange-500">{formatBaht(product.price)}</p>
      </div>
    </Link>
  );
}
