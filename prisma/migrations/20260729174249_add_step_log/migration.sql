-- CreateTable
CREATE TABLE `StepLog` (
    `id` VARCHAR(191) NOT NULL,
    `steps` INTEGER NOT NULL,
    `distance` DOUBLE NULL,
    `calories` DOUBLE NULL,
    `duration` INTEGER NULL,
    `date` DATETIME(3) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `userId` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `StepLog` ADD CONSTRAINT `StepLog_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
