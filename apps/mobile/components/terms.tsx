import { linkTerms, termBySlug, tx, ui } from '@cryptoclarity/content';
import { router } from 'expo-router';
import { useState } from 'react';
import { Linking, Modal, Pressable, StyleSheet, Text, View, type TextStyle } from 'react-native';
import { useAppState } from './state';
import { colors } from './ui';

export const siteUrl = 'https://cryptocompass-eu.vercel.app';

export function shareOnX(text: string, path: string) {
  const query = `text=${encodeURIComponent(`${text} · CryptoCompass`)}&url=${encodeURIComponent(siteUrl + path)}`;
  void Linking.openURL(`https://x.com/intent/post?${query}`);
}

export function ShareX({ text, path }: { text: string; path: string }) {
  const { locale } = useAppState();
  return (
    <Pressable onPress={() => shareOnX(text, path)} style={styles.share} accessibilityRole="link">
      <Text style={styles.shareText}>𝕏  {tx(locale, ui.shareX)}</Text>
    </Pressable>
  );
}

/** Text with the first occurrence of each known term tappable; pass one `used` set per section. */
export function LinkedText({ text, used, skip, onTerm, style }: { text: string; used?: Set<string>; skip?: string; onTerm: (slug: string) => void; style?: TextStyle }) {
  const segments = linkTerms(text, used ?? new Set(), skip);
  return (
    <Text style={[styles.body, style]}>
      {segments.map((seg, i) =>
        seg.slug ? (
          <Text key={i} style={styles.term} onPress={() => onTerm(seg.slug!)} accessibilityRole="button">
            {seg.text}
          </Text>
        ) : (
          seg.text
        ),
      )}
    </Text>
  );
}

/** Returns [sheet element to render once, open(slug)]. */
export function useTermSheet(): [React.ReactNode, (slug: string) => void] {
  const { locale, depth } = useAppState();
  const [slug, setSlug] = useState<string | null>(null);
  const entry = slug ? termBySlug(slug) : undefined;
  const sheet = (
    <Modal visible={!!entry} transparent animationType="slide" onRequestClose={() => setSlug(null)}>
      <Pressable style={styles.backdrop} onPress={() => setSlug(null)} />
      {entry ? (
        <View style={styles.sheet}>
          <View style={styles.grip} />
          <Text style={styles.sheetTitle}>{tx(locale, entry.term)}</Text>
          <Text style={styles.body}>{tx(locale, depth === 'pro' ? entry.pro : entry.simple)}</Text>
          <View style={{ flexDirection: 'row', gap: 16, marginTop: 18 }}>
            <Pressable
              onPress={() => {
                setSlug(null);
                router.push({ pathname: '/term/[slug]', params: { slug: entry.slug } });
              }}
            >
              <Text style={styles.link}>{tx(locale, ui.dictOpen)} →</Text>
            </Pressable>
            <Pressable onPress={() => setSlug(null)}>
              <Text style={[styles.link, { color: colors.muted }]}>{tx(locale, ui.close)}</Text>
            </Pressable>
          </View>
        </View>
      ) : null}
    </Modal>
  );
  return [sheet, setSlug];
}

const styles = StyleSheet.create({
  body: { color: colors.muted, fontFamily: 'SpaceGrotesk_400Regular', fontSize: 16, lineHeight: 24 },
  term: { color: colors.orange, textDecorationLine: 'underline', textDecorationStyle: 'dotted' },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)' },
  sheet: { backgroundColor: '#141210', borderTopLeftRadius: 24, borderTopRightRadius: 24, borderColor: colors.line, borderWidth: 1, padding: 22, paddingBottom: 40 },
  grip: { alignSelf: 'center', width: 44, height: 4, borderRadius: 2, backgroundColor: colors.line, marginBottom: 14 },
  sheetTitle: { color: colors.orange, fontFamily: 'Unbounded_700Bold', fontSize: 21, marginBottom: 8 },
  link: { color: colors.orange, fontFamily: 'SpaceGrotesk_600SemiBold', fontSize: 16 },
  share: { alignSelf: 'flex-start', borderColor: colors.line, borderWidth: 1, borderRadius: 999, paddingHorizontal: 16, paddingVertical: 10, marginVertical: 12 },
  shareText: { color: colors.orange, fontFamily: 'SpaceGrotesk_600SemiBold' },
});
