"use client";

import { createContext, useContext, type ReactNode } from "react";

/**
 * Configuration pour le mode bêta/production
 * Utiliser NEXT_PUBLIC_IS_BETA=true dans .env.local pour activer
 */

interface BetaContextType {
  isBeta: boolean;
  betaConfig: {
    maxPlaces: number;
    placesLeft: number;
  };
}

const BetaContext = createContext<BetaContextType>({
  isBeta: true,
  betaConfig: {
    maxPlaces: 30,
    placesLeft: 30,
  },
});

export function BetaProvider({ children }: { children: ReactNode }) {
  const isBeta = process.env.NEXT_PUBLIC_IS_BETA !== "false";

  const betaConfig = {
    maxPlaces: 30,
    placesLeft: 30, // À remplacer par une vraie valeur dynamique plus tard
  };

  return (
    <BetaContext.Provider value={{ isBeta, betaConfig }}>
      {children}
    </BetaContext.Provider>
  );
}

export function useBetaMode() {
  const context = useContext(BetaContext);
  if (!context) {
    throw new Error("useBetaMode must be used within a BetaProvider");
  }
  return context;
}

export { BetaContext };
