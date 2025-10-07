import { getServerSession } from 'next-auth/next';
import { authOptions } from '../auth/[...nextauth]';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(req, res) {
  const session = await getServerSession(req, res, authOptions);
  if (!session || !session.user?.email) {
    return res.status(401).json({ error: 'No autenticado' });
  }

  const localId = Number(req.query.id);
  if (isNaN(localId)) return res.status(400).json({ error: 'ID inválido' });

  const usuario = await prisma.usuario.findUnique({
    where: { email: session.user.email },
  });

  const local = await prisma.local.findUnique({
    where: { id: localId },
    include: { imagenes: true },
  });

  if (!local || local.usuarioId !== usuario.id) {
    return res.status(403).json({ error: 'No tenés acceso a este local' });
  }

  // ✅ GET: devolver el local con imágenes
  if (req.method === 'GET') {
    return res.status(200).json(local);
  }

  // ✅ PUT: actualizar nombre, descripción e imágenes
  if (req.method === 'PUT') {
    const { nombre, descripcion, horarios, imagenes } = req.body;

    if (!nombre || typeof descripcion !== 'string' || !Array.isArray(imagenes)) {
      return res.status(400).json({ error: 'Datos incompletos o inválidos' });
    }

    try {
      await prisma.local.update({
        where: { id: localId },
        data: { nombre, descripcion, horarios },
      });

      const actuales = local.imagenes.map((img) => img.id);
      const nuevasIds = imagenes.filter((img) => img.id).map((img) => img.id);
      const nuevasSinId = imagenes.filter((img) => !img.id && img.url);

      const aEliminar = actuales.filter((id) => !nuevasIds.includes(id));

      if (aEliminar.length > 0) {
        await prisma.imagen.deleteMany({
          where: {
            id: { in: aEliminar },
            localId,
          },
        });
      }

      await Promise.all(
        nuevasSinId.map((img) =>
          prisma.imagen.create({
            data: {
              url: img.url,
              localId,
            },
          })
        )
      );

      return res.status(200).json({ ok: true });
    } catch (error) {
      console.error('Error al actualizar local:', error);
      return res.status(500).json({ error: 'Error interno' });
    }
  }

  // ✅ DELETE: eliminar el local y sus imágenes
  if (req.method === 'DELETE') {
    try {
      await prisma.imagen.deleteMany({ where: { localId } });
      await prisma.local.delete({ where: { id: localId } });

      return res.status(200).json({ ok: true });
    } catch (error) {
      console.error('Error al eliminar local:', error);
      return res.status(500).json({ error: 'Error interno al eliminar' });
    }
  }

  // ❌ Método no permitido
  return res.status(405).json({ error: 'Método no permitido' });
}