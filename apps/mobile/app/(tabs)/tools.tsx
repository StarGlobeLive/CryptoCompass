import { useAppState } from '@/components/state';
import { Card, Screen, Title, colors } from '@/components/ui';
import { countNew, loadChanges, seenIds } from '@/components/changes-data';
import { extraNav, myCopy, tx, ui } from '@cryptoclarity/content';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

const items = [
  ['/my', myCopy.nav],
  ['/changes', extraNav.changes],
  ['/sats-tax', extraNav.satsTax],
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
  const [fresh, setFresh] = useState(0);
  useFocusEffect(
    useCallback(() => {
      void Promise.all([loadChanges(), seenIds()]).then(([d, s]) => setFresh(d ? countNew(d.entries, s) : 0));
    }, []),
  );
  return (
    <Screen>
      <Title>{tx(locale, ui.navChecker)}</Title>
      {items.map(([href, label]) => (
        <Pressable key={href} onPress={() => router.push(href)}>
          <Card>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ color: colors.ink, fontFamily: 'Inter_700Bold', fontSize: 20 }}>{tx(locale, label)}</Text>
              {href === '/changes' && fresh > 0 ? (
                <View style={{ backgroundColor: colors.orange, borderRadius: 999, minWidth: 24, paddingHorizontal: 7, paddingVertical: 2, alignItems: 'center' }}>
                  <Text style={{ color: '#000', fontFamily: 'Inter_700Bold', fontSize: 13 }}>{fresh > 99 ? '99+' : String(fresh)}</Text>
                </View>
              ) : null}
            </View>
          </Card>
        </Pressable>
      ))}
    </Screen>
  );
}
