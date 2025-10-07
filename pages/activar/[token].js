import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function ActivarLocal() {
  const router = useRouter();
  const { token } = router.query;

  const [local, setLocal] = useState(null);
  const [descripcion, setDescripcion] = useState("");
  const [imagenes, setImagenes] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      fetch(`/api/locales/token/${token}`)
        .then((res) => res.json())
        .then((data) => setLocal(data))
        .catch((err) => console.error("Error al cargar local:", err));
    }
  }, [token]);

  const handleUpload = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET);

    const res = await fetch(`https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`, {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    return data.secure_url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (imagenes.length === 0 || imagenes.length > 5) {
      alert("Debés subir entre 1 y 5 imágenes");
      setLoading(false);
      return;
    }

    try {
      const urls = await Promise.all(imagenes.map((file) => handleUpload(file)));

      const res = await fetch(`/api/locales/${local.id}/activar`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ descripcion, imagenes: urls }),
      });

      if (res.ok) {
        alert("Local activado con éxito");
        router.push("/");
      } else {
        alert("Error al activar el local");
      }
    } catch (err) {
      console.error("Error al enviar datos:", err);
      alert("Hubo un problema al activar el local");
    }

    setLoading(false);
  };

  if (!local) return <p>Cargando local...</p>;

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Activar local: {local.nombre}</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "1rem" }}>
          <label>Descripción:</label>
          <br />
          <textarea
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            required
            style={{ width: "100%", padding: "0.5rem", minHeight: "100px" }}
          />
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label>Fotos (máximo 5):</label>
          <br />
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => {
              const nuevosArchivos = Array.from(e.target.files);
              const total = imagenes.length + nuevosArchivos.length;

              if (total > 5) {
                alert("Solo podés subir hasta 5 imágenes en total");
                return;
              }

              setImagenes((prev) => [...prev, ...nuevosArchivos]);
            }}
          />
        </div>

        {imagenes.length > 0 && (
          <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem", flexWrap: "wrap" }}>
            {imagenes.map((img, idx) => (
              <div key={idx} style={{ position: "relative" }}>
                <img
                  src={URL.createObjectURL(img)}
                  alt={`preview-${idx}`}
                  style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "8px" }}
                />
                <button
                  type="button"
                  onClick={() => {
                    setImagenes((prev) => prev.filter((_, i) => i !== idx));
                  }}
                  style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    background: "red",
                    color: "white",
                    border: "none",
                    borderRadius: "50%",
                    width: "24px",
                    height: "24px",
                    cursor: "pointer",
                  }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Activando..." : "Activar local"}
        </button>
      </form>
    </div>
  );
}