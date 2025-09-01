"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/store/auth.store";

function NavItem({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const active = pathname?.startsWith(href);
  return (
    <Link
      href={href}
      className={`px-3 py-1 rounded-lg text-sm transition ${
        active
          ? "bg-white text-zinc-900"
          : "text-white/80 hover:text-white hover:bg-white/10"
      }`}
    >
      {children}
    </Link>
  );
}

export default function AppHeader() {
  const user = useAuth((s) => s.user);
  const logout = useAuth((s) => s.logout);
  const router = useRouter();

  const onLogout = () => {
    logout();
    router.replace("/login");
  };

  return (
    <header className="sticky top-0 z-20 border-b bg-gradient-to-r from-zinc-900 to-zinc-800 text-white backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-md bg-white/15" />
          <h1 className="text-base font-semibold">WeLink Parking</h1>
        </Link>

        {/* Nav */}
        <nav className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 p-1">
          <NavItem href="/gate/gate_1">Gate</NavItem>
          <NavItem href="/checkpoint">Checkpoint</NavItem>
          <NavItem href="/admin">Admin</NavItem>
        </nav>

        {/* User / Logout */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <div className="hidden text-sm md:block">
                <div className="leading-4">
                  <span className="font-medium">{user.name || user.username}</span>
                </div>
                <div className="text-xs text-white/70">{user.role}</div>
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-xs uppercase">
                {(user.name || user.username || "A").slice(0, 2)}
              </div>
              <button
                onClick={onLogout}
                className="rounded-lg border border-white/15 bg-white/10 px-3 py-1 text-sm hover:bg-white/20"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-lg border border-white/15 bg-white/10 px-3 py-1 text-sm hover:bg-white/20"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
