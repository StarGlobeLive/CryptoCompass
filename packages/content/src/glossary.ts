import { L } from './locale';
import type { GlossaryEntry } from './types';

export const glossary: GlossaryEntry[] = [
  {
    id: 'bitcoin',
    term: L('Bitcoin', 'Bitcoin', 'Bitcoin', 'Bitcoin'),
    simple: L('The asset this site is about. A bearer instrument on its own network. No company issues it.', 'Het actief waar deze site over gaat. Een instrument aan toonder op zijn eigen netwerk. Geen vennootschap geeft het uit.', 'L’actif dont parle ce site. Un instrument au porteur sur son propre réseau. Aucune société ne l’émet.', 'Der Vermögenswert, um den es auf dieser Seite geht. Ein Inhaberinstrument auf seinem eigenen Netz. Keine Gesellschaft gibt es aus.'),
    pro: L('Under MiCA, bitcoin is a crypto-asset other than an asset-referenced token or an e-money token. It is not a stablecoin and it has no issuer filing a public offer of new supply, apart from the protocol reward discussed in Article 4(3)(b).', 'Onder MiCA is bitcoin een cryptoactief anders dan een activagerelateerd token of een e-moneytoken. Het is geen stablecoin en er is geen uitgever die een openbaar aanbod van nieuwe voorraad indient, buiten de protocolbeloning in artikel 4, lid 3, onder b.', 'Sous MiCA, le bitcoin est un crypto-actif autre qu’un jeton se référant à des actifs ou un jeton de monnaie électronique. Ce n’est pas un stablecoin et aucun émetteur ne dépose une offre au public de nouvelle offre, hors la récompense de protocole de l’article 4, paragraphe 3, point b.', 'Unter MiCA ist Bitcoin ein anderer Kryptowert als ein vermögenswertereferenzierter Token oder ein E-Geld-Token. Es ist kein Stablecoin, und kein Emittent reicht ein öffentliches Angebot neuer Menge ein, ausser der Protokollbelohnung in Artikel 4 Absatz 3 Buchstabe b.'),
  },
  {
    id: 'sat',
    term: L('Satoshi', 'Satoshi', 'Satoshi', 'Satoshi'),
    simple: L('One bitcoin is 100,000,000 sats. The ticker can show euros per bitcoin, or how many sats one euro buys.', 'Eén bitcoin is 100.000.000 sats. De koers kan euro per bitcoin tonen, of hoeveel sats één euro koopt.', 'Un bitcoin vaut 100 000 000 sats. Le cours peut montrer les euros par bitcoin, ou combien de sats un euro achète.', 'Ein Bitcoin sind 100.000.000 Sats. Der Kurs kann Euro je Bitcoin zeigen oder wie viele Sats ein Euro kauft.'),
    pro: L('Sats are a unit, not a second asset and not a token offering.', 'Sats zijn een eenheid, geen tweede actief en geen tokenaanbod.', 'Les sats sont une unité, pas un second actif et pas une offre de jeton.', 'Sats sind eine Einheit, kein zweiter Vermögenswert und kein Token-Angebot.'),
  },
  {
    id: 'self-custody',
    term: L('Self-custody', 'Zelf bewaren', 'Auto-conservation', 'Selbstverwahrung'),
    simple: L('You hold the keys. No firm can move the bitcoin without them.', 'Jij houdt de sleutels. Geen onderneming kan de bitcoin verplaatsen zonder die sleutels.', 'Vous détenez les clés. Aucune entreprise ne peut déplacer le bitcoin sans elles.', 'Du hältst die Schlüssel. Kein Unternehmen kann das Bitcoin ohne sie bewegen.'),
    pro: L('A wallet you control is not a CASP. A transfer from a CASP to that wallet can still be inside the travel rule and inside what the CASP reports under DAC8.', 'Een wallet die jij beheert, is geen CASP. Een overdracht van een CASP naar die wallet kan nog binnen de travel rule vallen en binnen wat de CASP onder DAC8 meldt.', 'Un portefeuille que vous contrôlez n’est pas un CASP. Un transfert d’un CASP vers ce portefeuille peut encore relever de la règle de voyage et de ce que le CASP déclare au titre de DAC8.', 'Eine Wallet, die du kontrollierst, ist kein CASP. Ein Transfer von einem CASP an diese Wallet kann weiterhin unter die Travel Rule fallen und unter das, was der CASP nach DAC8 meldet.'),
  },
  {
    id: 'casp',
    term: L('CASP', 'CASP', 'CASP', 'CASP'),
    simple: L('A crypto-asset service provider: the firm that custodies, exchanges or transfers bitcoin for clients.', 'Een cryptoactivadienstverlener: de onderneming die bitcoin voor cliënten bewaart, omwisselt of overdraagt.', 'Un prestataire de services sur crypto-actifs : l’entreprise qui conserve, échange ou transfère du bitcoin pour des clients.', 'Ein Kryptowerte-Dienstleister: das Unternehmen, das Bitcoin für Kunden verwahrt, tauscht oder überträgt.'),
    pro: L('Defined in Article 3(1)(15) of MiCA. Authorisation is Article 63, with a notification route for some already-regulated firms in Article 60.', 'Gedefinieerd in artikel 3, lid 1, punt 15, van MiCA. De vergunning is artikel 63, met een kennisgevingsroute voor sommige al gereguleerde ondernemingen in artikel 60.', 'Défini à l’article 3, paragraphe 1, point 15, de MiCA. L’agrément est l’article 63, avec une voie de notification pour certaines entreprises déjà réglementées à l’article 60.', 'Definiert in Artikel 3 Absatz 1 Nummer 15 MiCA. Die Zulassung ist Artikel 63, mit einem Notifikationsweg für manche schon regulierte Unternehmen in Artikel 60.'),
  },
  {
    id: 'mica',
    term: L('MiCA', 'MiCA', 'MiCA', 'MiCA'),
    simple: L('The EU regulation for crypto-asset markets. Fully applicable since 30 December 2024.', 'De EU-verordening voor cryptoactivamarkten. Volledig van toepassing sinds 30 december 2024.', 'Le règlement de l’UE sur les marchés de crypto-actifs. Pleinement applicable depuis le 30 décembre 2024.', 'Die EU-Verordnung für Kryptowerte-Märkte. Voll anwendbar seit dem 30. Dezember 2024.'),
    pro: L('Regulation (EU) 2023/1114. Titles III and IV from 30 June 2024. It does not set income tax.', 'Verordening (EU) 2023/1114. Titels III en IV vanaf 30 juni 2024. Ze bepaalt de inkomstenbelasting niet.', 'Règlement (UE) 2023/1114. Titres III et IV depuis le 30 juin 2024. Il ne fixe pas l’impôt sur le revenu.', 'Verordnung (EU) 2023/1114. Titel III und IV seit dem 30. Juni 2024. Sie setzt die Einkommensteuer nicht.'),
  },
  {
    id: 'passport',
    term: L('Passport', 'Paspoort', 'Passeport', 'Pass'),
    simple: L('One EU authorisation, notified to other Member States. Not a tax passport, and not valid in Switzerland or Monaco.', 'Eén EU-vergunning, genotificeerd aan andere lidstaten. Geen fiscaal paspoort, en niet geldig in Zwitserland of Monaco.', 'Un agrément de l’UE, notifié aux autres États membres. Pas un passeport fiscal, et non valable en Suisse ou à Monaco.', 'Eine EU-Zulassung, notifiziert an andere Mitgliedstaaten. Kein Steuerpass und nicht gültig in der Schweiz oder Monaco.'),
    pro: L('Host-state codes in the ESMA file are notifications of services, not a second licence.', 'De codes van gaststaten in het ESMA-bestand zijn kennisgevingen van diensten, geen tweede vergunning.', 'Les codes des États d’accueil dans le fichier de l’ESMA sont des notifications de services, pas un second agrément.', 'Die Codes der Aufnahmestaaten in der ESMA-Datei sind Dienstnotifikationen, keine zweite Zulassung.'),
  },
  {
    id: 'white-paper',
    term: L('White paper', 'Whitepaper', 'Livre blanc', 'Whitepaper'),
    simple: L('The document an offeror publishes about a token. Authorities do not approve it.', 'Het document dat een aanbieder over een token publiceert. Autoriteiten keuren het niet goed.', 'Le document qu’un offreur publie sur un jeton. Les autorités ne l’approuvent pas.', 'Das Dokument, das ein Anbieter über einen Token veröffentlicht. Behörden genehmigen es nicht.'),
    pro: L('Articles 4 to 9 and 14 of MiCA for crypto-assets other than EMT and ART, plus the iXBRL format from 23 December 2025. ESMA states the register copies are not reviewed.', 'De artikelen 4 tot 9 en 14 van MiCA voor cryptoactiva anders dan EMT en ART, plus het iXBRL-formaat vanaf 23 december 2025. ESMA zegt dat de registerkopieën niet worden beoordeeld.', 'Articles 4 à 9 et 14 de MiCA pour les crypto-actifs autres que les EMT et les ART, plus le format iXBRL depuis le 23 décembre 2025. L’ESMA indique que les copies du registre ne sont pas examinées.', 'Artikel 4 bis 9 und 14 MiCA für andere Kryptowerte als EMT und ART, plus das iXBRL-Format seit dem 23. Dezember 2025. Die ESMA sagt, die Registerkopien würden nicht geprüft.'),
  },
  {
    id: 'emt',
    term: L('E-money token', 'E-moneytoken', 'Jeton de monnaie électronique', 'E-Geld-Token'),
    simple: L('A token that references one official currency. Holders can redeem it at par. Not bitcoin.', 'Een token dat naar één officiële munt verwijst. Houders kunnen het tegen pari terugkrijgen. Niet bitcoin.', 'Un jeton qui se réfère à une seule monnaie officielle. Les détenteurs peuvent le rembourser au pair. Pas le bitcoin.', 'Ein Token, der sich auf eine amtliche Währung bezieht. Inhaber können ihn zum Nennwert einlösen. Nicht Bitcoin.'),
    pro: L('Title IV, applicable since 30 June 2024. Issue and redeem at par under the articles ESMA’s text of MiCA states on issuance and redemption.', 'Titel IV, van toepassing sinds 30 juni 2024. Uitgifte en terugkoop tegen pari volgens de artikelen die de MiCA-tekst over uitgifte en terugkoop stelt.', 'Titre IV, applicable depuis le 30 juin 2024. Émission et remboursement au pair selon les articles du texte MiCA sur l’émission et le remboursement.', 'Titel IV, anwendbar seit dem 30. Juni 2024. Ausgabe und Einlösung zum Nennwert nach den Artikeln des MiCA-Textes über Ausgabe und Einlösung.'),
  },
  {
    id: 'art',
    term: L('Asset-referenced token', 'Activagerelateerd token', 'Jeton se référant à des actifs', 'Vermögenswertereferenzierter Token'),
    simple: L('A token that references a basket or another value, with a reserve. Not bitcoin.', 'Een token dat naar een korf of een andere waarde verwijst, met een reserve. Niet bitcoin.', 'Un jeton qui se réfère à un panier ou à une autre valeur, avec une réserve. Pas le bitcoin.', 'Ein Token, der sich auf einen Korb oder einen anderen Wert bezieht, mit einer Reserve. Nicht Bitcoin.'),
    pro: L('Title III, applicable since 30 June 2024. Authorisation is a different path from an e-money token and from a CASP licence.', 'Titel III, van toepassing sinds 30 juni 2024. De vergunning is een ander pad dan een e-moneytoken en dan een CASP-vergunning.', 'Titre III, applicable depuis le 30 juin 2024. L’agrément est un autre chemin que celui d’un jeton de monnaie électronique et que celui d’un CASP.', 'Titel III, anwendbar seit dem 30. Juni 2024. Die Zulassung ist ein anderer Weg als der eines E-Geld-Tokens und der einer CASP-Zulassung.'),
  },
  {
    id: 'dac8',
    term: L('DAC8', 'DAC8', 'DAC8', 'DAC8'),
    simple: L('The EU directive that makes platforms report crypto-asset transactions to tax authorities from 2026.', 'De EU-richtlijn die platformen vanaf 2026 cryptoactivatransacties laat melden aan belastingdiensten.', 'La directive de l’UE qui fait déclarer par les plateformes les transactions de crypto-actifs aux administrations fiscales depuis 2026.', 'Die EU-Richtlinie, die Plattformen ab 2026 Kryptowerte-Transaktionen an Steuerbehörden melden lässt.'),
    pro: L('Directive (EU) 2023/2226. First inter-authority exchange of 2026 data by 30 September 2027. It does not set the tax rate.', 'Richtlijn (EU) 2023/2226. Eerste uitwisseling tussen autoriteiten van de gegevens van 2026 tegen 30 september 2027. Ze bepaalt het belastingtarief niet.', 'Directive (UE) 2023/2226. Premier échange entre autorités des données de 2026 au plus tard le 30 septembre 2027. Elle ne fixe pas le taux.', 'Richtlinie (EU) 2023/2226. Erster Austausch der Daten von 2026 zwischen Behörden bis zum 30. September 2027. Sie setzt den Satz nicht.'),
  },
  {
    id: 'carf',
    term: L('CARF', 'CARF', 'CARF', 'CARF'),
    simple: L('The OECD’s crypto-asset reporting framework. DAC8 is the EU version.', 'Het rapporteringskader voor cryptoactiva van de OESO. DAC8 is de EU-versie.', 'Le cadre de déclaration des crypto-actifs de l’OCDE. DAC8 en est la version de l’UE.', 'Das Melderahmenwerk der OECD für Kryptowerte. DAC8 ist die EU-Fassung.'),
    pro: L('This snapshot does not confirm a CARF start date for Switzerland, Monaco, Iceland, Liechtenstein or Norway.', 'Deze momentopname bevestigt geen CARF-startdatum voor Zwitserland, Monaco, IJsland, Liechtenstein of Noorwegen.', 'Cet instantané ne confirme pas de date de début du CARF pour la Suisse, Monaco, l’Islande, le Liechtenstein ou la Norvège.', 'Dieser Stand bestätigt kein CARF-Startdatum für die Schweiz, Monaco, Island, Liechtenstein oder Norwegen.'),
  },
  {
    id: 'travel',
    term: L('Travel Rule', 'Travel Rule', 'Règle de voyage', 'Travel Rule'),
    simple: L('The duty to send payer information with a bitcoin transfer between firms.', 'De plicht om betalersinformatie mee te sturen met een bitcoinoverdracht tussen ondernemingen.', 'L’obligation d’envoyer les informations du payeur avec un transfert de bitcoin entre entreprises.', 'Die Pflicht, Zahlerinformationen mit einem Bitcoin-Transfer zwischen Unternehmen zu senden.'),
    pro: L('Regulation (EU) 2023/1113, applicable since 30 December 2024. Person-to-person transfers with no provider are excluded.', 'Verordening (EU) 2023/1113, van toepassing sinds 30 december 2024. Overdrachten van persoon tot persoon zonder dienstverlener zijn uitgesloten.', 'Règlement (UE) 2023/1113, applicable depuis le 30 décembre 2024. Les transferts de personne à personne sans prestataire sont exclus.', 'Verordnung (EU) 2023/1113, anwendbar seit dem 30. Dezember 2024. Transfers von Person zu Person ohne Dienstleister sind ausgeschlossen.'),
  },
  {
    id: 'grandfather',
    term: L('Grandfathering', 'Overgang', 'Période transitoire', 'Übergangsfrist'),
    simple: L('The old permission for firms already active before 30 December 2024 to keep going for a while. It has ended.', 'De oude toestemming voor ondernemingen die vóór 30 december 2024 al actief waren om nog een tijd door te gaan. Ze is geëindigd.', 'L’ancienne permission, pour les entreprises déjà actives avant le 30 décembre 2024, de continuer un moment. Elle est terminée.', 'Die alte Erlaubnis für Unternehmen, die vor dem 30. Dezember 2024 schon tätig waren, eine Weile weiterzumachen. Sie ist beendet.'),
    pro: L('Article 143(3). Maximum 1 July 2026. ESMA published national lengths of 6, 9, 12 or 18 months, with a caveat that some were expectations rather than statute at the time of the list.', 'Artikel 143, lid 3. Maximum 1 juli 2026. ESMA publiceerde nationale lengtes van 6, 9, 12 of 18 maanden, met het voorbehoud dat sommige verwachtingen waren in plaats van wet op het moment van de lijst.', 'Article 143, paragraphe 3. Maximum le 1er juillet 2026. L’ESMA a publié des durées nationales de 6, 9, 12 ou 18 mois, avec la réserve que certaines étaient des attentes plutôt que la loi au moment de la liste.', 'Artikel 143 Absatz 3. Höchstens der 1. Juli 2026. Die ESMA veröffentlichte nationale Längen von 6, 9, 12 oder 18 Monaten, mit dem Vorbehalt, dass manche zum Zeitpunkt der Liste Erwartungen statt Gesetz waren.'),
  },
  {
    id: 'reverse',
    term: L('Reverse solicitation', 'Reverse solicitation', 'Sollicitation inversée', 'Umgekehrte Aufforderung'),
    simple: L('The narrow case where you truly go to a foreign firm unprompted. It is not a marketing plan.', 'Het enge geval waarin je echt uit eigen beweging naar een buitenlandse onderneming stapt. Het is geen marketingplan.', 'Le cas étroit où vous allez vraiment, sans sollicitation, vers une entreprise étrangère. Ce n’est pas un plan marketing.', 'Der enge Fall, in dem du wirklich unaufgefordert zu einem ausländischen Unternehmen gehst. Es ist kein Marketingplan.'),
    pro: L('ESMA’s 17 April 2026 statement: outside that narrow exception, third-country firms may not provide MiCA services to EU investors or solicit them.', 'Verklaring van ESMA van 17 april 2026: buiten die enge uitzondering mogen ondernemingen uit derde landen geen MiCA-diensten aan EU-beleggers verlenen of hen werven.', 'Déclaration de l’ESMA du 17 avril 2026 : hors cette exception étroite, les entreprises de pays tiers ne peuvent pas fournir de services MiCA à des investisseurs de l’UE ni les solliciter.', 'Erklärung der ESMA vom 17. April 2026: ausserhalb dieser engen Ausnahme dürfen Drittlandsunternehmen EU-Anlegern keine MiCA-Dienste erbringen oder sie anwerben.'),
  },
  {
    id: 'lei',
    term: L('LEI', 'LEI', 'LEI', 'LEI'),
    simple: L('A global company number. Useful when two platforms share a brand.', 'Een wereldwijd ondernemingsnummer. Nuttig wanneer twee platformen een merk delen.', 'Un numéro d’entreprise mondial. Utile lorsque deux plateformes partagent une marque.', 'Eine weltweite Unternehmensnummer. Nützlich, wenn zwei Plattformen eine Marke teilen.'),
    pro: L('The ESMA CASP file keys legal entities by LEI. Search it when the commercial name is ambiguous.', 'Het CASP-bestand van ESMA sleutelt rechtspersonen op LEI. Zoek daarop wanneer de handelsnaam dubbelzinnig is.', 'Le fichier CASP de l’ESMA indexe les personnes morales par LEI. Cherchez-le lorsque le nom commercial est ambigu.', 'Die CASP-Datei der ESMA erschliesst juristische Personen über die LEI. Suche danach, wenn der Handelsname mehrdeutig ist.'),
  },
];
