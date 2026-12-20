'use client';

import { useCallback, useSyncExternalStore } from 'react';

type Theme = 'light' | 'dark' | 'system';
type ResolvedTheme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function getStoredTheme(): Theme {
  if (typeof window === 'undefined') return 'system';
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'light' || stored === 'dark' || stored === 'system'
      ? stored
      : 'system';
  } catch {
    return 'system';
  }
}

function getResolvedTheme(): ResolvedTheme {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function applyTheme(resolved: ResolvedTheme) {
  document.documentElement.classList.toggle('dark', resolved === 'dark');
}

const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

let globalListenersAttached = false;

function subscribe(listener: () => void) {
  listeners.add(listener);

  if (typeof window !== 'undefined' && !globalListenersAttached) {
    globalListenersAttached = true;

    // Follow system theme changes while the preference is 'system'
    window
      .matchMedia('(prefers-color-scheme: dark)')
      .addEventListener('change', (e) => {
        if (getStoredTheme() === 'system') {
          applyTheme(e.matches ? 'dark' : 'light');
          emit();
        }
      });

    // Keep tabs in sync when the preference changes elsewhere
    window.addEventListener('storage', (e) => {
      if (e.key !== STORAGE_KEY) return;
      const stored = getStoredTheme();
      applyTheme(stored === 'system' ? getSystemTheme() : stored);
      emit();
    });
  }

  return () => {
    listeners.delete(listener);
  };
}

export function useTheme() {
  // 'theme' is what the user picked (or 'system' by default)
  const theme = useSyncExternalStore(subscribe, getStoredTheme, () => 'system');
  // 'resolvedTheme' is the actual light/dark applied to the DOM
  const resolvedTheme = useSyncExternalStore(
    subscribe,
    getResolvedTheme,
    () => 'light',
  );
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  const setTheme = useCallback((next: Theme) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures (e.g. private browsing); still apply the theme
    }
    const resolved = next === 'system' ? getSystemTheme() : next;
    applyTheme(resolved);
    emit();
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  }, [resolvedTheme, setTheme]);

  return { theme, resolvedTheme, setTheme, toggleTheme, mounted };
}
