import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { formatBaht, formatDate } from "@/lib/utils";
import { OrderStatus } from "@/components/ui/badge";
import { updateOrderStatusAction } from "@/actions/admin.actions";
import { Button } from "@/components/ui/button";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n";

export default async function AdminOrdersPage() {
  await requireAdmin();
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const a = dict.admin;

  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { name: true, email: true } },
      _count: { select: { items: true } },
    },
  });

  const statuses = ["PENDING", "PAID", "SHIPPED", "DELIVERED", "CANCELLED"];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">{a.manageOrders}</h1>

      <div className="bg-white rounded-xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-3 font-medium">{a.orderId}</th>
                <th className="text-left px-4 py-3 font-medium">{a.customer}</th>
                <th className="text-right px-4 py-3 font-medium">{a.orderTotal}</th>
                <th className="text-center px-4 py-3 font-medium">{a.status}</th>
                <th className="text-center px-4 py-3 font-medium">{a.date}</th>
                <th className="text-center px-4 py-3 font-medium">{a.updateStatus}</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono text-xs">#{order.id.slice(0, 8)}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium">{order.user.name}</p>
                    <p className="text-xs text-gray-500">{order.user.email}</p>
                  </td>
                  <td className="px-4 py-3 text-right font-bold">{formatBaht(order.total)}</td>
                  <td className="px-4 py-3 text-center">
                    <OrderStatus status={order.status} dict={dict} />
                  </td>
                  <td className="px-4 py-3 text-center text-xs text-gray-500">
                    {formatDate(order.createdAt)}
                  </td>
                  <td className="px-4 py-3">
                    <form
                      action={updateOrderStatusAction as unknown as (fd: FormData) => void}
                      className="flex items-center gap-2"
                    >
                      <input type="hidden" name="id" value={order.id} />
                      <select
                        name="status"
                        defaultValue={order.status}
                        className="rounded border border-gray-300 px-2 py-1 text-xs focus:outline-none focus:border-orange-500"
                      >
                        {statuses.map((s) => (
                          <option key={s} value={s}>
                            {dict.status[s as keyof typeof dict.status] ?? s}
                          </option>
                        ))}
                      </select>
                      <Button type="submit" variant="primary" size="sm">
                        {dict.common.update}
                      </Button>
                    </form>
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
