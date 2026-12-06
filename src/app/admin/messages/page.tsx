
import Link from "next/link";
import {
    ArrowLeft,
    Headphones,
    MessageSquare,
    ShieldCheck,
    Sparkles,
} from "lucide-react";

import { AdminSupportInbox } from "@/components/admin/admin-support-inbox";
import { requireAdmin } from "@/server/auth/require-admin";
import { getAdminSupport } from "@/server/queries/get-admin-support";
import { cleanupResolvedSupportConversations } from "@/server/services/cleanup-support-conversations";

export default async function AdminMessagesPage() {
    const admin = await requireAdmin();

    await cleanupResolvedSupportConversations();

    const conversations = await getAdminSupport(admin);

    const unreadCount = conversations.reduce(
        (total, conversation) =>
            total +
            conversation.messages.filter(
                (message) =>
                    message.senderRole === "USER" &&
                    !message.readAt
            ).length,
        0
    );

    const isSuperAdmin = admin.role === "SUPER_ADMIN";

    return (
        <main className="min-h-screen bg-[#f5f7fa] px-4 py-8 text-[#172b3a] sm:px-6 lg:px-8">
            <div className="mx-auto w-full max-w-[1200px]">

                {/* Navigation */}
                <div className="flex items-center justify-between">
                    <Link
                        href="/admin"
                        className="group inline-flex items-center gap-2 text-sm font-semibold text-[#64748b] transition-colors hover:text-[#087e8b]"
                    >
                        <ArrowLeft
                            size={17}
                            className="transition-transform group-hover:-translate-x-1"
                        />
                        Back to dashboard
                    </Link>

                    <div className="hidden items-center gap-2 rounded-full border border-[#e5eaf0] bg-white px-3 py-2 sm:flex">
                        <ShieldCheck
                            size={15}
                            className="text-[#087e8b]"
                        />
                        <span className="text-xs font-semibold tracking-wide text-[#64748b]">
                            ADMIN SUPPORT
                        </span>
                    </div>
                </div>

                {/* Page heading */}
                <section className="mt-10">
                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                        <div>
                            <div className="mb-4 flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#e3f4f3] text-[#087e8b]">
                                    <Headphones size={17} />
                                </div>

                                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#087e8b]">
                                    Customer experience
                                </span>
                            </div>

                            <h1 className="text-3xl font-bold tracking-tight text-[#142d3b] sm:text-4xl">
                                Messages
                            </h1>

                            <p className="mt-3 max-w-xl text-sm leading-6 text-[#7b8997] sm:text-base">
                                {isSuperAdmin
                                    ? "Manage customer conversations, respond to enquiries, and keep every interaction on track."
                                    : "Stay connected with your assigned customers and manage their support conversations."}
                            </p>
                        </div>

                        {/* Unread indicator */}
                        <div className="flex items-center gap-3 rounded-2xl border border-[#e7edf1] bg-white px-5 py-4 shadow-[0_4px_20px_rgba(15,41,55,0.03)]">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e9f5f5] text-[#087e8b]">
                                <MessageSquare size={20} />
                            </div>

                            <div>
                                <p className="text-2xl font-bold leading-none text-[#173743]">
                                    {unreadCount}
                                </p>
                                <p className="mt-1 text-xs font-medium text-[#84919e]">
                                    Unread messages
                                </p>
                            </div>

                            {unreadCount > 0 && (
                                <span className="ml-2 h-2 w-2 rounded-full bg-[#0d9488]" />
                            )}
                        </div>
                    </div>
                </section>

                {/* Support workspace */}
                <section className="mt-9">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-sm font-bold text-[#243b49]">
                                Support inbox
                            </h2>
                            <p className="mt-1 text-xs text-[#94a3b0]">
                                Customer conversations and enquiries
                            </p>
                        </div>

                        <div className="flex items-center gap-2 text-xs font-medium text-[#84919e]">
                            <Sparkles
                                size={14}
                                className="text-[#0d9488]"
                            />
                            Customer care workspace
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-[#e6ebf0] bg-white shadow-[0_8px_35px_rgba(15,41,55,0.045)]">
                        <AdminSupportInbox
                            conversations={conversations}
                        />
                    </div>
                </section>

                {/* Footer note */}
                <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#a0acb7]">
                    <ShieldCheck size={14} />
                    <span>
                        Secure customer support management
                    </span>
                </div>
            </div>
        </main>
    );
}
