import { getServerSession } from 'next-auth/next';
import { authOptions } from './auth/[...nextauth]';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(req, res) {
  const session = await getServerSession(req, res, authOptions);
  if (!session || !session.user?.email) {
    return res.status(401).json({ error: 'No autenticado' });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  const { localId, imagenes } = req.body;

  if (!localId || !Array.isArray(imagenes)) {
    return res.status(400).json({ error: 'Datos inválidos' });
  }

  const usuario = await prisma.usuario.findUnique({
    where: { email: session.user.email },
  });

  const local = await prisma.local.findUnique({
    where: { id: localId },
  });

  if (!local || local.usuarioId !== usuario.id) {
    return res.status(403).json({ error: 'No tenés acceso a este local' });
  }

  try {
    const creadas = await Promise.all(
      imagenes.map((img) =>
        prisma.imagen.create({
          data: {
            url: img.url,
            localId,
          },
        })
      )
    );

    res.status(200).json(creadas);
  } catch (error) {
    console.error('Error al guardar imágenes:', error);
    res.status(500).json({ error: 'Error interno' });
  }
}