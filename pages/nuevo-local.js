import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';
import Navbar from "../components/Navbar";

export default function NuevoLocal() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [nombre, setNombre] = useState('');
  const [direccion, setDireccion] = useState('');
  const [categoriaId, setCategoriaId] = useState('');
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(false);
  const [horarios, setHorarios] = useState("");
  const [lat, setLat] = useState(null);
  const [lng, setLng] = useState(null);
  const [mapVisible, setMapVisible] = useState(false);
  const [mapsReady, setMapsReady] = useState(false);

  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push(`/api/auth/signin?callbackUrl=${encodeURIComponent(router.asPath)}`);
    }
  }, [status]);

  useEffect(() => {
    fetch('/api/categorias')
      .then((res) => res.json())
      .then(setCategorias)
      .catch((err) => console.error('Error al cargar categorías:', err));
  }, []);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      console.log('Google Maps script cargado');
      setMapsReady(true);
    };
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    if (
      mapsReady &&
      mapVisible &&
      lat !== null &&
      lng !== null &&
      mapRef.current &&
      window.google?.maps
    ) {
      console.log('Inicializando mapa en:', lat, lng);

      mapInstance.current = new window.google.maps.Map(mapRef.current, {
        center: { lat, lng },
        zoom: 16,
        disableDefaultUI: true,
      });

      markerRef.current = new window.google.maps.Marker({
        position: { lat, lng },
        map: mapInstance.current,
        title: nombre,
        draggable: true,
      });

      markerRef.current.addListener('dragend', (e) => {
        const newPos = e.latLng;
        setLat(newPos.lat());
        setLng(newPos.lng());
        console.log('Marcador movido a:', newPos.lat(), newPos.lng());
      });
    }
  }, [mapsReady, mapVisible, lat, lng, nombre]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const geoRes = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(direccion)}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`
      );
      const geoData = await geoRes.json();

      if (geoData.status !== 'OK') {
        alert('No se pudo georreferenciar la dirección');
        setLoading(false);
        return;
      }

      const { lat, lng } = geoData.results[0].geometry.location;
      setLat(lat);
      setLng(lng);
      setMapVisible(true);
    } catch (error) {
      console.error('Error en geocodificación:', error);
      alert('Hubo un problema al georreferenciar la dirección');
    }

    setLoading(false);
  };

  const confirmarYEnviar = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/locales', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre,
          direccion,
          lat,
          lng,
          categoriaId: parseInt(categoriaId),
          userId: session.user.email,
          horarios
        }),
      });

      if (res.ok) {
        const data = await res.json();
        router.push(`/activar/${data.token}`);
      } else {
        alert('Error al guardar el local');
      }
    } catch (error) {
      console.error('Error al crear el local:', error);
      alert('Hubo un problema al crear el local');
    }
    setLoading(false);
  };

  if (status === 'loading') return <p>Cargando sesión...</p>;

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
      maxWidth: '700px',
      margin: '0 auto',
      border: '1px solid #b3e5fc',
    }}>
      <h2 style={{
        fontSize: '1.8rem',
        marginBottom: '1.5rem',
        color: '#0277bd',
        textShadow: '0 1px 1px rgba(255,255,255,0.6)',
      }}>
        Dar de alta un nuevo local
      </h2>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.5rem' }}>
        <div>
          <label style={{ fontWeight: '500', color: '#0288d1' }}>Nombre del local:</label><br />
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '0.6rem',
              borderRadius: '6px',
              border: '1px solid #81d4fa',
              backgroundColor: '#e3f2fd',
              color: '#0277bd',
            }}
          />
        </div>

        <div>
          <label style={{ fontWeight: '500', color: '#0288d1' }}>Dirección:</label><br />
          <input
            type="text"
            value={direccion}
            onChange={(e) => setDireccion(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '0.6rem',
              borderRadius: '6px',
              border: '1px solid #81d4fa',
              backgroundColor: '#e3f2fd',
              color: '#0277bd',
            }}
          />
        </div>

        <div>
          <label style={{ fontWeight: '500', color: '#0288d1' }}>Horarios:</label><br />
          <input
            type="text"
            value={horarios}
            onChange={(e) => setHorarios(e.target.value)}
            style={{
              width: '100%',
              padding: '0.6rem',
              borderRadius: '6px',
              border: '1px solid #81d4fa',
              backgroundColor: '#e3f2fd',
              color: '#0277bd',
              marginTop: '0.5rem',
            }}
          />
        </div>

        <div>
          <label style={{ fontWeight: '500', color: '#0288d1' }}>Categoría:</label><br />
          <select
            value={categoriaId}
            onChange={(e) => setCategoriaId(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '0.6rem',
              borderRadius: '6px',
              border: '1px solid #81d4fa',
              backgroundColor: '#e3f2fd',
              color: '#0277bd',
            }}
          >
            <option value="">Seleccionar categoría</option>
            {categorias.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.nombre}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: '0.6rem 1.2rem',
            backgroundColor: '#0288d1',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
            cursor: 'pointer',
            transition: 'background-color 0.3s',
          }}
        >
          {loading ? 'Procesando...' : mapVisible ? 'Actualizar ubicación' : 'Georreferenciar'}
        </button>
      </form>

      {mapVisible && (
        <div style={{ marginTop: '2rem' }}>
          <p style={{ color: '#555' }}>Confirmá la ubicación antes de guardar:</p>
          <div
            ref={mapRef}
            style={{
              width: '100%',
              height: '400px',
              marginBottom: '1rem',
              borderRadius: '8px',
              border: '1px solid #81d4fa',
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
            }}
          />
          <button
            onClick={confirmarYEnviar}
            disabled={loading}
            style={{
              padding: '0.6rem 1.2rem',
              backgroundColor: '#00796b',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
              cursor: 'pointer',
            }}
          >
            {loading ? 'Guardando...' : 'Confirmar y activar local'}
          </button>
          <button
            onClick={() => setMapVisible(false)}
            style={{
              marginLeft: '1rem',
              padding: '0.6rem 1.2rem',
              backgroundColor: '#cfd8dc',
              color: '#333',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
            }}
          >
            Modificar dirección
          </button>
        </div>
      )}
    </div>
  </div>
</>



  );
}