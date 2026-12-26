-- CreateTable
CREATE TABLE "ConviteAdmin" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "token_hash" TEXT NOT NULL,
    "admin_id" INTEGER NOT NULL,
    "expira_em" TIMESTAMP(6) NOT NULL,
    "utilizado_em" TIMESTAMP(6),
    "criado_em" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ConviteAdmin_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ConviteAdmin_token_hash_key" ON "ConviteAdmin"("token_hash");

-- CreateIndex
CREATE INDEX "ConviteAdmin_email_idx" ON "ConviteAdmin"("email");

-- CreateIndex
CREATE INDEX "ConviteAdmin_admin_id_idx" ON "ConviteAdmin"("admin_id");

-- AddForeignKey
ALTER TABLE "ConviteAdmin" ADD CONSTRAINT "ConviteAdmin_admin_id_fkey" FOREIGN KEY ("admin_id") REFERENCES "Admin"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
