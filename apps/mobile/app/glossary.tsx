import { useAppState } from '@/components/state';
import { Card, Muted, Screen, Title } from '@/components/ui';
import { glossary, tx, ui } from '@cryptoclarity/content';
import { Text } from 'react-native';

export default function GlossaryScreen() {
  const { locale, depth } = useAppState();
  return (
    <Screen>
      <Title>{tx(locale, ui.glossaryTitle)}</Title>
      {glossary.map((entry) => (
        <Card key={entry.id}>
          <Text style={{ color: '#F6F1E8', fontFamily: 'Oswald_600SemiBold', fontSize: 26 }}>{tx(locale, entry.term)}</Text>
          <Muted>{tx(locale, depth === 'pro' ? entry.pro : entry.simple)}</Muted>
        </Card>
      ))}
    </Screen>
  );
}
