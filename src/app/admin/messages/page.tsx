
import Link from "next/link";
import {
    ArrowLeft,
    Headphones,
} from "lucide-react";

import { AdminSupportInbox } from "@/components/admin/admin-support-inbox";
import { requireAdmin } from "@/server/auth/require-admin";
import { getAdminSupport } from "@/server/queries/get-admin-support";
import { cleanupResolvedSupportConversations } from "@/server/services/cleanup-support-conversations";

export default async function AdminMessagesPage() {
    const admin = await requireAdmin();

    await cleanupResolvedSupportConversations();

    const conversations = await getAdminSupport(admin);

    return (
        <main className="min-h-screen bg-[#f4f7f7] px-3 py-4 sm:px-5 sm:py-6 lg:px-8">
            <div className="mx-auto w-full max-w-[1500px]">

                {/* Compact navigation */}

                <header className="mb-5 flex items-center justify-between">
                    <Link
                        href="/admin"
                        className="group inline-flex items-center gap-2 text-sm font-semibold text-[#647b80] transition hover:text-[#087e8b]"
                    >
                        <ArrowLeft
                            size={17}
                            className="transition-transform group-hover:-translate-x-1"
                        />
                        Dashboard
                    </Link>

                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e2f1ee] text-[#087e8b]">
                            <Headphones size={17} />
                        </div>

                        <span className="text-sm font-bold tracking-tight text-[#294247]">
                            Support
                        </span>
                    </div>
                </header>

                {/* Messaging interface */}

                <div className="overflow-hidden rounded-2xl border border-[#e3eaea] bg-white shadow-[0_8px_35px_rgba(20,50,55,0.06)]">
                    <AdminSupportInbox
                        conversations={conversations}
                    />
                </div>

            </div>
        </main>
    );
}
