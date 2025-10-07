import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import Navbar from "../components/Navbar";
export default function MisLocales() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [locales, setLocales] = useState([]);
  const [loading, setLoading] = useState(true);

  // Redirigir si no hay sesión
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push(`/api/auth/signin?callbackUrl=${encodeURIComponent(router.asPath)}`);
    }
  }, [status]);

  // Cargar locales del usuario
  useEffect(() => {
    if (status === 'authenticated') {
      fetch('/api/locales/mis-locales')
        .then((res) => res.json())
        .then((data) => {
          setLocales(data);
          setLoading(false);
        })
        .catch((err) => {
          console.error('Error al cargar locales:', err);
          setLoading(false);
        });
    }
  }, [status]);

  const handleDelete = async (id) => {
    if (!confirm('¿Estás seguro de que querés borrar este local?')) return;

    try {
      const res = await fetch(`/api/locales/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setLocales((prev) => prev.filter((l) => l.id !== id));
      } else {
        alert('Error al borrar el local');
      }
    } catch (err) {
      console.error('Error al borrar:', err);
      alert('Hubo un problema al borrar el local');
    }
  };

  if (loading) return <p style={{ padding: '2rem' }}>Cargando locales...</p>;

return (
  <>
    <Navbar />
    <div style={{
      padding: '2rem',
      background: 'linear-gradient(to bottom, #e0f7fa, #ffffff)',
      minHeight: '100vh',
    }}>
      <div style={{
        background: 'linear-gradient(to bottom right, #fefefe, #e6f7ff)', // toque tibio
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        padding: '2rem',
        maxWidth: '900px',
        margin: '0 auto',
        border: '1px solid #b3e5fc',
      }}>
        <h2 style={{
          fontSize: '1.8rem',
          marginBottom: '1.5rem',
          color: '#0277bd',
          textShadow: '0 1px 1px rgba(255,255,255,0.6)',
        }}>
          Mis Locales
        </h2>

        {locales.length === 0 ? (
          <p style={{ color: '#555' }}>No tenés locales registrados.</p>
        ) : (
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            marginBottom: '2rem',
            fontFamily: 'sans-serif',
            backgroundColor: '#ffffff',
            borderRadius: '6px',
            overflow: 'hidden',
            boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
          }}>
            <thead>
              <tr style={{ backgroundColor: '#e3f2fd' }}>
                <th style={{ padding: '0.75rem', textAlign: 'left', color: '#0288d1' }}>Nombre</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', color: '#0288d1' }}>Dirección</th>
                <th style={{ padding: '0.75rem', textAlign: 'center', color: '#0288d1' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {locales.map((local) => (
                <tr key={local.id} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '0.75rem' }}>{local.nombre}</td>
                  <td style={{ padding: '0.75rem' }}>{local.direccion}</td>
                  <td style={{ padding: '0.75rem', textAlign: 'center' }}>
                    <button
                      onClick={() => router.push(`/locales/${local.id}/editar`)}
                      style={{
                        backgroundColor: '#0288d1',
                        color: '#fff',
                        border: 'none',
                        padding: '0.5rem 1rem',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        marginRight: '0.5rem',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                      }}
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(local.id)}
                      style={{
                        backgroundColor: '#e53935',
                        color: '#fff',
                        border: 'none',
                        padding: '0.5rem 1rem',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                      }}
                    >
                      Borrar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <button
          onClick={() => router.push('/nuevo-local')}
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: '#0070f3',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
          }}
        >
          Crear nuevo local
        </button>
      </div>
    </div>
  </>
)
}