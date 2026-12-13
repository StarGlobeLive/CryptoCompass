import { GuideScreen } from '@/components/guide-screen';
import { bitcoinLaw } from '@cryptoclarity/content';

export default function BitcoinLawScreen() {
  return <GuideScreen guide={bitcoinLaw} path="/bitcoin-law" />;
}
