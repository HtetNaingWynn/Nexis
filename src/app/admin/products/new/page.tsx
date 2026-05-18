import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { ProductForm } from "../product-form";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n";

export default async function NewProductPage() {
  await requireAdmin();
  const locale = await getLocale();
  const dict = getDictionary(locale);

  const categories = await prisma.category.findMany();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">{dict.admin.newProduct}</h1>
      <ProductForm categories={categories} dict={dict} />
    </div>
  );
}
