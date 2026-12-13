import { useAppState } from '@/components/state';
import { Card, Disclaimer, Muted, Screen, Title, colors } from '@/components/ui';
import { tx, ui } from '@cryptoclarity/content';
import { formatServices, register, searchPlatforms } from '@cryptoclarity/content/register';
import { useState } from 'react';
import { Text, TextInput } from 'react-native';

export default function PlatformsScreen() {
  const { locale, addBadge } = useAppState();
  const [query, setQuery] = useState('');
  const result = query.trim().length >= 2 ? searchPlatforms(query) : null;
  return (
    <Screen>
      <Title>{tx(locale, ui.platformsTitle)}</Title>
      <Muted>{`${tx(locale, ui.snapshot)} ${register.downloadedAt}`}</Muted>
      <TextInput
        value={query}
        onChangeText={(value) => {
          setQuery(value);
          if (value.trim().length >= 2) addBadge('register-reader');
        }}
        placeholder={tx(locale, ui.platformsPlaceholder)}
        placeholderTextColor="#887f74"
        style={{ color: colors.ink, borderColor: colors.line, borderWidth: 1, borderRadius: 16, padding: 12, fontFamily: 'SpaceGrotesk_400Regular' }}
      />
      {result && result.authorised.length + result.nonCompliant.length === 0 ? <Muted>{tx(locale, ui.platformsNone)}</Muted> : null}
      {result?.nonCompliant.map((row) => (
        <Card key={`${row.commercialName}-${row.decisionDate}`}>
          <Text style={{ color: colors.orange, fontFamily: 'SpaceGrotesk_600SemiBold' }}>{row.commercialName}</Text>
          <Muted>{row.reason}</Muted>
        </Card>
      ))}
      {result?.authorised.map((row) => (
        <Card key={`${row.lei}-${row.legalName}`}>
          <Text style={{ color: colors.ink, fontFamily: 'SpaceGrotesk_600SemiBold' }}>{row.commercialName}</Text>
          <Muted>{`${row.home} · ${formatServices(row.services, locale)}`}</Muted>
        </Card>
      ))}
      <Disclaimer />
    </Screen>
  );
}
