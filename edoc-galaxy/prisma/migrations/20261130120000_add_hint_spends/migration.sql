-- CreateTable
CREATE TABLE "hint_spends" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "encounterId" TEXT NOT NULL,
    "level" SMALLINT NOT NULL,
    "stars" SMALLINT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "hint_spends_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "hint_spends_userId_encounterId_level_key" ON "hint_spends"("userId", "encounterId", "level");

-- AddForeignKey
ALTER TABLE "hint_spends" ADD CONSTRAINT "hint_spends_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

