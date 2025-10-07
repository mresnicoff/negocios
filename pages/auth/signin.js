import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/router";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const { error, callbackUrl } = router.query; // Obtener callbackUrl de los query params

  const handleCredentialsLogin = async (e) => {
    e.preventDefault();
    await signIn("credentials", {
      email,
      password,
      callbackUrl: callbackUrl || "/", // Usar callbackUrl si existe, sino redirigir a "/"
    });
  };

  // Determinar si el usuario fue redirigido desde una página protegida
  const isRedirected = callbackUrl && callbackUrl !== "/auth/signin";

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
        Iniciá sesión
      </h2>

      {isRedirected && (
        <div style={{
          backgroundColor: '#e6f3ff',
          color: '#0059c1',
          padding: '0.75rem',
          borderRadius: '6px',
          marginBottom: '1rem',
          textAlign: 'center',
          fontSize: '0.95rem',
        }}>
          Primero debes loguearte
        </div>
      )}

      {error === "CredentialsSignin" && (
        <div style={{
          backgroundColor: '#fdecea',
          color: '#b00020',
          padding: '0.75rem',
          borderRadius: '6px',
          marginBottom: '1rem',
          textAlign: 'center',
          fontSize: '0.95rem',
        }}>
          Email o contraseña incorrectos
        </div>
      )}

      <button
        onClick={() => signIn("google", { callbackUrl: callbackUrl || "/" })}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          padding: '0.75rem 1rem',
          fontSize: '1rem',
          backgroundColor: '#fff',
          color: '#444',
          border: '1px solid #ccc',
          borderRadius: '6px',
          cursor: 'pointer',
          width: '100%',
          marginBottom: '2rem',
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        }}
      >
        <img
          src="/google-logo.png"
          alt="Google logo"
          width={20}
          height={20}
          style={{ display: "inline-block" }}
        />
        Iniciar sesión con Google
      </button>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        margin: '1rem 0',
      }}>
        <hr style={{ flex: 1, border: 'none', borderTop: '1px solid #ccc' }} />
        <span style={{ margin: '0 1rem', color: '#666', fontSize: '0.9rem' }}>o</span>
        <hr style={{ flex: 1, border: 'none', borderTop: '1px solid #ccc' }} />
      </div>

      <form onSubmit={handleCredentialsLogin} style={{ display: 'grid', gap: '1rem' }}>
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
          Iniciar sesión con tus credenciales
        </button>
      </form>

      <p style={{
        marginTop: '2rem',
        fontSize: '0.95rem',
        textAlign: 'center',
      }}>
        ¿No tenés cuenta?{" "}
        <a href="/auth/register" style={{
          color: '#0070f3',
          textDecoration: 'underline',
        }}>
          Registrate acá
        </a>
      </p>
    </div>
  </div>
</> );
}