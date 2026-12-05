
"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";

import { db } from "@/lib/db";
import { requireAdmin } from "@/server/auth/require-admin";

type DeleteAdminTransactionResult =
  | { success: true }
  | { success: false; error: string };

export async function deleteAdminTransactionAction(
  transactionId: string
): Promise<DeleteAdminTransactionResult> {
  const admin = await requireAdmin();

  if (admin.role !== "SUPER_ADMIN") {
    return {
      success: false,
      error: "Only Super Admins can delete transactions.",
    };
  }

  if (!transactionId || typeof transactionId !== "string") {
    return {
      success: false,
      error: "Invalid transaction.",
    };
  }

  try {
    await db.$transaction(
      async (tx) => {
        const transaction = await tx.transaction.findUnique({
          where: { id: transactionId },
          select: {
            id: true,
            userId: true,
            accountId: true,
            reference: true,
            type: true,
            status: true,
            amount: true,
            title: true,
            account: {
              select: {
                id: true,
                userId: true,
              },
            },
            user: {
              select: {
                role: true,
              },
            },
          },
        });

        if (!transaction) {
          throw new Error("TRANSACTION_NOT_FOUND");
        }

        if (
          transaction.status !== "COMPLETED" ||
          transaction.user.role !== "USER" ||
          transaction.account.userId !== transaction.userId
        ) {
          throw new Error("TRANSACTION_NOT_ELIGIBLE");
        }

        const creationAudit = await tx.auditLog.findFirst({
          where: {
            action: "ADMIN_TRANSACTION_CREATED",
            targetType: "TRANSACTION",
            targetId: transaction.id,
          },
          select: { id: true },
        });

        if (!creationAudit) {
          throw new Error("NOT_ADMIN_CREATED");
        }

        const amount = transaction.amount;

        if (transaction.type === "CREDIT") {
          const reversal = await tx.account.updateMany({
            where: {
              id: transaction.accountId,
              userId: transaction.userId,
              balance: {
                gte: amount,
              },
            },
            data: {
              balance: {
                decrement: amount,
              },
            },
          });

          if (reversal.count !== 1) {
            throw new Error("INSUFFICIENT_BALANCE");
          }
        } else {
          await tx.account.update({
            where: {
              id: transaction.accountId,
            },
            data: {
              balance: {
                increment: amount,
              },
            },
          });
        }

        await tx.transaction.delete({
          where: {
            id: transaction.id,
          },
        });

        await tx.auditLog.create({
          data: {
            adminId: admin.id,
            action: "ADMIN_TRANSACTION_DELETED",
            targetType: "TRANSACTION",
            targetId: transaction.id,
            description: `${transaction.type} transaction ${transaction.reference} deleted by Super Admin.`,
            beforeData: {
              transactionId: transaction.id,
              reference: transaction.reference,
              userId: transaction.userId,
              accountId: transaction.accountId,
              type: transaction.type,
              amount: amount.toString(),
              status: transaction.status,
              title: transaction.title,
            },
          },
        });
      },
      {
        isolationLevel: Prisma.TransactionIsolationLevel.Serializable,
      }
    );

    revalidatePath("/");
    revalidatePath("/transactions");
    revalidatePath("/notifications");
    revalidatePath("/admin");
    revalidatePath("/admin/users");
    revalidatePath("/admin/transactions");

    return { success: true };
  } catch (error) {
    console.error("Delete admin transaction error:", error);

    if (error instanceof Error) {
      if (error.message === "TRANSACTION_NOT_FOUND") {
        return {
          success: false,
          error: "Transaction not found.",
        };
      }

      if (error.message === "TRANSACTION_NOT_ELIGIBLE") {
        return {
          success: false,
          error: "Only completed customer transactions can be deleted.",
        };
      }

      if (error.message === "NOT_ADMIN_CREATED") {
        return {
          success: false,
          error: "This transaction was not created through the admin transaction form.",
        };
      }

      if (error.message === "INSUFFICIENT_BALANCE") {
        return {
          success: false,
          error: "This credit cannot be removed because the customer has already spent some of the credited funds.",
        };
      }
    }

    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2034"
    ) {
      return {
        success: false,
        error: "The account changed while deleting this transaction. Please try again.",
      };
    }

    return {
      success: false,
      error: "Unable to delete transaction.",
    };
  }
}
