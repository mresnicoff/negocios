import { getServerSession } from 'next-auth/next';
import { authOptions } from '../auth/[...nextauth]';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(req, res) {
  const session = await getServerSession(req, res, authOptions);

  if (!session || !session.user?.email) {
    return res.status(401).json({ error: 'No autenticado' });
  }

  try {
    const usuario = await prisma.usuario.findUnique({
      where: { email: session.user.email },
    });

    const locales = await prisma.local.findMany({
      where: { usuarioId: usuario.id },
      select: {
        id: true,
        nombre: true,
        direccion: true,
      },
    });

    res.status(200).json(locales);
  } catch (error) {
    console.error('Error al obtener locales del usuario:', error);
    res.status(500).json({ error: 'Error interno' });
  }
}