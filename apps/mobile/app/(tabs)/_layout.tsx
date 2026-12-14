import { colors } from '@/components/ui';
import { useAppState } from '@/components/state';
import { tx, ui } from '@cryptoclarity/content';
import Ionicons from '@expo/vector-icons/Ionicons';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { Tabs } from 'expo-router';
import { Platform, StyleSheet, View } from 'react-native';

type IconName = React.ComponentProps<typeof Ionicons>['name'];
const icon = (on: IconName, off: IconName) =>
  function TabIcon({ color, focused, size }: { color: unknown; focused: boolean; size: number }) {
    return <Ionicons name={focused ? on : off} size={size - 1} color={String(color)} />;
  };

/** iOS-style tab bar: translucent blur, outline/filled icon pairs, a haptic tick on change. */
export default function TabsLayout() {
  const { locale } = useAppState();
  return (
    <Tabs
      screenListeners={{ tabPress: () => void Haptics.selectionAsync().catch(() => undefined) }}
      screenOptions={{
        headerStyle: { backgroundColor: colors.bg },
        headerShadowVisible: false,
        headerTintColor: colors.ink,
        headerTitleStyle: { fontFamily: 'Inter_600SemiBold', fontSize: 17 },
        tabBarLabelStyle: { fontFamily: 'Inter_600SemiBold', fontSize: 10.5, letterSpacing: 0.1 },
        tabBarStyle: { position: 'absolute', backgroundColor: Platform.OS === 'ios' ? 'transparent' : 'rgba(12,12,14,0.97)', borderTopColor: 'rgba(255,255,255,0.10)', borderTopWidth: StyleSheet.hairlineWidth, elevation: 0 },
        tabBarBackground: () =>
          Platform.OS === 'ios' ? (
            <BlurView tint="systemChromeMaterialDark" intensity={90} style={StyleSheet.absoluteFill} />
          ) : (
            <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(12,12,14,0.97)' }]} />
          ),
        tabBarActiveTintColor: colors.orange,
        tabBarInactiveTintColor: '#8E8E93',
        sceneStyle: { backgroundColor: colors.bg },
      }}
    >
      <Tabs.Screen name="index" options={{ title: tx(locale, ui.navMap), headerShown: false, tabBarIcon: icon('globe', 'globe-outline') }} />
      <Tabs.Screen name="learn" options={{ title: tx(locale, ui.navLearn), tabBarIcon: icon('book', 'book-outline') }} />
      <Tabs.Screen name="dictionary" options={{ title: tx(locale, ui.navDictionary), tabBarIcon: icon('library', 'library-outline') }} />
      <Tabs.Screen name="tools" options={{ title: tx(locale, ui.navChecker), tabBarIcon: icon('shield-checkmark', 'shield-checkmark-outline') }} />
      <Tabs.Screen name="news" options={{ title: tx(locale, ui.navNews), tabBarIcon: icon('newspaper', 'newspaper-outline') }} />
    </Tabs>
  );
}
