import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function ShopLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  let user = null;
  let cartCount = 0;

  if (session) {
    const dbUser = await prisma.user.findUnique({
      where: { id: session.userId },
      select: { id: true, name: true, role: true },
    });
    user = dbUser;

    const cart = await prisma.cart.findUnique({
      where: { userId: session.userId },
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
