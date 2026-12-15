"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { TOUR_STORY } from "@/data/products";

interface ModalContextValue {
  tourOpen: boolean;
  tourStep: number;
  openTour: (productIndex?: number) => void;
  setTourStep: (step: number) => void;
  closeTour: () => void;
  catalogOpen: boolean;
  catalogQuery: string;
  openCatalog: (initialQuery?: string) => void;
  setCatalogQuery: (query: string) => void;
  closeCatalog: () => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [tourOpen, setTourOpen] = useState(false);
  const [tourStep, setTourStep] = useState(0);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [catalogQuery, setCatalogQuery] = useState("");

  const openTour = useCallback((productIndex = 0) => {
    const idx = TOUR_STORY.findIndex((s) => s.productIndex === productIndex);
    setTourStep(Math.max(0, idx));
    setTourOpen(true);
  }, []);

  const closeTour = useCallback(() => {
    setTourOpen(false);
  }, []);

  const openCatalog = useCallback((initialQuery = "") => {
    setCatalogQuery(initialQuery);
    setCatalogOpen(true);
  }, []);

  const closeCatalog = useCallback(() => {
    setCatalogOpen(false);
  }, []);

  return (
    <ModalContext.Provider
      value={{
        tourOpen,
        tourStep,
        openTour,
        setTourStep,
        closeTour,
        catalogOpen,
        catalogQuery,
        openCatalog,
        setCatalogQuery,
        closeCatalog,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModals() {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error("useModals must be used inside ModalProvider");
  }
  return ctx;
}
