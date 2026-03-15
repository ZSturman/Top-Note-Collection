/*
  Warnings:

  - You are about to drop the column `deletedAt` on the `Postit` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Postit" DROP COLUMN "deletedAt",
ADD COLUMN     "dateDeleted" TIMESTAMP(3),
ADD COLUMN     "dateSkipped" TIMESTAMP(3),
ADD COLUMN     "inQueue" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "timeInQueue" INTEGER NOT NULL DEFAULT 0;
