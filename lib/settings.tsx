'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Theme = 'dark' | 'light';
export type Lang = 'en' | 'id';

type SettingsApi = {
  theme: Theme;
  lang: Lang;
  setTheme: (t: Theme) => void;
  setLang: (l: Lang) => void;
  open: boolean;
  setOpen: (v: boolean) => void;
  ready: boolean;
};

const SettingsContext = createContext<SettingsApi | null>(null);

const THEME_KEY = 'rez.theme';
const LANG_KEY = 'rez.lang';

function stored(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('dark');
  const [lang, setLangState] = useState<Lang>('en');
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  // read what the visitor picked last time before anything paints
  useEffect(() => {
    const t = stored(THEME_KEY);
    const l = stored(LANG_KEY);
    if (t === 'light' || t === 'dark') setThemeState(t);
    if (l === 'id' || l === 'en') setLangState(l);
    setReady(true);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.dataset.theme = theme;
    html.style.colorScheme = theme;
    if (ready) {
      try {
        window.localStorage.setItem(THEME_KEY, theme);
      } catch {
        /* private mode */
      }
    }
  }, [theme, ready]);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang === 'id' ? 'id' : 'en';
    if (ready) {
      try {
        window.localStorage.setItem(LANG_KEY, lang);
      } catch {
        /* private mode */
      }
    }
  }, [lang, ready]);

  const setTheme = useCallback((t: Theme) => setThemeState(t), []);
  const setLang = useCallback((l: Lang) => setLangState(l), []);

  const api = useMemo<SettingsApi>(
    () => ({ theme, lang, setTheme, setLang, open, setOpen, ready }),
    [theme, lang, setTheme, setLang, open, ready],
  );

  return <SettingsContext.Provider value={api}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used inside <SettingsProvider>');
  return ctx;
}
