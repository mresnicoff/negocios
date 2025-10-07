import { createContext, useContext, useEffect, useState } from 'react';

const FiltroContext = createContext();

export function FiltroProvider({ children }) {
  const [categoriaFiltrada, setCategoriaFiltrada] = useState('todas');

  // Persistencia con sessionStorage
  useEffect(() => {
    const stored = sessionStorage.getItem('categoriaFiltrada');
    if (stored) setCategoriaFiltrada(stored);
  }, []);

  useEffect(() => {
    sessionStorage.setItem('categoriaFiltrada', categoriaFiltrada);
  }, [categoriaFiltrada]);

  return (
    <FiltroContext.Provider value={{ categoriaFiltrada, setCategoriaFiltrada }}>
      {children}
    </FiltroContext.Provider>
  );
}

export function useFiltro() {
  return useContext(FiltroContext);
}