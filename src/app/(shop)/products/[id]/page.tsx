import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { AddToCartButton } from "./add-to-cart-button";
import { formatBaht } from "@/lib/utils";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n";
import Image from "next/image";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const p = dict.products;

  const product = await prisma.product.findUnique({
    where: { id },
    include: { category: true },
  });

  if (!product) notFound();

  const images = JSON.parse(product.images) as string[];
  const mainImage = images?.[0] || null;

  const stockLabel =
    product.stock > 0
      ? p.inStock.replace("{stock}", String(product.stock))
      : p.outOfStock;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Product image */}
        <div className="aspect-square rounded-xl overflow-hidden bg-gray-50 relative">
          {mainImage ? (
            <Image
              src={mainImage}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-orange-50 to-gray-100 flex items-center justify-center text-gray-300">
              <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
        </div>

        {/* Product info */}
        <div>
          <p className="text-sm text-gray-400 mb-2">
            {dict.categories[product.category.slug as keyof typeof dict.categories] || product.category.name}
          </p>
          <h1 className="text-2xl font-bold mb-4">{product.name}</h1>

          <div className="flex items-center gap-2 mb-4">
            <span className="text-yellow-400 text-lg">★</span>
            <span className="font-medium">{product.rating.toFixed(1)}</span>
          </div>

          <p className="text-3xl font-bold text-orange-500 mb-6">
            {formatBaht(product.price)}
          </p>

          <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>

          <div className="flex items-center gap-4 mb-6">
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${
                product.stock > 0
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {stockLabel}
            </span>
          </div>

          <AddToCartButton productId={product.id} disabled={product.stock === 0} dict={dict} />

          {/* Thumbnail strip (if multiple images) */}
          {images.length > 1 && (
            <div className="flex gap-2 mt-4">
              {images.map((img, i) => (
                <div key={i} className="w-16 h-16 rounded-lg overflow-hidden border-2 border-orange-200 relative">
                  <Image src={img} alt={`${product.name} ${i + 1}`} fill className="object-cover" sizes="64px" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
