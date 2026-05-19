import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function ShopLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  let cartCount = 0;

  if (user) {
    const cart = await prisma.cart.findUnique({
      where: { userId: user.id },
      include: { _count: { select: { items: true } } },
    });
    cartCount = cart?._count.items ?? 0;
  }

  return (
    <>
      <Navbar user={user} cartCount={cartCount} />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
