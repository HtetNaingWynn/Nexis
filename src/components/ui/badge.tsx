import { cn } from "@/lib/utils";
import type { Dictionary } from "@/lib/i18n";

const statusStyles: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-800",
  PAID: "bg-blue-100 text-blue-800",
  SHIPPED: "bg-purple-100 text-purple-800",
  DELIVERED: "bg-green-100 text-green-800",
  CANCELLED: "bg-red-100 text-red-800",
  ACTIVE: "bg-green-100 text-green-800",
  INACTIVE: "bg-gray-100 text-gray-800",
};

export function Badge({ status, label, className }: { status: string; label?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        statusStyles[status] || "bg-gray-100 text-gray-800",
        className
      )}
    >
      {label ?? status}
    </span>
  );
}

export function OrderStatus({ status, dict }: { status: string; dict?: Dictionary }) {
  const label = dict?.status[status as keyof Dictionary["status"]] ?? status;
  return <Badge status={status} label={label} />;
}

export function StatusLabel({ status, dict }: { status: string; dict?: Dictionary }) {
  return <>{dict?.status[status as keyof Dictionary["status"]] ?? status}</>;
}
