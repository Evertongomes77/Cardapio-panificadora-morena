-- This is an empty migration.

CREATE UNIQUE INDEX "ConviteAdmin_email_pendente_key"
ON "ConviteAdmin" ("email")
WHERE "utilizado_em" IS NULL;