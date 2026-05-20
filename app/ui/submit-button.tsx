"use client";

import { useFormStatus } from "react-dom";

export default function SubmitButton() {
  // Client Component: memakai hook browser/form status untuk state pending.
  const { pending } = useFormStatus();

  return (
    <button
      className="h-11 w-full rounded-md bg-zinc-950 px-4 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-400"
      disabled={pending}
      type="submit"
    >
      {pending ? "Memproses..." : "Login"}
    </button>
  );
}
