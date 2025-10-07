import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export default async function handler(req, res) {
  if (req.method === "GET") {
    const categorias = await prisma.categoria.findMany();
    res.status(200).json(categorias);
  } else {
    res.status(405).end();
  }
}