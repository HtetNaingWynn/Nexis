import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { CheckoutForm } from "./checkout-form";
import { formatBaht } from "@/lib/utils";
import Link from "next/link";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n";

export default async function CheckoutPage() {
  const user = await requireAuth("/checkout");
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const c = dict.checkout;

  const cart = await prisma.cart.findUnique({
    where: { userId: user.id },
    include: {
      items: {
        include: { product: { select: { id: true, name: true, price: true, images: true, stock: true } } },
      },
    },
  });

  if (!cart || cart.items.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h2 className="text-xl font-bold mb-2">{c.emptyCart}</h2>
        <Link href="/products" className="text-orange-500 hover:underline">{c.browseProduts}</Link>
      </div>
    );
  }

  const subtotal = cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingFee = subtotal >= 500 ? 0 : 50;
  const total = subtotal + shippingFee;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">{c.title}</h1>

      <div className="grid md:grid-cols-5 gap-8">
        <div className="md:col-span-3">
          <CheckoutForm
            defaultAddress={user.address || ""}
            defaultPhone={user.phone || ""}
            dict={dict}
          />
        </div>

        <div className="md:col-span-2">
          <div className="bg-white rounded-xl border p-6">
            <h2 className="font-bold mb-4">{c.orderSummary}</h2>
            <div className="space-y-3 text-sm">
              {cart.items.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <span className="text-gray-600 truncate max-w-[200px]">
                    {item.product.name} x{item.quantity}
                  </span>
                  <span>{formatBaht(item.product.price * item.quantity)}</span>
                </div>
              ))}
              <div className="border-t pt-3 flex justify-between">
                <span className="text-gray-500">{c.subtotal}</span>
                <span>{formatBaht(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">{c.shipping}</span>
                <span>
                  {shippingFee === 0 ? (
                    <span className="text-green-600">{dict.common.free}</span>
                  ) : (
                    formatBaht(shippingFee)
                  )}
                </span>
              </div>
              <div className="border-t pt-3 flex justify-between font-bold text-lg">
                <span>{c.total}</span>
                <span className="text-orange-500">{formatBaht(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
