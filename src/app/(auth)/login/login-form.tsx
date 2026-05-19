"use client";

import { useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { loginAction } from "@/actions/auth.actions";
import { useLanguage } from "@/contexts/language-context";

interface LoginFormProps {
  redirectTo: string;
}

export function LoginForm({ redirectTo }: LoginFormProps) {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { dict } = useLanguage();
  const a = dict.auth;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const result = await loginAction(form);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border p-8">
      <h1 className="text-2xl font-bold text-center mb-2">{a.loginTitle}</h1>
      <p className="text-gray-500 text-center text-sm mb-6">{a.loginSubtitle}</p>

      {error && (
        <div className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="hidden" name="redirect" value={redirectTo} />
        <Input
          id="email"
          name="email"
          type="email"
          label={a.email}
          placeholder="your@email.com"
          required
        />
        <Input
          id="password"
          name="password"
          type="password"
          label={a.password}
          placeholder="••••••••"
          required
        />
        <Button type="submit" className="w-full" loading={loading}>
          {a.loginButton}
        </Button>
      </form>

      <p className="text-center text-sm text-gray-500 mt-6">
        {a.noAccount}{" "}
        <Link href="/register" className="text-orange-500 hover:underline">
          {a.signUp}
        </Link>
      </p>

      <div className="mt-4 p-3 bg-gray-50 rounded-lg text-xs text-gray-500">
        <p className="font-medium mb-1">{a.testAccounts}</p>
        <p>{a.testUser}: user@nexis.com / user123</p>
        <p>{a.testAdmin}: admin@nexis.com / admin123</p>
      </div>
    </div>
  );
}
