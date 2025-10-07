import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'POST') {
    try {
      const updated = await prisma.local.update({
        where: { id: parseInt(id) },
        data: {
          vistas: {
            increment: 1,
          },
        },
      });

      res.status(200).json({ vistas: updated.vistas });
    } catch (error) {
      console.error('Error al incrementar vistas:', error);
      res.status(500).json({ error: 'No se pudo actualizar vistas' });
    }
  } else {
    res.status(405).json({ error: 'Método no permitido' });
  }
}