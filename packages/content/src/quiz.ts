import { L } from './locale';
import { SRC } from './sources';
import type { Badge, ChecklistItem, QuizProfile, QuizQuestion } from './types';

export const badges: Badge[] = [
  {
    id: 'mica-basics',
    title: L('MiCA Basics', 'MiCA-basis', 'Bases MiCA', 'MiCA-Grundlagen'),
    description: L(
      'You finished the checker and can tell a licence from a tax.',
      'Je rondde de checker af en kunt een vergunning van een belasting onderscheiden.',
      'Vous avez terminé le contrôle et savez distinguer un agrément d’un impôt.',
      'Du hast den Checker beendet und kannst eine Zulassung von einer Steuer unterscheiden.',
    ),
  },
  {
    id: 'dac8-ready',
    title: L('DAC8 Ready', 'DAC8 klaar', 'DAC8 prêt', 'DAC8 bereit'),
    description: L(
      'You know a platform can report 2026 bitcoin activity without setting the tax rate.',
      'Je weet dat een platform bitcoinactiviteit van 2026 kan melden zonder het belastingtarief vast te leggen.',
      'Vous savez qu’une plateforme peut déclarer l’activité bitcoin de 2026 sans fixer le taux d’impôt.',
      'Du weisst, dass eine Plattform Bitcoin-Tätigkeit von 2026 melden kann, ohne den Steuersatz festzulegen.',
    ),
  },
  {
    id: 'register-reader',
    title: L('Register reader', 'Registerlezer', 'Lecteur du registre', 'Registerleser'),
    description: L(
      'You searched the ESMA snapshot instead of trusting a logo.',
      'Je zocht in de ESMA-momentopname in plaats van een logo te vertrouwen.',
      'Vous avez cherché dans l’instantané de l’ESMA au lieu de faire confiance à un logo.',
      'Du hast im ESMA-Stand gesucht, statt einem Logo zu vertrauen.',
    ),
  },
];

export const questions: QuizQuestion[] = [
  {
    id: 'who',
    prompt: L('Who are you in this check?', 'Wie ben je in deze check?', 'Qui êtes-vous dans ce contrôle ?', 'Wer bist du in dieser Prüfung?'),
    choices: [
      { id: 'user', label: L('I hold bitcoin', 'Ik houd bitcoin aan', 'Je détiens du bitcoin', 'Ich halte Bitcoin') },
      { id: 'project', label: L('I am building a project', 'Ik bouw een project', 'Je construis un projet', 'Ich baue ein Projekt') },
      { id: 'professional', label: L('I advise other people', 'Ik adviseer anderen', 'Je conseille d’autres personnes', 'Ich berate andere') },
    ],
  },
  {
    id: 'where',
    prompt: L('Where do you live?', 'Waar woon je?', 'Où vivez-vous ?', 'Wo wohnst du?'),
    choices: [
      { id: 'eu', label: L('In the EU', 'In de EU', 'Dans l’UE', 'In der EU') },
      { id: 'eea', label: L('In Norway, Iceland or Liechtenstein', 'In Noorwegen, IJsland of Liechtenstein', 'En Norvège, en Islande ou au Liechtenstein', 'In Norwegen, Island oder Liechtenstein') },
      { id: 'ch', label: L('In Switzerland', 'In Zwitserland', 'En Suisse', 'In der Schweiz') },
      { id: 'mc', label: L('In Monaco', 'In Monaco', 'À Monaco', 'In Monaco') },
      { id: 'other', label: L('Somewhere else', 'Elders', 'Ailleurs', 'Woanders') },
    ],
  },
  {
    id: 'hold',
    prompt: L('Where is the bitcoin?', 'Waar staat de bitcoin?', 'Où est le bitcoin ?', 'Wo liegt das Bitcoin?'),
    showIf: { question: 'who', values: ['user'] },
    choices: [
      { id: 'exchange', label: L('On a platform', 'Op een platform', 'Sur une plateforme', 'Auf einer Plattform') },
      { id: 'wallet', label: L('In a wallet I control', 'In een wallet die ik beheer', 'Dans un portefeuille que je contrôle', 'In einer Wallet, die ich kontrolliere') },
      { id: 'both', label: L('Both', 'Allebei', 'Les deux', 'Beides') },
    ],
  },
  {
    id: 'send',
    prompt: L('Do you send bitcoin from one platform to another?', 'Stuur je bitcoin van het ene platform naar het andere?', 'Envoyez-vous du bitcoin d’une plateforme à une autre ?', 'Sendest du Bitcoin von einer Plattform zur anderen?'),
    showIf: { question: 'who', values: ['user'] },
    choices: [
      { id: 'yes', label: L('Yes', 'Ja', 'Oui', 'Ja') },
      { id: 'no', label: L('No', 'Nee', 'Non', 'Nein') },
    ],
  },
  {
    id: 'offer',
    prompt: L('What are you offering in the EU?', 'Wat bied je aan in de EU?', 'Que proposez-vous dans l’UE ?', 'Was bietest du in der EU an?'),
    showIf: { question: 'who', values: ['project'] },
    choices: [
      { id: 'stable', label: L('A token that tracks a currency or a basket', 'Een token dat een munt of een korf volgt', 'Un jeton qui suit une monnaie ou un panier', 'Einen Token, der einer Währung oder einem Korb folgt') },
      { id: 'other-token', label: L('Another new token', 'Een ander nieuw token', 'Un autre nouveau jeton', 'Einen anderen neuen Token') },
      { id: 'bitcoin-only', label: L('Only services around bitcoin, no new token', 'Alleen diensten rond bitcoin, geen nieuw token', 'Seulement des services autour du bitcoin, pas de nouveau jeton', 'Nur Dienste rund um Bitcoin, keinen neuen Token') },
    ],
  },
  {
    id: 'custody',
    prompt: L('Will the project hold client bitcoin or exchange it?', 'Zal het project bitcoin van cliënten aanhouden of omwisselen?', 'Le projet détiendra-t-il le bitcoin de clients ou l’échangera-t-il ?', 'Wird das Projekt Bitcoin von Kunden halten oder tauschen?'),
    showIf: { question: 'who', values: ['project'] },
    choices: [
      { id: 'yes', label: L('Yes', 'Ja', 'Oui', 'Ja') },
      { id: 'no', label: L('No', 'Nee', 'Non', 'Nein') },
    ],
  },
  {
    id: 'clients',
    prompt: L('Do the people you advise live in the EU?', 'Wonen de mensen die je adviseert in de EU?', 'Les personnes que vous conseillez vivent-elles dans l’UE ?', 'Wohnen die Menschen, die du berätst, in der EU?'),
    showIf: { question: 'who', values: ['professional'] },
    choices: [
      { id: 'yes', label: L('Yes', 'Ja', 'Oui', 'Ja') },
      { id: 'no', label: L('No, or not only', 'Nee, of niet alleen', 'Non, ou pas seulement', 'Nein, oder nicht nur') },
    ],
  },
];

export type Answers = Record<string, string>;

const item = (id: string, title: Parameters<typeof L>, body: Parameters<typeof L>, sources: ChecklistItem['sources']): ChecklistItem => ({
  id,
  title: L(...title),
  body: L(...body),
  sources,
});

export function buildChecklist(answers: Answers): ChecklistItem[] {
  const who = (answers.who || 'user') as QuizProfile;
  const items: ChecklistItem[] = [];
  items.push(
    item(
      'not-advice',
      ['This is a checklist, not advice', 'Dit is een checklist, geen advies', 'Ceci est une liste, pas un conseil', 'Das ist eine Checkliste, keine Beratung'],
      [
        'Laws and your facts can differ. Read the linked source and speak to a qualified adviser before you act.',
        'Wetten en jouw feiten kunnen verschillen. Lees de bron en spreek een gekwalificeerde adviseur voor je handelt.',
        'Les lois et vos faits peuvent différer. Lisez la source et parlez à un conseil qualifié avant d’agir.',
        'Gesetze und deine Fakten können abweichen. Lies die Quelle und sprich mit einem qualifizierten Berater, bevor du handelst.',
      ],
      [SRC.mica],
    ),
  );

  if (who === 'user') {
    items.push(
      item(
        'licence',
        ['Look up the platform', 'Zoek het platform op', 'Cherchez la plateforme', 'Such die Plattform'],
        [
          'If a firm buys, holds or transfers bitcoin for you in the Union, it needs a MiCA authorisation after the transitional periods. Search the snapshot. No hit is not proof of a missing licence.',
          'Koopt, bewaart of verstuurt een onderneming bitcoin voor jou in de Unie, dan heeft ze na de overgangsperiodes een MiCA-vergunning nodig. Zoek in de momentopname. Geen treffer is geen bewijs van een ontbrekende vergunning.',
          'Si une entreprise achète, détient ou transfère du bitcoin pour vous dans l’Union, elle a besoin d’un agrément MiCA après les périodes transitoires. Cherchez dans l’instantané. Aucun résultat ne prouve l’absence d’agrément.',
          'Kauft, hält oder überträgt ein Unternehmen Bitcoin für dich in der Union, braucht es nach den Übergangsfristen eine MiCA-Zulassung. Suche im Stand. Kein Treffer beweist keine fehlende Zulassung.',
        ],
        [SRC.esmaMica, SRC.esmaEnd],
      ),
    );
    if (answers.hold === 'wallet' || answers.hold === 'both') {
      items.push(
        item(
          'keys',
          ['Your keys are not a provider', 'Je sleutels zijn geen dienstverlener', 'Vos clés ne sont pas un prestataire', 'Deine Schlüssel sind kein Dienstleister'],
          [
            'A wallet you control is not a CASP. A withdrawal from a platform can still be traced and reported.',
            'Een wallet die jij beheert, is geen CASP. Een opname van een platform kan nog worden gevolgd en gemeld.',
            'Un portefeuille que vous contrôlez n’est pas un CASP. Un retrait depuis une plateforme peut encore être tracé et déclaré.',
            'Eine Wallet, die du kontrollierst, ist kein CASP. Eine Auszahlung von einer Plattform kann noch verfolgt und gemeldet werden.',
          ],
          [SRC.tfrSummary, SRC.dac8Page],
        ),
      );
    }
    if (answers.send === 'yes' || answers.hold === 'exchange' || answers.hold === 'both') {
      items.push(
        item(
          'travel',
          ['Names travel with platform transfers', 'Namen reizen mee met platformoverdrachten', 'Les noms voyagent avec les transferts de plateforme', 'Namen reisen mit Plattform-Transfers'],
          [
            'Since 30 December 2024, a provider in the Union attaches originator and beneficiary information to a crypto-asset transfer. Above €1,000, a self-hosted address can trigger an ownership check.',
            'Sinds 30 december 2024 voegt een dienstverlener in de Unie informatie over opdrachtgever en begunstigde toe aan een cryptoactiva-overdracht. Boven 1.000 euro kan een zelf gehost adres een eigendomscontrole activeren.',
            'Depuis le 30 décembre 2024, un prestataire dans l’Union joint les informations du donneur d’ordre et du bénéficiaire à un transfert de crypto-actifs. Au-dessus de 1 000 €, une adresse auto-hébergée peut déclencher un contrôle de propriété.',
            'Seit dem 30. Dezember 2024 fügt ein Dienstleister in der Union Angaben zu Auftraggeber und Begünstigtem einem Kryptowerte-Transfer bei. Über 1.000 € kann eine selbst gehostete Adresse eine Eigentumsprüfung auslösen.',
          ],
          [SRC.tfrSummary],
        ),
      );
    }
  }

  if (who === 'project') {
    if (answers.offer === 'stable') {
      items.push(
        item(
          'stable',
          ['Stablecoin titles, not the bitcoin path', 'Stablecoin-titels, niet het bitcoinpad', 'Titres stablecoins, pas le chemin du bitcoin', 'Stablecoin-Titel, nicht der Bitcoin-Weg'],
          [
            'An e-money token is issued and redeemed at par. An asset-referenced token needs its own authorisation and reserve. Titles III and IV have applied since 30 June 2024.',
            'Een e-moneytoken wordt tegen pari uitgegeven en teruggekocht. Een activagerelateerd token heeft een eigen vergunning en reserve. De titels III en IV gelden sinds 30 juni 2024.',
            'Un jeton de monnaie électronique est émis et remboursé au pair. Un jeton se référant à des actifs a son propre agrément et une réserve. Les titres III et IV s’appliquent depuis le 30 juin 2024.',
            'Ein E-Geld-Token wird zum Nennwert ausgegeben und eingelöst. Ein vermögenswertereferenzierter Token braucht eine eigene Zulassung und eine Reserve. Die Titel III und IV gelten seit dem 30. Juni 2024.',
          ],
          [SRC.mica, SRC.micaSummary],
        ),
      );
    }
    if (answers.offer === 'other-token') {
      items.push(
        item(
          'paper',
          ['White paper before marketing', 'Whitepaper vóór marketing', 'Livre blanc avant la commercialisation', 'Whitepaper vor der Werbung'],
          [
            'Article 4 requires a legal person, a notified and published white paper, unless an exemption applies. Exemptions close if you announce admission to trading. The paper is not approved. iXBRL has applied since 23 December 2025.',
            'Artikel 4 vereist een rechtspersoon en een genotificeerde en gepubliceerde whitepaper, tenzij een vrijstelling geldt. Vrijstellingen sluiten als je toelating tot de handel aankondigt. De paper wordt niet goedgekeurd. iXBRL geldt sinds 23 december 2025.',
            'L’article 4 exige une personne morale et un livre blanc notifié et publié, sauf exemption. Les exemptions se ferment si vous annoncez l’admission à la négociation. Le document n’est pas approuvé. L’iXBRL s’applique depuis le 23 décembre 2025.',
            'Artikel 4 verlangt eine juristische Person und ein notifiziertes und veröffentlichtes Whitepaper, soweit keine Ausnahme gilt. Ausnahmen schliessen sich, wenn du die Zulassung zum Handel ankündigst. Das Papier wird nicht genehmigt. iXBRL gilt seit dem 23. Dezember 2025.',
          ],
          [SRC.mica, SRC.esmaMica],
        ),
      );
    }
    if (answers.custody === 'yes' || answers.offer === 'bitcoin-only') {
      items.push(
        item(
          'casp-need',
          ['Client bitcoin is a CASP question', 'Bitcoin van cliënten is een CASP-vraag', 'Le bitcoin de clients est une question de CASP', 'Bitcoin von Kunden ist eine CASP-Frage'],
          [
            'Custody, exchange or transfer for clients needs an authorisation. Grandfathering ended on 1 July 2026 at the latest.',
            'Bewaring, omwisseling of overdracht voor cliënten heeft een vergunning nodig. De overgang eindigde uiterlijk op 1 juli 2026.',
            'La conservation, l’échange ou le transfert pour des clients exige un agrément. La période transitoire s’est terminée au plus tard le 1er juillet 2026.',
            'Verwahrung, Tausch oder Transfer für Kunden braucht eine Zulassung. Die Übergangsfrist endete spätestens am 1. Juli 2026.',
          ],
          [SRC.esmaEnd, SRC.mica],
        ),
      );
    }
  }

  if (who === 'professional' || answers.where === 'eu' || answers.clients === 'yes') {
    items.push(
      item(
        'dac8',
        ['Separate the report from the rate', 'Scheid de melding van het tarief', 'Séparez la déclaration du taux', 'Trenne die Meldung vom Satz'],
        [
          'DAC8 has applied since 1 January 2026. Providers report. Authorities exchange 2026 data by 30 September 2027. The directive does not set the tax on bitcoin. Several national rates are not confirmed in this snapshot.',
          'DAC8 geldt sinds 1 januari 2026. Dienstverleners melden. Autoriteiten wisselen de gegevens van 2026 uit tegen 30 september 2027. De richtlijn bepaalt de belasting op bitcoin niet. Verschillende nationale tarieven zijn in deze momentopname niet bevestigd.',
          'DAC8 s’applique depuis le 1er janvier 2026. Les prestataires déclarent. Les autorités échangent les données de 2026 au plus tard le 30 septembre 2027. La directive ne fixe pas l’impôt sur le bitcoin. Plusieurs taux nationaux ne sont pas confirmés dans cet instantané.',
          'DAC8 gilt seit dem 1. Januar 2026. Dienstleister melden. Behörden tauschen die Daten von 2026 bis zum 30. September 2027 aus. Die Richtlinie setzt die Steuer auf Bitcoin nicht. Mehrere nationale Sätze sind in diesem Stand nicht bestätigt.',
        ],
        [SRC.dac8Page],
      ),
    );
  }

  if (answers.where === 'ch') {
    items.push(
      item(
        'ch',
        ['Switzerland is a different statute', 'Zwitserland is een ander wetboek', 'La Suisse est un autre texte', 'Die Schweiz ist ein anderes Gesetz'],
        [
          'The DLT Act has been fully in force since 1 August 2021. A FINMA licence is not a MiCA passport. Private payment-token gains are in principle tax-free; wealth tax is cantonal.',
          'De DLT-wet is sinds 1 augustus 2021 volledig van kracht. Een FINMA-vergunning is geen MiCA-paspoort. Privéwinst op betalingstokens is in beginsel belastingvrij; de vermogensbelasting is kantonaal.',
          'La loi DLT est pleinement en vigueur depuis le 1er août 2021. Un agrément FINMA n’est pas un passeport MiCA. Les gains privés sur jetons de paiement sont en principe exonérés ; l’impôt sur la fortune est cantonal.',
          'Das DLT-Gesetz ist seit dem 1. August 2021 vollständig in Kraft. Eine FINMA-Bewilligung ist kein MiCA-Pass. Private Gewinne auf Zahlungstoken sind grundsätzlich steuerfrei; die Vermögenssteuer ist kantonal.',
        ],
        [SRC.sifDlt, SRC.estv],
      ),
    );
  }
  if (answers.where === 'mc') {
    items.push(
      item(
        'mc',
        ['Do not treat the Monaco bill as law', 'Behandel het Monegaskische ontwerp niet als wet', 'Ne traitez pas le projet monégasque comme une loi', 'Behandle den monegassischen Entwurf nicht als Gesetz'],
        [
          'Law 1.528 is in force and already requires authorisation. Bill 1.131, deposited on 6 August 2026, would prohibit custody and exchange. It is not enacted. The private tax rate is not confirmed here.',
          'Wet 1.528 is van kracht en vereist al een vergunning. Ontwerp 1.131, ingediend op 6 augustus 2026, zou bewaring en omwisseling verbieden. Het is niet afgekondigd. Het particuliere tarief is hier niet bevestigd.',
          'La loi 1.528 est en vigueur et exige déjà un agrément. Le projet 1.131, déposé le 6 août 2026, interdirait la conservation et l’échange. Il n’est pas promulgué. Le taux privé n’est pas confirmé ici.',
          'Gesetz 1.528 ist in Kraft und verlangt bereits eine Bewilligung. Entwurf 1.131, hinterlegt am 6. August 2026, würde Verwahrung und Tausch verbieten. Er ist nicht verkündet. Der private Satz ist hier nicht bestätigt.',
        ],
        [SRC.monacoLaw, SRC.monacoBill],
      ),
    );
  }
  if (answers.where === 'eea') {
    items.push(
      item(
        'eea',
        ['Confirm the EEA date', 'Bevestig de EER-datum', 'Confirmez la date EEE', 'Bestätige das EWR-Datum'],
        [
          'ESMA’s grandfathering list includes Iceland, Liechtenstein and Norway. Whether every MiCA duty applies on the EU date depends on the EEA Agreement. DAC8 incorporation is not confirmed here.',
          'De overgangslijst van ESMA noemt IJsland, Liechtenstein en Noorwegen. Of elke MiCA-plicht op de EU-datum geldt, hangt af van de EER-overeenkomst. Opname van DAC8 is hier niet bevestigd.',
          'La liste transitoire de l’ESMA inclut l’Islande, le Liechtenstein et la Norvège. L’application de chaque devoir MiCA à la date de l’UE dépend de l’accord EEE. L’incorporation de DAC8 n’est pas confirmée ici.',
          'Die Übergangsliste der ESMA nennt Island, Liechtenstein und Norwegen. Ob jede MiCA-Pflicht am EU-Datum gilt, hängt vom EWR-Abkommen ab. Die Übernahme von DAC8 ist hier nicht bestätigt.',
        ],
        [SRC.esmaGrandfather, SRC.dac8Page],
      ),
    );
  }
  return items;
}

export function badgesFor(answers: Answers): string[] {
  const earned = ['mica-basics'];
  const reporting =
    answers.who === 'user' ||
    answers.who === 'professional' ||
    answers.clients === 'yes' ||
    answers.custody === 'yes' ||
    answers.where === 'eu';
  if (reporting) earned.push('dac8-ready');
  return earned;
}

function bytesToB64(bytes: Uint8Array): string {
  let bin = '';
  for (const byte of bytes) bin += String.fromCharCode(byte);
  return btoa(bin).replace(/=+$/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

function b64ToBytes(value: string): Uint8Array {
  const pad = value.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((value.length + 3) % 4);
  const bin = atob(pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

export function encodeAnswers(answers: Answers): string {
  return bytesToB64(new TextEncoder().encode(JSON.stringify(answers)));
}

export function decodeAnswers(value: string): Answers | null {
  try {
    const parsed = JSON.parse(new TextDecoder().decode(b64ToBytes(value))) as Answers;
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}
