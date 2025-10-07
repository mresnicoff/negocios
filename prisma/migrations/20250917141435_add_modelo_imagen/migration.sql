-- AlterTable
ALTER TABLE "public"."Local" ADD COLUMN     "descripcion" TEXT;

-- CreateTable
CREATE TABLE "public"."Imagen" (
    "id" SERIAL NOT NULL,
    "url" TEXT NOT NULL,
    "localId" INTEGER NOT NULL,

    CONSTRAINT "Imagen_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."Imagen" ADD CONSTRAINT "Imagen_localId_fkey" FOREIGN KEY ("localId") REFERENCES "public"."Local"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
