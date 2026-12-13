import { useAppState } from '@/components/state';
import { Card, Disclaimer, Muted, Screen, Title } from '@/components/ui';
import { countries, tx, ui } from '@cryptoclarity/content';
import { useState } from 'react';
import { Pressable, Text } from 'react-native';

export default function CompareScreen() {
  const { locale } = useAppState();
  const [picked, setPicked] = useState(['BE', 'CH']);
  function toggle(code: string) {
    setPicked((current) => (current.includes(code) ? current.filter((item) => item !== code) : [...current, code].slice(-3)));
  }
  return (
    <Screen>
      <Title>{tx(locale, ui.compareTitle)}</Title>
      <Muted>{tx(locale, ui.compareHint)}</Muted>
      {countries.map((country) => (
        <Pressable key={country.code} onPress={() => toggle(country.code)}>
          <Text style={{ color: picked.includes(country.code) ? '#F7931A' : '#B7B0A4', paddingVertical: 4 }}>{tx(locale, country.name)}</Text>
        </Pressable>
      ))}
      {picked.map((code) => {
        const country = countries.find((item) => item.code === code)!;
        return (
          <Card key={code}>
            <Title>{tx(locale, country.name)}</Title>
            <Muted>{tx(locale, country.mica)}</Muted>
            <Muted>{tx(locale, country.taxSummary)}</Muted>
          </Card>
        );
      })}
      <Disclaimer />
    </Screen>
  );
}
