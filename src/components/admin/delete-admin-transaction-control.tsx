
"use client";

import { useState } from "react";

import { useAppLoader } from "@/components/feedback/loading-provider";
import { deleteAdminTransactionAction } from "@/server/actions/delete-admin-transaction";

interface DeleteAdminTransactionControlProps {
    transactionId: string;
    transactionTitle: string;
}

export function DeleteAdminTransactionControl({
    transactionId,
    transactionTitle,
}: DeleteAdminTransactionControlProps) {
    const { showLoader, hideLoader } = useAppLoader();

    const [error, setError] = useState<string | null>(null);
    const [deleting, setDeleting] = useState(false);

    async function handleDelete() {
        if (deleting) return;

        const confirmed = window.confirm(
            `Are you sure you want to delete "${transactionTitle}"?\n\nThe account balance will be adjusted automatically. This action cannot be undone.`
        );

        if (!confirmed) return;

        setError(null);
        setDeleting(true);
        showLoader();

        try {
            const result =
                await deleteAdminTransactionAction(transactionId);

            hideLoader();

            if (!result.success) {
                setError(result.error);
                setDeleting(false);
                return;
            }

            window.location.reload();
        } catch (error) {
            console.error("Delete transaction error:", error);

            hideLoader();
            setError("Unable to delete transaction.");
            setDeleting(false);
        }
    }

    return (
        <div className="flex flex-col items-start gap-2">
            <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="rounded-full border border-red-200 px-4 py-2 text-xs font-bold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {deleting ? "Deleting..." : "Delete"}
            </button>

            {error && (
                <p className="max-w-[220px] text-xs text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}
