"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/lib/i18n";

interface Props {
  dict: Dictionary;
}

export function AdminSidebar({ dict }: Props) {
  const pathname = usePathname();
  const a = dict.admin;

  const links = [
    { href: "/admin", label: a.dashboard, icon: "📊" },
    { href: "/admin/products", label: a.products, icon: "📦" },
    { href: "/admin/categories", label: a.categories, icon: "📁" },
    { href: "/admin/orders", label: a.orders, icon: "📋" },
  ];

  return (
    <nav className="w-48 shrink-0 space-y-1">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            "flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors",
            pathname === link.href
              ? "bg-orange-50 text-orange-600 font-medium"
              : "text-gray-600 hover:bg-gray-100"
          )}
        >
          <span>{link.icon}</span>
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
