/*
  Warnings:

  - The values [CARD_ASSIGNMENT] on the enum `ACTIVITY_TYPE` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `boardId` on the `Card` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `List` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[userId,boardId]` on the table `BoardMember` will be added. If there are existing duplicate values, this will fail.
  - Made the column `cardId` on table `Activity` required. This step will fail if there are existing NULL values in that column.
  - Made the column `fileType` on table `Attachment` required. This step will fail if there are existing NULL values in that column.
  - Made the column `fileSize` on table `Attachment` required. This step will fail if there are existing NULL values in that column.
  - Made the column `backgroundUrl` on table `Board` required. This step will fail if there are existing NULL values in that column.
  - Made the column `dueDate` on table `Card` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `name` to the `List` table without a default value. This is not possible if the table is not empty.
  - Made the column `logoUrl` on table `Organization` required. This step will fail if there are existing NULL values in that column.
  - Made the column `avatarUrl` on table `User` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "ACTIVITY_TYPE_new" AS ENUM ('BOARD_CREATED', 'LIST_CREATED', 'LIST_ARCHIVED', 'CARD_CREATED', 'CARD_ASSIGNEMNT', 'CARD_ARCHIVED', 'COMMENT_ADDED', 'ATTCHAMENT_ADDED');
ALTER TABLE "Activity" ALTER COLUMN "type" TYPE "ACTIVITY_TYPE_new" USING ("type"::text::"ACTIVITY_TYPE_new");
ALTER TYPE "ACTIVITY_TYPE" RENAME TO "ACTIVITY_TYPE_old";
ALTER TYPE "ACTIVITY_TYPE_new" RENAME TO "ACTIVITY_TYPE";
DROP TYPE "public"."ACTIVITY_TYPE_old";
COMMIT;

-- DropForeignKey
ALTER TABLE "Activity" DROP CONSTRAINT "Activity_cardId_fkey";

-- DropForeignKey
ALTER TABLE "Card" DROP CONSTRAINT "Card_boardId_fkey";

-- DropForeignKey
ALTER TABLE "Card" DROP CONSTRAINT "Card_listId_fkey";

-- DropForeignKey
ALTER TABLE "CardLabel" DROP CONSTRAINT "CardLabel_cardId_fkey";

-- DropForeignKey
ALTER TABLE "CardLabel" DROP CONSTRAINT "CardLabel_labelId_fkey";

-- DropForeignKey
ALTER TABLE "Label" DROP CONSTRAINT "Label_boardId_fkey";

-- DropIndex
DROP INDEX "BoardMember_boardId_userId_key";

-- DropIndex
DROP INDEX "List_title_key";

-- AlterTable
ALTER TABLE "Activity" ALTER COLUMN "cardId" SET NOT NULL;

-- AlterTable
ALTER TABLE "Attachment" ALTER COLUMN "fileType" SET NOT NULL,
ALTER COLUMN "fileSize" SET NOT NULL;

-- AlterTable
ALTER TABLE "Board" ALTER COLUMN "backgroundUrl" SET NOT NULL,
ALTER COLUMN "isTemplate" SET DEFAULT false;

-- AlterTable
ALTER TABLE "BoardMember" ALTER COLUMN "role" SET DEFAULT 'VIEWER';

-- AlterTable
ALTER TABLE "Card" DROP COLUMN "boardId",
ALTER COLUMN "dueDate" SET NOT NULL;

-- AlterTable
ALTER TABLE "CheckListItem" ALTER COLUMN "isChecked" SET DEFAULT false;

-- AlterTable
ALTER TABLE "List" DROP COLUMN "title",
ADD COLUMN     "name" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Organization" ALTER COLUMN "logoUrl" SET NOT NULL;

-- AlterTable
ALTER TABLE "OrganizationMember" ALTER COLUMN "role" SET DEFAULT 'MEMBER';

-- AlterTable
ALTER TABLE "User" ALTER COLUMN "avatarUrl" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "BoardMember_userId_boardId_key" ON "BoardMember"("userId", "boardId");

-- AddForeignKey
ALTER TABLE "Card" ADD CONSTRAINT "Card_listId_fkey" FOREIGN KEY ("listId") REFERENCES "List"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Label" ADD CONSTRAINT "Label_boardId_fkey" FOREIGN KEY ("boardId") REFERENCES "Board"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CardLabel" ADD CONSTRAINT "CardLabel_cardId_fkey" FOREIGN KEY ("cardId") REFERENCES "Card"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CardLabel" ADD CONSTRAINT "CardLabel_labelId_fkey" FOREIGN KEY ("labelId") REFERENCES "Label"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Activity" ADD CONSTRAINT "Activity_cardId_fkey" FOREIGN KEY ("cardId") REFERENCES "Card"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
