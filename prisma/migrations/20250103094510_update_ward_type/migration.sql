/*
  Warnings:

  - Added the required column `ward` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "ward",
ADD COLUMN     "ward" INTEGER NOT NULL;
