/*
  Warnings:

  - You are about to drop the `animais` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `animais` DROP FOREIGN KEY `animais_idCategoria_fkey`;

-- DropTable
DROP TABLE `animais`;
