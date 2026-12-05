
-- Remove the restrictive foreign key.
ALTER TABLE "AuditLog"
DROP CONSTRAINT "AuditLog_adminId_fkey";

-- Allow historical audit records to survive user deletion.
ALTER TABLE "AuditLog"
ALTER COLUMN "adminId" DROP NOT NULL;

-- Preserve audit records while detaching deleted users.
ALTER TABLE "AuditLog"
ADD CONSTRAINT "AuditLog_adminId_fkey"
FOREIGN KEY ("adminId")
REFERENCES "User"("id")
ON DELETE SET NULL
ON UPDATE CASCADE;
