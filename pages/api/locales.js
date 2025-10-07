import { PrismaClient } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';
import { getServerSession } from 'next-auth/next';
import { authOptions } from './auth/[...nextauth]'; // ajustá si tu archivo está en otro path

const prisma = new PrismaClient();

export default async function handler(req, res) {
  const session = await getServerSession(req, res, authOptions);



  if (req.method === 'POST') {
    const { nombre, direccion, lat, lng, horarios } = req.body;
    const categoriaId = Number(req.body.categoriaId);
  if (!session || !session.user?.email) {
    return res.status(401).json({ error: 'No autenticado' });
  }
    if (
      !nombre ||
      !direccion ||
      typeof lat !== 'number' ||
      typeof lng !== 'number' ||
      isNaN(categoriaId)
    ) {
      return res.status(400).json({ error: 'Datos incompletos o inválidos' });
    }

    const token = uuidv4();

    try {
      // Asegurar que el usuario exista (ideal para Google o credenciales)
      const usuario = await prisma.usuario.upsert({
        where: { email: session.user.email },
        update: {},
        create: {
          email: session.user.email,
          name: session.user.name || 'Sin nombre',
          password: uuidv4() // si viene de Google, no hay password real
        }
      });

      // Crear el local con claves foráneas explícitas
      const nuevoLocal = await prisma.local.create({
        data: {
          nombre,
          direccion,
          lat,
          lng,
          categoriaId,
          usuarioId: usuario.id,
          token,
          horarios
        },
      });

      res.status(200).json(nuevoLocal);
    } catch (error) {
      console.error('Error al crear el local:', error);
      res.status(500).json({ error: 'Error al crear el local' });
    }
  }

  else if (req.method === 'GET') {
    try {
      const locales = await prisma.local.findMany({
        include: {
          categoria: true,
          usuario: true
        },
      });
      res.status(200).json(locales);
    } catch (error) {
      console.error('Error al obtener locales:', error);
      res.status(500).json({ error: 'Error al obtener locales' });
    }
  }

  else {
    res.status(405).json({ error: 'Método no permitido' });
  }
}