import { colors } from '@/components/ui';
import { tx, ui } from '@cryptoclarity/content';
import { Tabs } from 'expo-router';
import { useAppState } from '@/components/state';

export default function TabsLayout() {
  const { locale } = useAppState();
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: colors.bg },
        headerTintColor: colors.ink,
        headerTitleStyle: { fontFamily: 'Manrope_700Bold', fontSize: 15 },
        tabBarLabelStyle: { fontFamily: 'Manrope_600SemiBold', fontSize: 11 },
        tabBarStyle: { backgroundColor: 'rgba(10,10,12,0.96)', borderTopColor: 'rgba(255,255,255,0.08)' },
        tabBarActiveTintColor: colors.orange,
        tabBarInactiveTintColor: colors.muted,
        sceneStyle: { backgroundColor: colors.bg },
      }}
    >
      <Tabs.Screen name="index" options={{ title: tx(locale, ui.navMap), headerTitle: 'CryptoCompass' }} />
      <Tabs.Screen name="learn" options={{ title: tx(locale, ui.navLearn) }} />
      <Tabs.Screen name="dictionary" options={{ title: tx(locale, ui.navDictionary) }} />
      <Tabs.Screen name="tools" options={{ title: tx(locale, ui.navChecker) }} />
      <Tabs.Screen name="news" options={{ title: tx(locale, ui.navNews) }} />
    </Tabs>
  );
}
