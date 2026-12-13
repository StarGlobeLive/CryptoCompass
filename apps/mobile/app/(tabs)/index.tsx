import { useAppState } from '@/components/state';
import { Card, DepthSwitch, Disclaimer, LanguageSwitch, Muted, Screen, Ticker, Title, colors } from '@/components/ui';
import { countries, europeMap, nextKeyDate, tx, ui } from '@cryptoclarity/content';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, useWindowDimensions, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

export default function HomeScreen() {
  const { locale } = useAppState();
  const { width } = useWindowDimensions();
  const [code, setCode] = useState('BE');
  const country = countries.find((item) => item.code === code) ?? countries[0];
  const upcoming = nextKeyDate();
  const wide = width > 900;
  return (
    <Screen>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
        <Ticker />
        <LanguageSwitch />
      </View>
      <DepthSwitch />
      <Text style={{ color: colors.orange, letterSpacing: 3, fontFamily: 'Manrope_600SemiBold' }}>EUROPE · BITCOIN</Text>
      <Title>{`${tx(locale, ui.hero1)}\n${tx(locale, ui.hero2)}\n${tx(locale, ui.hero3)}`}</Title>
      <Muted>{tx(locale, ui.heroSub)}</Muted>
      {upcoming ? (
        <Card>
          <Text style={{ color: colors.orange, fontFamily: 'Manrope_600SemiBold' }}>{tx(locale, ui.countdownEyebrow)}</Text>
          <Text style={{ color: colors.ink, fontFamily: 'Oswald_600SemiBold', fontSize: 28 }}>{upcoming.date}</Text>
          <Muted>{tx(locale, upcoming.title)}</Muted>
        </Card>
      ) : null}
      <Title>{tx(locale, ui.mapTitle)}</Title>
      <Muted>{tx(locale, ui.mapHint)}</Muted>
      <View style={{ flexDirection: wide ? 'row' : 'column', gap: 12 }}>
        <Svg viewBox={europeMap.viewBox} width={wide ? width * 0.5 : width - 40} height={320}>
          {europeMap.context.map((shape) => (
            <Path key={shape.id} d={shape.d} fill="#12100e" stroke="rgba(255,255,255,0.06)" strokeWidth={0.6} />
          ))}
          {Object.entries(europeMap.focus).map(([id, d]) => (
            <Path key={id} d={d} fill={id === code ? colors.orange : '#1a1612'} stroke="rgba(247,147,26,0.4)" strokeWidth={0.8} onPress={() => setCode(id)} />
          ))}
          {europeMap.markers.filter((m) => m.id === 'MC' || m.id === 'LI').map((m) => (
            <Circle key={m.id} cx={m.x} cy={m.y} r={8} fill={m.id === code ? colors.orange : '#070605'} stroke={colors.orange} strokeWidth={2} onPress={() => setCode(m.id)} />
          ))}
        </Svg>
        <Card>
          <Text style={{ color: colors.ink, fontFamily: 'Oswald_600SemiBold', fontSize: 32 }}>{tx(locale, country.name)}</Text>
          <Muted>{tx(locale, country.bitcoin)}</Muted>
          <Pressable onPress={() => router.push(`/country/${country.code}`)}>
            <Text style={{ color: colors.orange, fontFamily: 'Manrope_600SemiBold', marginTop: 8 }}>{tx(locale, ui.openCountry)}</Text>
          </Pressable>
        </Card>
      </View>
      <Disclaimer />
    </Screen>
  );
}
