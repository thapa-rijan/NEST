-- CreateTable
CREATE TABLE "BookAssignment" (
    "id" SERIAL NOT NULL,
    "bookId" INTEGER NOT NULL,
    "libraryUserId" INTEGER NOT NULL,
    "assignedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "dueDate" TIMESTAMP(3) NOT NULL,
    "returnedAt" TIMESTAMP(3),
    "status" TEXT NOT NULL DEFAULT 'BORROWED',

    CONSTRAINT "BookAssignment_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "BookAssignment" ADD CONSTRAINT "BookAssignment_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "Book"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BookAssignment" ADD CONSTRAINT "BookAssignment_libraryUserId_fkey" FOREIGN KEY ("libraryUserId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
