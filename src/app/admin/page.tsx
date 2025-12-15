import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import AssetManager from "@/components/admin/AssetManager";
import RosterManager from "@/components/admin/RosterManager";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function AdminPage() {
    const session = await getServerSession();

    // Basic protection
    if (!session) {
        redirect("/api/auth/signin?callbackUrl=/admin");
    }

    return (
        <div className="min-h-screen bg-black text-white p-6 md:p-12 font-sans">
            <header className="mb-12 border-b border-zinc-800 pb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tighter uppercase mb-2">
                        LJ Esports <span className="text-zinc-500">Admin</span>
                    </h1>
                    <p className="text-zinc-400">Content Management System</p>
                </div>
                <Link
                    href="/"
                    className="text-sm text-zinc-500 hover:text-white flex items-center gap-2 transition-colors"
                >
                    <ArrowLeft size={16} /> Back to Site
                </Link>
            </header>

            <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
                <section>
                    <h2 className="text-xl font-bold text-emerald-500 mb-4 uppercase tracking-wider">
                        Step 1: Assets
                    </h2>
                    <AssetManager />
                </section>

                <section>
                    <h2 className="text-xl font-bold text-blue-500 mb-4 uppercase tracking-wider">
                        Step 2: Data
                    </h2>
                    <RosterManager />
                </section>
            </main>
        </div>
    );
}
