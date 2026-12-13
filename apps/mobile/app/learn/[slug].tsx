import { useAppState } from '@/components/state';
import { Card, Disclaimer, Muted, Screen, Title, colors } from '@/components/ui';
import { explainerBySlug, tx, ui } from '@cryptoclarity/content';
import { useLocalSearchParams } from 'expo-router';
import { LinkedText, ShareX, useTermSheet } from '@/components/terms';
import { Text } from 'react-native';

export default function ExplainerScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { locale, depth } = useAppState();
  const [sheet, openTerm] = useTermSheet();
  const item = explainerBySlug(String(slug));
  if (!item) return <Screen><Title>{tx(locale, ui.notFound)}</Title></Screen>;
  const layer = depth === 'pro' ? item.pro : item.simple;
  const usedIntro = new Set<string>();
  const usedFlow = new Set<string>();
  return (
    <Screen>
      <Text style={{ color: colors.orange, fontFamily: 'SpaceGrotesk_600SemiBold' }}>{tx(locale, item.eyebrow)}</Text>
      <Title>{tx(locale, item.title)}</Title>
      <Muted>{tx(locale, item.analogy)}</Muted>
      <LinkedText text={tx(locale, layer.lede)} used={usedIntro} onTerm={openTerm} />
      {layer.points.map((point) => <LinkedText key={point.en} text={'• ' + tx(locale, point)} used={usedIntro} onTerm={openTerm} />)}
      <Title>{tx(locale, ui.flowTitle)}</Title>
      {item.flow.map((step, index) => (
        <Card key={step.title.en}>
          <Text style={{ color: colors.orange, fontFamily: 'Unbounded_700Bold', fontSize: 17 }}>0{index + 1}</Text>
          <Text style={{ color: colors.ink, fontFamily: 'SpaceGrotesk_600SemiBold' }}>{tx(locale, step.title)}</Text>
          <LinkedText text={tx(locale, step.body)} used={usedFlow} onTerm={openTerm} />
        </Card>
      ))}
      <Card>
        <Text style={{ color: colors.orange }}>{tx(locale, ui.meansTitle)}</Text>
        <LinkedText text={tx(locale, depth === 'pro' ? item.means.pro : item.means.simple)} onTerm={openTerm} />
      </Card>
      <ShareX text={tx(locale, item.title)} path={'/' + locale + '/learn/' + item.slug} />
      <Disclaimer />
      {sheet}
    </Screen>
  );
}
