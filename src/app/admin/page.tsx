import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { formatBaht } from "@/lib/utils";
import Link from "next/link";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n";

export default async function AdminDashboardPage() {
  await requireAdmin();
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const a = dict.admin;

  const [totalProducts, totalOrders, totalUsers, recentOrders, salesData] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.user.count(),
    prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { _count: { select: { items: true } } },
    }),
    prisma.order.aggregate({ _sum: { total: true }, where: { status: { not: "CANCELLED" } } }),
  ]);

  const totalRevenue = salesData._sum.total || 0;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">{a.dashboard}</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl border p-4">
          <p className="text-sm text-gray-500">{a.totalProducts}</p>
          <p className="text-2xl font-bold">{totalProducts}</p>
        </div>
        <div className="bg-white rounded-xl border p-4">
          <p className="text-sm text-gray-500">{a.totalOrders}</p>
          <p className="text-2xl font-bold">{totalOrders}</p>
        </div>
        <div className="bg-white rounded-xl border p-4">
          <p className="text-sm text-gray-500">{a.totalUsers}</p>
          <p className="text-2xl font-bold">{totalUsers}</p>
        </div>
        <div className="bg-white rounded-xl border p-4">
          <p className="text-sm text-gray-500">{a.totalRevenue}</p>
          <p className="text-2xl font-bold text-orange-500">{formatBaht(totalRevenue)}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border p-6">
        <h2 className="font-bold mb-4">{a.recentOrders}</h2>
        <div className="space-y-3">
          {recentOrders.map((order) => (
            <Link
              key={order.id}
              href="/admin/orders"
              className="flex items-center justify-between py-2 border-b last:border-0"
            >
              <div>
                <p className="text-sm font-medium">#{order.id.slice(0, 8)}</p>
                <p className="text-xs text-gray-500">
                  {order._count.items} {dict.orders.items}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold">{formatBaht(order.total)}</p>
                <p
                  className="text-xs"
                  style={{
                    color:
                      order.status === "PENDING"
                        ? "#ca8a04"
                        : order.status === "DELIVERED"
                        ? "#16a34a"
                        : "#2563eb",
                  }}
                >
                  {dict.status[order.status as keyof typeof dict.status] ?? order.status}
                </p>
              </div>
            </Link>
          ))}
          {recentOrders.length === 0 && (
            <p className="text-sm text-gray-400">{a.noOrders}</p>
          )}
        </div>
      </div>
    </div>
  );
}
