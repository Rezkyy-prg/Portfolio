'use client';

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

type DrawerKind = 'works' | 'info' | null;

type UiApi = {
  drawer: DrawerKind;
  projectId: string | null;
  inverted: boolean;
  openDrawer: (kind: Exclude<DrawerKind, null>) => void;
  closeDrawer: () => void;
  openProject: (id: string) => void;
  closeProject: () => void;
  toggleInvert: () => void;
};

const UiContext = createContext<UiApi | null>(null);

export function UiProvider({ children }: { children: ReactNode }) {
  const [drawer, setDrawer] = useState<DrawerKind>(null);
  const [projectId, setProjectId] = useState<string | null>(null);
  const [inverted, setInverted] = useState(false);

  const openDrawer = useCallback((kind: Exclude<DrawerKind, null>) => {
    setProjectId(null);
    setDrawer(kind);
  }, []);

  const closeDrawer = useCallback(() => {
    setDrawer(null);
    setProjectId(null);
  }, []);

  const openProject = useCallback((id: string) => setProjectId(id), []);
  const closeProject = useCallback(() => setProjectId(null), []);

  const toggleInvert = useCallback(() => setInverted((v) => !v), []);

  const api = useMemo<UiApi>(
    () => ({
      drawer,
      projectId,
      inverted,
      openDrawer,
      closeDrawer,
      openProject,
      closeProject,
      toggleInvert,
    }),
    [
      drawer,
      projectId,
      inverted,
      openDrawer,
      closeDrawer,
      openProject,
      closeProject,
      toggleInvert,
    ],
  );

  return <UiContext.Provider value={api}>{children}</UiContext.Provider>;
}

export function useUi() {
  const ctx = useContext(UiContext);
  if (!ctx) throw new Error('useUi must be used inside <UiProvider>');
  return ctx;
}
