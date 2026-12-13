import { useAppState } from '@/components/state';
import { Card, Disclaimer, Muted, Screen, Title, colors } from '@/components/ui';
import { dictCategories, dictionary, searchDictionary, tx, ui, type DictCategory } from '@cryptoclarity/content';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';

export default function DictionaryScreen() {
  const { locale, depth } = useAppState();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<DictCategory | 'all'>('all');
  const results = useMemo(() => searchDictionary(query, locale, category), [query, locale, category]);
  const chips = [{ id: 'all' as const, label: ui.dictAll }, ...dictCategories];
  return (
    <Screen>
      <Title>{tx(locale, ui.dictTitle)}</Title>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder={tx(locale, ui.dictSearch)}
        placeholderTextColor={colors.muted}
        autoCorrect={false}
        clearButtonMode="while-editing"
        style={{ color: colors.ink, borderColor: colors.line, borderWidth: 1, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16, fontFamily: 'SpaceGrotesk_400Regular', marginVertical: 10 }}
      />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingBottom: 6 }}>
        {chips.map((c) => (
          <Pressable key={c.id} onPress={() => setCategory(c.id)} style={{ borderRadius: 999, borderWidth: 1, borderColor: category === c.id ? colors.orange : colors.line, backgroundColor: category === c.id ? colors.orange : 'transparent', paddingHorizontal: 12, paddingVertical: 7 }}>
            <Text style={{ color: category === c.id ? '#000' : colors.ink, fontFamily: 'SpaceGrotesk_600SemiBold', fontSize: 13 }}>{tx(locale, c.label)}</Text>
          </Pressable>
        ))}
      </ScrollView>
      <Text style={{ color: colors.muted, marginVertical: 6 }}>{`${results.length} / ${dictionary.length} ${tx(locale, ui.dictCount)}`}</Text>
      {results.length === 0 ? <Muted>{tx(locale, ui.dictNone)}</Muted> : null}
      {results.map((entry) => (
        <Pressable key={entry.slug} onPress={() => router.push({ pathname: '/term/[slug]', params: { slug: entry.slug } })}>
          <Card>
            <Text style={{ color: colors.ink, fontFamily: 'Unbounded_700Bold', fontSize: 15 }}>{tx(locale, entry.term)}</Text>
            <View style={{ height: 4 }} />
            <Muted>{tx(locale, depth === 'pro' ? entry.pro : entry.simple)}</Muted>
          </Card>
        </Pressable>
      ))}
      <Disclaimer />
    </Screen>
  );
}
