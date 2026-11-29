'use client';

import { useEffect, useRef } from 'react';
import { Icon } from './Icon';
import { useSettings } from '@/lib/settings';
import { useCopy } from '@/lib/use-copy';

const THEME_IDS = ['dark', 'light'] as const;
const LANG_IDS = ['en', 'id'] as const;

export function SettingsButton() {
  const { open, setOpen } = useSettings();
  const t = useCopy().ui.settings;
  return (
    <button
      type="button"
      className="nav__gear"
      onClick={() => setOpen(!open)}
      aria-expanded={open}
      aria-controls="settings-panel"
      aria-label="settings"
    >
      <Icon name="gear" />
      <span>{t.title}</span>
    </button>
  );
}

export function SettingsPanel() {
  const { open, setOpen, theme, setTheme, lang, setLang } = useSettings();
  const t = useCopy().ui.settings;
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  const themes = THEME_IDS.map((id) => ({
    id,
    label: id === 'dark' ? t.dark : t.light,
    note: id === 'dark' ? t.darkNote : t.lightNote,
  }));
  const langs = LANG_IDS.map((id) => ({
    id,
    label: id === 'en' ? t.english : t.indonesian,
    note: id,
  }));

  useEffect(() => {
    if (!open) return;
    close.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
      }
      if (e.key !== 'Tab' || !panel.current) return;
      const items = panel.current.querySelectorAll<HTMLElement>('button, [href]');
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [open, setOpen]);

  return (
    <>
      <div className="settings-scrim" data-open={open} onClick={() => setOpen(false)} aria-hidden="true" />
      <div
        className="settings"
        id="settings-panel"
        ref={panel}
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-label="settings"
        aria-hidden={!open}
      >
        <div className="settings__head">
          <span className="settings__title">
            <Icon name="gear" />
            {t.title}
          </span>
          <button
            type="button"
            className="settings__close"
            onClick={() => setOpen(false)}
            ref={close}
            aria-label={t.close}
          >
            <Icon name="close" />
          </button>
        </div>

        <div className="settings__group">
          <span className="settings__label">{t.theme}</span>
          <div className="settings__seg" role="radiogroup" aria-label="theme">
            {themes.map((item) => (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={theme === item.id}
                data-active={theme === item.id}
                onClick={() => setTheme(item.id)}
              >
                <b>{item.label}</b>
                <span>{item.note}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="settings__group">
          <span className="settings__label">{t.language}</span>
          <div className="settings__seg" role="radiogroup" aria-label="language">
            {langs.map((item) => (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={lang === item.id}
                data-active={lang === item.id}
                onClick={() => setLang(item.id)}
              >
                <b>{item.label}</b>
                <span>{item.note}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="settings__foot">
          <span>{t.saved}</span>
          <button type="button" onClick={() => setOpen(false)}>
            {t.done}
            <Icon name="check" />
          </button>
        </div>
      </div>
    </>
  );
}
