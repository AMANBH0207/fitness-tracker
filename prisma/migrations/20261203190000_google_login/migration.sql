ALTER TABLE `User` MODIFY COLUMN `password` VARCHAR(191) NULL;
ALTER TABLE `User` ADD COLUMN `googleSubject` VARCHAR(191) NULL;
CREATE UNIQUE INDEX `User_googleSubject_key` ON `User` (`googleSubject`);
