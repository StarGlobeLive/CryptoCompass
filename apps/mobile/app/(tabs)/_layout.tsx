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
        headerTitleStyle: { fontFamily: 'Unbounded_700Bold', fontSize: 15 },
        tabBarLabelStyle: { fontFamily: 'JetBrainsMono_700Bold', fontSize: 9.5, letterSpacing: 0.5 },
        tabBarStyle: { backgroundColor: '#070505', borderTopColor: 'rgba(247,147,26,0.25)' },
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
