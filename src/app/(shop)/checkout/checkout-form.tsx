"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createOrderAction } from "@/actions/order.actions";
import type { Dictionary } from "@/lib/i18n";

interface Props {
  defaultAddress: string;
  defaultPhone: string;
  dict: Dictionary;
}

export function CheckoutForm({ defaultAddress, defaultPhone, dict }: Props) {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const c = dict.checkout;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const result = await createOrderAction(form);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border p-6 space-y-4">
      <h2 className="font-bold">{c.shippingAddress}</h2>

      {error && (
        <div className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm">{error}</div>
      )}

      <Input
        id="address"
        name="address"
        label={c.address}
        placeholder={c.addressPlaceholder}
        defaultValue={defaultAddress}
        required
      />
      <Input
        id="phone"
        name="phone"
        label={c.phone}
        placeholder={c.phonePlaceholder}
        defaultValue={defaultPhone}
        required
      />
      <Input
        id="note"
        name="note"
        label={c.note}
        placeholder={c.notePlaceholder}
      />

      <Button type="submit" className="w-full" size="lg" loading={loading}>
        {c.confirmOrder}
      </Button>
    </form>
  );
}
