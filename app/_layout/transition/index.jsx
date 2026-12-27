'use client';

import { createContext, useEffect, useState } from 'react';

import { useLenis } from '@/hooks';

export const InitialLoaderContext = createContext(false);

/** @param {import('react').PropsWithChildren<unknown>} */
export function Transition({ children }) {
  const [initialLoaderFinished, setInitialLoaderFinished] = useState(false);

  useLenis();
  useEffect(() => {
    const timer = setTimeout(() => setInitialLoaderFinished(true), 450);

    return () => clearTimeout(timer);
  }, []);

  return (
    <InitialLoaderContext.Provider value={initialLoaderFinished}>
      {children}
    </InitialLoaderContext.Provider>
  );
}
