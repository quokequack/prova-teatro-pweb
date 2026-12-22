-- CreateTable
CREATE TABLE "Teatro" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nome" TEXT NOT NULL,
    "cidade" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Espetaculo" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "titulo" TEXT NOT NULL,
    "data" TEXT NOT NULL,
    "lotacao" INTEGER NOT NULL,
    "teatroId" INTEGER NOT NULL,
    CONSTRAINT "Espetaculo_teatroId_fkey" FOREIGN KEY ("teatroId") REFERENCES "Teatro" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Espectador" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Bilhete" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "espectadorId" INTEGER NOT NULL,
    "espetaculoId" INTEGER NOT NULL,
    CONSTRAINT "Bilhete_espectadorId_fkey" FOREIGN KEY ("espectadorId") REFERENCES "Espectador" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Bilhete_espetaculoId_fkey" FOREIGN KEY ("espetaculoId") REFERENCES "Espetaculo" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Espectador_email_key" ON "Espectador"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Bilhete_espectadorId_espetaculoId_key" ON "Bilhete"("espectadorId", "espetaculoId");
