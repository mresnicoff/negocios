import { useEffect, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import Navbar from "../components/Navbar";
import { useFiltro } from '../context/FiltroContext';


export default function Home() {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const { data: session } = useSession();
  const router = useRouter();

  const [locales, setLocales] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const { categoriaFiltrada, setCategoriaFiltrada } = useFiltro(); // ✅
  const [cleanMode, setCleanMode] = useState(true);
  const [userLocation, setUserLocation] = useState(null);

  const cleanMapStyle = [
    { featureType: 'poi', stylers: [{ visibility: 'off' }] },
    { featureType: 'transit', stylers: [{ visibility: 'off' }] },
    { featureType: 'road', elementType: 'labels', stylers: [{ visibility: 'off' }] },
    { featureType: 'administrative', stylers: [{ visibility: 'off' }] },
    { featureType: 'landscape', stylers: [{ color: '#ffffff' }] },
    { featureType: 'water', stylers: [{ color: '#eaeaea' }] },
  ];

  // Obtener ubicación del usuario
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
        },
        () => {
          setUserLocation({ lat: -34.6037, lng: -58.3816 }); // fallback
        }
      );
    } else {
      setUserLocation({ lat: -34.6037, lng: -58.3816 }); // fallback
    }
  }, []);

  // Cargar categorías
  useEffect(() => {
    fetch("/api/categorias")
      .then((res) => res.json())
      .then(setCategorias)
      .catch((err) => console.error("Error al cargar categorías:", err));
  }, []);

  // Cargar locales
  useEffect(() => {
    fetch("/api/locales")
      .then((res) => res.json())
      .then(setLocales)
      .catch((err) => console.error("Error al cargar locales:", err));
  }, []);

  // Inicializar mapa
  useEffect(() => {
    if (window.google && mapRef.current && userLocation) {
      mapInstance.current = new google.maps.Map(mapRef.current, {
        center: userLocation,
        zoom: 12,
        disableDefaultUI: true,
        styles: cleanMapStyle,
      });

      // Marcador de ubicación del usuario
      new google.maps.Marker({
        position: userLocation,
        map: mapInstance.current,
        title: "Tu ubicación",
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 8,
          fillColor: "#FF5722",
          fillOpacity: 1,
          strokeWeight: 2,
          strokeColor: "#ffffff",
        },
      });

      // Filtrar y mostrar locales
      const localesFiltrados = categoriaFiltrada === "todas"
        ? locales
        : locales.filter((l) => l.categoriaId === parseInt(categoriaFiltrada));
console.log("Locales recibidos:", locales);

      localesFiltrados.forEach((local) => {
        const marker = new google.maps.Marker({
          position: { lat: local.lat, lng: local.lng },
          map: mapInstance.current,
          title: local.nombre,
        });

        marker.addListener("click", () => {
          router.push(`/locales/${local.id}`);
        });
      });
    }
  }, [userLocation, locales, categoriaFiltrada]);

  const toggleStyle = () => {
    if (mapInstance.current) {
      mapInstance.current.setOptions({
        styles: cleanMode ? [] : cleanMapStyle,
      });
      setCleanMode(!cleanMode);
    }
  };

  const handleCategoriaChange = (e) => {
    setCategoriaFiltrada(e.target.value);
  };

  return (
  
<>
  <Navbar />
  <script
    src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`}
    async
  />
  <div style={{
    padding: "1rem 2rem",
    background: "linear-gradient(to bottom, #e0f7fa, #ffffff)",
    minHeight: "100vh",
  }}>
    {/* Filtro arriba del mapa */}
    <select
      value={categoriaFiltrada}
      onChange={handleCategoriaChange}
      style={{
        marginBottom: "1rem",
        padding: "0.6rem",
        fontSize: "1rem",
        borderRadius: "6px",
        border: "1px solid #81d4fa",
        backgroundColor: "#e3f2fd",
        color: "#0277bd",
        width: "100%",
        maxWidth: "300px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      }}
    >
      <option value="todas">Todas las categorías</option>
      {categorias.map((cat) => (
        <option key={cat.id} value={cat.id}>
          {cat.nombre}
        </option>
      ))}
    </select>

    {/* Mapa */}
    <div ref={mapRef} style={{
      width: "100%",
      height: "500px",
      borderRadius: "8px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    }} />
  </div>
</>
  );
}