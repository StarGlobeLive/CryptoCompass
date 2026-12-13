import { useAppState } from '@/components/state';
import { Card, Disclaimer, Muted, Screen, Title, colors } from '@/components/ui';
import { explainerBySlug, tx, ui } from '@cryptoclarity/content';
import { useLocalSearchParams } from 'expo-router';
import { Text } from 'react-native';

export default function ExplainerScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { locale, depth } = useAppState();
  const item = explainerBySlug(String(slug));
  if (!item) return <Screen><Title>{tx(locale, ui.notFound)}</Title></Screen>;
  const layer = depth === 'pro' ? item.pro : item.simple;
  return (
    <Screen>
      <Text style={{ color: colors.orange, fontFamily: 'Manrope_600SemiBold' }}>{tx(locale, item.eyebrow)}</Text>
      <Title>{tx(locale, item.title)}</Title>
      <Muted>{tx(locale, item.analogy)}</Muted>
      <Muted>{tx(locale, layer.lede)}</Muted>
      {layer.points.map((point) => <Muted key={point.en}>{tx(locale, point)}</Muted>)}
      <Title>{tx(locale, ui.flowTitle)}</Title>
      {item.flow.map((step, index) => (
        <Card key={step.title.en}>
          <Text style={{ color: colors.orange, fontFamily: 'Oswald_600SemiBold', fontSize: 24 }}>0{index + 1}</Text>
          <Text style={{ color: colors.ink, fontFamily: 'Manrope_600SemiBold' }}>{tx(locale, step.title)}</Text>
          <Muted>{tx(locale, step.body)}</Muted>
        </Card>
      ))}
      <Card>
        <Text style={{ color: colors.orange }}>{tx(locale, ui.meansTitle)}</Text>
        <Muted>{tx(locale, depth === 'pro' ? item.means.pro : item.means.simple)}</Muted>
      </Card>
      <Disclaimer />
    </Screen>
  );
}
