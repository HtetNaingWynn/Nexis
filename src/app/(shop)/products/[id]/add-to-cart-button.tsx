"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { addToCartAction } from "@/actions/cart.actions";
import { useRouter } from "next/navigation";
import type { Dictionary } from "@/lib/i18n";

interface Props {
  productId: string;
  disabled: boolean;
  dict: Dictionary;
}

export function AddToCartButton({ productId, disabled, dict }: Props) {
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);
  const router = useRouter();
  const p = dict.products;

  const handleClick = async () => {
    setLoading(true);
    try {
      await addToCartAction(productId);
      setAdded(true);
      router.refresh();
    } catch (e: any) {
      if (e.message === "Unauthorized") {
        router.push("/login?redirect=" + encodeURIComponent(`/products/${productId}`));
      }
    } finally {
      setLoading(false);
    }
  };

  if (added) {
    return (
      <Button variant="secondary" className="w-full md:w-auto" disabled>
        {p.addedToCart}
      </Button>
    );
  }

  return (
    <Button onClick={handleClick} loading={loading} disabled={disabled} className="w-full md:w-auto">
      {p.addToCart}
    </Button>
  );
}
