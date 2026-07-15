import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <SiteHeader />
      <div className="flex">
        <aside className="w-64 border-r border-zinc-200 bg-white px-6 py-8 dark:border-zinc-800 dark:bg-zinc-900">
          <nav className="space-y-1">
            <Link
              href="/admin/riads"
              className="block rounded-lg px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-100 dark:text-zinc-50 dark:hover:bg-zinc-800"
            >
              Riads
            </Link>
          </nav>
        </aside>
        <main className="flex-1 px-8 py-8">{children}</main>
      </div>
    </div>
  );
}
