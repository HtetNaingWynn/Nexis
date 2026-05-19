import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { CartItemRow } from "./cart-item";
import Link from "next/link";
import { formatBaht } from "@/lib/utils";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n";

export default async function CartPage() {
  const user = await requireAuth("/cart");
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const c = dict.cart;

  const rawCart = await prisma.cart.findUnique({
    where: { userId: user.id },
    include: {
      items: {
        include: {
          product: { select: { id: true, name: true, price: true, images: true, stock: true } },
        },
      },
    },
  });

  const cart = rawCart
    ? {
        ...rawCart,
        items: rawCart.items.map((item) => ({
          ...item,
          product: { ...item.product, images: JSON.parse(item.product.images) as string[] },
        })),
      }
    : null;

  if (!cart || cart.items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
        </svg>
        <h2 className="text-xl font-bold mb-2">{c.empty}</h2>
        <p className="text-gray-500 mb-6">{c.emptyDesc}</p>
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

      <div className="space-y-3">
        {cart.items.map((item) => (
          <CartItemRow key={item.id} item={item} />
        ))}
      </div>

      <div className="mt-6 bg-white rounded-xl border p-6">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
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
          {shippingFee > 0 && (
            <p className="text-xs text-gray-400">{c.freeShippingHint}</p>
          )}
          <div className="border-t pt-2 flex justify-between font-bold text-lg">
            <span>{c.total}</span>
            <span className="text-orange-500">{formatBaht(total)}</span>
          </div>
        </div>

        <Link href="/checkout">
          <button className="w-full mt-4 bg-orange-500 text-white py-3 rounded-lg font-medium hover:bg-orange-600 transition-colors">
            {c.checkout}
          </button>
        </Link>
      </div>
    </div>
  );
}
