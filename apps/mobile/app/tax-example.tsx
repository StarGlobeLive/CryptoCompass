import { useAppState } from '@/components/state';
import { ShareX } from '@/components/terms';
import { Card, Disclaimer, Muted, Screen, Title, colors } from '@/components/ui';
import { countries, countryByCode, taxCountries, taxExample, tx, ui } from '@cryptoclarity/content';
import { Stack } from 'expo-router';
import { useMemo, useState } from 'react';
import { Linking, Pressable, ScrollView, Text, TextInput, View } from 'react-native';

function Field({ label, value, onChange, numeric = true }: { label: string; value: string; onChange: (v: string) => void; numeric?: boolean }) {
  return (
    <View style={{ marginTop: 10 }}>
      <Text style={{ color: colors.muted, fontSize: 13 }}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        keyboardType={numeric ? 'decimal-pad' : 'numbers-and-punctuation'}
        placeholder={numeric ? '' : 'YYYY-MM-DD'}
        placeholderTextColor={colors.muted}
        style={{ color: colors.ink, borderColor: colors.line, borderWidth: 1, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, fontSize: 16, marginTop: 4 }}
      />
    </View>
  );
}

export default function TaxExampleScreen() {
  const { locale } = useAppState();
  const [country, setCountry] = useState('BE');
  const [sats, setSats] = useState('10000000');
  const [buyEur, setBuyEur] = useState('3000');
  const [buyDate, setBuyDate] = useState('2024-03-01');
  const [sellEur, setSellEur] = useState('9000');
  const [sellDate, setSellDate] = useState('2026-09-01');
  const [value2025, setValue2025] = useState('');
  const num = (v: string) => Number(v.replace(',', '.'));
  const result = useMemo(
    () => taxExample({ country, sats: num(sats), buyEur: num(buyEur), buyDate, sellEur: num(sellEur), sellDate, value2025: value2025 ? num(value2025) : undefined }),
    [country, sats, buyEur, buyDate, sellEur, sellDate, value2025],
  );
  const eur = (n: number) => `€${Math.round(n).toLocaleString(locale)}`;
  const chip = (code: string, on: boolean, dim = false) => (
    <Pressable key={code} onPress={() => setCountry(code)} style={{ borderRadius: 999, borderWidth: 1, borderColor: on ? colors.orange : colors.line, backgroundColor: on ? colors.orange : 'transparent', paddingHorizontal: 12, paddingVertical: 7 }}>
      <Text style={{ color: on ? '#000' : dim ? colors.muted : colors.ink, fontSize: 13 }}>{tx(locale, countryByCode[code].name)}</Text>
    </Pressable>
  );
  return (
    <Screen>
      <Stack.Screen options={{ title: tx(locale, ui.navTaxCalc) }} />
      <Title>{tx(locale, ui.taxTitle)}</Title>
      <View style={{ borderColor: colors.orange, borderWidth: 2, borderRadius: 14, padding: 14, backgroundColor: 'rgba(247,147,26,0.12)', marginVertical: 8 }}>
        <Text style={{ color: '#FFD9A8', fontFamily: 'SpaceGrotesk_600SemiBold' }}>⚠ {tx(locale, ui.taxBanner)}</Text>
      </View>
      <Text style={{ color: colors.muted, fontSize: 13, marginTop: 6 }}>{tx(locale, ui.taxCountry)}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>{taxCountries.map((c) => chip(c, country === c))}</View>
      <Text style={{ color: colors.muted, fontSize: 13, marginTop: 10 }}>{tx(locale, ui.taxOther)}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingVertical: 6 }}>
        {countries.filter((c) => c.area !== 'world' && !(taxCountries as readonly string[]).includes(c.code)).map((c) => chip(c.code, country === c.code, true))}
      </ScrollView>
      <Field label={tx(locale, ui.taxSats)} value={sats} onChange={(v) => setSats(v.replace(/[^0-9]/g, ''))} />
      <Field label={tx(locale, ui.taxBuy)} value={buyEur} onChange={setBuyEur} />
      <Field label={tx(locale, ui.taxBuyDate)} value={buyDate} onChange={setBuyDate} numeric={false} />
      <Field label={tx(locale, ui.taxSell)} value={sellEur} onChange={setSellEur} />
      <Field label={tx(locale, ui.taxSellDate)} value={sellDate} onChange={setSellDate} numeric={false} />
      {country === 'BE' ? <Field label={tx(locale, ui.taxValue2025)} value={value2025} onChange={setValue2025} /> : null}
      <Card>
        {result.status !== 'ok' ? (
          <Muted>{tx(locale, result.note)}</Muted>
        ) : (
          <>
            <Text style={{ color: colors.orange, fontSize: 12 }}>{tx(locale, ui.taxGain)}</Text>
            <Text style={{ color: colors.ink, fontFamily: 'Unbounded_700Bold', fontSize: 20 }}>{eur(result.gainEur)}{result.gainSats !== null ? `  ≈ ${result.gainSats.toLocaleString(locale)} sats` : ''}</Text>
            <Text style={{ color: colors.orange, fontSize: 12, marginTop: 8 }}>{tx(locale, ui.taxTaxable)}</Text>
            <Text style={{ color: colors.ink, fontFamily: 'Unbounded_700Bold', fontSize: 17 }}>{result.taxableEur === null ? tx(locale, ui.taxUnknownAmount) : eur(result.taxableEur)}</Text>
            <Text style={{ color: colors.orange, fontSize: 12, marginTop: 8 }}>{tx(locale, ui.taxAmount)}</Text>
            <Text style={{ color: colors.orange, fontFamily: 'Unbounded_700Bold', fontSize: 20 }}>{result.taxEur === null ? tx(locale, ui.taxUnknownAmount) : eur(result.taxEur)}</Text>
            <Text style={{ color: colors.orange, fontSize: 12, marginTop: 12 }}>{tx(locale, ui.taxRule)}</Text>
            <Muted>{tx(locale, result.rule)}</Muted>
            <Pressable onPress={() => void Linking.openURL(result.source.url)}>
              <Text style={{ color: colors.ink, textDecorationLine: 'underline', marginTop: 6 }}>{result.source.label}</Text>
            </Pressable>
            {result.notes.map((n) => <Muted key={n.en}>{`• ${tx(locale, n)}`}</Muted>)}
          </>
        )}
      </Card>
      <ShareX text={tx(locale, ui.taxTitle)} path={`/${locale}/tax-example`} />
      <Disclaimer />
    </Screen>
  );
}
