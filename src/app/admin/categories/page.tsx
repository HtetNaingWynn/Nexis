import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { deleteCategoryAction } from "@/actions/admin.actions";
import { CreateCategoryForm } from "./create-form";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n";

export default async function AdminCategoriesPage() {
  await requireAdmin();
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const a = dict.admin;

  const categories = await prisma.category.findMany({
    include: { _count: { select: { products: true } } },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">{a.manageCategories}</h1>
      </div>

      <div className="bg-white rounded-xl border p-6 mb-6 max-w-md">
        <h2 className="font-bold mb-4">{a.addCategory}</h2>
        <CreateCategoryForm dict={dict} />
      </div>

      <div className="bg-white rounded-xl border overflow-hidden max-w-md">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-4 py-3 font-medium">{a.categoryName}</th>
              <th className="text-left px-4 py-3 font-medium">{a.slug}</th>
              <th className="text-center px-4 py-3 font-medium">{a.productsCount}</th>
              <th className="text-center px-4 py-3 font-medium">{a.manage}</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {categories.map((cat) => (
              <tr key={cat.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">
                  {dict.categories[cat.slug as keyof typeof dict.categories] || cat.name}
                </td>
                <td className="px-4 py-3 text-gray-500">{cat.slug}</td>
                <td className="px-4 py-3 text-center">{cat._count.products}</td>
                <td className="px-4 py-3 text-center">
                  <form action={deleteCategoryAction as unknown as (fd: FormData) => void}>
                    <input type="hidden" name="id" value={cat.id} />
                    <Button variant="ghost" size="sm" className="text-red-500">
                      {dict.common.delete}
                    </Button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
