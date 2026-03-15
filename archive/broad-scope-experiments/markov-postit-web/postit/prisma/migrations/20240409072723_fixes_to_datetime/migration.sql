/*
  Warnings:

  - Made the column `dateDeleted` on table `Postit` required. This step will fail if there are existing NULL values in that column.
  - Made the column `dateSkipped` on table `Postit` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Postit" ALTER COLUMN "dateDeleted" SET NOT NULL,
ALTER COLUMN "dateDeleted" SET DEFAULT CURRENT_TIMESTAMP,
ALTER COLUMN "dateSkipped" SET NOT NULL,
ALTER COLUMN "dateSkipped" SET DEFAULT CURRENT_TIMESTAMP;
