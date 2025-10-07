import { SessionProvider } from 'next-auth/react';
import { FiltroProvider } from '../context/FiltroContext';

export default function MyApp({ Component, pageProps }) {
  return (
    <SessionProvider session={pageProps.session}>
        <FiltroProvider>
      <Component {...pageProps} />
        </FiltroProvider>

    </SessionProvider>
  );
}
