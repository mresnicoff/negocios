import { useState } from "react";
import { useRouter } from "next/router";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleRegister = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    if (res.ok) {
      router.push("/auth/signin");
    } else {
      alert("Error al registrarte");
    }
  };

  return (
 <>
  <div style={{
    padding: '2rem',
    background: 'linear-gradient(to bottom, #e0f7fa, #ffffff)',
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  }}>
    <div style={{
      background: 'linear-gradient(to bottom right, #fefefe, #e6f7ff)',
      borderRadius: '8px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      padding: '2rem',
      maxWidth: '400px',
      width: '100%',
      border: '1px solid #b3e5fc',
      fontFamily: 'sans-serif',
    }}>
      <h2 style={{
        marginBottom: '1.5rem',
        fontSize: '1.6rem',
        textAlign: 'center',
        color: '#0277bd',
        textShadow: '0 1px 1px rgba(255,255,255,0.6)',
      }}>
        Registrate
      </h2>

      <form onSubmit={handleRegister} style={{ display: 'grid', gap: '1rem' }}>
        <div>
          <label style={{ fontWeight: '500', color: '#0288d1' }}>Nombre:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '0.6rem',
              fontSize: '1rem',
              borderRadius: '6px',
              border: '1px solid #81d4fa',
              backgroundColor: '#e3f2fd',
              color: '#0277bd',
            }}
          />
        </div>

        <div>
          <label style={{ fontWeight: '500', color: '#0288d1' }}>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '0.6rem',
              fontSize: '1rem',
              borderRadius: '6px',
              border: '1px solid #81d4fa',
              backgroundColor: '#e3f2fd',
              color: '#0277bd',
            }}
          />
        </div>

        <div>
          <label style={{ fontWeight: '500', color: '#0288d1' }}>Contraseña:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '0.6rem',
              fontSize: '1rem',
              borderRadius: '6px',
              border: '1px solid #81d4fa',
              backgroundColor: '#e3f2fd',
              color: '#0277bd',
            }}
          />
        </div>

        <button
          type="submit"
          style={{
            width: '100%',
            padding: '0.75rem',
            backgroundColor: '#0288d1',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '1rem',
            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
            transition: 'background-color 0.3s ease',
          }}
        >
          Crear cuenta
        </button>
      </form>

      <p style={{
        marginTop: '2rem',
        fontSize: '0.95rem',
        textAlign: 'center',
      }}>
        ¿Ya tenés cuenta?{" "}
        <a href="/auth/signin" style={{
          color: '#0070f3',
          textDecoration: 'underline',
        }}>
          Iniciá sesión acá
        </a>
      </p>
    </div>
  </div>
</>
  );
}