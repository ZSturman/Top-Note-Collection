/*
  Warnings:

  - Made the column `dateCreated` on table `Postit` required. This step will fail if there are existing NULL values in that column.
  - Made the column `dateUpdated` on table `Postit` required. This step will fail if there are existing NULL values in that column.
  - Made the column `dateCreated` on table `Sheet` required. This step will fail if there are existing NULL values in that column.
  - Made the column `dateUpdated` on table `Sheet` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Postit" ADD COLUMN     "skipCount" INTEGER NOT NULL DEFAULT 0,
ALTER COLUMN "dateCreated" SET NOT NULL,
ALTER COLUMN "dateUpdated" SET NOT NULL;

-- AlterTable
ALTER TABLE "Sheet" ALTER COLUMN "dateCreated" SET NOT NULL,
ALTER COLUMN "dateUpdated" SET NOT NULL;
