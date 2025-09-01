"use client";
import { useEffect, useState } from "react";
import { login } from "@/services/auth.service";
import { useAuth } from "@/store/auth.store";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [caps, setCaps] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const setAuth = useAuth((s) => s.login);
  const router = useRouter();

  useEffect(() => {
    // لو راجع من لوجين سابق، هنستخدم الدور في التوجيه
    const u = useAuth.getState().user;
    if (u?.role === "admin") router.replace("/admin");
    else if (u?.role === "employee") router.replace("/checkpoint");
  }, [router]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      setError("Please enter username and password");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await login(username.trim(), password);
      setAuth(res.user, res.token);
      if (res.user.role === "admin") router.push("/admin");
      else router.push("/checkpoint");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  const fill = (type: "admin" | "employee") => {
    if (type === "admin") {
      setUsername("admin");
      setPassword("adminpass");
    } else {
      setUsername("checkpoint1");
      setPassword("checkpoint1");
    }
  };

  return (
    <div className="relative min-h-[70vh] grid place-items-center">
      {/* خلفية خفيفة */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-zinc-100 via-white to-zinc-100" />
      <div className="w-full max-w-md rounded-2xl border bg-white p-6 shadow-sm">
        <div className="mb-5">
          <h2 className="text-2xl font-semibold">Welcome back</h2>
          <p className="text-sm text-zinc-600">Sign in to WeLink Parking</p>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label className="mb-1 block text-sm">Username</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              className="w-full rounded-lg border border-zinc-200 px-3 py-2 outline-none focus:ring-2 focus:ring-black"
              placeholder="admin / checkpoint1"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm">Password</label>
            <div className="flex items-stretch gap-2">
              <input
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyUp={(e) => setCaps((e as any).getModifierState?.("CapsLock"))}
                autoComplete="current-password"
                className="w-full rounded-lg border border-zinc-200 px-3 py-2 outline-none focus:ring-2 focus:ring-black"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                className="rounded-lg border border-zinc-200 px-3 text-sm hover:bg-zinc-50"
                aria-label={show ? "Hide password" : "Show password"}
              >
                {show ? "Hide" : "Show"}
              </button>
            </div>
            {caps && <div className="mt-1 text-xs text-amber-600">Caps Lock is on</div>}
          </div>

          <div className="text-xs text-zinc-500">
            Try <span className="font-medium">admin/adminpass</span> or{" "}
            <span className="font-medium">checkpoint1/checkpoint1</span>
          </div>

          <button
            disabled={loading}
            className="mt-2 w-full rounded-lg bg-black px-4 py-2 text-white transition hover:opacity-90 disabled:opacity-40"
          >
            {loading ? "Signing in…" : "Login"}
          </button>
        </form>

        {/* أزرار ملء سريعة */}
        <div className="mt-4 flex items-center justify-between text-sm">
          <button
            onClick={() => fill("admin")}
            className="rounded-lg border border-zinc-200 px-3 py-1 hover:bg-zinc-50"
            type="button"
          >
            Fill admin
          </button>
          <button
            onClick={() => fill("employee")}
            className="rounded-lg border border-zinc-200 px-3 py-1 hover:bg-zinc-50"
            type="button"
          >
            Fill employee
          </button>
        </div>
      </div>
    </div>
  );
}
