'use client';

import { useMemo } from 'react';
import { copyFor } from './i18n';
import { useSettings } from './settings';

export function useCopy() {
  const { lang } = useSettings();
  return useMemo(() => copyFor(lang), [lang]);
}
