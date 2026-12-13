import { useAppState } from '@/components/state';
import { Muted, Screen, Title } from '@/components/ui';
import { tx, ui } from '@cryptoclarity/content';

export default function AboutScreen() {
  const { locale } = useAppState();
  return (
    <Screen>
      <Title>{tx(locale, ui.aboutTitle)}</Title>
      <Muted>{tx(locale, ui.aboutBody)}</Muted>
      <Title>{tx(locale, ui.navDisclaimer)}</Title>
      <Muted>{tx(locale, ui.disclaimerLong)}</Muted>
      <Title>{tx(locale, ui.newsletterTitle)}</Title>
      <Muted>{tx(locale, ui.newsletterBody)}</Muted>
    </Screen>
  );
}
