import { matchLocale, type Locale } from '@cryptoclarity/content';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';
import { createContext, useContext, useEffect, useState } from 'react';

export type Depth = 'simple' | 'pro';

type AppState = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  depth: Depth;
  setDepth: (depth: Depth) => void;
  badges: string[];
  addBadge: (id: string) => void;
  home: string;
  setHome: (code: string) => void;
};

const Ctx = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');
  const [depth, setDepthState] = useState<Depth>('simple');
  const [badges, setBadges] = useState<string[]>([]);
  const [home, setHomeState] = useState('');

  useEffect(() => {
    void (async () => {
      const storedLocale = await AsyncStorage.getItem('cryptoclarity.locale');
      const storedDepth = await AsyncStorage.getItem('cryptoclarity.depth');
      const storedBadges = await AsyncStorage.getItem('cryptoclarity.badges');
      if (storedLocale === 'en' || storedLocale === 'nl' || storedLocale === 'fr' || storedLocale === 'de') {
        setLocaleState(storedLocale);
      } else {
        setLocaleState(matchLocale(getLocales()[0]?.languageCode));
      }
      if (storedDepth === 'pro' || storedDepth === 'simple') setDepthState(storedDepth);
      if (storedBadges) setBadges(JSON.parse(storedBadges) as string[]);
      const storedHome = await AsyncStorage.getItem('cryptocompass.home');
      if (storedHome) setHomeState(storedHome);
    })();
  }, []);

  async function setLocale(next: Locale) {
    setLocaleState(next);
    await AsyncStorage.setItem('cryptoclarity.locale', next);
  }
  async function setDepth(next: Depth) {
    setDepthState(next);
    await AsyncStorage.setItem('cryptoclarity.depth', next);
  }
  async function setHome(next: string) {
    setHomeState(next);
    await AsyncStorage.setItem('cryptocompass.home', next);
  }
  async function addBadge(id: string) {
    setBadges((current) => {
      if (current.includes(id)) return current;
      const next = [...current, id];
      void AsyncStorage.setItem('cryptoclarity.badges', JSON.stringify(next));
      return next;
    });
  }

  return <Ctx.Provider value={{ locale, setLocale, depth, setDepth, badges, addBadge, home, setHome }}>{children}</Ctx.Provider>;
}

export function useAppState() {
  const value = useContext(Ctx);
  if (!value) throw new Error('App state missing');
  return value;
}
