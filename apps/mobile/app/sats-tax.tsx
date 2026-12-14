import { useAppState } from '@/components/state';
import { siteUrl } from '@/components/terms';
import { Card, Disclaimer, Muted, Screen, Title, colors, fonts } from '@/components/ui';
import { compareTax, countryByCode, encodeSatsTax, extraNav, satsTaxCopy, tx } from '@cryptoclarity/content';
import { Stack } from 'expo-router';
import { useMemo, useState } from 'react';
import { Linking, Pressable, Share, Text, TextInput, View } from 'react-native';

function Field({ label, value, onChange, date = false }: { label: string; value: string; onChange: (v: string) => void; date?: boolean }) {
  return (
    <View style={{ flex: 1, minWidth: 140 }}>
      <Text style={{ color: colors.muted, fontSize: 13, fontFamily: fonts.body }}>{label}</Text>
      <TextInput value={value} onChangeText={onChange} keyboardType={date ? 'numbers-and-punctuation' : 'decimal-pad'} placeholder={date ? 'YYYY-MM-DD' : ''} placeholderTextColor={colors.dim} style={{ color: colors.ink, backgroundColor: colors.panel, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, fontSize: 16, marginTop: 4 }} />
    </View>
  );
}

export default function SatsTaxScreen() {
  const { locale } = useAppState();
  const [unit, setUnit] = useState<'sats' | 'btc'>('sats');
  const [amount, setAmount] = useState('10000000');
  const [buy, setBuy] = useState('3000');
  const [buyDate, setBuyDate] = useState('2024-03-01');
  const [sell, setSell] = useState('9000');
  const [sellDate, setSellDate] = useState('2026-09-01');
  const [v2025, setV2025] = useState('');
  const num = (v: string) => Number(v.replace(/\s/g, '').replace(',', '.'));
  const sats = unit === 'sats' ? Math.round(num(amount)) : Math.round(num(amount) * 1e8);
  const input = { sats, buyEur: num(buy), buyDate, sellEur: num(sell), sellDate, value2025: v2025 ? num(v2025) : undefined };
  const { rows, unknown } = useMemo(() => compareTax(input), [sats, buy, buyDate, sell, sellDate, v2025]); // eslint-disable-line react-hooks/exhaustive-deps
  const eur = (n: number) => '€' + Math.round(n).toLocaleString(locale);
  const pill = (on: boolean) => ({ borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7, backgroundColor: on ? colors.orange : 'rgba(255,255,255,0.08)' });
  return (
    <Screen>
      <Stack.Screen options={{ title: tx(locale, extraNav.satsTax) }} />
      <Title>{tx(locale, satsTaxCopy.title)}</Title>
      <Muted>{tx(locale, satsTaxCopy.lede)}</Muted>
      <View style={{ borderColor: colors.orange, borderWidth: 1, borderRadius: 14, padding: 12, backgroundColor: 'rgba(247,147,26,0.1)' }}>
        <Text style={{ color: '#FFD9A8', fontFamily: fonts.bodyBold }}>⚠ {tx(locale, satsTaxCopy.warn)}</Text>
      </View>
      <View style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-end' }}>
        <Field label={tx(locale, satsTaxCopy.amount)} value={amount} onChange={setAmount} />
        {(['sats', 'btc'] as const).map((u) => (
          <Pressable key={u} onPress={() => { setAmount(u === 'btc' ? String(sats / 1e8) : String(sats)); setUnit(u); }} style={pill(unit === u)}>
            <Text style={{ color: unit === u ? '#000' : colors.ink, fontFamily: fonts.bodyBold }}>{u === 'btc' ? 'BTC' : 'sats'}</Text>
          </Pressable>
        ))}
      </View>
      <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
        <Field label={tx(locale, satsTaxCopy.buy) + ' (€)'} value={buy} onChange={setBuy} />
        <Field label={tx(locale, satsTaxCopy.on)} value={buyDate} onChange={setBuyDate} date />
      </View>
      <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
        <Field label={tx(locale, satsTaxCopy.sell) + ' (€)'} value={sell} onChange={setSell} />
        <Field label={tx(locale, satsTaxCopy.on)} value={sellDate} onChange={setSellDate} date />
      </View>
      <Field label={tx(locale, satsTaxCopy.be2025)} value={v2025} onChange={setV2025} />
      {rows.map((row) => {
        const r = row.result;
        return (
          <Card key={row.code}>
            <Text style={{ color: colors.ink, fontFamily: fonts.display, fontSize: 22 }}>{tx(locale, countryByCode[row.code].name)}</Text>
            {r.status === 'ok' ? (
              <>
                <Text style={{ color: colors.muted, fontFamily: fonts.body, marginTop: 4 }}>
                  {tx(locale, satsTaxCopy.gain)} <Text style={{ color: colors.ink, fontFamily: fonts.bodyBold }}>{eur(r.gainEur)}</Text>
                  {'   '}{tx(locale, satsTaxCopy.tax)} <Text style={{ color: colors.orange, fontFamily: fonts.bodyBold }}>{r.taxEur === null ? tx(locale, satsTaxCopy.notModelled) : eur(r.taxEur)}</Text>
                  {row.taxSats !== null ? '   ≈ ' + row.taxSats.toLocaleString(locale) + ' sats' : ''}
                </Text>
                <Text style={{ color: '#D1D1D6', fontFamily: fonts.body, fontSize: 14, lineHeight: 20, marginTop: 6 }}>{tx(locale, r.rule)}</Text>
                <Text onPress={() => void Linking.openURL(r.source.url)} style={{ color: colors.orange, fontFamily: fonts.bodyBold, fontSize: 13, marginTop: 6 }}>{tx(locale, satsTaxCopy.source)}: {r.source.label}</Text>
              </>
            ) : (
              <Text style={{ color: colors.amber, fontFamily: fonts.body, marginTop: 4 }}>{tx(locale, r.note)}</Text>
            )}
          </Card>
        );
      })}
      <Text style={{ color: colors.ink, fontFamily: fonts.bodyBold }}>{tx(locale, satsTaxCopy.unknownTitle)}</Text>
      <Muted>{tx(locale, satsTaxCopy.unknownHint) + ' ' + unknown.map((c) => tx(locale, countryByCode[c].name)).join(', ') + '.'}</Muted>
      <Pressable onPress={() => void Share.share({ message: tx(locale, satsTaxCopy.title) + ' ' + siteUrl + '/' + locale + '/sats-tax?t=' + encodeSatsTax(input) })} style={{ backgroundColor: colors.orange, borderRadius: 999, paddingVertical: 12, alignItems: 'center' }}>
        <Text style={{ color: '#000', fontFamily: fonts.bodyBold }}>{tx(locale, satsTaxCopy.share)}</Text>
      </Pressable>
      <Disclaimer />
    </Screen>
  );
}
