import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { notFound } from "next/navigation";
import { ProductForm } from "../../product-form";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({ params }: Props) {
  await requireAdmin();
  const { id } = await params;
  const locale = await getLocale();
  const dict = getDictionary(locale);

  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) notFound();

  const categories = await prisma.category.findMany();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">{dict.admin.editProduct}</h1>
      <ProductForm product={product} categories={categories} dict={dict} />
    </div>
  );
}
