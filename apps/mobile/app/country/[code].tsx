import { useAppState } from '@/components/state';
import { Disclaimer, Muted, ScoreCard, Screen, Title, colors } from '@/components/ui';
import { countryByCode, scoreByCode, tx, ui } from '@cryptoclarity/content';
import { useLocalSearchParams } from 'expo-router';
import { Linking, Text } from 'react-native';

export default function CountryScreen() {
  const { code } = useLocalSearchParams<{ code: string }>();
  const { locale } = useAppState();
  const country = countryByCode[String(code).toUpperCase()];
  if (!country) return <Screen><Title>{tx(locale, ui.notFound)}</Title></Screen>;
  const rows = [
    [ui.cardRegulator, `${country.regulatorName}. ${tx(locale, country.regulatorNote)}`],
    [country.area === 'world' ? ui.cardRegime : ui.cardMica, tx(locale, country.mica)],
    [ui.cardTax, tx(locale, country.taxSummary)],
    [country.area === 'world' ? ui.cardReporting : ui.cardDac8, tx(locale, country.dac8)],
    [ui.cardExceptions, tx(locale, country.exceptions)],
    [ui.cardBitcoin, tx(locale, country.bitcoin)],
  ] as const;
  return (
    <Screen>
      <Title>{tx(locale, country.name)}</Title>
      <ScoreCard score={scoreByCode[country.code]} title={tx(locale, country.name)} detail />
      <Muted>{country.taxCertainty === 'verified' ? tx(locale, ui.taxVerified) : tx(locale, ui.taxUnknown)}</Muted>
      {rows.map(([label, value]) => (
        <Text key={label.en} style={{ color: '#D1D1D6', fontFamily: 'Manrope_400Regular', fontSize: 15.5, lineHeight: 23, borderTopWidth: 0.5, borderTopColor: 'rgba(255,255,255,0.14)', paddingTop: 12 }}>
          <Text style={{ color: colors.cyan, fontFamily: 'Manrope_600SemiBold', fontSize: 12.5, letterSpacing: 1.1 }}>{tx(locale, label).toUpperCase()}{'\n'}</Text>
          {value}
        </Text>
      ))}
      {country.links.map((link) => (
        <Text key={link.url} style={{ color: colors.cyan, fontFamily: 'Manrope_600SemiBold' }} onPress={() => void Linking.openURL(link.url)}>{tx(locale, link.label)}</Text>
      ))}
      <Disclaimer />
    </Screen>
  );
}
