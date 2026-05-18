"use server";

import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { checkoutSchema } from "@/lib/validations";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createOrderAction(formData: FormData) {
  const user = await requireAuth();

  const data = {
    address: formData.get("address") as string,
    phone: formData.get("phone") as string,
    note: formData.get("note") as string,
  };

  const parsed = checkoutSchema.safeParse(data);
  if (!parsed.success) {
    return { error: parsed.error.errors[0].message };
  }

  const cart = await prisma.cart.findUnique({
    where: { userId: user.id },
    include: {
      items: {
        include: { product: { select: { id: true, name: true, price: true, stock: true } } },
      },
    },
  });

  if (!cart || cart.items.length === 0) {
    return { error: "ตะกร้าสินค้าว่าง" };
  }

  const subtotal = cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingFee = subtotal >= 500 ? 0 : 50;
  const total = subtotal + shippingFee;

  const order = await prisma.order.create({
    data: {
      userId: user.id,
      status: "PENDING",
      subtotal,
      shippingFee,
      total,
      address: data.address,
      phone: data.phone,
      note: data.note || "",
      items: {
        create: cart.items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.product.price,
        })),
      },
    },
  });

  await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });

  revalidatePath("/orders");
  revalidatePath("/cart");
  redirect(`/orders/${order.id}`);
}
