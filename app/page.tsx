import { redirect } from "next/navigation";
import { Suspense } from "react";
import { loginAction } from "@/app/actions";
import SubmitButton from "@/app/ui/submit-button";
import { demoCredentials, getSession } from "@/lib/auth";

type LoginPageProps = {
  searchParams: Promise<{
    error?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  // Server Component: shell halaman login. Tidak membaca runtime data langsung.
  return (
    <Suspense fallback={<LoginFallback />}>
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}

async function LoginContent({ searchParams }: LoginPageProps) {
  // Server Component: membaca session dari cookies() dan searchParams request.
  const session = await getSession();

  if (session) {
    redirect("/dashboard");
  }

  const { error } = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-100 px-6 py-12 text-zinc-950">
      <section className="w-full max-w-sm rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
        <div className="mb-8">
          <p className="text-sm font-medium text-zinc-500">Welcome back</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">
            Login ke akun
          </h1>
          <p className="mt-3 text-sm leading-6 text-zinc-500">
            Demo hardcoded: {demoCredentials.email} /{" "}
            {demoCredentials.password}
          </p>
        </div>

        {error === "invalid" ? (
          <p className="mb-5 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            Email atau password salah.
          </p>
        ) : null}

        <form action={loginAction} className="space-y-5">
          <label className="block">
            <span className="text-sm font-medium text-zinc-700">Email</span>
            <input
              className="mt-2 h-11 w-full rounded-md border border-zinc-300 px-3 text-sm outline-none transition focus:border-zinc-900"
              type="email"
              name="email"
              defaultValue={demoCredentials.email}
              placeholder="nama@email.com"
              required
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-zinc-700">Password</span>
            <input
              className="mt-2 h-11 w-full rounded-md border border-zinc-300 px-3 text-sm outline-none transition focus:border-zinc-900"
              type="password"
              name="password"
              defaultValue={demoCredentials.password}
              placeholder="Masukkan password"
              required
            />
          </label>

          <SubmitButton />
        </form>
      </section>
    </main>
  );
}

function LoginFallback() {
  // Server Component: fallback statis saat runtime data sedang dibaca.
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-100 px-6 py-12 text-zinc-950">
      <section className="w-full max-w-sm rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
        <div className="h-6 w-32 rounded bg-zinc-200" />
        <div className="mt-3 h-8 w-48 rounded bg-zinc-200" />
        <div className="mt-8 space-y-5">
          <div className="h-11 rounded-md bg-zinc-100" />
          <div className="h-11 rounded-md bg-zinc-100" />
          <div className="h-11 rounded-md bg-zinc-950" />
        </div>
      </section>
    </main>
  );
}
