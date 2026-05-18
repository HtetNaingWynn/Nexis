import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { formatBaht } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { deleteProductAction } from "@/actions/admin.actions";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n";

export default async function AdminProductsPage() {
  await requireAdmin();
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const a = dict.admin;

  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    include: { category: { select: { name: true, slug: true } } },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">{a.manageProducts}</h1>
        <Link href="/admin/products/new">
          <Button>{a.addProduct}</Button>
        </Link>
      </div>

      <div className="bg-white rounded-xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-3 font-medium">{a.productName}</th>
                <th className="text-left px-4 py-3 font-medium">{a.category}</th>
                <th className="text-right px-4 py-3 font-medium">{a.price}</th>
                <th className="text-right px-4 py-3 font-medium">{a.stock}</th>
                <th className="text-center px-4 py-3 font-medium">{a.rating}</th>
                <th className="text-center px-4 py-3 font-medium">{a.manage}</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium max-w-[200px] truncate">{p.name}</td>
                  <td className="px-4 py-3 text-gray-500">
                    {dict.categories[p.category.slug as keyof typeof dict.categories] || p.category.name}
                  </td>
                  <td className="px-4 py-3 text-right">{formatBaht(p.price)}</td>
                  <td className="px-4 py-3 text-right">{p.stock}</td>
                  <td className="px-4 py-3 text-center">{p.rating.toFixed(1)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-2">
                      <Link href={`/admin/products/${p.id}/edit`}>
                        <Button variant="ghost" size="sm">{dict.common.edit}</Button>
                      </Link>
                      <form action={deleteProductAction}>
                        <input type="hidden" name="id" value={p.id} />
                        <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-700">
                          {dict.common.delete}
                        </Button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
