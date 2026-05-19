import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { OrderStatus } from "@/components/ui/badge";
import { formatBaht, formatDate } from "@/lib/utils";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n";

export default async function OrdersPage() {
  const user = await requireAuth("/orders");
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const o = dict.orders;

  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { items: true } } },
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">{o.title}</h1>

      {orders.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <p className="text-lg">{o.empty}</p>
          <Link href="/products" className="text-orange-500 hover:underline mt-2 inline-block">
            {o.startShopping}
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Link
              key={order.id}
              href={`/orders/${order.id}`}
              className="block bg-white rounded-xl border p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-400">{formatDate(order.createdAt)}</span>
                <OrderStatus status={order.status} dict={dict} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  {order._count.items} {o.items}
                </span>
                <span className="font-bold text-orange-500">
                  {formatBaht(order.total)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
