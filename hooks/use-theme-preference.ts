import AsyncStorage from '@react-native-async-storage/async-storage';
import { Appearance } from 'react-native';
import { useCallback, useEffect, useState } from 'react';

import { useColorScheme } from '@/hooks/use-color-scheme';

const THEME_PREFERENCE_KEY = 'theme-preference';

export const themePreferences = ['system', 'light', 'dark'] as const;

export type ThemePreference = (typeof themePreferences)[number];

function isThemePreference(value: string | null): value is ThemePreference {
  return typeof value === 'string' && themePreferences.includes(value as ThemePreference);
}

function applyThemePreference(preference: ThemePreference) {
  Appearance.setColorScheme(preference === 'system' ? null : preference);
}

export function useThemePreference() {
  const colorScheme = useColorScheme() ?? 'light';
  const [preference, setPreference] = useState<ThemePreference>('system');
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function hydratePreference() {
      const storedPreference = await AsyncStorage.getItem(THEME_PREFERENCE_KEY);
      const nextPreference = isThemePreference(storedPreference) ? storedPreference : 'system';

      applyThemePreference(nextPreference);

      if (isMounted) {
        setPreference(nextPreference);
        setIsHydrated(true);
      }
    }

    void hydratePreference();

    return () => {
      isMounted = false;
    };
  }, []);

  const setThemePreference = useCallback(async (nextPreference: ThemePreference) => {
    setPreference(nextPreference);
    applyThemePreference(nextPreference);

    if (nextPreference === 'system') {
      await AsyncStorage.removeItem(THEME_PREFERENCE_KEY);
      return;
    }

    await AsyncStorage.setItem(THEME_PREFERENCE_KEY, nextPreference);
  }, []);

  return {
    colorScheme,
    isHydrated,
    preference,
    setThemePreference,
  };
}
