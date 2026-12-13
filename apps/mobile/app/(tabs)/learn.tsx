import { useAppState } from '@/components/state';
import { Card, Screen, Title, colors } from '@/components/ui';
import { explainers, tx } from '@cryptoclarity/content';
import { router } from 'expo-router';
import { Pressable, Text } from 'react-native';

export default function LearnScreen() {
  const { locale } = useAppState();
  return (
    <Screen>
      <Title>{tx(locale, { en: 'Learn', nl: 'Leren', fr: 'Comprendre', de: 'Lernen' })}</Title>
      {explainers.map((item) => (
        <Pressable key={item.slug} onPress={() => router.push(`/learn/${item.slug}`)}>
          <Card>
            <Text style={{ color: colors.orange, fontFamily: 'Manrope_600SemiBold' }}>{tx(locale, item.eyebrow)}</Text>
            <Text style={{ color: colors.ink, fontFamily: 'Oswald_600SemiBold', fontSize: 28 }}>{tx(locale, item.title)}</Text>
          </Card>
        </Pressable>
      ))}
    </Screen>
  );
}
