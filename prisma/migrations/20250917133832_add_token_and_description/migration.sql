/*
  Warnings:

  - A unique constraint covering the columns `[token]` on the table `Local` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "public"."Local" ADD COLUMN     "token" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Local_token_key" ON "public"."Local"("token");
