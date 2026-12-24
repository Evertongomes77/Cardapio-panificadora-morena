/*
  Warnings:

  - Made the column `imagem_public_id` on table `Produto` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Produto" ALTER COLUMN "imagem_public_id" SET NOT NULL;
