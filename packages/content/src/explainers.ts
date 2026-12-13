import { L } from './locale';
import { SRC } from './sources';
import type { Explainer } from './types';

const checked = [SRC.mica, SRC.micaSummary, SRC.esmaArt143, SRC.esmaEnd];

export const explainers: Explainer[] = [
  {
    slug: 'mica',
    title: L('MiCA', 'MiCA', 'MiCA', 'MiCA'),
    eyebrow: L('The licence', 'De vergunning', 'L’agrément', 'Die Zulassung'),
    analogy: L(
      'MiCA is the driving licence for the firm that buys, sells or holds bitcoin for you. It is not a licence for your bitcoin, and it is not your tax return.',
      'MiCA is het rijbewijs van de onderneming die bitcoin voor jou koopt, verkoopt of bewaart. Het is geen vergunning voor je bitcoin, en het is niet je belastingaangifte.',
      'MiCA est le permis de conduire de l’entreprise qui achète, vend ou conserve du bitcoin pour vous. Ce n’est pas un permis pour votre bitcoin, et ce n’est pas votre déclaration fiscale.',
      'MiCA ist der Führerschein des Unternehmens, das Bitcoin für dich kauft, verkauft oder verwahrt. Es ist keine Lizenz für dein Bitcoin und nicht deine Steuererklärung.',
    ),
    simple: {
      lede: L(
        'Since 30 December 2024 the same EU rulebook covers crypto-asset services. The last grandfathering period ended on 1 July 2026. A firm that serves customers in the Union needs an authorisation, or it has to stop.',
        'Sinds 30 december 2024 geldt hetzelfde EU-regelboek voor cryptoactivadiensten. De laatste overgang eindigde op 1 juli 2026. Een onderneming die cliënten in de Unie bedient, heeft een vergunning nodig, of ze moet stoppen.',
        'Depuis le 30 décembre 2024, le même règlement européen couvre les services sur crypto-actifs. La dernière période transitoire s’est terminée le 1er juillet 2026. Une entreprise qui sert des clients dans l’Union a besoin d’un agrément, ou elle doit s’arrêter.',
        'Seit dem 30. Dezember 2024 gilt dasselbe EU-Regelwerk für Kryptowerte-Dienstleistungen. Die letzte Übergangsfrist endete am 1. Juli 2026. Ein Unternehmen, das Kunden in der Union bedient, braucht eine Zulassung, oder es muss aufhören.',
      ),
      points: [
        L(
          'Bitcoin has no company behind it that “issued” it to the public. The rules that bite are the ones on the platform, not a white paper for the coin itself.',
          'Achter bitcoin staat geen vennootschap die het aan het publiek “uitgaf”. De regels die bijten, gaan over het platform, niet over een whitepaper voor de munt zelf.',
          'Aucune société n’a « émis » le bitcoin auprès du public. Les règles qui mordent visent la plateforme, pas un livre blanc pour la pièce elle-même.',
          'Hinter Bitcoin steht keine Gesellschaft, die es an die Öffentlichkeit „ausgegeben“ hat. Die Regeln, die greifen, betreffen die Plattform, nicht ein Whitepaper für die Münze selbst.',
        ),
        L(
          'A reward for maintaining the ledger can fall outside the public-offer title. That is the closest MiCA comes to bitcoin’s own issuance. It does not deregulate the exchange.',
          'Een beloning voor het onderhouden van het register kan buiten de titel over openbare aanbiedingen vallen. Dat is het dichtst dat MiCA bij de uitgifte van bitcoin zelf komt. Het dereguleert de beurs niet.',
          'Une récompense pour l’entretien du registre peut échapper au titre sur l’offre au public. C’est ce que MiCA dit de plus proche de l’émission du bitcoin lui-même. Cela ne déréglemente pas la plateforme.',
          'Eine Belohnung für die Pflege des Registers kann ausserhalb des Titels über öffentliche Angebote liegen. Das ist das Nächste, was MiCA zur Ausgabe von Bitcoin selbst sagt. Es dereguliert die Börse nicht.',
        ),
        L(
          'One authorisation can be notified across the Union. That is the passport. It is not a promise that every national tax rule is the same.',
          'Eén vergunning kan in de Unie worden genotificeerd. Dat is het paspoort. Het is geen belofte dat elke nationale belastingregel dezelfde is.',
          'Un agrément peut être notifié dans l’Union. C’est le passeport. Ce n’est pas une promesse que chaque règle fiscale nationale est la même.',
          'Eine Zulassung kann in der Union notifiziert werden. Das ist der Pass. Er verspricht nicht, dass jede nationale Steuerregel gleich ist.',
        ),
        L(
          'Check the ESMA register, then read the country card. A name on a list is not a recommendation.',
          'Kijk in het ESMA-register en lees daarna de landkaart. Een naam op een lijst is geen aanbeveling.',
          'Consultez le registre de l’ESMA, puis la fiche du pays. Un nom sur une liste n’est pas une recommandation.',
          'Prüfe das ESMA-Register und lies danach die Länderkarte. Ein Name auf einer Liste ist keine Empfehlung.',
        ),
      ],
    },
    pro: {
      lede: L(
        'Regulation (EU) 2023/1114 applies from 30 December 2024. Titles III and IV, on asset-referenced tokens and e-money tokens, have applied since 30 June 2024. Article 143(3) let firms that were already serving clients under national law continue until 1 July 2026, or until authorisation was granted or refused, and Member States could shorten that period.',
        'Verordening (EU) 2023/1114 is van toepassing sinds 30 december 2024. De titels III en IV, over activagerelateerde tokens en e-moneytokens, gelden sinds 30 juni 2024. Artikel 143, lid 3, liet ondernemingen die al diensten verleenden volgens nationaal recht doorgaan tot 1 juli 2026, of tot de vergunning werd verleend of geweigerd, en lidstaten mochten die periode inkorten.',
        'Le règlement (UE) 2023/1114 s’applique depuis le 30 décembre 2024. Les titres III et IV, sur les jetons se référant à un ou des actifs et les jetons de monnaie électronique, s’appliquent depuis le 30 juin 2024. L’article 143, paragraphe 3, permettait aux entreprises déjà actives selon le droit national de continuer jusqu’au 1er juillet 2026, ou jusqu’à l’octroi ou le refus de l’agrément, et les États pouvaient raccourcir ce délai.',
        'Die Verordnung (EU) 2023/1114 gilt seit dem 30. Dezember 2024. Die Titel III und IV über vermögenswertereferenzierte Token und E-Geld-Token gelten seit dem 30. Juni 2024. Artikel 143 Absatz 3 liess Unternehmen, die schon nach nationalem Recht tätig waren, bis zum 1. Juli 2026 weiterarbeiten, oder bis zur Erteilung oder Ablehnung der Zulassung, und die Mitgliedstaaten durften diese Frist verkürzen.',
      ),
      points: [
        L(
          'Article 143(2)(b): for crypto-assets other than EMT and ART that were admitted to trading before 30 December 2024, the trading platform must ensure by 31 December 2027 that a white paper is drawn up, notified and published where the regulation requires one. Bitcoin has no corporate issuer. Whether a platform must produce a bitcoin white paper is a question for its home authority. This snapshot does not invent the answer.',
          'Artikel 143, lid 2, onder b: voor cryptoactiva anders dan EMT en ART die vóór 30 december 2024 tot de handel waren toegelaten, moet het handelsplatform tegen 31 december 2027 zorgen dat een whitepaper wordt opgesteld, genotificeerd en gepubliceerd waar de verordening dat vereist. Bitcoin heeft geen vennootschap als uitgever. Of een platform een bitcoin-whitepaper moet maken, is een vraag voor zijn thuisautoriteit. Deze momentopname verzint het antwoord niet.',
          'Article 143, paragraphe 2, point b : pour les crypto-actifs autres que les EMT et les ART admis à la négociation avant le 30 décembre 2024, la plateforme doit veiller, au plus tard le 31 décembre 2027, à ce qu’un livre blanc soit établi, notifié et publié lorsque le règlement l’exige. Le bitcoin n’a pas d’émetteur sociétaire. Savoir si une plateforme doit produire un livre blanc sur le bitcoin est une question pour son autorité d’origine. Cet instantané n’invente pas la réponse.',
          'Artikel 143 Absatz 2 Buchstabe b: Für andere Kryptowerte als EMT und ART, die vor dem 30. Dezember 2024 zum Handel zugelassen waren, muss die Handelsplattform bis zum 31. Dezember 2027 sicherstellen, dass ein Whitepaper erstellt, notifiziert und veröffentlicht wird, wo die Verordnung das verlangt. Bitcoin hat keinen Unternehmensemittenten. Ob eine Plattform ein Bitcoin-Whitepaper erstellen muss, ist eine Frage an ihre Herkunftsbehörde. Dieser Stand erfindet die Antwort nicht.',
        ),
        L(
          'ESMA’s statement of 17 April 2026 says that from 1 July 2026 an entity without a MiCA licence that provides crypto-asset services to EU clients is in breach, including where a Member State has not finished national implementation, and that third-country firms may not solicit EU clients outside the narrow reverse-solicitation exception.',
          'De verklaring van ESMA van 17 april 2026 zegt dat een entiteit zonder MiCA-vergunning die vanaf 1 juli 2026 cryptoactivadiensten aan EU-cliënten verleent in overtreding is, ook als een lidstaat de nationale uitvoering niet heeft afgerond, en dat ondernemingen uit derde landen EU-cliënten niet mogen werven buiten de enge uitzondering van reverse solicitation.',
          'La déclaration de l’ESMA du 17 avril 2026 indique qu’à compter du 1er juillet 2026 une entité sans agrément MiCA qui fournit des services sur crypto-actifs à des clients de l’UE est en infraction, y compris si un État membre n’a pas achevé sa mise en œuvre nationale, et que les entreprises de pays tiers ne peuvent pas solliciter des clients de l’UE hors de l’étroite exception de la sollicitation inversée.',
          'Die ESMA-Erklärung vom 17. April 2026 sagt, dass ab dem 1. Juli 2026 ein Unternehmen ohne MiCA-Zulassung, das EU-Kunden Kryptowerte-Dienstleistungen erbringt, im Verstoss ist, auch wenn ein Mitgliedstaat die nationale Durchführung nicht abgeschlossen hat, und dass Drittlandsunternehmen EU-Kunden ausserhalb der engen Ausnahme der umgekehrten Aufforderung nicht anwerben dürfen.',
        ),
        L(
          'Article 4 exempts some public offers of crypto-assets other than EMT and ART: fewer than 150 persons per Member State, a total consideration of no more than €1,000,000 over 12 months, or qualified investors only. A free offer, a ledger-maintenance reward, and some utility and limited-network cases can fall outside Title II. The exemptions do not apply if the offeror announces an intention to seek admission to trading.',
          'Artikel 4 stelt sommige openbare aanbiedingen van cryptoactiva anders dan EMT en ART vrij: minder dan 150 personen per lidstaat, een totale tegenwaarde van niet meer dan 1.000.000 euro over 12 maanden, of alleen gekwalificeerde beleggers. Een gratis aanbod, een beloning voor het onderhoud van het register en sommige utility- en beperkt-netwerkgevallen kunnen buiten titel II vallen. De vrijstellingen gelden niet als de aanbieder aankondigt toelating tot de handel te willen vragen.',
          'L’article 4 exempte certaines offres au public de crypto-actifs autres que les EMT et les ART : moins de 150 personnes par État membre, une contrepartie totale d’au plus 1 000 000 € sur 12 mois, ou uniquement des investisseurs qualifiés. Une offre gratuite, une récompense pour l’entretien du registre et certains cas d’utilité ou de réseau limité peuvent sortir du titre II. Les exemptions ne jouent pas si l’offreur annonce vouloir demander l’admission à la négociation.',
          'Artikel 4 nimmt manche öffentlichen Angebote anderer Kryptowerte als EMT und ART aus: weniger als 150 Personen je Mitgliedstaat, eine Gesamtgegenleistung von höchstens 1.000.000 € in 12 Monaten oder nur qualifizierte Anleger. Ein unentgeltliches Angebot, eine Belohnung für die Registerpflege und manche Utility- und begrenzte Netzfälle können ausserhalb von Titel II liegen. Die Ausnahmen gelten nicht, wenn der Anbieter ankündigt, die Zulassung zum Handel anzustreben.',
        ),
        L(
          'ESMA’s interim register is a CSV collection, updated about weekly, built from what national authorities send. A missing name is not proof of a missing licence, and a listed name is not an approval of the asset. White papers in that register are not reviewed or approved by a competent authority.',
          'Het interimregister van ESMA is een verzameling CSV-bestanden, ongeveer wekelijks bijgewerkt, op basis van wat nationale autoriteiten doorsturen. Een ontbrekende naam is geen bewijs van een ontbrekende vergunning, en een vermelde naam is geen goedkeuring van het actief. Whitepapers in dat register worden niet beoordeeld of goedgekeurd door een bevoegde autoriteit.',
          'Le registre intérimaire de l’ESMA est une collection de CSV, mise à jour environ chaque semaine, à partir de ce que les autorités nationales transmettent. Un nom absent ne prouve pas l’absence d’agrément, et un nom listé n’est pas une approbation de l’actif. Les livres blancs de ce registre ne sont ni examinés ni approuvés par une autorité compétente.',
          'Das Interimsregister der ESMA ist eine Sammlung von CSV-Dateien, etwa wöchentlich aktualisiert, aus dem, was nationale Behörden übermitteln. Ein fehlender Name beweist keine fehlende Zulassung, und ein gelisteter Name ist keine Billigung des Vermögenswerts. Whitepaper in diesem Register werden von keiner zuständigen Behörde geprüft oder genehmigt.',
        ),
      ],
    },
    flow: [
      {
        title: L('You', 'Jij', 'Vous', 'Du'),
        body: L(
          'You decide to buy bitcoin, or to leave it with a firm.',
          'Je beslist bitcoin te kopen, of het bij een onderneming te laten.',
          'Vous décidez d’acheter du bitcoin, ou de le laisser chez une entreprise.',
          'Du beschliesst, Bitcoin zu kaufen oder es bei einem Unternehmen zu lassen.',
        ),
      },
      {
        title: L('The firm', 'De onderneming', 'L’entreprise', 'Das Unternehmen'),
        body: L(
          'If it does this as a business for clients, it is providing a crypto-asset service.',
          'Doet ze dat beroepsmatig voor cliënten, dan verleent ze een cryptoactivadienst.',
          'Si elle le fait à titre professionnel pour des clients, elle fournit un service sur crypto-actifs.',
          'Tut sie das geschäftsmässig für Kunden, erbringt sie eine Kryptowerte-Dienstleistung.',
        ),
      },
      {
        title: L('The licence', 'De vergunning', 'L’agrément', 'Die Zulassung'),
        body: L(
          'Since 1 July 2026 at the latest, that service needs a MiCA authorisation. Shorter national windows had already closed.',
          'Sinds uiterlijk 1 juli 2026 heeft die dienst een MiCA-vergunning nodig. Kortere nationale vensters waren al dicht.',
          'Depuis le 1er juillet 2026 au plus tard, ce service exige un agrément MiCA. Des fenêtres nationales plus courtes étaient déjà fermées.',
          'Spätestens seit dem 1. Juli 2026 braucht dieser Dienst eine MiCA-Zulassung. Kürzere nationale Fenster waren schon zu.',
        ),
      },
      {
        title: L('The register', 'Het register', 'Le registre', 'Das Register'),
        body: L(
          'You look the firm up in the ESMA snapshot, then you read the local card. The snapshot is not the whole truth.',
          'Je zoekt de onderneming op in de ESMA-momentopname en leest daarna de lokale kaart. De momentopname is niet de hele waarheid.',
          'Vous cherchez l’entreprise dans l’instantané de l’ESMA, puis vous lisez la fiche locale. L’instantané n’est pas toute la vérité.',
          'Du suchst das Unternehmen im ESMA-Stand und liest danach die lokale Karte. Der Stand ist nicht die ganze Wahrheit.',
        ),
      },
    ],
    means: {
      simple: L(
        'For your bitcoin: use a firm that is allowed to serve you, or hold the coins yourself. The coin did not become a security, and the exchange did not become optional.',
        'Voor je bitcoin: gebruik een onderneming die jou mag bedienen, of houd de munten zelf. De munt werd geen effect, en de beurs werd niet vrijblijvend.',
        'Pour votre bitcoin : utilisez une entreprise autorisée à vous servir, ou détenez les pièces vous-même. La pièce n’est pas devenue un titre, et la plateforme n’est pas devenue facultative.',
        'Für dein Bitcoin: nutze ein Unternehmen, das dich bedienen darf, oder halte die Münzen selbst. Die Münze wurde kein Wertpapier, und die Börse wurde nicht freiwillig.',
      ),
      pro: L(
        'Map the service letters in the register (custody, exchange for funds, transfer) to what you actually buy. Passport notifications are not a tax opinion. Reverse solicitation is narrow, and ESMA has said third-country firms should not solicit EU clients.',
        'Koppel de dienstletters in het register (bewaring, omwisseling tegen geld, overdracht) aan wat je echt koopt. Paspoortnotificaties zijn geen fiscaal oordeel. Reverse solicitation is eng, en ESMA heeft gezegd dat ondernemingen uit derde landen EU-cliënten niet mogen werven.',
        'Reliez les lettres de services du registre (conservation, échange contre des fonds, transfert) à ce que vous achetez vraiment. Les notifications de passeport ne sont pas un avis fiscal. La sollicitation inversée est étroite, et l’ESMA a dit que les entreprises de pays tiers ne devraient pas solliciter des clients de l’UE.',
        'Ordne die Dienstbuchstaben im Register (Verwahrung, Tausch gegen Geld, Transfer) dem zu, was du wirklich kaufst. Pass-Notifikationen sind kein Steuervotum. Die umgekehrte Aufforderung ist eng, und die ESMA hat gesagt, Drittlandsunternehmen sollten EU-Kunden nicht anwerben.',
      ),
    },
    sources: [...checked, SRC.esmaGrandfather, SRC.esmaMica, SRC.esmaJune],
  },
  {
    slug: 'dac8',
    title: L('DAC8', 'DAC8', 'DAC8', 'DAC8'),
    eyebrow: L('The report', 'De melding', 'La déclaration', 'Die Meldung'),
    analogy: L(
      'DAC8 is the platform telling the tax office the trail of bitcoin that moved through that platform. Your own wallet does not file the report. The platform may still report a transfer to that wallet.',
      'DAC8 is het platform dat de belastingdienst het spoor vertelt van bitcoin die via dat platform bewoog. Je eigen wallet dient de melding niet in. Het platform kan een overdracht naar die wallet nog wel melden.',
      'DAC8, c’est la plateforme qui raconte à l’administration le parcours du bitcoin passé par elle. Votre propre portefeuille ne dépose pas la déclaration. La plateforme peut quand même déclarer un transfert vers ce portefeuille.',
      'DAC8 ist die Plattform, die dem Finanzamt die Spur des Bitcoin meldet, das über diese Plattform lief. Deine eigene Wallet gibt die Meldung nicht ab. Die Plattform kann einen Transfer an diese Wallet trotzdem melden.',
    ),
    simple: {
      lede: L(
        'From 1 January 2026, reporting crypto-asset service providers in the EU collect data on reportable transactions. Your tax authority receives it. Other EU tax authorities receive the part that concerns their residents. The first exchange of the 2026 year is due by 30 September 2027.',
        'Vanaf 1 januari 2026 verzamelen rapporterende cryptoactivadienstverleners in de EU gegevens over te rapporteren transacties. Jouw belastingdienst ontvangt ze. Andere EU-belastingdiensten ontvangen het deel dat hun inwoners betreft. De eerste uitwisseling over het jaar 2026 is tegen 30 september 2027.',
        'Depuis le 1er janvier 2026, les prestataires déclarants de l’UE collectent les données des transactions à déclarer. Votre administration les reçoit. Les autres administrations de l’UE reçoivent la part qui concerne leurs résidents. Le premier échange portant sur 2026 est dû au plus tard le 30 septembre 2027.',
        'Ab dem 1. Januar 2026 erheben meldende Kryptowerte-Dienstleister in der EU Daten über meldepflichtige Transaktionen. Deine Steuerbehörde erhält sie. Andere EU-Steuerbehörden erhalten den Teil, der ihre Ansässigen betrifft. Der erste Austausch zum Jahr 2026 ist bis zum 30. September 2027 fällig.',
      ),
      points: [
        L(
          'DAC8 follows the OECD’s Crypto-Asset Reporting Framework. It is about information, not a new EU tax rate on bitcoin.',
          'DAC8 volgt het Crypto-Asset Reporting Framework van de OESO. Het gaat over informatie, niet over een nieuw EU-belastingtarief op bitcoin.',
          'DAC8 suit le Crypto-Asset Reporting Framework de l’OCDE. Il s’agit d’information, pas d’un nouveau taux européen d’impôt sur le bitcoin.',
          'DAC8 folgt dem Crypto-Asset Reporting Framework der OECD. Es geht um Information, nicht um einen neuen EU-Steuersatz auf Bitcoin.',
        ),
        L(
          'The provider reports. You still file your own return. A report is not an assessment.',
          'De dienstverlener meldt. Jij dient nog je eigen aangifte in. Een melding is geen aanslag.',
          'Le prestataire déclare. Vous déposez encore votre propre déclaration. Une déclaration n’est pas un avis d’imposition.',
          'Der Dienstleister meldet. Du gibst weiterhin deine eigene Erklärung ab. Eine Meldung ist kein Steuerbescheid.',
        ),
        L(
          'Holding bitcoin yourself does not make you the reporting provider. It also does not switch the platform’s report off.',
          'Zelf bitcoin aanhouden maakt je niet de rapporterende dienstverlener. Het zet de melding van het platform ook niet uit.',
          'Détenir vous-même du bitcoin ne fait pas de vous le prestataire déclarant. Cela n’éteint pas non plus la déclaration de la plateforme.',
          'Bitcoin selbst zu halten macht dich nicht zum meldenden Dienstleister. Es schaltet die Meldung der Plattform auch nicht aus.',
        ),
        L(
          'National filing dates can be earlier than 30 September 2027. This snapshot does not confirm each country’s form.',
          'Nationale indieningsdata kunnen vroeger vallen dan 30 september 2027. Deze momentopname bevestigt het formulier van elk land niet.',
          'Les dates nationales de dépôt peuvent précéder le 30 septembre 2027. Cet instantané ne confirme pas le formulaire de chaque pays.',
          'Nationale Abgabetermine können vor dem 30. September 2027 liegen. Dieser Stand bestätigt das Formular jedes Landes nicht.',
        ),
      ],
    },
    pro: {
      lede: L(
        'Directive (EU) 2023/2226 was adopted on 17 October 2023. Member States had to transpose it by 31 December 2025 and apply it from 1 January 2026. Article 8ad sends the reported information to the Member State of residence within nine months of the end of the calendar year. The Commission states that the exchanges for 2026 therefore take place by 30 September 2027.',
        'Richtlijn (EU) 2023/2226 werd aangenomen op 17 oktober 2023. Lidstaten moesten ze tegen 31 december 2025 omzetten en vanaf 1 januari 2026 toepassen. Artikel 8ad stuurt de gemelde informatie binnen negen maanden na het einde van het kalenderjaar naar de lidstaat van verblijf. De Commissie zegt dat de uitwisseling over 2026 dus tegen 30 september 2027 plaatsvindt.',
        'La directive (UE) 2023/2226 a été adoptée le 17 octobre 2023. Les États membres devaient la transposer au plus tard le 31 décembre 2025 et l’appliquer à partir du 1er janvier 2026. L’article 8ad transmet les informations déclarées à l’État membre de résidence dans les neuf mois de la fin de l’année civile. La Commission indique que les échanges relatifs à 2026 ont donc lieu au plus tard le 30 septembre 2027.',
        'Die Richtlinie (EU) 2023/2226 wurde am 17. Oktober 2023 angenommen. Die Mitgliedstaaten mussten sie bis zum 31. Dezember 2025 umsetzen und ab dem 1. Januar 2026 anwenden. Artikel 8ad übermittelt die gemeldeten Angaben innerhalb von neun Monaten nach Ende des Kalenderjahres an den Wohnsitzmitgliedstaat. Die Kommission sagt, der Austausch zu 2026 finde daher bis zum 30. September 2027 statt.',
      ),
      points: [
        L(
          'The scope borrows MiCA’s definitions and also reaches crypto-assets issued in a decentralised way, e-money tokens and certain NFTs, according to the Commission’s DAC8 page. Bitcoin is inside that reporting world when a reporting provider effectuates a reportable transaction.',
          'Het toepassingsgebied leent definities van MiCA en bereikt volgens de DAC8-pagina van de Commissie ook gedecentraliseerd uitgegeven cryptoactiva, e-moneytokens en bepaalde NFT’s. Bitcoin zit in die rapporteringswereld wanneer een rapporterende dienstverlener een te rapporteren transactie tot stand brengt.',
          'Le champ emprunte les définitions de MiCA et atteint aussi, selon la page DAC8 de la Commission, des crypto-actifs émis de manière décentralisée, des jetons de monnaie électronique et certains NFT. Le bitcoin entre dans cet univers déclaratif lorsqu’un prestataire déclarant effectue une transaction à déclarer.',
          'Der Anwendungsbereich übernimmt Definitionen aus MiCA und erfasst nach der DAC8-Seite der Kommission auch dezentral ausgegebene Kryptowerte, E-Geld-Token und bestimmte NFT. Bitcoin liegt in dieser Meldewelt, wenn ein meldender Dienstleister eine meldepflichtige Transaktion bewirkt.',
        ),
        L(
          'A firm that operates in the EU but is not authorised under MiCA may have a single registration duty in one Member State. Read the Commission page before you assume a non-EU platform is invisible.',
          'Een onderneming die in de EU werkt maar niet onder MiCA is vergund, kan een eenmalige registratieplicht in één lidstaat hebben. Lees de pagina van de Commissie voor je aanneemt dat een platform van buiten de EU onzichtbaar is.',
          'Une entreprise active dans l’UE mais non agréée au titre de MiCA peut avoir un devoir d’enregistrement unique dans un État membre. Lisez la page de la Commission avant de supposer qu’une plateforme hors UE est invisible.',
          'Ein Unternehmen, das in der EU tätig ist, aber nicht nach MiCA zugelassen ist, kann eine einmalige Registrierungspflicht in einem Mitgliedstaat haben. Lies die Seite der Kommission, bevor du annimmst, eine Plattform ausserhalb der EU sei unsichtbar.',
        ),
        L(
          'This snapshot does not confirm each national filing deadline or whether a transfer from an exchange to your own wallet is reportable in every transposition. Assume the platform can see it, and ask the tax authority.',
          'Deze momentopname bevestigt niet elke nationale indieningstermijn, en ook niet of een overdracht van een beurs naar je eigen wallet in elke omzetting te rapporteren is. Ga ervan uit dat het platform het kan zien, en vraag het aan de belastingdienst.',
          'Cet instantané ne confirme pas chaque délai national de dépôt, ni si un transfert d’une plateforme vers votre propre portefeuille est déclarable dans chaque transposition. Partez du principe que la plateforme peut le voir, et interrogez l’administration.',
          'Dieser Stand bestätigt nicht jede nationale Abgabefrist und auch nicht, ob ein Transfer von einer Börse an deine eigene Wallet in jeder Umsetzung meldepflichtig ist. Geh davon aus, dass die Plattform es sehen kann, und frag die Steuerbehörde.',
        ),
        L(
          'Switzerland and Monaco are outside DAC8 as EU law. For Iceland, Liechtenstein and Norway this snapshot does not confirm EEA incorporation. Do not copy an EU sentence onto those maps.',
          'Zwitserland en Monaco vallen als EU-recht buiten DAC8. Voor IJsland, Liechtenstein en Noorwegen bevestigt deze momentopname geen opname in de EER. Kopieer een EU-zin niet naar die kaarten.',
          'La Suisse et Monaco sont hors de DAC8 en tant que droit de l’UE. Pour l’Islande, le Liechtenstein et la Norvège, cet instantané ne confirme pas l’incorporation EEE. Ne copiez pas une phrase de l’UE sur ces fiches.',
          'Die Schweiz und Monaco liegen als EU-Recht ausserhalb von DAC8. Für Island, Liechtenstein und Norwegen bestätigt dieser Stand keine EWR-Übernahme. Kopiere einen EU-Satz nicht auf diese Karten.',
        ),
      ],
    },
    flow: [
      {
        title: L('Your platform', 'Jouw platform', 'Votre plateforme', 'Deine Plattform'),
        body: L(
          'The reporting provider collects the transaction data from 1 January 2026.',
          'De rapporterende dienstverlener verzamelt de transactiegegevens vanaf 1 januari 2026.',
          'Le prestataire déclarant collecte les données de transaction depuis le 1er janvier 2026.',
          'Der meldende Dienstleister erhebt die Transaktionsdaten ab dem 1. Januar 2026.',
        ),
      },
      {
        title: L('Your tax authority', 'Jouw belastingdienst', 'Votre administration', 'Deine Steuerbehörde'),
        body: L(
          'The provider sends the file to the authority of the Member State where it reports.',
          'De dienstverlener stuurt het bestand naar de autoriteit van de lidstaat waar hij rapporteert.',
          'Le prestataire envoie le fichier à l’autorité de l’État membre où il déclare.',
          'Der Dienstleister sendet die Datei an die Behörde des Mitgliedstaats, in dem er meldet.',
        ),
      },
      {
        title: L('Other EU tax authorities', 'Andere EU-belastingdiensten', 'Les autres administrations de l’UE', 'Andere EU-Steuerbehörden'),
        body: L(
          'Information about a resident of another Member State is exchanged by 30 September of the following cycle. For 2026, that is 30 September 2027.',
          'Informatie over een inwoner van een andere lidstaat wordt uitgewisseld tegen 30 september van de volgende cyclus. Voor 2026 is dat 30 september 2027.',
          'L’information sur un résident d’un autre État membre est échangée au plus tard le 30 septembre du cycle suivant. Pour 2026, c’est le 30 septembre 2027.',
          'Angaben über eine in einem anderen Mitgliedstaat ansässige Person werden bis zum 30. September des folgenden Zyklus ausgetauscht. Für 2026 ist das der 30. September 2027.',
        ),
      },
      {
        title: L('Your return', 'Jouw aangifte', 'Votre déclaration', 'Deine Erklärung'),
        body: L(
          'You still declare what your own law requires. The platform’s file does not calculate the tax.',
          'Je geeft nog aan wat je eigen recht vereist. Het bestand van het platform berekent de belasting niet.',
          'Vous déclarez encore ce que votre droit exige. Le fichier de la plateforme ne calcule pas l’impôt.',
          'Du erklärst weiterhin, was dein eigenes Recht verlangt. Die Datei der Plattform berechnet die Steuer nicht.',
        ),
      },
    ],
    means: {
      simple: L(
        'If you buy bitcoin on an EU platform, assume the tax office can see that activity for 2026 onwards. Self-custody is not a hiding place from a report the platform already made.',
        'Koop je bitcoin op een EU-platform, ga er dan van uit dat de belastingdienst die activiteit vanaf 2026 kan zien. Zelf bewaren is geen schuilplaats voor een melding die het platform al deed.',
        'Si vous achetez du bitcoin sur une plateforme de l’UE, partez du principe que l’administration peut voir cette activité à partir de 2026. L’auto-conservation n’est pas une cachette face à une déclaration que la plateforme a déjà faite.',
        'Kaufst du Bitcoin auf einer EU-Plattform, geh davon aus, dass das Finanzamt diese Tätigkeit ab 2026 sehen kann. Selbstverwahrung ist kein Versteck vor einer Meldung, die die Plattform schon gemacht hat.',
      ),
      pro: L(
        'Separate three dates: collection from 1 January 2026, the provider’s national filing date (not confirmed country by country here), and the inter-authority exchange by 30 September 2027. CARF is the OECD text DAC8 implements. It is not automatically in force in Switzerland, Monaco or the EEA.',
        'Scheid drie data: verzameling vanaf 1 januari 2026, de nationale indieningsdatum van de dienstverlener (hier niet land per land bevestigd) en de uitwisseling tussen autoriteiten tegen 30 september 2027. CARF is de OESO-tekst die DAC8 uitvoert. Hij geldt niet automatisch in Zwitserland, Monaco of de EER.',
        'Séparez trois dates : la collecte depuis le 1er janvier 2026, la date nationale de dépôt du prestataire (non confirmée pays par pays ici) et l’échange entre autorités au plus tard le 30 septembre 2027. Le CARF est le texte de l’OCDE que DAC8 met en œuvre. Il n’est pas automatiquement en vigueur en Suisse, à Monaco ou dans l’EEE.',
        'Trenne drei Daten: Erhebung ab dem 1. Januar 2026, das nationale Abgabedatum des Dienstleisters (hier nicht Land für Land bestätigt) und den Austausch zwischen Behörden bis zum 30. September 2027. CARF ist der OECD-Text, den DAC8 umsetzt. Er gilt nicht automatisch in der Schweiz, in Monaco oder im EWR.',
      ),
    },
    sources: [SRC.dac8Page, SRC.dac8Law],
  },
  {
    slug: 'travel-rule',
    title: L('Travel Rule', 'Travel Rule', 'Travel Rule', 'Travel Rule'),
    eyebrow: L('The transfer', 'De overdracht', 'Le transfert', 'Der Transfer'),
    analogy: L(
      'Sending bitcoin from one exchange to another is treated more like a bank wire than like handing someone a coin. The platforms pass the names along. Handing bitcoin from your wallet to a friend, with no platform in the middle, sits outside this regulation.',
      'Bitcoin van de ene beurs naar de andere sturen wordt meer behandeld als een bankoverschrijving dan als een munt doorgeven. De platformen geven de namen door. Bitcoin uit je wallet aan een vriend geven, zonder platform ertussen, valt buiten deze verordening.',
      'Envoyer du bitcoin d’une plateforme à une autre est traité davantage comme un virement que comme tendre une pièce. Les plateformes transmettent les noms. Remettre du bitcoin de votre portefeuille à un ami, sans plateforme au milieu, est hors de ce règlement.',
      'Bitcoin von einer Börse zur anderen zu senden wird eher wie eine Banküberweisung behandelt als wie eine Münze weiterzugeben. Die Plattformen geben die Namen weiter. Bitcoin aus deiner Wallet einem Freund zu geben, ohne Plattform dazwischen, liegt ausserhalb dieser Verordnung.',
    ),
    simple: {
      lede: L(
        'Regulation (EU) 2023/1113 has applied since 30 December 2024. When a crypto-asset service provider in the Union sends or receives a transfer, information on the originator and the beneficiary has to travel with it.',
        'Verordening (EU) 2023/1113 geldt sinds 30 december 2024. Wanneer een cryptoactivadienstverlener in de Unie een overdracht verstuurt of ontvangt, moet informatie over de opdrachtgever en de begunstigde meereizen.',
        'Le règlement (UE) 2023/1113 s’applique depuis le 30 décembre 2024. Lorsqu’un prestataire de services sur crypto-actifs dans l’Union envoie ou reçoit un transfert, les informations sur le donneur d’ordre et le bénéficiaire doivent voyager avec lui.',
        'Die Verordnung (EU) 2023/1113 gilt seit dem 30. Dezember 2024. Wenn ein Kryptowerte-Dienstleister in der Union einen Transfer sendet oder empfängt, müssen Angaben zum Auftraggeber und zum Begünstigten mitreisen.',
      ),
      points: [
        L(
          'The EUR-Lex summary says the originator’s provider attaches name, distributed-ledger address and account number, and checks the information it holds.',
          'De EUR-Lex-samenvatting zegt dat de dienstverlener van de opdrachtgever naam, distributed-ledgeradres en rekeningnummer meestuurt en de informatie die hij heeft, controleert.',
          'Le résumé EUR-Lex indique que le prestataire du donneur d’ordre joint le nom, l’adresse de registre distribué et le numéro de compte, et vérifie les informations qu’il détient.',
          'Die EUR-Lex-Zusammenfassung sagt, der Dienstleister des Auftraggebers fügt Name, Distributed-Ledger-Adresse und Kontonummer bei und prüft die Angaben, die er hat.',
        ),
        L(
          'For a self-hosted address, the same summary says the provider verifies ownership or control when the transfer is over €1,000.',
          'Voor een zelf gehost adres zegt dezelfde samenvatting dat de dienstverlener eigendom of controle verifieert wanneer de overdracht meer dan 1.000 euro bedraagt.',
          'Pour une adresse auto-hébergée, le même résumé indique que le prestataire vérifie la propriété ou le contrôle lorsque le transfert dépasse 1 000 €.',
          'Bei einer selbst gehosteten Adresse sagt dieselbe Zusammenfassung, der Dienstleister prüfe Eigentum oder Kontrolle, wenn der Transfer über 1.000 € liegt.',
        ),
        L(
          'A person-to-person transfer with no provider involved is outside the regulation. So is a transfer where both sides are providers acting for themselves.',
          'Een overdracht van persoon tot persoon zonder dienstverlener valt buiten de verordening. Dat geldt ook voor een overdracht waarbij beide kanten dienstverleners zijn die voor eigen rekening handelen.',
          'Un transfert de personne à personne sans prestataire est hors du règlement. Il en va de même d’un transfert où les deux parties sont des prestataires agissant pour leur propre compte.',
          'Ein Transfer von Person zu Person ohne Dienstleister liegt ausserhalb der Verordnung. Ebenso ein Transfer, bei dem beide Seiten Dienstleister sind, die für eigene Rechnung handeln.',
        ),
        L(
          'This is an anti-money-laundering trace, not a tax and not a ban on self-custody.',
          'Dit is een antiwitwasspoor, geen belasting en geen verbod op zelf bewaren.',
          'C’est une trace anti-blanchiment, pas un impôt et pas une interdiction de l’auto-conservation.',
          'Das ist eine Spur gegen Geldwäsche, keine Steuer und kein Verbot der Selbstverwahrung.',
        ),
      ],
    },
    pro: {
      lede: L(
        'The regulation is a recast of the funds travel rule and extends it to crypto-asset transfers, including those executed through crypto-ATMs, where at least one provider has its registered office in the Union. It also sets internal controls for restrictive measures.',
        'De verordening is een herschikking van de travel rule voor geld en breidt die uit naar overdrachten van cryptoactiva, ook via crypto-geldautomaten, wanneer minstens één dienstverlener zijn statutaire zetel in de Unie heeft. Ze legt ook interne controles voor beperkende maatregelen vast.',
        'Le règlement est une refonte de la règle de voyage des fonds et l’étend aux transferts de crypto-actifs, y compris via des distributeurs automatiques de crypto-actifs, lorsqu’au moins un prestataire a son siège dans l’Union. Il fixe aussi des contrôles internes pour les mesures restrictives.',
        'Die Verordnung ist eine Neufassung der Travel Rule für Geld und dehnt sie auf Kryptowerte-Transfers aus, auch über Krypto-Geldautomaten, wenn mindestens ein Dienstleister seinen Sitz in der Union hat. Sie legt auch interne Kontrollen für restriktive Massnahmen fest.',
      ),
      points: [
        L(
          'Do not import the old €1,000 simplification for ordinary wire information into crypto transfers. The EUR-Lex summary describes information on all covered crypto-asset transfers, and uses €1,000 for the extra ownership check on a self-hosted address.',
          'Haal de oude vereenvoudiging van 1.000 euro voor gewone overschrijvingsinformatie niet naar crypto-overdrachten. De EUR-Lex-samenvatting beschrijft informatie bij alle bestreken cryptoactiva-overdrachten, en gebruikt 1.000 euro voor de extra eigendomscontrole bij een zelf gehost adres.',
          'N’importez pas l’ancienne simplification de 1 000 € pour les informations d’un virement ordinaire dans les transferts de crypto-actifs. Le résumé EUR-Lex décrit des informations pour tous les transferts de crypto-actifs couverts, et utilise 1 000 € pour le contrôle supplémentaire de propriété d’une adresse auto-hébergée.',
          'Übernimm die alte Vereinfachung von 1.000 € für gewöhnliche Überweisungsangaben nicht in Kryptowerte-Transfers. Die EUR-Lex-Zusammenfassung beschreibt Angaben bei allen erfassten Kryptowerte-Transfers und nutzt 1.000 € für die zusätzliche Eigentumsprüfung bei einer selbst gehosteten Adresse.',
        ),
        L(
          'Payment of goods with a card-like instrument can be outside the scope when the instrument is used only to pay for goods or services and its number accompanies the transfer. A transfer of e-money tokens between consumers for a non-commercial purpose can fall back in.',
          'Betaling van goederen met een kaartachtig instrument kan buiten het toepassingsgebied vallen wanneer het instrument alleen wordt gebruikt om voor goederen of diensten te betalen en het nummer de overdracht vergezelt. Een overdracht van e-moneytokens tussen consumenten voor een niet-commercieel doel kan er weer onder vallen.',
          'Le paiement de biens avec un instrument de type carte peut sortir du champ lorsque l’instrument sert uniquement à payer des biens ou des services et que son numéro accompagne le transfert. Un transfert de jetons de monnaie électronique entre consommateurs à des fins non commerciales peut y revenir.',
          'Die Zahlung von Waren mit einem kartenähnlichen Instrument kann ausserhalb des Anwendungsbereichs liegen, wenn das Instrument nur zur Zahlung von Waren oder Dienstleistungen dient und seine Nummer den Transfer begleitet. Ein Transfer von E-Geld-Token zwischen Verbrauchern zu einem nicht gewerblichen Zweck kann wieder hineinfallen.',
        ),
        L(
          'The beneficiary’s provider has to detect missing information and, above €1,000 from a self-hosted address, assess whether the beneficiary owns or controls that address.',
          'De dienstverlener van de begunstigde moet ontbrekende informatie opsporen en, boven 1.000 euro vanaf een zelf gehost adres, beoordelen of de begunstigde dat adres bezit of beheerst.',
          'Le prestataire du bénéficiaire doit détecter les informations manquantes et, au-dessus de 1 000 € depuis une adresse auto-hébergée, apprécier si le bénéficiaire possède ou contrôle cette adresse.',
          'Der Dienstleister des Begünstigten muss fehlende Angaben erkennen und bei mehr als 1.000 € von einer selbst gehosteten Adresse beurteilen, ob der Begünstigte diese Adresse besitzt oder kontrolliert.',
        ),
        L(
          'Pair this module with AML. The travel rule traces a transfer. Customer due diligence identifies the client. They are not the same article.',
          'Lees deze module samen met AML. De travel rule volgt een overdracht. Cliëntenonderzoek identificeert de cliënt. Het is niet hetzelfde artikel.',
          'Lisez ce module avec celui sur la LBC. La règle de voyage trace un transfert. La vigilance identifie le client. Ce n’est pas le même article.',
          'Lies dieses Modul zusammen mit AML. Die Travel Rule verfolgt einen Transfer. Die Sorgfaltspflichten identifizieren den Kunden. Das ist nicht derselbe Artikel.',
        ),
      ],
    },
    flow: [
      {
        title: L('Exchange A', 'Beurs A', 'Plateforme A', 'Börse A'),
        body: L(
          'You send bitcoin. The originator’s provider attaches the required information.',
          'Je verstuurt bitcoin. De dienstverlener van de opdrachtgever voegt de vereiste informatie toe.',
          'Vous envoyez du bitcoin. Le prestataire du donneur d’ordre joint les informations requises.',
          'Du sendest Bitcoin. Der Dienstleister des Auftraggebers fügt die erforderlichen Angaben bei.',
        ),
      },
      {
        title: L('The message', 'Het bericht', 'Le message', 'Die Nachricht'),
        body: L(
          'Name, ledger address and account identifiers travel with the transfer or the batch.',
          'Naam, registeradres en rekeningidentificatie reizen met de overdracht of de batch mee.',
          'Le nom, l’adresse de registre et les identifiants de compte voyagent avec le transfert ou le lot.',
          'Name, Registeradresse und Kontokennungen reisen mit dem Transfer oder dem Stapel.',
        ),
      },
      {
        title: L('Exchange B', 'Beurs B', 'Plateforme B', 'Börse B'),
        body: L(
          'The beneficiary’s provider checks that the information arrived before it credits the bitcoin.',
          'De dienstverlener van de begunstigde controleert of de informatie aankwam voor hij de bitcoin bijschrijft.',
          'Le prestataire du bénéficiaire vérifie que l’information est arrivée avant de créditer le bitcoin.',
          'Der Dienstleister des Begünstigten prüft, ob die Angaben angekommen sind, bevor er das Bitcoin gutschreibt.',
        ),
      },
      {
        title: L('Your own wallet', 'Je eigen wallet', 'Votre propre portefeuille', 'Deine eigene Wallet'),
        body: L(
          'A withdrawal to an address you control can trigger the ownership check above €1,000. A gift from that wallet to a friend, with no provider, is outside the regulation.',
          'Een opname naar een adres dat jij beheert, kan boven 1.000 euro de eigendomscontrole activeren. Een gift vanuit die wallet aan een vriend, zonder dienstverlener, valt buiten de verordening.',
          'Un retrait vers une adresse que vous contrôlez peut déclencher le contrôle de propriété au-dessus de 1 000 €. Un don depuis ce portefeuille à un ami, sans prestataire, est hors du règlement.',
          'Eine Auszahlung an eine Adresse, die du kontrollierst, kann über 1.000 € die Eigentumsprüfung auslösen. Ein Geschenk aus dieser Wallet an einen Freund, ohne Dienstleister, liegt ausserhalb der Verordnung.',
        ),
      },
    ],
    means: {
      simple: L(
        'Moving bitcoin between two platforms is no longer a silent hop. Moving it from your wallet to someone else’s, with no firm in between, is a different legal path. Know which one you are on.',
        'Bitcoin tussen twee platformen verplaatsen is geen stille sprong meer. Het van je wallet naar die van iemand anders verplaatsen, zonder onderneming ertussen, is een ander juridisch pad. Weet op welk pad je zit.',
        'Déplacer du bitcoin entre deux plateformes n’est plus un saut silencieux. Le déplacer de votre portefeuille vers celui d’un autre, sans entreprise entre les deux, est un autre chemin juridique. Sachez lequel vous empruntez.',
        'Bitcoin zwischen zwei Plattformen zu verschieben ist kein stiller Sprung mehr. Es aus deiner Wallet in die eines anderen zu verschieben, ohne Unternehmen dazwischen, ist ein anderer rechtlicher Weg. Wisse, auf welchem du bist.',
      ),
      pro: L(
        'Build procedures around Article 14 of Regulation (EU) 2023/1113: information on every covered transfer, the €1,000 self-hosted ownership check, and the exclusions for provider-to-provider own-account transfers and true person-to-person transfers. Do not document a “de minimis” that the summary does not give you.',
        'Bouw procedures rond artikel 14 van Verordening (EU) 2023/1113: informatie bij elke bestreken overdracht, de eigendomscontrole van 1.000 euro bij zelf gehoste adressen, en de uitsluitingen voor overdrachten tussen dienstverleners voor eigen rekening en echte overdrachten van persoon tot persoon. Documenteer geen “de minimis” die de samenvatting je niet geeft.',
        'Construisez les procédures autour de l’article 14 du règlement (UE) 2023/1113 : information sur chaque transfert couvert, contrôle de propriété à 1 000 € pour une adresse auto-hébergée, et exclusions des transferts entre prestataires pour compte propre et des vrais transferts de personne à personne. Ne documentez pas un « de minimis » que le résumé ne vous donne pas.',
        'Baue Verfahren um Artikel 14 der Verordnung (EU) 2023/1113: Angaben bei jedem erfassten Transfer, die Eigentumsprüfung von 1.000 € bei einer selbst gehosteten Adresse und die Ausnahmen für Transfers zwischen Dienstleistern auf eigene Rechnung und echte Transfers von Person zu Person. Dokumentiere kein „De-minimis“, das die Zusammenfassung dir nicht gibt.',
      ),
    },
    sources: [SRC.tfr, SRC.tfrSummary],
  },
];
