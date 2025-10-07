import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export default async function handler(req, res) {
  const { token } = req.query;

  if (req.method === "GET") {
    try {
      const local = await prisma.local.findUnique({
        where: { token },
      });

      if (!local) return res.status(404).json({ error: "Token inválido" });

      res.status(200).json(local);
    } catch (error) {
      console.error("Error al buscar local por token:", error);
      res.status(500).json({ error: "Error interno" });
    }
  } else {
    res.status(405).json({ error: "Método no permitido" });
  }
}