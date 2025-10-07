import { useRouter } from "next/router";
import { useEffect, useState, useRef } from "react";
import Navbar from "../../components/Navbar";

export default function LocalDetalle() {
  const router = useRouter();
  const { id } = router.query;
  const [local, setLocal] = useState(null);
  const hasIncremented = useRef(false);

  useEffect(() => {
    if (id) {
      fetch(`/api/locales/${id}`)
        .then((res) => res.json())
        .then((data) => setLocal(data))
        .catch((err) => console.error("Error al cargar local:", err));
    }
  }, [id]);

  useEffect(() => {
    if (id && !hasIncremented.current) {
      fetch(`/api/locales/${id}/vistas`, { method: "POST" });
      hasIncremented.current = true;
    }
  }, [id]);

  if (!local) return <p>Cargando información del local...</p>;

  return (
   <>
  <Navbar />
  <div style={{
    padding: "2rem",
    background: "linear-gradient(to bottom, #e0f7fa, #ffffff)",
    minHeight: "100vh",
  }}>
<div style={{
  backgroundColor: "#f0f9ff", // celeste muy claro, menos blanco
  borderRadius: "8px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  padding: "2rem",
  maxWidth: "800px",
  margin: "0 auto",
  border: "1px solid #b3e5fc", // relieve sutil
}}>
      <h1 style={{
        fontSize: "2rem",
        marginBottom: "1rem",
        color: "#0277bd",
        textShadow: "0 1px 1px rgba(255,255,255,0.6)",
      }}>
        {local.nombre}
      </h1>

      {/* Galería */}
      {local.imagenes && local.imagenes.length > 0 && (
        <div style={{ marginTop: "2rem" }}>
          <h3 style={{
            fontSize: "1.5rem",
            marginBottom: "1rem",
            color: "#0288d1",
          }}>
            Galería
          </h3>
          <div style={{
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap",
          }}>
            {local.imagenes.map((img, idx) => (
              <img
                key={idx}
                src={img.url}
                alt={`Imagen ${idx + 1}`}
                style={{
                  width: "200px",
                  height: "150px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  boxShadow: "0 4px 8px rgba(0,0,0,0.15)",
                  border: "1px solid #81d4fa",
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Info */}
      <p style={{ fontSize: "1.2rem", color: "#555", marginTop: "1.5rem" }}>
        <strong style={{ color: "#0277bd" }}>Horarios:</strong> {local.horarios}
      </p>
      <p style={{ fontSize: "1.2rem", color: "#555" }}>
        <strong style={{ color: "#0277bd" }}>Dirección:</strong> {local.direccion}
      </p>
      <p style={{ fontSize: "1.2rem", color: "#555" }}>
        <strong style={{ color: "#0277bd" }}>Vistas:</strong> {local.vistas}
      </p>

      {/* Descripción */}
      {local.descripcion && (
        <div style={{ marginTop: "2rem" }}>
          <h3 style={{
            fontSize: "1.5rem",
            marginBottom: "0.5rem",
            color: "#0288d1",
          }}>
            ¿Qué ofrece este local?
          </h3>
          <p style={{
            fontSize: "1.1rem",
            lineHeight: "1.6",
            color: "#333",
          }}>
            {local.descripcion}
          </p>
        </div>
      )}
    </div>
  </div>
</>
  );
}