import { useAppState } from '@/components/state';
import { Card, Disclaimer, Muted, Screen, Title, colors } from '@/components/ui';
import { badges, badgesFor, buildChecklist, questions, tx, ui } from '@cryptoclarity/content';
import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Pressable, Text } from 'react-native';

export default function CheckerScreen() {
  const { locale, addBadge, badges: owned } = useAppState();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const visible = questions.filter((q) => !q.showIf || q.showIf.values.includes(answers[q.showIf.question] || ''));
  const current = visible[Math.min(step, visible.length - 1)];

  function choose(id: string) {
    const next = { ...answers, [current.id]: id };
    setAnswers(next);
    if (step + 1 >= visible.length) {
      setDone(true);
      badgesFor(next).forEach((badge) => addBadge(badge));
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else setStep(step + 1);
  }

  if (!done) {
    return (
      <Screen>
        <Title>{tx(locale, ui.checkerTitle)}</Title>
        <Muted>{tx(locale, current.prompt)}</Muted>
        {current.choices.map((choice) => (
          <Pressable key={choice.id} onPress={() => choose(choice.id)}>
            <Card><Text style={{ color: colors.ink, fontFamily: 'SpaceGrotesk_600SemiBold' }}>{tx(locale, choice.label)}</Text></Card>
          </Pressable>
        ))}
      </Screen>
    );
  }
  const items = buildChecklist(answers);
  return (
    <Screen>
      <Title>{tx(locale, ui.checkerTitle)}</Title>
      {items.map((item) => (
        <Card key={item.id}>
          <Text style={{ color: colors.ink, fontFamily: 'SpaceGrotesk_600SemiBold' }}>{tx(locale, item.title)}</Text>
          <Muted>{tx(locale, item.body)}</Muted>
        </Card>
      ))}
      <Pressable onPress={() => void Clipboard.setStringAsync(`CryptoCompass ${JSON.stringify(answers)}`)}>
        <Text style={{ color: colors.orange }}>{tx(locale, ui.share)}</Text>
      </Pressable>
      {badges.filter((badge) => owned.includes(badge.id)).map((badge) => (
        <Text key={badge.id} style={{ color: colors.orange }}>{tx(locale, badge.title)}</Text>
      ))}
      <Disclaimer />
    </Screen>
  );
}
