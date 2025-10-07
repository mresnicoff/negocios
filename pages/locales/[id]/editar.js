import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import Navbar from "../../../components/Navbar"

export default function EditarLocal() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { id } = router.query;

  const [local, setLocal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ nombre: '', descripcion: '', horarios:'' });
  const [imagenes, setImagenes] = useState([]);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login?redirect=locales/' + id + '/editar');
    }
  }, [status, id]);

  useEffect(() => {
    if (status === 'authenticated' && id) {
      fetch(`/api/locales/${id}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.error) {
            alert(data.error);
            router.push('/mis-locales');
          } else {
            setLocal(data);
            setForm({
              nombre: data.nombre,
              descripcion: data.descripcion, horarios:data.horarios || '',
            });
            setImagenes(data.imagenes || []);
            setLoading(false);
          }
        })
        .catch((err) => {
          console.error('Error al cargar local:', err);
          router.push('/mis-locales');
        });
    }
  }, [status, id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUploadImages = async (e) => {
  
     const files = Array.from(e.target.files);
    const remaining = 5 - imagenes.length;

    if (files.length > remaining) {
      alert(`Solo podés subir ${remaining} imagen${remaining > 1 ? 'es' : ''} más`);
      return;
    }

    try {
      const nuevas = [];

      for (const file of files) {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET);
        formData.append('folder', `locales/${local.id}`);

        const res = await fetch(`https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`, {
          method: 'POST',
          body: formData,
        });

        const data = await res.json();
        nuevas.push({ url: data.secure_url });

      }

      setImagenes((prev) => [...prev, ...nuevas]);
    } catch (err) {
      console.error('Error al subir imágenes:', err);
      alert('Hubo un problema al subir las imágenes');
    }
  };

  const handleRemoveImage = (idx) => {
    setImagenes((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`/api/locales/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: form.nombre,
          descripcion: form.descripcion,
          horarios: form.horarios,
          imagenes: imagenes.map((img) => ({
            id: img.id || null,
            url: img.url,
          })),
        }),
      });

      if (res.ok) {
        alert('Local actualizado con éxito');
        router.push('/mis-locales');
      } else {
        const error = await res.json();
        alert(error.error || 'Error al actualizar');
      }
    } catch (err) {
      console.error('Error al actualizar:', err);
      alert('Hubo un problema al guardar los cambios');
    }
  };

  if (loading) return <p style={{ padding: '2rem' }}>Cargando datos del local...</p>;

  return (
        <>
          <Navbar />
    <div style={{ padding: '2rem', maxWidth: '600px', margin: 'auto' }}>
      <h2>Editar Local</h2>
      <form onSubmit={handleSubmit}>
        <label style={{ display: 'block', marginBottom: '1rem' }}>
          Nombre:
          <input
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }}
            required
          />
        </label>

        <label style={{ display: 'block', marginBottom: '1rem' }}>
          Dirección:
          <input
            type="text"
            name="direccion"
            value={local.direccion}
            readOnly
            style={{
              width: '100%',
              padding: '0.5rem',
              marginTop: '0.5rem',
              backgroundColor: '#f5f5f5',
              border: '1px solid #ccc',
              color: '#666'
            }}
          />
        </label>

        <label style={{ display: 'block', marginBottom: '1rem' }}>
          Descripción:
          <textarea
            name="descripcion"
            value={form.descripcion}
            onChange={handleChange}
            rows={4}
            style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }}
          />
        </label>
        <label style={{ display: 'block', marginBottom: '1rem' }}>
          Horarios:
          <textarea
            name="horarios"
            value={form.horarios}
            onChange={handleChange}
            rows={4}
            style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }}
          />
        </label>

        {imagenes.length > 0 && (
          <div style={{ marginBottom: '2rem' }}>
            <h4>Imágenes cargadas:</h4>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              {imagenes.map((img, idx) => (
                <div key={idx} style={{ position: 'relative' }}>
                  <img
                    src={img.url || URL.createObjectURL(img)}
                    alt={`preview-${idx}`}
                    style={{ width: '150px', height: '150px', objectFit: 'cover', borderRadius: '8px' }}
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(idx)}
                    style={{
                      position: 'absolute',
                      top: '5px',
                      right: '5px',
                      backgroundColor: '#e53935',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '50%',
                      width: '24px',
                      height: '24px',
                      cursor: 'pointer'
                    }}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ marginBottom: '2rem' }}>
          <h4>Agregar nuevas imágenes:</h4>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleUploadImages}
            disabled={imagenes.length >= 5}
          />
          <p style={{ fontSize: '0.9rem', color: '#666' }}>
            Máximo 5 imágenes por local.
          </p>
        </div>

        <button
          type="submit"
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: '#0070f3',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Guardar cambios
        </button>
      </form>
    </div>        </>
  );
}