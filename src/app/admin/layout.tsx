import { requireAdmin } from "@/lib/auth";
import { AdminSidebar } from "./sidebar";
import Link from "next/link";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const a = dict.admin;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="mx-auto max-w-7xl px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="font-bold text-orange-500">Nexis Admin</Link>
            <Link href="/" className="text-xs text-gray-400 hover:text-gray-600">{a.backToShop}</Link>
          </div>
          <span className="text-sm text-gray-500">{admin.name}</span>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-4 py-6 flex gap-8">
        <AdminSidebar dict={dict} />
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}
