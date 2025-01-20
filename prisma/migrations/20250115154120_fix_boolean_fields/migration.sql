/*
  Warnings:

  - You are about to drop the column `is_Admin` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `is_CoLeader` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `is_Leader` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "is_Admin",
DROP COLUMN "is_CoLeader",
DROP COLUMN "is_Leader",
ADD COLUMN     "isAdmin" BOOLEAN,
ADD COLUMN     "isCoLeader" BOOLEAN,
ADD COLUMN     "isLeader" BOOLEAN;
