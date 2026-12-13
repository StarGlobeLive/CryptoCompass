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
        headerTitleStyle: { fontFamily: 'Oswald_600SemiBold' },
        tabBarStyle: { backgroundColor: '#100e0c', borderTopColor: colors.line },
        tabBarActiveTintColor: colors.orange,
        tabBarInactiveTintColor: colors.muted,
        sceneStyle: { backgroundColor: colors.bg },
      }}
    >
      <Tabs.Screen name="index" options={{ title: tx(locale, ui.navHome) }} />
      <Tabs.Screen name="learn" options={{ title: tx(locale, ui.navLearn) }} />
      <Tabs.Screen name="dictionary" options={{ title: tx(locale, ui.navDictionary) }} />
      <Tabs.Screen name="tools" options={{ title: tx(locale, ui.navChecker) }} />
      <Tabs.Screen name="news" options={{ title: tx(locale, ui.navNews) }} />
    </Tabs>
  );
}
