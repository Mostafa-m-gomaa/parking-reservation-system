"use client";
import Link from "next/link";
import { Protected } from "@/components/Protected";
import { useAuth } from "@/store/auth.store";

export default function AdminHome() {
  const user = useAuth((s) => s.user);

  return (
    <Protected role="admin">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl border bg-gradient-to-br from-zinc-900 to-zinc-800 p-6 text-white">
        <h1 className="text-2xl font-semibold">Admin Console</h1>
        <p className="mt-1 text-white/70">
          Manage users, live parking state, and operational controls.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-white/10 px-2 py-1">
            Signed in as{" "}
            <span className="font-medium">
              {user?.name ?? user?.username ?? "admin"}
            </span>
          </span>
          <span className="rounded-full bg-white/10 px-2 py-1">Role: Admin</span>
        </div>

        {/* subtle glow */}
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
      </section>

      {/* Cards */}
      <section className="mt-6 grid gap-4 md:grid-cols-3">
        <AdminCard
          href="/admin/reports"
          title="Parking State Report"
          desc="Zones, occupancy & availability in real-time."
          badge="Live"
        />
        <AdminCard
          href="/admin/employees"
          title="Employees"
          desc="Create and manage checkpoint users."
        />
        <AdminCard
          href="/admin/control"
          title="Control Panel"
          desc="Open/close zones, update rates, rush & vacations."
        />
      </section>
    </Protected>
  );
}

function AdminCard({
  href,
  title,
  desc,
  badge,
}: {
  href: string;
  title: string;
  desc: string;
  badge?: string;
}) {
  return (
    <Link
      href={href}
      className="group block rounded-2xl border bg-white p-5 shadow-sm outline-none transition-all hover:-translate-y-0.5 hover:shadow-lg focus:ring-2 focus:ring-black"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold">{title}</h3>
        {badge && (
          <span className="rounded-full bg-zinc-900 px-2 py-0.5 text-xs text-white group-hover:bg-zinc-700">
            {badge}
          </span>
        )}
      </div>
      <p className="mt-2 text-sm text-zinc-600">{desc}</p>
      <div className="mt-4 inline-flex items-center gap-2 text-sm text-zinc-700">
        <span className="transition-transform group-hover:translate-x-0.5">
          Open
        </span>
        <svg
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M5 12h14" />
          <path d="M13 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  );
}
