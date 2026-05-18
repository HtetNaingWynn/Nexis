import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ProductGrid } from "@/components/product/product-grid";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n";

export default async function HomePage() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const h = dict.home;

  const categories = await prisma.category.findMany();
  const rawFeatured = await prisma.product.findMany({
    take: 8,
    orderBy: { rating: "desc" },
    include: { category: { select: { id: true, name: true, slug: true } } },
  });

  const featured = rawFeatured.map((p) => ({
    ...p,
    images: JSON.parse(p.images) as string[],
  }));

  return (
    <div>
      <section className="bg-gradient-to-br from-orange-50 to-orange-100 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {h.welcome} <span className="text-orange-500">Nexis</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto">
            {h.tagline}
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-orange-500 text-white px-8 py-3 rounded-full font-medium hover:bg-orange-600 transition-colors"
          >
            {h.shopNow}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>

      <section className="py-8 bg-white border-b">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {categories.map((cat) => {
              const displayName = dict.categories[cat.slug as keyof typeof dict.categories] || cat.name;
              return (
                <Link
                  key={cat.id}
                  href={`/products?category=${cat.slug}`}
                  className="flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-orange-50 transition-colors"
                >
                  <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 text-lg font-bold">
                    {displayName.charAt(0)}
                  </div>
                  <span className="text-sm text-gray-600 text-center">{displayName}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">{h.popularProducts}</h2>
            <Link href="/products" className="text-orange-500 text-sm hover:underline">
              {h.viewAll}
            </Link>
          </div>
          <ProductGrid products={featured} />
        </div>
      </section>
    </div>
  );
}
