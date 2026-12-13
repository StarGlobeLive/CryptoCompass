import { useAppState } from '@/components/state';
import { Card, Screen, Title, colors } from '@/components/ui';
import { tx, ui } from '@cryptoclarity/content';
import { router } from 'expo-router';
import { Pressable, Text } from 'react-native';

const items = [
  ['/scores', ui.navScores],
  ['/compare', ui.navCompare],
  ['/checker', ui.navChecker],
  ['/platforms', ui.navPlatforms],
  ['/bitcoin-law', ui.navBitcoinLaw],
  ['/self-custody', ui.navSelfCustody],
  ['/tax-example', ui.navTaxCalc],
  ['/dictionary', ui.navDictionary],
  ['/pro', ui.navPro],
  ['/about', ui.navAbout],
] as const;

export default function ToolsScreen() {
  const { locale } = useAppState();
  return (
    <Screen>
      <Title>{tx(locale, ui.navChecker)}</Title>
      {items.map(([href, label]) => (
        <Pressable key={href} onPress={() => router.push(href)}>
          <Card>
            <Text style={{ color: colors.ink, fontFamily: 'Unbounded_700Bold', fontSize: 20 }}>{tx(locale, label)}</Text>
          </Card>
        </Pressable>
      ))}
    </Screen>
  );
}
