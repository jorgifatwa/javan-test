import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { logoutAction } from "@/app/actions";
import { getSession } from "@/lib/auth";
import { getDashboardStats } from "@/lib/dashboard-data";

const menuItems = [
  { label: "Overview", href: "/dashboard" },
  { label: "Users", href: "/dashboard#users" },
  { label: "Reports", href: "/dashboard#reports" },
];

export default function DashboardPage() {
  // Server Component: shell dashboard. Runtime data dibaca di child dalam Suspense.
  return (
    <Suspense fallback={<DashboardFallback />}>
      <DashboardContent />
    </Suspense>
  );
}

async function DashboardContent() {
  // Server Component: membaca session dari cookies() dan data cached dashboard.
  const session = await getSession();

  if (!session) {
    redirect("/");
  }

  const stats = await getDashboardStats();

  return (
    <main className="flex min-h-screen bg-zinc-100 text-zinc-950">
      <aside className="flex w-64 shrink-0 flex-col border-r border-zinc-200 bg-white px-4 py-6">
        <div className="px-3">
          <p className="text-sm font-medium text-zinc-500">Dashboard</p>
          <h1 className="mt-1 text-xl font-semibold tracking-tight">Admin</h1>
        </div>

        <nav className="mt-8 space-y-1">
          {menuItems.map((item, index) => (
            <Link
              className={`block rounded-md px-3 py-2 text-sm font-medium transition ${
                index === 0
                  ? "bg-zinc-950 text-white"
                  : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950"
              }`}
              href={item.href}
              key={item.label}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <form action={logoutAction} className="mt-auto px-3">
          <button
            className="w-full rounded-md border border-zinc-200 px-3 py-2 text-left text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-950"
            type="submit"
          >
            Logout
          </button>
        </form>
      </aside>

      <section className="flex flex-1 flex-col">
        <header className="border-b border-zinc-200 bg-white px-8 py-5">
          <p className="text-sm font-medium text-zinc-500">
            Selamat datang, {session.name}
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight">
            Ringkasan dashboard
          </h2>
        </header>

        <div className="grid gap-4 p-8 md:grid-cols-3">
          {stats.map((stat) => (
            <article
              className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm"
              id={stat.id}
              key={stat.id}
            >
              <p className="text-sm font-medium text-zinc-500">{stat.label}</p>
              <p className="mt-3 text-3xl font-semibold">{stat.value}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function DashboardFallback() {
  // Server Component: fallback statis saat session request sedang diperiksa.
  return (
    <main className="flex min-h-screen bg-zinc-100 text-zinc-950">
      <aside className="flex w-64 shrink-0 flex-col border-r border-zinc-200 bg-white px-4 py-6">
        <div className="px-3">
          <div className="h-4 w-24 rounded bg-zinc-200" />
          <div className="mt-3 h-7 w-20 rounded bg-zinc-200" />
        </div>
        <div className="mt-8 space-y-2 px-3">
          <div className="h-9 rounded-md bg-zinc-950" />
          <div className="h-9 rounded-md bg-zinc-100" />
          <div className="h-9 rounded-md bg-zinc-100" />
        </div>
      </aside>

      <section className="flex flex-1 flex-col">
        <header className="border-b border-zinc-200 bg-white px-8 py-5">
          <div className="h-4 w-40 rounded bg-zinc-200" />
          <div className="mt-3 h-8 w-64 rounded bg-zinc-200" />
        </header>
        <div className="grid gap-4 p-8 md:grid-cols-3">
          <div className="h-32 rounded-lg border border-zinc-200 bg-white" />
          <div className="h-32 rounded-lg border border-zinc-200 bg-white" />
          <div className="h-32 rounded-lg border border-zinc-200 bg-white" />
        </div>
      </section>
    </main>
  );
}
