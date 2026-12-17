/*
  Warnings:

  - You are about to drop the column `name` on the `List` table. All the data in the column will be lost.
  - Added the required column `title` to the `List` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Activity" DROP CONSTRAINT "Activity_cardId_fkey";

-- AlterTable
ALTER TABLE "Activity" ALTER COLUMN "cardId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Attachment" ALTER COLUMN "fileType" DROP NOT NULL,
ALTER COLUMN "fileSize" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Board" ALTER COLUMN "backgroundUrl" DROP NOT NULL;

-- AlterTable
ALTER TABLE "BoardMember" ALTER COLUMN "role" DROP DEFAULT;

-- AlterTable
ALTER TABLE "Card" ALTER COLUMN "dueDate" DROP NOT NULL;

-- AlterTable
ALTER TABLE "List" DROP COLUMN "name",
ADD COLUMN     "title" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "OrganizationMember" ALTER COLUMN "role" DROP DEFAULT;

-- AlterTable
ALTER TABLE "User" ALTER COLUMN "avatarUrl" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Activity" ADD CONSTRAINT "Activity_cardId_fkey" FOREIGN KEY ("cardId") REFERENCES "Card"("id") ON DELETE SET NULL ON UPDATE CASCADE;
