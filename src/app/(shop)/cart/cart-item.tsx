"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateCartItemAction, removeCartItemAction } from "@/actions/cart.actions";
import { formatBaht } from "@/lib/utils";

interface Props {
  item: {
    id: string;
    quantity: number;
    product: { id: string; name: string; price: number; images: string[]; stock: number };
  };
}

export function CartItemRow({ item }: Props) {
  const [qty, setQty] = useState(item.quantity);
  const [removing, setRemoving] = useState(false);
  const router = useRouter();

  const handleUpdate = async (newQty: number) => {
    if (newQty < 1) return;
    setQty(newQty);
    await updateCartItemAction(item.id, newQty);
    router.refresh();
  };

  const handleRemove = async () => {
    setRemoving(true);
    await removeCartItemAction(item.id);
    router.refresh();
  };

  return (
    <div className="bg-white rounded-xl border p-4 flex items-center gap-4">
      <div className="w-16 h-16 rounded-lg bg-gray-100 shrink-0 flex items-center justify-center text-gray-400">
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-medium truncate">{item.product.name}</h3>
        <p className="text-orange-500 font-bold mt-1">{formatBaht(item.product.price)}</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => handleUpdate(qty - 1)}
          disabled={qty <= 1}
          className="w-8 h-8 rounded border flex items-center justify-center hover:bg-gray-50 disabled:opacity-50"
        >
          -
        </button>
        <span className="w-8 text-center text-sm font-medium">{qty}</span>
        <button
          onClick={() => handleUpdate(qty + 1)}
          disabled={qty >= item.product.stock}
          className="w-8 h-8 rounded border flex items-center justify-center hover:bg-gray-50 disabled:opacity-50"
        >
          +
        </button>
      </div>

      <div className="text-right w-24">
        <p className="font-bold">{formatBaht(item.product.price * qty)}</p>
      </div>

      <button
        onClick={handleRemove}
        disabled={removing}
        className="text-gray-400 hover:text-red-500 p-1"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
}
