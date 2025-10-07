import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.categoria.createMany({
    data: [
      { nombre: 'Panadería' },
      { nombre: 'Restaurante' },
      { nombre: 'Cafetería' },
      { nombre: 'Farmacia' },
      { nombre: 'Supermercado' },
    ],
    skipDuplicates: true, // evita errores si ya existen
  });

  console.log('Seed ejecutado correctamente');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => {
    prisma.$disconnect();
  });