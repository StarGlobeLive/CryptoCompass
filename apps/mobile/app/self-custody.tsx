import { GuideScreen } from '@/components/guide-screen';
import { selfCustody } from '@cryptoclarity/content';

export default function SelfCustodyScreen() {
  return <GuideScreen guide={selfCustody} path="/self-custody" />;
}
