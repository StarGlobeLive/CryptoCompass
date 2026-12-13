import { useAppState } from '@/components/state';
import { Disclaimer, Muted, Screen, Title, colors } from '@/components/ui';
import { guideBySlug, tx, ui } from '@cryptoclarity/content';
import { useLocalSearchParams } from 'expo-router';
import { Text } from 'react-native';

export default function GuideScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { locale } = useAppState();
  const guide = guideBySlug(String(slug));
  if (!guide) return <Screen><Title>{tx(locale, ui.notFound)}</Title></Screen>;
  return (
    <Screen>
      <Title>{tx(locale, guide.title)}</Title>
      <Muted>{tx(locale, guide.lede)}</Muted>
      {guide.sections.map((section) => (
        <Text key={section.heading.en} style={{ color: colors.ink, fontFamily: 'SpaceGrotesk_400Regular', lineHeight: 22 }}>
          <Text style={{ color: colors.orange, fontFamily: 'SpaceGrotesk_600SemiBold' }}>{tx(locale, section.heading)}{'\n'}</Text>
          {tx(locale, section.body)}
        </Text>
      ))}
      <Disclaimer />
    </Screen>
  );
}
