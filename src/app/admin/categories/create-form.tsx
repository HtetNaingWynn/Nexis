"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { createCategoryAction } from "@/actions/admin.actions";
import type { Dictionary } from "@/lib/i18n";

interface Props {
  dict: Dictionary;
}

export function CreateCategoryForm({ dict }: Props) {
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const a = dict.admin;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const result = await createCategoryAction(form);
    if (result?.error) {
      setError(result.error);
    } else {
      router.refresh();
      (e.target as HTMLFormElement).reset();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {error && (
        <div className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm">{error}</div>
      )}
      <input
        name="name"
        placeholder={a.categoryName}
        required
        className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
      />
      <input
        name="slug"
        placeholder={`${a.slug} (e.g. electronics)`}
        required
        className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
      />
      <Button type="submit" size="sm">{a.addCategoryButton}</Button>
    </form>
  );
}
