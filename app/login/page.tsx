"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSupabaseLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatusMsg("");

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setStatusMsg(error.message);
      setLoading(false);
      return;
    }

    router.push("/admin");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-950 text-white px-4">
      <div className="w-full max-w-md rounded-2xl border border-neutral-800 bg-neutral-900/70 p-8 space-y-6">
        <div>
          <Link href="/" className="text-4xl font-bold tracking-tight lowercase">
            miso
          </Link>
          <p className="text-xs text-neutral-400 mt-1 uppercase tracking-widest">
            Admin & Employee Portal Login
          </p>
        </div>

        <form onSubmit={handleSupabaseLogin} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1.5">
              Staff Email
            </label>
            <input
              type="email"
              required
              placeholder="sonia@misobysonia.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-neutral-800 bg-neutral-950 px-3.5 py-2.5 text-sm text-white focus:border-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-neutral-800 bg-neutral-950 px-3.5 py-2.5 text-sm text-white focus:border-white focus:outline-none"
            />
          </div>

          {statusMsg && (
            <p className="text-xs text-red-400 bg-red-950/40 border border-red-900/50 p-2.5 rounded">
              {statusMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-white py-3 text-xs font-bold uppercase tracking-wider text-black hover:bg-neutral-200 transition cursor-pointer"
          >
            {loading ? "Signing in..." : "Sign In with Supabase"}
          </button>
        </form>

        <div className="pt-4 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-400">
          <Link href="/" className="hover:text-white">
            ← Back to Storefront
          </Link>
          <Link href="/admin" className="text-emerald-400 hover:underline">
            Preview Admin UI Directly →
          </Link>
        </div>
      </div>
    </div>
  );
}
