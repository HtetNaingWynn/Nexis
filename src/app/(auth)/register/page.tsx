"use client";

import { useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { registerAction } from "@/actions/auth.actions";
import { useLanguage } from "@/contexts/language-context";

export default function RegisterPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { dict } = useLanguage();
  const a = dict.auth;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const result = await registerAction(form);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border p-8">
      <h1 className="text-2xl font-bold text-center mb-2">{a.registerTitle}</h1>
      <p className="text-gray-500 text-center text-sm mb-6">{a.registerSubtitle}</p>

      {error && (
        <div className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input id="name" name="name" label={a.fullName} placeholder={a.fullNamePlaceholder} required />
        <Input id="email" name="email" type="email" label={a.email} placeholder="your@email.com" required />
        <Input id="password" name="password" type="password" label={a.password} placeholder={a.passwordPlaceholder} required />
        <Input id="phone" name="phone" label={a.phone} placeholder="08X-XXX-XXXX" />
        <Input id="address" name="address" label={a.address} placeholder={a.addressPlaceholder} />
        <Button type="submit" className="w-full" loading={loading}>
          {a.registerButton}
        </Button>
      </form>

      <p className="text-center text-sm text-gray-500 mt-6">
        {a.hasAccount}{" "}
        <Link href="/login" className="text-orange-500 hover:underline">
          {a.signIn}
        </Link>
      </p>
    </div>
  );
}
