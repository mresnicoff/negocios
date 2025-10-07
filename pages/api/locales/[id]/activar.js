import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === "POST") {
    const { descripcion, imagenes } = req.body;

    if (!descripcion || !Array.isArray(imagenes)) {
      return res.status(400).json({ error: "Datos incompletos" });
    }

    try {
      // Guardar descripción
      await prisma.local.update({
        where: { id: parseInt(id) },
        data: { descripcion },
      });

      // Guardar imágenes (si usás modelo Imagen)
      await Promise.all(
        imagenes.map((url) =>
          prisma.imagen.create({
            data: {
              url,
              localId: parseInt(id),
            },
          })
        )
      );

      res.status(200).json({ ok: true });
    } catch (error) {
      console.error("Error al activar local:", error);
      res.status(500).json({ error: "Error interno" });
    }
  } else {
    res.status(405).json({ error: "Método no permitido" });
  }
}