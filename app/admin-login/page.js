
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin-login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Login failed");
      }

      router.push("/admin");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#10110f] flex items-center justify-center p-5 text-white">
      <div className="w-full max-w-md bg-[#20211e] border border-orange-500/30 rounded-2xl p-8 shadow-xl">

        <p className="text-orange-500 font-bold tracking-widest text-center">
          Stranger To Squad
        </p>

        <h1 className="text-3xl font-black text-center mt-5">
          ADMIN LOGIN
        </h1>

        <p className="text-gray-400 text-center mt-2">
          Login to manage your trip bookings.
        </p>

        <form onSubmit={handleLogin} className="mt-8">

          <label className="block text-sm text-gray-300 mb-2">
            Admin Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter admin password"
            required
            className="w-full p-4 rounded-lg bg-[#10110f] border border-white/20 outline-none focus:border-orange-500"
          />

          {error && (
            <p className="text-red-400 text-sm mt-3">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-6 bg-orange-500 hover:bg-orange-400 text-black font-bold py-4 rounded-lg disabled:opacity-50"
          >
            {loading ? "Logging in..." : "LOGIN"}
          </button>

        </form>

        <p className="text-gray-500 text-xs text-center mt-6">
          Authorized Admin Access Only
        </p>

      </div>
    </main>
  );
}
