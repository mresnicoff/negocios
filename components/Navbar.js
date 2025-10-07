import { useSession, signIn, signOut } from 'next-auth/react';
import NavButton from './NavButton';

export default function Navbar() {
  const { data: session, status } = useSession();

  return (
<nav style={{
  padding: '1rem 2rem',
  background: 'linear-gradient(to right, #e0f7fa, #b2ebf2)', // celeste suave
  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.15)', // sombra más marcada
  borderBottom: '1px solid #81d4fa', // relieve sutil
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  position: 'sticky',
  top: 0,
  zIndex: 1000,
}}>
  {/* Izquierda: saludo */}
  <div style={{
    fontWeight: '600',
    color: '#0277bd', // azul más fuerte
    fontSize: '1.1rem',
    textShadow: '0 1px 1px rgba(255,255,255,0.6)', // relieve suave
  }}>
    {status === 'authenticated'
      ? `Hola, ${session.user.name || session.user.email}`
      : 'Visitante'}
  </div>

  {/* Derecha: navegación */}
  <div style={{
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
  }}>
    <NavButton href="/">Mapa</NavButton>
    <NavButton href="/nuevo-local">Nuevo Local</NavButton>
    <NavButton href="/mis-locales">Mis Locales</NavButton>
    {status === 'authenticated' ? (
      <NavButton onClick={() => signOut({ callbackUrl: '/' })}>Logout</NavButton>
    ) : (
      <NavButton onClick={() => signIn()}>Login</NavButton>
    )}
  </div>
</nav>
  );
}