import { prisma } from "@/lib/prisma";
import { ProductGrid } from "@/components/product/product-grid";
import { ProductFilters } from "./filters";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n";

interface Props {
  searchParams: Promise<{ search?: string; category?: string; sort?: string }>;
}

export default async function ProductsPage({ searchParams }: Props) {
  const params = await searchParams;
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const p = dict.products;

  const categories = await prisma.category.findMany();

  const where: Record<string, unknown> = {};
  if (params.search) {
    where.name = { contains: params.search };
  }
  if (params.category) {
    const cat = categories.find((c) => c.slug === params.category);
    if (cat) where.categoryId = cat.id;
  }

  const orderBy: Record<string, string> = {};
  switch (params.sort) {
    case "price_asc":
      orderBy.price = "asc";
      break;
    case "price_desc":
      orderBy.price = "desc";
      break;
    case "rating":
      orderBy.rating = "desc";
      break;
    default:
      orderBy.createdAt = "desc";
  }

  const rawProducts = await prisma.product.findMany({
    where: where as any,
    orderBy,
    include: { category: { select: { id: true, name: true, slug: true } } },
  });

  const products = rawProducts.map((prod) => ({
    ...prod,
    images: JSON.parse(prod.images) as string[],
  }));

  const title = params.search
    ? p.searchResults.replace("{query}", params.search)
    : p.allProducts;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">{title}</h1>

      <ProductFilters categories={categories} current={params} dict={dict} />

      {products.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <p className="text-lg">{p.noProducts}</p>
        </div>
      ) : (
        <ProductGrid products={products} />
      )}
    </div>
  );
}
