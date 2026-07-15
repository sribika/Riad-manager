"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <Link href="/" className="text-2xl font-semibold text-zinc-900 hover:text-zinc-700 dark:text-zinc-50 dark:hover:text-zinc-200">
          Riad Manager
        </Link>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Browse riads and reserve rooms with a fast public booking experience.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/admin/riads" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50">
          Admin
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}
