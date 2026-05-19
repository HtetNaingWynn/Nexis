import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { notFound } from "next/navigation";
import Link from "next/link";
import { StatusLabel, OrderStatus } from "@/components/ui/badge";
import { formatBaht, formatDate } from "@/lib/utils";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n";

interface Props {
  params: Promise<{ id: string }>;
}

const statusFlow = ["PENDING", "PAID", "SHIPPED", "DELIVERED"];

export default async function OrderDetailPage({ params }: Props) {
  const { id } = await params;
  const user = await requireAuth(`/orders/${id}`);
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const o = dict.orders;

  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      items: {
        include: { product: { select: { id: true, name: true, images: true } } },
      },
    },
  });

  if (!order || order.userId !== user.id) notFound();

  const currentIdx = statusFlow.indexOf(order.status);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Link href="/orders" className="text-sm text-orange-500 hover:underline mb-4 inline-block">
        {o.backToOrders}
      </Link>

      <div className="bg-white rounded-xl border p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold">
            {o.order} #{order.id.slice(0, 8)}
          </h1>
          <OrderStatus status={order.status} dict={dict} />
        </div>

        <p className="text-sm text-gray-500 mb-6">{formatDate(order.createdAt)}</p>

        <div className="flex items-center gap-2 mb-6 flex-wrap">
          {statusFlow.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                  i <= currentIdx ? "bg-orange-500 text-white" : "bg-gray-200 text-gray-500"
                }`}
              >
                {i + 1}
              </div>
              <span className={`text-xs ${i <= currentIdx ? "text-orange-500 font-medium" : "text-gray-400"}`}>
                <StatusLabel status={s} dict={dict} />
              </span>
              {i < statusFlow.length - 1 && (
                <div className={`w-8 h-0.5 ${i < currentIdx ? "bg-orange-500" : "bg-gray-200"}`} />
              )}
            </div>
          ))}
        </div>

        <div className="border-t pt-4 space-y-3">
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center gap-3">
              <div className="w-12 h-12 rounded bg-gray-100 shrink-0 flex items-center justify-center text-gray-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{item.product.name}</p>
                <p className="text-xs text-gray-500">x{item.quantity}</p>
              </div>
              <p className="text-sm font-bold">{formatBaht(item.price * item.quantity)}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border p-6">
        <h2 className="font-bold mb-4">{o.shippingDetails}</h2>
        <div className="space-y-2 text-sm">
          <p><span className="text-gray-500">{o.addressLabel}</span> {order.address}</p>
          <p><span className="text-gray-500">{o.phoneLabel}</span> {order.phone}</p>
          {order.note && <p><span className="text-gray-500">{o.noteLabel}</span> {order.note}</p>}
        </div>

        <div className="border-t mt-4 pt-4 space-y-1 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">{o.subtotal}</span>
            <span>{formatBaht(order.subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">{o.shipping}</span>
            <span>
              {order.shippingFee === 0 ? (
                <span className="text-green-600">{dict.common.free}</span>
              ) : (
                formatBaht(order.shippingFee)
              )}
            </span>
          </div>
          <div className="flex justify-between font-bold text-lg border-t pt-2">
            <span>{o.total}</span>
            <span className="text-orange-500">{formatBaht(order.total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
