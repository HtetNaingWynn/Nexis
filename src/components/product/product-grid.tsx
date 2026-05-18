import { ProductCard } from "./product-card";

interface ProductGridProps {
  products: Array<{
    id: string;
    name: string;
    price: number;
    images: string[];
    stock: number;
    rating: number;
    category: { id: string; name: string; slug: string };
  }>;
}

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
