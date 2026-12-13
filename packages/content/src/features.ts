import { L } from './locale';
import { SRC } from './sources';
import type { Guide } from './types';

export const bitcoinLaw: Guide = {
  slug: 'bitcoin-law',
  title: L('Bitcoin & the law', 'Bitcoin & de wet', 'Le bitcoin et la loi', 'Bitcoin & das Recht'),
  lede: L(
    'Bitcoin has no company, no issuer and no CEO. EU law therefore regulates the firms around bitcoin, not bitcoin itself. Here is what that means, rule by rule.',
    'Bitcoin heeft geen bedrijf, geen uitgever en geen CEO. Het EU-recht regelt daarom de bedrijven rond bitcoin, niet bitcoin zelf. Dit is wat dat betekent, regel per regel.',
    'Le bitcoin n’a ni entreprise, ni émetteur, ni PDG. Le droit européen encadre donc les entreprises autour du bitcoin, pas le bitcoin lui-même. Voici ce que cela signifie, règle par règle.',
    'Bitcoin hat keine Firma, keinen Emittenten und keinen CEO. Das EU-Recht reguliert daher die Unternehmen rund um Bitcoin, nicht Bitcoin selbst. Was das bedeutet, Regel für Regel.',
  ),
  sections: [
    {
      heading: L('Why bitcoin has no issuer', 'Waarom bitcoin geen uitgever heeft', 'Pourquoi le bitcoin n’a pas d’émetteur', 'Warum Bitcoin keinen Emittenten hat'),
      body: L(
        'New bitcoin are created by the protocol as a block reward to whoever mines a valid block. No person sells new supply, no foundation controls the rules and the creator, Satoshi Nakamoto, has been inactive since 2010. MiCA recital 22 says that where crypto-assets have no identifiable issuer, the offer rules of Titles II to IV do not apply.',
        'Nieuwe bitcoin worden door het protocol gecreëerd als blokbeloning voor wie een geldig blok mint. Niemand verkoopt nieuwe voorraad, geen stichting controleert de regels en de maker, Satoshi Nakamoto, is sinds 2010 inactief. Overweging 22 van MiCA zegt dat de aanbodregels van titels II tot IV niet gelden voor cryptoactiva zonder identificeerbare uitgever.',
        'Les nouveaux bitcoins sont créés par le protocole en récompense de bloc pour qui mine un bloc valide. Personne ne vend de nouvelle offre, aucune fondation ne contrôle les règles et le créateur, Satoshi Nakamoto, est inactif depuis 2010. Le considérant 22 de MiCA indique que les règles d’offre des titres II à IV ne s’appliquent pas sans émetteur identifiable.',
        'Neue Bitcoin entstehen durch das Protokoll als Blockbelohnung für den, der einen gültigen Block schürft. Niemand verkauft neues Angebot, keine Stiftung kontrolliert die Regeln, und der Erfinder Satoshi Nakamoto ist seit 2010 inaktiv. Erwägungsgrund 22 MiCA sagt, dass die Angebotsregeln der Titel II bis IV ohne identifizierbaren Emittenten nicht gelten.',
      ),
    },
    {
      heading: L('How MiCA treats bitcoin', 'Hoe MiCA bitcoin behandelt', 'Comment MiCA traite le bitcoin', 'Wie MiCA Bitcoin behandelt'),
      body: L(
        'Bitcoin is a crypto-asset other than an e-money token or asset-referenced token. Article 4(3)(b) also excludes crypto-assets automatically created as a reward for maintaining the ledger from the white-paper duty for offers. When a trading platform admits bitcoin and no white paper exists, Article 5 makes the platform write one; ESMA’s register lists such platform-written papers. Every firm that buys, sells, holds or transfers bitcoin for EU clients needs a CASP authorisation.',
        'Bitcoin is een cryptoactivum anders dan een e-geldtoken of activagerelateerd token. Artikel 4, lid 3, b, sluit cryptoactiva die automatisch als beloning voor het onderhoud van het register worden gecreëerd ook uit van de whitepaperplicht bij aanbiedingen. Als een handelsplatform bitcoin toelaat en er geen whitepaper bestaat, moet het platform er volgens artikel 5 zelf een schrijven; het ESMA-register vermeldt zulke documenten. Elk bedrijf dat bitcoin koopt, verkoopt, bewaart of overdraagt voor EU-klanten heeft een CASP-vergunning nodig.',
        'Le bitcoin est un crypto-actif autre qu’un jeton de monnaie électronique ou se référant à des actifs. L’article 4, paragraphe 3, b, exclut aussi du livre blanc d’offre les crypto-actifs créés automatiquement en récompense de la tenue du registre. Quand une plateforme admet le bitcoin sans livre blanc existant, l’article 5 l’oblige à en rédiger un ; le registre de l’ESMA les recense. Toute entreprise qui achète, vend, conserve ou transfère du bitcoin pour des clients de l’UE doit être agréée CASP.',
        'Bitcoin ist ein anderer Kryptowert als ein E-Geld- oder vermögenswertereferenzierter Token. Artikel 4 Absatz 3 Buchstabe b nimmt automatisch als Belohnung für die Registerpflege geschaffene Kryptowerte zudem von der Whitepaper-Pflicht bei Angeboten aus. Lässt eine Handelsplattform Bitcoin ohne bestehendes Whitepaper zu, muss sie nach Artikel 5 selbst eines schreiben; das ESMA-Register führt solche Papiere. Jede Firma, die Bitcoin für EU-Kunden kauft, verkauft, verwahrt oder überträgt, braucht eine CASP-Zulassung.',
      ),
    },
    {
      heading: L('DAC8: your bitcoin trades get reported', 'DAC8: je bitcointransacties worden gerapporteerd', 'DAC8 : vos opérations bitcoin sont déclarées', 'DAC8: deine Bitcoin-Geschäfte werden gemeldet'),
      body: L(
        'Since 1 January 2026, reporting crypto-asset service providers collect identity, tax residence and TIN data and report, per crypto-asset, aggregate acquisitions and disposals against fiat and other crypto-assets, plus transfers, including transfers to wallet addresses not known to belong to a provider. Tax authorities exchange the 2026 data by 30 September 2027. DAC8 changes visibility, not the tax rate.',
        'Sinds 1 januari 2026 verzamelen rapporterende cryptodienstverleners gegevens over identiteit, fiscale woonplaats en TIN, en rapporteren ze per cryptoactivum de totale aankopen en verkopen tegen fiat en andere cryptoactiva, plus overdrachten, ook naar walletadressen waarvan niet bekend is dat ze bij een dienstverlener horen. Belastingdiensten wisselen de gegevens van 2026 uit tegen 30 september 2027. DAC8 verandert de zichtbaarheid, niet het tarief.',
        'Depuis le 1er janvier 2026, les prestataires déclarants recueillent identité, résidence fiscale et NIF, et déclarent par crypto-actif les acquisitions et cessions agrégées contre monnaie et autres crypto-actifs, ainsi que les transferts, y compris vers des adresses non rattachées à un prestataire. Les administrations échangent les données de 2026 au plus tard le 30 septembre 2027. DAC8 change la visibilité, pas le taux.',
        'Seit 1. Januar 2026 erheben meldende Dienstleister Identität, steuerliche Ansässigkeit und TIN und melden je Kryptowert die summierten Käufe und Verkäufe gegen Fiat und andere Kryptowerte sowie Transfers, auch an Adressen, die keinem Dienstleister zugeordnet sind. Die Behörden tauschen die Daten für 2026 bis 30. September 2027 aus. DAC8 ändert die Sichtbarkeit, nicht den Steuersatz.',
      ),
    },
    {
      heading: L('Travel Rule and self-hosted wallets', 'Travel Rule en zelfbeheerde wallets', 'Travel Rule et portefeuilles auto-hébergés', 'Travel Rule und selbst gehostete Wallets'),
      body: L(
        'Since 30 December 2024, every bitcoin transfer by an EU provider carries originator and beneficiary information, with no minimum amount. When you withdraw to, or deposit from, your own wallet, the provider records that information, and above €1,000 it must assess whether the address is owned or controlled by you, for example by a signed message or a small test transaction. Holding bitcoin in a self-hosted wallet is legal; the rules bind the provider, not your wallet.',
        'Sinds 30 december 2024 draagt elke bitcoinoverdracht door een EU-dienstverlener gegevens over opdrachtgever en begunstigde, zonder minimumbedrag. Bij een opname naar of storting vanuit je eigen wallet registreert de dienstverlener die gegevens, en boven 1.000 euro moet hij nagaan of het adres van jou is of door jou wordt gecontroleerd, bijvoorbeeld met een ondertekend bericht of een kleine testtransactie. Bitcoin in een zelfbeheerde wallet houden is legaal; de regels binden de dienstverlener, niet je wallet.',
        'Depuis le 30 décembre 2024, chaque transfert de bitcoin par un prestataire européen porte les informations du donneur d’ordre et du bénéficiaire, sans montant minimal. Lors d’un retrait vers ou d’un dépôt depuis votre propre portefeuille, le prestataire consigne ces informations et, au-delà de 1 000 €, évalue si l’adresse vous appartient ou est contrôlée par vous, par message signé ou petite transaction test. Détenir du bitcoin en auto-conservation est légal ; les règles visent le prestataire, pas votre portefeuille.',
        'Seit 30. Dezember 2024 trägt jeder Bitcoin-Transfer eines EU-Anbieters Angaben zu Auftraggeber und Begünstigtem, ohne Mindestbetrag. Bei Auszahlung auf oder Einzahlung von deiner eigenen Wallet erfasst der Anbieter diese Angaben und prüft über 1.000 Euro, ob die Adresse dir gehört oder von dir kontrolliert wird, etwa per signierter Nachricht oder kleinem Testtransfer. Bitcoin selbst zu verwahren ist legal; die Regeln binden den Anbieter, nicht deine Wallet.',
      ),
    },
    {
      heading: L('What stays national', 'Wat nationaal blijft', 'Ce qui reste national', 'Was national bleibt'),
      body: L(
        'Income tax on bitcoin gains, wealth tax, inheritance and criminal law remain national. Switzerland and Monaco are outside the EU and apply their own frameworks. Where this site does not have a verified official source for a country, it says so instead of guessing.',
        'Inkomstenbelasting op bitcoinwinsten, vermogensbelasting, erfrecht en strafrecht blijven nationaal. Zwitserland en Monaco liggen buiten de EU en passen hun eigen kader toe. Waar deze site geen geverifieerde officiële bron voor een land heeft, zegt ze dat in plaats van te gokken.',
        'L’impôt sur les plus-values, l’impôt sur la fortune, les successions et le droit pénal restent nationaux. La Suisse et Monaco sont hors UE et appliquent leur propre cadre. Faute de source officielle vérifiée pour un pays, ce site le dit au lieu de deviner.',
        'Einkommensteuer auf Bitcoin-Gewinne, Vermögenssteuer, Erbrecht und Strafrecht bleiben national. Die Schweiz und Monaco liegen ausserhalb der EU und haben eigene Rahmen. Wo diese Seite keine geprüfte amtliche Quelle für ein Land hat, sagt sie das, statt zu raten.',
      ),
    },
  ],
  sources: [SRC.mica, SRC.esmaMica, SRC.dac8Page, SRC.dac8Law, SRC.tfr, SRC.tfrSummary, SRC.btcPaper],
};

export const selfCustody: Guide = {
  slug: 'self-custody',
  title: L('Self-custody guide', 'Gids zelfbewaring', 'Guide de l’auto-conservation', 'Leitfaden Selbstverwahrung'),
  lede: L(
    'Not your keys, not your coins. Holding bitcoin yourself is legal everywhere in the EU. Here is what the rules ask of platforms when you move coins to and from your own wallet, and practical habits that keep you safe.',
    'Not your keys, not your coins. Zelf bitcoin bewaren is overal in de EU legaal. Dit vragen de regels van platformen als je munten van en naar je eigen wallet verplaatst, plus praktische gewoontes die je veilig houden.',
    'Pas vos clés, pas vos bitcoins. Conserver soi-même son bitcoin est légal partout dans l’UE. Voici ce que les règles exigent des plateformes quand vous déplacez des pièces vers ou depuis votre portefeuille, et les bonnes pratiques.',
    'Not your keys, not your coins. Bitcoin selbst zu verwahren ist überall in der EU legal. Was die Regeln von Plattformen verlangen, wenn du Coins zur eigenen Wallet und zurück bewegst, und praktische Gewohnheiten für Sicherheit.',
  ),
  sections: [
    {
      heading: L('What EU law says', 'Wat het EU-recht zegt', 'Ce que dit le droit européen', 'Was das EU-Recht sagt'),
      body: L(
        'No EU law forbids or licenses a self-hosted wallet. MiCA recital 83 states that providers of hardware or software for non-custodial wallets are outside its scope. The Transfer of Funds Regulation (EU) 2023/1113 defines a self-hosted address and sets duties for the provider on the other side of your transfer.',
        'Geen enkele EU-wet verbiedt of vergunt een zelfbeheerde wallet. Overweging 83 van MiCA zegt dat leveranciers van hardware of software voor non-custodial wallets erbuiten vallen. De verordening geldovermakingen (EU) 2023/1113 definieert een zelfbeheerd adres en legt plichten op aan de dienstverlener aan de andere kant van je overdracht.',
        'Aucune loi européenne n’interdit ni n’agrée un portefeuille auto-hébergé. Le considérant 83 de MiCA exclut les fournisseurs de matériel ou logiciels de portefeuilles non dépositaires. Le règlement (UE) 2023/1113 définit l’adresse auto-hébergée et impose des obligations au prestataire à l’autre bout du transfert.',
        'Kein EU-Gesetz verbietet oder lizenziert eine selbst gehostete Wallet. Erwägungsgrund 83 MiCA nimmt Anbieter von Hard- oder Software für nicht verwahrende Wallets aus. Die Geldtransferverordnung (EU) 2023/1113 definiert die selbst gehostete Adresse und verpflichtet den Anbieter auf der anderen Seite deines Transfers.',
      ),
    },
    {
      heading: L('Platform checks and the €1,000 threshold', 'Controles door platformen en de drempel van 1.000 euro', 'Contrôles des plateformes et seuil de 1 000 €', 'Plattformprüfungen und die 1.000-Euro-Schwelle'),
      body: L(
        'For every transfer to or from a self-hosted address the provider obtains and holds originator and beneficiary information (Article 14(5) and Article 16(2) TFR). When the amount exceeds €1,000, it must take adequate measures to assess whether the address is owned or controlled by its own customer. Common methods are a signed message, a small satoshi test or a screenshot declaration; the exact method is the platform’s choice under EBA guidelines. Expect a form the first time you whitelist an address.',
        'Bij elke overdracht van of naar een zelfbeheerd adres verkrijgt en bewaart de dienstverlener gegevens over opdrachtgever en begunstigde (artikel 14, lid 5, en artikel 16, lid 2, TFR). Boven 1.000 euro moet hij passende maatregelen nemen om te beoordelen of het adres eigendom is van of gecontroleerd wordt door zijn eigen klant. Gangbare methodes zijn een ondertekend bericht, een kleine satoshitest of een verklaring met screenshot; de methode kiest het platform binnen de EBA-richtsnoeren. Verwacht een formulier de eerste keer dat je een adres op de whitelist zet.',
        'Pour chaque transfert vers ou depuis une adresse auto-hébergée, le prestataire obtient et conserve les informations du donneur d’ordre et du bénéficiaire (articles 14, paragraphe 5, et 16, paragraphe 2, TFR). Au-delà de 1 000 €, il prend des mesures adéquates pour évaluer si l’adresse appartient à son client ou est contrôlée par lui. Méthodes courantes : message signé, petit test en satoshis ou déclaration avec capture ; le choix revient à la plateforme dans le cadre des orientations de l’EBA. Attendez-vous à un formulaire lors du premier ajout d’adresse.',
        'Bei jedem Transfer von oder zu einer selbst gehosteten Adresse erhebt und speichert der Anbieter Angaben zu Auftraggeber und Begünstigtem (Artikel 14 Absatz 5 und 16 Absatz 2 TFR). Über 1.000 Euro muss er mit angemessenen Massnahmen prüfen, ob die Adresse seinem Kunden gehört oder von ihm kontrolliert wird. Üblich sind signierte Nachricht, kleiner Satoshi-Test oder Erklärung mit Screenshot; die Methode wählt die Plattform im Rahmen der EBA-Leitlinien. Rechne beim ersten Whitelisting mit einem Formular.',
      ),
    },
    {
      heading: L('Do', 'Doen', 'À faire', 'Tun'),
      body: L(
        'Buy a hardware wallet directly from the maker. Generate the seed yourself and write it on paper or steel. Test a recovery with a small amount before moving savings. Verify every receiving address on the device screen. Keep records of withdrawals: date, amount, transaction ID, platform statement. Consider multisig or a passphrase for larger amounts, and leave clear instructions for heirs without revealing the seed.',
        'Koop een hardware wallet rechtstreeks bij de fabrikant. Genereer de seed zelf en schrijf hem op papier of staal. Test een herstel met een klein bedrag voor je spaargeld verplaatst. Controleer elk ontvangstadres op het scherm van het toestel. Hou opnames bij: datum, bedrag, transactie-ID, platformoverzicht. Overweeg multisig of een passphrase voor grotere bedragen, en laat duidelijke instructies voor erfgenamen zonder de seed prijs te geven.',
        'Achetez un portefeuille matériel chez le fabricant. Générez vous-même la graine et notez-la sur papier ou acier. Testez une restauration avec un petit montant avant d’y placer votre épargne. Vérifiez chaque adresse de réception sur l’écran de l’appareil. Gardez la trace des retraits : date, montant, identifiant de transaction, relevé. Envisagez le multisig ou une phrase secrète pour de gros montants, et laissez des instructions aux héritiers sans révéler la graine.',
        'Hardware-Wallet direkt beim Hersteller kaufen. Seed selbst erzeugen und auf Papier oder Stahl notieren. Wiederherstellung mit kleinem Betrag testen, bevor Erspartes umzieht. Jede Empfangsadresse auf dem Gerätedisplay prüfen. Auszahlungen dokumentieren: Datum, Betrag, Transaktions-ID, Plattformauszug. Für grössere Beträge Multisig oder Passphrase erwägen und Erben klare Hinweise hinterlassen, ohne den Seed preiszugeben.',
      ),
    },
    {
      heading: L('Don’t', 'Niet doen', 'À éviter', 'Nicht tun'),
      body: L(
        'Never type your seed phrase into a website, app or chat, and never photograph it. No platform, wallet maker or regulator will ever ask for it. Do not buy pre-configured or second-hand hardware wallets. Do not reuse addresses if privacy matters to you. Do not lie on a self-hosted address declaration: false statements to an obliged entity can have legal consequences.',
        'Typ je seedzin nooit in een website, app of chat, en fotografeer hem nooit. Geen platform, walletmaker of toezichthouder zal er ooit om vragen. Koop geen vooraf ingestelde of tweedehands hardware wallets. Hergebruik geen adressen als privacy voor jou telt. Lieg niet op een verklaring over een zelfbeheerd adres: valse verklaringen aan een onderworpen entiteit kunnen juridische gevolgen hebben.',
        'Ne tapez jamais votre phrase de récupération sur un site, une application ou un chat, et ne la photographiez jamais. Aucune plateforme, aucun fabricant ni régulateur ne la demandera. N’achetez pas de portefeuille matériel préconfiguré ou d’occasion. Ne réutilisez pas d’adresses si la confidentialité compte. Ne mentez pas dans une déclaration d’adresse auto-hébergée : une fausse déclaration à une entité assujettie peut avoir des conséquences juridiques.',
        'Seed-Phrase nie in Website, App oder Chat tippen und nie fotografieren. Keine Plattform, kein Wallet-Hersteller und keine Aufsicht wird je danach fragen. Keine vorkonfigurierten oder gebrauchten Hardware-Wallets kaufen. Adressen nicht wiederverwenden, wenn dir Privatsphäre wichtig ist. Bei der Erklärung zu einer selbst gehosteten Adresse nicht lügen: Falschangaben gegenüber einem Verpflichteten können rechtliche Folgen haben.',
      ),
    },
    {
      heading: L('Not covered here', 'Hier niet behandeld', 'Non couvert ici', 'Hier nicht behandelt'),
      body: L(
        'How each national tax authority treats moves between your own wallets in detail, and inheritance rules for bitcoin, are not verified in this snapshot. Check your national tax authority and a qualified adviser.',
        'Hoe elke nationale belastingdienst bewegingen tussen je eigen wallets in detail behandelt, en de erfregels voor bitcoin, zijn in deze momentopname niet geverifieerd. Raadpleeg je nationale belastingdienst en een gekwalificeerd adviseur.',
        'Le traitement détaillé par chaque administration fiscale des transferts entre vos propres portefeuilles, et les règles successorales pour le bitcoin, ne sont pas vérifiés dans cet instantané. Consultez votre administration fiscale et un conseiller qualifié.',
        'Wie jede nationale Steuerbehörde Verschiebungen zwischen eigenen Wallets im Detail behandelt und die Erbregeln für Bitcoin sind in diesem Stand nicht geprüft. Frag deine Steuerbehörde und eine qualifizierte Beratung.',
      ),
    },
  ],
  sources: [SRC.tfr, SRC.tfrSummary, SRC.mica, SRC.eba, SRC.amlr],
};

export const features = [bitcoinLaw, selfCustody];
