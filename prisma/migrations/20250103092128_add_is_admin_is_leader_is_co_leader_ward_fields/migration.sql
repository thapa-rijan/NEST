-- AlterTable
ALTER TABLE "User" ADD COLUMN     "is_Admin" BOOLEAN,
ADD COLUMN     "is_CoLeader" BOOLEAN,
ADD COLUMN     "is_Leader" BOOLEAN,
ADD COLUMN     "ward" TEXT;
