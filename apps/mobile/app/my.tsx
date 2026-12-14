import { useAppState } from '@/components/state';
import { siteUrl } from '@/components/terms';
import { Card, ConfidenceBadge, Disclaimer, Gauge, Muted, ScorePill, Screen, Title, colors, fonts } from '@/components/ui';
import { checklistFor, countries, countryByCode, daysUntil, deadlinesFor, fill, myCopy, scoreByCode, tx } from '@cryptoclarity/content';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Linking, Pressable, Text, TextInput, View } from 'react-native';

const label = { color: colors.dim, fontFamily: fonts.bodyBold, fontSize: 12, letterSpacing: 1 } as const;

export default function MyScreen() {
  const { locale, home, setHome } = useAppState();
  const params = useLocalSearchParams<{ c?: string }>();
  const [editing, setEditing] = useState(false);
  const [q, setQ] = useState('');
  useEffect(() => {
    const c = params.c?.toUpperCase();
    if (c && countryByCode[c]) setHome(c);
  }, [params.c]); // eslint-disable-line react-hooks/exhaustive-deps

  const list = useMemo(() => [...countries].filter((c) => tx(locale, c.name).toLowerCase().includes(q.toLowerCase())).sort((a, b) => tx(locale, a.name).localeCompare(tx(locale, b.name))), [locale, q]);

  if (!home || editing || !countryByCode[home]) {
    return (
      <Screen>
        <Stack.Screen options={{ title: tx(locale, myCopy.nav) }} />
        <Title>{tx(locale, myCopy.pick)}</Title>
        <Muted>{tx(locale, myCopy.hint)}</Muted>
        <TextInput value={q} onChangeText={setQ} placeholder="…" placeholderTextColor={colors.dim} style={{ color: colors.ink, backgroundColor: colors.panel, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 11, fontSize: 16, marginTop: 6 }} />
        {list.map((c) => (
          <Pressable key={c.code} onPress={() => { void Haptics.selectionAsync(); setHome(c.code); setEditing(false); }} style={({ pressed }) => ({ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 0.5, borderTopColor: colors.line, paddingVertical: 12, opacity: pressed ? 0.6 : 1 })}>
            <Text style={{ color: c.code === home ? colors.orange : colors.ink, fontFamily: fonts.bodyBold, fontSize: 17 }}>{tx(locale, c.name)}</Text>
            {scoreByCode[c.code] ? <ScorePill value={scoreByCode[c.code].score} /> : null}
          </Pressable>
        ))}
        <Muted>{tx(locale, myCopy.pickHint)}</Muted>
      </Screen>
    );
  }
  return <Dashboard code={home} onChange={() => setEditing(true)} />;
}

function Dashboard({ code, onChange }: { code: string; onChange: () => void }) {
  const { locale } = useAppState();
  const country = countryByCode[code];
  const s = scoreByCode[code];
  const deadlines = deadlinesFor(country);
  const next = deadlines[0];
  const items = checklistFor(country);
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const key = 'cryptocompass.checklist.' + code;
  useEffect(() => {
    void AsyncStorage.getItem(key).then((v) => setChecks(v ? (JSON.parse(v) as Record<string, boolean>) : {}));
  }, [key]);
  function toggle(id: string) {
    void Haptics.selectionAsync();
    setChecks((prev) => {
      const nextChecks = { ...prev, [id]: !prev[id] };
      void AsyncStorage.setItem(key, JSON.stringify(nextChecks));
      return nextChecks;
    });
  }
  const done = items.filter((i) => checks[i.id]).length;
  const name = tx(locale, country.name);
  const open = (href: string, external?: boolean) => {
    if (external || href.startsWith('http') || href.startsWith('/calendar')) void Linking.openURL(href.startsWith('/') ? siteUrl + href : href);
    else {
      const path = href.replace(/^\/(en|nl|fr|de)/, '').replace('/countries/', '/country/').replace('/learn/', '/learn/');
      router.push(path as never);
    }
  };
  return (
    <Screen>
      <Stack.Screen options={{ title: tx(locale, myCopy.nav) }} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ color: colors.ink, fontFamily: fonts.display, fontSize: 34, letterSpacing: -1, flexShrink: 1 }}>{name}</Text>
        <Pressable onPress={onChange} style={{ backgroundColor: colors.panel, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 }}>
          <Text style={{ color: colors.ink, fontFamily: fonts.bodyBold }}>{tx(locale, myCopy.change)}</Text>
        </Pressable>
      </View>
      {s ? (
        <Card>
          <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
            <Gauge value={s.score} size={96} />
            <View style={{ flex: 1, gap: 8 }}>
              <ScorePill value={s.score} />
              <ConfidenceBadge level={s.level} confidence={s.confidence} />
              <Text onPress={() => router.push(('/country/' + code.toLowerCase()) as never)} style={{ color: colors.orange, fontFamily: fonts.bodyBold }}>{tx(locale, myCopy.open)} →</Text>
            </View>
          </View>
        </Card>
      ) : null}
      <Card>
        <Text style={label}>{tx(locale, myCopy.next).toUpperCase()}</Text>
        {next ? (
          <>
            <Text style={{ color: colors.orange, fontFamily: fonts.display, fontSize: 38, letterSpacing: -1, marginTop: 6 }}>{daysUntil(next.date) <= 0 ? tx(locale, myCopy.today) : fill(locale, myCopy.inDays, { n: daysUntil(next.date) })}</Text>
            <Text style={{ color: colors.ink, fontFamily: fonts.bodyBold, fontSize: 17, marginTop: 4 }}>{tx(locale, next.title)}</Text>
            <Text style={{ color: colors.muted, fontFamily: fonts.body, marginTop: 2 }}>{next.date} · {tx(locale, next.means)}</Text>
            <View style={{ flexDirection: 'row', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
              <Pressable onPress={() => void Linking.openURL(siteUrl + '/calendar.ics?lang=' + locale + '&id=' + next.id)} style={{ backgroundColor: colors.orange, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 9 }}>
                <Text style={{ color: '#000', fontFamily: fonts.bodyBold }}>{tx(locale, myCopy.addCal)}</Text>
              </Pressable>
              <Pressable onPress={() => void Linking.openURL(siteUrl + '/calendar.ics?lang=' + locale)} style={{ backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 999, paddingHorizontal: 14, paddingVertical: 9 }}>
                <Text style={{ color: colors.ink, fontFamily: fonts.bodyBold }}>{tx(locale, myCopy.allCal)}</Text>
              </Pressable>
            </View>
          </>
        ) : (
          <Text style={{ color: colors.muted, fontFamily: fonts.body, marginTop: 6 }}>{fill(locale, myCopy.noDeadline, { c: name })}</Text>
        )}
      </Card>
      <Card>
        <Text style={label}>{tx(locale, myCopy.tax).toUpperCase()}</Text>
        <Text style={{ color: '#D1D1D6', fontFamily: fonts.body, fontSize: 15.5, lineHeight: 23, marginTop: 6 }}>{tx(locale, country.taxSummary)}</Text>
        {country.taxSourceUrl ? <Text onPress={() => void Linking.openURL(country.taxSourceUrl!)} style={{ color: colors.orange, fontFamily: fonts.bodyBold, marginTop: 6 }}>{country.taxSourceLabel ?? country.taxSourceUrl}</Text> : null}
      </Card>
      <Card>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={label}>{tx(locale, myCopy.checklist).toUpperCase()}</Text>
          <Text style={{ color: colors.muted, fontFamily: fonts.body, fontSize: 13 }}>{fill(locale, myCopy.done, { n: done, t: items.length })}</Text>
        </View>
        {items.map((i) => (
          <View key={i.id} style={{ flexDirection: 'row', gap: 12, borderTopWidth: 0.5, borderTopColor: colors.line, paddingVertical: 11, marginTop: 4 }}>
            <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: !!checks[i.id] }} onPress={() => toggle(i.id)} hitSlop={10} style={{ width: 24, height: 24, borderRadius: 7, borderWidth: 1.5, borderColor: checks[i.id] ? colors.orange : colors.dim, backgroundColor: checks[i.id] ? colors.orange : 'transparent', alignItems: 'center', justifyContent: 'center', marginTop: 1 }}>
              {checks[i.id] ? <Text style={{ color: '#000', fontFamily: fonts.title, fontSize: 14 }}>✓</Text> : null}
            </Pressable>
            <Pressable style={{ flex: 1 }} onPress={() => open(i.href(locale, code), i.external)}>
              <Text style={{ color: checks[i.id] ? colors.dim : colors.ink, fontFamily: fonts.bodyBold, fontSize: 16, textDecorationLine: checks[i.id] ? 'line-through' : 'none' }}>{tx(locale, i.label)}</Text>
              <Text style={{ color: colors.muted, fontFamily: fonts.body, fontSize: 14, marginTop: 2 }}>{tx(locale, i.why)} →</Text>
            </Pressable>
          </View>
        ))}
      </Card>
      <Muted>{tx(locale, myCopy.pickHint)}</Muted>
      <Disclaimer />
    </Screen>
  );
}
