import { L } from './locale';
import { SRC } from './sources';
import type { Explainer } from './types';

export const moreExplainers: Explainer[] = [
  {
    slug: 'aml',
    title: L('AML', 'AML', 'LBC', 'AML'),
    eyebrow: L('The identity check', 'De identiteitscontrole', 'Le contrôle d’identité', 'Die Identitätsprüfung'),
    analogy: L(
      'AML is the door list. MiCA says who may run the venue. AML says the venue must know who walked in with bitcoin.',
      'AML is de deurlijst. MiCA zegt wie de zaak mag uitbaten. AML zegt dat de zaak moet weten wie binnenkwam met bitcoin.',
      'La LBC est la liste à la porte. MiCA dit qui peut tenir le lieu. La LBC dit que le lieu doit savoir qui est entré avec du bitcoin.',
      'AML ist die Liste an der Tür. MiCA sagt, wer den Ort betreiben darf. AML sagt, der Ort muss wissen, wer mit Bitcoin hereinkam.',
    ),
    simple: {
      lede: L(
        'Crypto-asset service providers are already inside the anti-money-laundering framework. The single EU rulebook, the AMLR, applies from 10 July 2027. That date is not a free pass until then.',
        'Cryptoactivadienstverleners zitten al in het antiwitwaskader. Het ene EU-regelboek, de AMLR, geldt vanaf 10 juli 2027. Die datum is tot dan geen vrijbrief.',
        'Les prestataires de services sur crypto-actifs sont déjà dans le cadre anti-blanchiment. Le règlement unique, l’AMLR, s’applique à partir du 10 juillet 2027. Cette date n’est pas un laissez-passer d’ici là.',
        'Kryptowerte-Dienstleister sind bereits im Rahmen gegen Geldwäsche. Das einheitliche EU-Regelwerk, die AMLR, gilt ab dem 10. Juli 2027. Dieses Datum ist bis dahin kein Freibrief.',
      ),
      points: [
        L(
          'Expect to show who you are before a platform lets you buy bitcoin. Anonymous crypto-asset accounts are banned once the AMLR applies.',
          'Reken erop dat je toont wie je bent voor een platform je bitcoin laat kopen. Anonieme cryptoactiva-rekeningen zijn verboden zodra de AMLR geldt.',
          'Attendez-vous à montrer qui vous êtes avant qu’une plateforme vous laisse acheter du bitcoin. Les comptes de crypto-actifs anonymes sont interdits lorsque l’AMLR s’applique.',
          'Erwarte, dass du zeigst, wer du bist, bevor eine Plattform dich Bitcoin kaufen lässt. Anonyme Kryptowerte-Konten sind verboten, sobald die AMLR gilt.',
        ),
        L(
          'The AMLA regulation has applied since 1 July 2025, with some articles from 26 June 2024. It can select CASPs for direct supervision. This snapshot does not state when the first selection of providers happens.',
          'De AMLA-verordening geldt sinds 1 juli 2025, met sommige artikelen vanaf 26 juni 2024. Ze kan CASP’s selecteren voor rechtstreeks toezicht. Deze momentopname zegt niet wanneer de eerste selectie van dienstverleners gebeurt.',
          'Le règlement AMLA s’applique depuis le 1er juillet 2025, certains articles depuis le 26 juin 2024. Il peut sélectionner des CASP pour une surveillance directe. Cet instantané ne dit pas quand a lieu la première sélection de prestataires.',
          'Die AMLA-Verordnung gilt seit dem 1. Juli 2025, manche Artikel seit dem 26. Juni 2024. Sie kann CASP für die direkte Aufsicht auswählen. Dieser Stand sagt nicht, wann die erste Auswahl der Dienstleister erfolgt.',
        ),
        L(
          'Your own wallet is not an obliged firm. The firm you use is.',
          'Je eigen wallet is geen onderworpen onderneming. De onderneming die je gebruikt, is dat wel.',
          'Votre propre portefeuille n’est pas une entreprise assujettie. L’entreprise que vous utilisez l’est.',
          'Deine eigene Wallet ist kein Verpflichteter. Das Unternehmen, das du nutzt, ist es.',
        ),
        L(
          'National AML laws still apply today. Read the national authority, not only the 2027 date.',
          'Nationale antiwitwaswetten gelden vandaag nog. Lees de nationale autoriteit, niet alleen de datum van 2027.',
          'Les lois nationales anti-blanchiment s’appliquent encore aujourd’hui. Lisez l’autorité nationale, pas seulement la date de 2027.',
          'Nationale Geldwäschegesetze gelten heute noch. Lies die nationale Behörde, nicht nur das Datum 2027.',
        ),
      ],
    },
    pro: {
      lede: L(
        'Regulation (EU) 2024/1624 applies from 10 July 2027, except for football agents and clubs, who start later. Regulation (EU) 2024/1620 establishing AMLA applies from 1 July 2025. The AMLR recital records that Regulation (EU) 2023/1113 amended the earlier AML directive so that MiCA crypto-asset service providers are obliged entities.',
        'Verordening (EU) 2024/1624 geldt vanaf 10 juli 2027, behalve voor voetbalmakelaars en clubs, die later starten. Verordening (EU) 2024/1620 over de AMLA geldt vanaf 1 juli 2025. De considerans van de AMLR vermeldt dat Verordening (EU) 2023/1113 de eerdere antiwitwasrichtlijn wijzigde zodat MiCA-cryptoactivadienstverleners onderworpen entiteiten zijn.',
        'Le règlement (UE) 2024/1624 s’applique à partir du 10 juillet 2027, sauf pour les agents et clubs de football, qui commencent plus tard. Le règlement (UE) 2024/1620 créant l’AMLA s’applique depuis le 1er juillet 2025. Le considérant de l’AMLR rappelle que le règlement (UE) 2023/1113 a modifié la directive anti-blanchiment antérieure pour que les prestataires MiCA soient des entités assujetties.',
        'Die Verordnung (EU) 2024/1624 gilt ab dem 10. Juli 2027, ausser für Fussballvermittler und -vereine, die später beginnen. Die Verordnung (EU) 2024/1620 zur AMLA gilt seit dem 1. Juli 2025. Der Erwägungsgrund der AMLR hält fest, dass die Verordnung (EU) 2023/1113 die frühere Geldwäscherichtlinie geändert hat, damit MiCA-Kryptowerte-Dienstleister Verpflichtete sind.',
      ),
      points: [
        L(
          'Under the AMLR, a CASP applies customer due diligence on an occasional transaction of at least €1,000, and at least the identification measures below that amount. Credit institutions keep a separate €1,000 trigger for fund transfers, with CASPs carved out of that specific line and given their own.',
          'Onder de AMLR past een CASP cliëntenonderzoek toe bij een occasionele transactie van minstens 1.000 euro, en minstens de identificatiemaatregelen onder dat bedrag. Kredietinstellingen houden een aparte drempel van 1.000 euro voor geldoverdrachten, waarbij CASP’s uit die specifieke regel zijn gehaald en een eigen regel kregen.',
          'Au titre de l’AMLR, un CASP applique la vigilance à une transaction occasionnelle d’au moins 1 000 €, et au moins les mesures d’identification en dessous. Les établissements de crédit gardent un seuil distinct de 1 000 € pour les transferts de fonds, les CASP étant sortis de cette ligne et dotés de la leur.',
          'Nach der AMLR wendet ein CASP Sorgfaltspflichten bei einem Gelegenschaftsgeschäft von mindestens 1.000 € an und mindestens die Identifizierungsmassnahmen darunter. Kreditinstitute behalten eine eigene Schwelle von 1.000 € für Geldtransfers; CASP sind aus dieser Zeile herausgenommen und haben eine eigene.',
        ),
        L(
          'AMLA’s methodology for risk profiles includes a category for crypto-asset service providers. This snapshot does not confirm the seat’s day-to-day direct-supervision calendar.',
          'De methodologie van de AMLA voor risicoprofielen bevat een categorie voor cryptoactivadienstverleners. Deze momentopname bevestigt de dagelijkse kalender van rechtstreeks toezicht niet.',
          'La méthodologie de l’AMLA pour les profils de risque comporte une catégorie pour les prestataires de services sur crypto-actifs. Cet instantané ne confirme pas le calendrier quotidien de la surveillance directe.',
          'Die Methodik der AMLA für Risikoprofile enthält eine Kategorie für Kryptowerte-Dienstleister. Dieser Stand bestätigt den Alltagskalender der direkten Aufsicht nicht.',
        ),
        L(
          'Advice on crypto-assets is excluded from the AMLR’s definition of crypto-asset services. Do not read that as “advice needs no AML”. The firm may be an obliged entity for the other services it performs.',
          'Advies over cryptoactiva is uitgesloten van de definitie van cryptoactivadiensten in de AMLR. Lees dat niet als “advies heeft geen AML nodig”. De onderneming kan een onderworpen entiteit zijn voor de andere diensten die ze verricht.',
          'Le conseil en crypto-actifs est exclu de la définition des services sur crypto-actifs dans l’AMLR. N’y lisez pas « le conseil n’a pas besoin de LBC ». L’entreprise peut être assujettie pour les autres services qu’elle fournit.',
          'Beratung über Kryptowerte ist von der Definition der Kryptowerte-Dienstleistungen in der AMLR ausgenommen. Lies das nicht als „Beratung braucht kein AML“. Das Unternehmen kann für die anderen Dienste, die es erbringt, Verpflichteter sein.',
        ),
        L(
          'Pair the travel rule (trace the transfer) with AML (know the client). They come from different regulations and both already have dates that are not July 2027.',
          'Lees de travel rule (volg de overdracht) samen met AML (ken de cliënt). Ze komen uit verschillende verordeningen en beide hebben al data die niet juli 2027 zijn.',
          'Lisez la règle de voyage (tracer le transfert) avec la LBC (connaître le client). Elles viennent de règlements différents et ont déjà des dates qui ne sont pas juillet 2027.',
          'Lies die Travel Rule (den Transfer verfolgen) zusammen mit AML (den Kunden kennen). Sie stammen aus verschiedenen Verordnungen und haben schon Daten, die nicht Juli 2027 sind.',
        ),
      ],
    },
    flow: [
      {
        title: L('You arrive', 'Je komt aan', 'Vous arrivez', 'Du kommst an'),
        body: L('You want to buy bitcoin on a platform.', 'Je wilt bitcoin kopen op een platform.', 'Vous voulez acheter du bitcoin sur une plateforme.', 'Du willst Bitcoin auf einer Plattform kaufen.'),
      },
      {
        title: L('The firm identifies you', 'De onderneming identificeert je', 'L’entreprise vous identifie', 'Das Unternehmen identifiziert dich'),
        body: L('It applies the customer due diligence its current national AML law already requires.', 'Ze past het cliëntenonderzoek toe dat haar huidige nationale antiwitwaswet al vereist.', 'Elle applique la vigilance que sa loi nationale anti-blanchiment exige déjà.', 'Es wendet die Sorgfalt an, die sein geltendes nationales Geldwäschegesetz schon verlangt.'),
      },
      {
        title: L('10 July 2027', '10 juli 2027', '10 juillet 2027', '10. Juli 2027'),
        body: L('The AMLR’s single rulebook becomes the directly applicable text, including the ban on anonymous crypto-asset accounts.', 'Het ene regelboek van de AMLR wordt de rechtstreeks toepasselijke tekst, inclusief het verbod op anonieme cryptoactiva-rekeningen.', 'Le règlement unique de l’AMLR devient le texte directement applicable, y compris l’interdiction des comptes de crypto-actifs anonymes.', 'Das einheitliche Regelwerk der AMLR wird der unmittelbar geltende Text, einschliesslich des Verbots anonymer Kryptowerte-Konten.'),
      },
      {
        title: L('AMLA', 'AMLA', 'AMLA', 'AMLA'),
        body: L('Selected firms can come under direct EU supervision. The selection calendar is not confirmed here.', 'Geselecteerde ondernemingen kunnen onder rechtstreeks EU-toezicht komen. De selectiekalender is hier niet bevestigd.', 'Des entreprises sélectionnées peuvent passer sous surveillance directe de l’UE. Le calendrier de sélection n’est pas confirmé ici.', 'Ausgewählte Unternehmen können unter direkte EU-Aufsicht kommen. Der Auswahlkalender ist hier nicht bestätigt.'),
      },
    ],
    means: {
      simple: L(
        'A platform that lets you buy bitcoin with no questions is a warning, not a feature. Your own wallet does not owe the platform an ID after you have withdrawn, but the withdrawal itself can still be traced.',
        'Een platform dat je bitcoin laat kopen zonder vragen is een waarschuwing, geen functie. Je eigen wallet is het platform geen identiteitsbewijs verschuldigd nadat je hebt opgenomen, maar de opname zelf kan nog worden gevolgd.',
        'Une plateforme qui vous laisse acheter du bitcoin sans questions est un signal d’alerte, pas une fonction. Votre propre portefeuille ne doit plus une pièce d’identité à la plateforme après le retrait, mais le retrait lui-même peut encore être tracé.',
        'Eine Plattform, die dich Bitcoin ohne Fragen kaufen lässt, ist eine Warnung, kein Feature. Deine eigene Wallet schuldet der Plattform nach der Auszahlung keinen Ausweis, aber die Auszahlung selbst kann noch verfolgt werden.',
      ),
      pro: L(
        'Do not brief a client that “AML starts in 2027”. The obliged-entity status was pulled forward through the travel-rule amendment of the earlier directive. July 2027 is when the directly applicable AMLR takes over. Keep the travel-rule file and the KYC file separate.',
        'Zeg een cliënt niet dat “AML in 2027 begint”. De status van onderworpen entiteit werd naar voren gehaald via de travel-rule-wijziging van de eerdere richtlijn. Juli 2027 is wanneer de rechtstreeks toepasselijke AMLR het overneemt. Houd het travel-ruledossier en het KYC-dossier apart.',
        'Ne dites pas à un client que « la LBC commence en 2027 ». Le statut d’entité assujettie a été avancé par la modification de l’ancienne directive via la règle de voyage. Juillet 2027 est le moment où l’AMLR directement applicable prend le relais. Gardez le dossier de la règle de voyage et le dossier KYC séparés.',
        'Sag einem Kunden nicht, „AML beginnt 2027“. Der Status als Verpflichteter wurde durch die Änderung der früheren Richtlinie über die Travel Rule vorgezogen. Juli 2027 ist der Zeitpunkt, an dem die unmittelbar geltende AMLR übernimmt. Halte die Travel-Rule-Akte und die KYC-Akte getrennt.',
      ),
    },
    sources: [SRC.amlr, SRC.amlrSummary, SRC.amla, SRC.amlaSummary, SRC.tfr],
  },
  {
    slug: 'stablecoins',
    title: L('Stablecoins', 'Stablecoins', 'Stablecoins', 'Stablecoins'),
    eyebrow: L('The chip between euros and bitcoin', 'De fiche tussen euro en bitcoin', 'Le jeton entre l’euro et le bitcoin', 'Der Chip zwischen Euro und Bitcoin'),
    analogy: L(
      'A stablecoin is the chip some venues use between euros and bitcoin. MiCA splits those chips into e-money tokens, tied to one official currency, and asset-referenced tokens, tied to a basket or another value. Bitcoin is neither.',
      'Een stablecoin is de fiche die sommige zalen gebruiken tussen euro en bitcoin. MiCA splitst die fiches in e-moneytokens, gekoppeld aan één officiële munt, en activagerelateerde tokens, gekoppeld aan een korf of een andere waarde. Bitcoin is geen van beide.',
      'Un stablecoin est le jeton que certains lieux utilisent entre l’euro et le bitcoin. MiCA sépare ces jetons en jetons de monnaie électronique, liés à une seule monnaie officielle, et en jetons se référant à un ou des actifs, liés à un panier ou à une autre valeur. Le bitcoin n’est ni l’un ni l’autre.',
      'Ein Stablecoin ist der Chip, den manche Orte zwischen Euro und Bitcoin verwenden. MiCA teilt diese Chips in E-Geld-Token, gebunden an eine amtliche Währung, und vermögenswertereferenzierte Token, gebunden an einen Korb oder einen anderen Wert. Bitcoin ist keines von beiden.',
    ),
    simple: {
      lede: L(
        'You meet these tokens when a platform parks euros, or when someone offers you a token that promises to stay near one euro. The promise is regulated. Bitcoin’s price is not that promise.',
        'Je komt deze tokens tegen wanneer een platform euro’s parkeert, of wanneer iemand je een token aanbiedt dat belooft dicht bij één euro te blijven. Die belofte is gereguleerd. De prijs van bitcoin is die belofte niet.',
        'Vous rencontrez ces jetons lorsqu’une plateforme gare des euros, ou lorsque quelqu’un vous offre un jeton qui promet de rester près d’un euro. La promesse est réglementée. Le prix du bitcoin n’est pas cette promesse.',
        'Du triffst diese Token, wenn eine Plattform Euro parkt oder wenn dir jemand einen Token anbietet, der verspricht, nahe an einem Euro zu bleiben. Das Versprechen ist reguliert. Der Preis von Bitcoin ist dieses Versprechen nicht.',
      ),
      points: [
        L(
          'E-money tokens and asset-referenced tokens have been under Titles III and IV since 30 June 2024, earlier than the rest of MiCA.',
          'E-moneytokens en activagerelateerde tokens vallen sinds 30 juni 2024 onder de titels III en IV, vroeger dan de rest van MiCA.',
          'Les jetons de monnaie électronique et les jetons se référant à un ou des actifs relèvent des titres III et IV depuis le 30 juin 2024, plus tôt que le reste de MiCA.',
          'E-Geld-Token und vermögenswertereferenzierte Token fallen seit dem 30. Juni 2024 unter die Titel III und IV, früher als der Rest von MiCA.',
        ),
        L(
          'An e-money token is issued at par and the holder can redeem it at par, in money, at any time. That is the statute, not a marketing line.',
          'Een e-moneytoken wordt tegen pari uitgegeven en de houder kan het op elk moment tegen pari in geld terugkrijgen. Dat is de wettekst, geen marketingszin.',
          'Un jeton de monnaie électronique est émis au pair et le détenteur peut le rembourser au pair, en monnaie, à tout moment. C’est le texte, pas une phrase marketing.',
          'Ein E-Geld-Token wird zum Nennwert ausgegeben, und der Inhaber kann ihn jederzeit zum Nennwert in Geld einlösen. Das ist der Gesetzestext, kein Marketingsatz.',
        ),
        L(
          'The ESMA snapshot lists e-money-token issuers separately from bitcoin platforms. The asset-referenced-token file in this snapshot can be empty. Empty means no rows were published, not that the category does not exist.',
          'De ESMA-momentopname lijst uitgevers van e-moneytokens apart van bitcoinplatformen. Het bestand voor activagerelateerde tokens kan in deze momentopname leeg zijn. Leeg betekent dat er geen rijen zijn gepubliceerd, niet dat de categorie niet bestaat.',
          'L’instantané de l’ESMA liste les émetteurs de jetons de monnaie électronique à part des plateformes de bitcoin. Le fichier des jetons se référant à des actifs peut être vide dans cet instantané. Vide signifie qu’aucune ligne n’a été publiée, pas que la catégorie n’existe pas.',
          'Der ESMA-Stand listet Emittenten von E-Geld-Token getrennt von Bitcoin-Plattformen. Die Datei der vermögenswertereferenzierten Token kann in diesem Stand leer sein. Leer heisst, es wurden keine Zeilen veröffentlicht, nicht dass die Kategorie nicht existiert.',
        ),
        L(
          'A white paper for these tokens is still not an approval by the authority. ESMA says so on the register page.',
          'Een whitepaper voor deze tokens is nog steeds geen goedkeuring door de autoriteit. ESMA zegt dat op de registerpagina.',
          'Un livre blanc pour ces jetons n’est toujours pas une approbation de l’autorité. L’ESMA le dit sur la page du registre.',
          'Ein Whitepaper für diese Token ist weiterhin keine Genehmigung der Behörde. Die ESMA sagt das auf der Registerseite.',
        ),
      ],
    },
    pro: {
      lede: L(
        'Title IV requires issuers of e-money tokens to issue at par on receipt of funds and to redeem at any time at par by paying funds other than electronic money. The white paper must state the redemption right. Significant tokens attract extra EBA supervision. This module does not restate own-funds percentages.',
        'Titel IV verplicht uitgevers van e-moneytokens om tegen pari uit te geven bij ontvangst van geldmiddelen en om op elk moment tegen pari terug te kopen door geldmiddelen te betalen die geen elektronisch geld zijn. De whitepaper moet het terugkooprecht vermelden. Significante tokens krijgen extra toezicht van de EBA. Deze module herhaalt de percentages eigen vermogen niet.',
        'Le titre IV oblige les émetteurs de jetons de monnaie électronique à émettre au pair à réception des fonds et à rembourser à tout moment au pair en payant des fonds autres que de la monnaie électronique. Le livre blanc doit indiquer le droit au remboursement. Les jetons significatifs attirent une surveillance supplémentaire de l’ABE. Ce module ne répète pas les pourcentages de fonds propres.',
        'Titel IV verpflichtet Emittenten von E-Geld-Token, zum Nennwert bei Eingang von Geldern auszugeben und jederzeit zum Nennwert einzulösen, indem sie Geld zahlen, das kein E-Geld ist. Das Whitepaper muss das Einlösungsrecht nennen. Signifikante Token ziehen zusätzliche Aufsicht der EBA an. Dieses Modul wiederholt die Eigenmittelprozentsätze nicht.',
      ),
      points: [
        L(
          'Asset-referenced tokens are the other bucket: a claim referenced to another value or a basket, with a reserve and an authorisation path that is not the e-money path. Read Title III rather than a blog diagram.',
          'Activagerelateerde tokens zijn de andere emmer: een vordering die verwijst naar een andere waarde of een korf, met een reserve en een vergunningspad dat niet het e-money-pad is. Lees titel III in plaats van een blogdiagram.',
          'Les jetons se référant à un ou des actifs sont l’autre catégorie : une créance référencée à une autre valeur ou à un panier, avec une réserve et un chemin d’agrément qui n’est pas celui de la monnaie électronique. Lisez le titre III plutôt qu’un schéma de blog.',
          'Vermögenswertereferenzierte Token sind der andere Topf: ein Anspruch, der auf einen anderen Wert oder einen Korb verweist, mit einer Reserve und einem Zulassungsweg, der nicht der E-Geld-Weg ist. Lies Titel III statt eines Blogdiagramms.',
        ),
        L(
          'Credit institutions have a notification route for some issues. That route is not “no rules”. The white paper still has to be handled.',
          'Kredietinstellingen hebben een kennisgevingsroute voor sommige uitgiften. Die route is niet “geen regels”. De whitepaper moet nog worden afgehandeld.',
          'Les établissements de crédit ont une voie de notification pour certaines émissions. Cette voie n’est pas « pas de règles ». Le livre blanc doit encore être traité.',
          'Kreditinstitute haben einen Notifikationsweg für manche Emissionen. Dieser Weg ist nicht „keine Regeln“. Das Whitepaper muss weiterhin behandelt werden.',
        ),
        L(
          'If the same firm also custodies bitcoin or exchanges it for funds, that is a CASP service on top of the issuer regime.',
          'Als dezelfde onderneming ook bitcoin bewaart of omwisselt tegen geld, is dat een CASP-dienst bovenop het uitgifte-regime.',
          'Si la même entreprise conserve aussi du bitcoin ou l’échange contre des fonds, c’est un service de CASP en plus du régime d’émetteur.',
          'Wenn dasselbe Unternehmen auch Bitcoin verwahrt oder gegen Geld tauscht, ist das ein CASP-Dienst zusätzlich zum Emittentenregime.',
        ),
        L(
          'The register page warns that listed white papers are not reviewed or approved. Quote that warning next to any issuer you show a client.',
          'De registerpagina waarschuwt dat vermelde whitepapers niet worden beoordeeld of goedgekeurd. Zet die waarschuwing naast elke uitgever die je een cliënt toont.',
          'La page du registre avertit que les livres blancs listés ne sont ni examinés ni approuvés. Citez cet avertissement à côté de tout émetteur que vous montrez à un client.',
          'Die Registerseite warnt, dass gelistete Whitepaper weder geprüft noch genehmigt werden. Setze diese Warnung neben jeden Emittenten, den du einem Kunden zeigst.',
        ),
      ],
    },
    flow: [
      {
        title: L('What is the token?', 'Wat is het token?', 'Quel est le jeton ?', 'Was ist der Token?'),
        body: L('EMT, ART, or another crypto-asset. Bitcoin is the third kind, and it is not issued by a company.', 'EMT, ART of een ander cryptoactief. Bitcoin is de derde soort, en het wordt niet door een vennootschap uitgegeven.', 'EMT, ART ou un autre crypto-actif. Le bitcoin est la troisième sorte, et il n’est pas émis par une société.', 'EMT, ART oder ein anderer Kryptowert. Bitcoin ist die dritte Art, und es wird nicht von einer Gesellschaft ausgegeben.'),
      },
      {
        title: L('Reserve and redemption', 'Reserve en terugkoop', 'Réserve et remboursement', 'Reserve und Einlösung'),
        body: L('EMT holders have a par redemption right. ART issuers hold a reserve. Read the title that matches the token.', 'Houders van een EMT hebben een terugkooprecht tegen pari. Uitgevers van een ART houden een reserve aan. Lees de titel die bij het token past.', 'Les détenteurs d’EMT ont un droit au remboursement au pair. Les émetteurs d’ART détiennent une réserve. Lisez le titre qui correspond au jeton.', 'EMT-Inhaber haben ein Einlösungsrecht zum Nennwert. ART-Emittenten halten eine Reserve. Lies den Titel, der zum Token passt.'),
      },
      {
        title: L('The white paper', 'De whitepaper', 'Le livre blanc', 'Das Whitepaper'),
        body: L('It is notified and published. It is not approved by the authority.', 'Ze wordt genotificeerd en gepubliceerd. Ze wordt niet goedgekeurd door de autoriteit.', 'Il est notifié et publié. Il n’est pas approuvé par l’autorité.', 'Es wird notifiziert und veröffentlicht. Es wird von der Behörde nicht genehmigt.'),
      },
      {
        title: L('The bitcoin ramp', 'De bitcoin-oprit', 'La rampe vers le bitcoin', 'Die Bitcoin-Rampe'),
        body: L('If the chip is only how you enter or leave bitcoin, the CASP licence of the platform is the other half of the question.', 'Als de fiche alleen is hoe je bitcoin in- of uitstapt, is de CASP-vergunning van het platform de andere helft van de vraag.', 'Si le jeton n’est que la façon d’entrer ou de sortir du bitcoin, l’agrément CASP de la plateforme est l’autre moitié de la question.', 'Wenn der Chip nur der Weg in Bitcoin hinein oder heraus ist, ist die CASP-Zulassung der Plattform die andere Hälfte der Frage.'),
      },
    ],
    means: {
      simple: L(
        'You can hold bitcoin without ever holding a stablecoin. If a platform forces the chip, read who issues it and whether you can redeem it at par. That issuer is not “bitcoin”.',
        'Je kunt bitcoin aanhouden zonder ooit een stablecoin aan te houden. Dwingt een platform de fiche af, lees dan wie ze uitgeeft en of je ze tegen pari kunt terugkrijgen. Die uitgever is niet “bitcoin”.',
        'Vous pouvez détenir du bitcoin sans jamais détenir de stablecoin. Si une plateforme impose le jeton, lisez qui l’émet et si vous pouvez le rembourser au pair. Cet émetteur n’est pas « le bitcoin ».',
        'Du kannst Bitcoin halten, ohne je einen Stablecoin zu halten. Zwingt eine Plattform den Chip auf, lies, wer ihn ausgibt und ob du ihn zum Nennwert einlösen kannst. Dieser Emittent ist nicht „Bitcoin“.',
      ),
      pro: L(
        'Separate the issuer file (Title III or IV, since 30 June 2024) from the CASP file (Title V, since 30 December 2024). Show the client the ESMA warning that the white paper is not approved. Do not quote reserve ratios you have not read in the white paper itself.',
        'Scheid het uitgeversdossier (titel III of IV, sinds 30 juni 2024) van het CASP-dossier (titel V, sinds 30 december 2024). Toon de cliënt de waarschuwing van ESMA dat de whitepaper niet is goedgekeurd. Citeer geen reserveverhoudingen die je niet in de whitepaper zelf hebt gelezen.',
        'Séparez le dossier d’émetteur (titre III ou IV, depuis le 30 juin 2024) du dossier CASP (titre V, depuis le 30 décembre 2024). Montrez au client l’avertissement de l’ESMA : le livre blanc n’est pas approuvé. Ne citez pas de ratios de réserve que vous n’avez pas lus dans le livre blanc lui-même.',
        'Trenne die Emittentenakte (Titel III oder IV, seit dem 30. Juni 2024) von der CASP-Akte (Titel V, seit dem 30. Dezember 2024). Zeig dem Kunden die Warnung der ESMA, dass das Whitepaper nicht genehmigt ist. Zitiere keine Reserverelationen, die du nicht im Whitepaper selbst gelesen hast.',
      ),
    },
    sources: [SRC.mica, SRC.micaSummary, SRC.esmaMica, SRC.eba],
  },
  {
    slug: 'switzerland',
    title: L('Switzerland', 'Zwitserland', 'Suisse', 'Schweiz'),
    eyebrow: L('Outside MiCA', 'Buiten MiCA', 'Hors MiCA', 'Ausserhalb von MiCA'),
    analogy: L(
      'Switzerland wrote its own house rules. The DLT Act has been fully in force since 1 August 2021. MiCA does not govern Swiss soil. If a Swiss firm serves customers in the EU, MiCA can still apply to that activity.',
      'Zwitserland schreef zijn eigen huisregels. De DLT-wet is sinds 1 augustus 2021 volledig van kracht. MiCA bestuurt de Zwitserse bodem niet. Bedient een Zwitserse onderneming cliënten in de EU, dan kan MiCA nog op die activiteit slaan.',
      'La Suisse a écrit ses propres règles de maison. La loi DLT est pleinement en vigueur depuis le 1er août 2021. MiCA ne régit pas le sol suisse. Si une entreprise suisse sert des clients dans l’UE, MiCA peut encore s’appliquer à cette activité.',
      'Die Schweiz hat ihre eigenen Hausregeln geschrieben. Das DLT-Gesetz ist seit dem 1. August 2021 vollständig in Kraft. MiCA regiert den Schweizer Boden nicht. Bedient ein Schweizer Unternehmen Kunden in der EU, kann MiCA diese Tätigkeit trotzdem erfassen.',
    ),
    simple: {
      lede: L(
        'FINMA supervises the Swiss market and licences DLT trading facilities. That licence does not travel into the EU as a MiCA passport.',
        'FINMA houdt toezicht op de Zwitserse markt en vergunt DLT-handelssystemen. Die vergunning reist niet de EU in als een MiCA-paspoort.',
        'La FINMA supervise le marché suisse et agrée les systèmes de négociation DLT. Cet agrément ne voyage pas dans l’UE comme un passeport MiCA.',
        'Die FINMA beaufsichtigt den Schweizer Markt und bewilligt DLT-Handelssysteme. Diese Bewilligung reist nicht als MiCA-Pass in die EU.',
      ),
      points: [
        L('Private purchases and sales of payment tokens such as bitcoin are, in principle, tax-free capital gains for a natural person. The canton still taxes the wealth.', 'Privé aankopen en verkopen van betalingstokens zoals bitcoin zijn voor een natuurlijke persoon in beginsel belastingvrije kapitaalwinsten. Het kanton belast het vermogen nog wel.', 'Les achats et ventes privés de jetons de paiement comme le bitcoin sont, en principe, des gains en capital exonérés pour une personne physique. Le canton impose encore la fortune.', 'Private Käufe und Verkäufe von Zahlungstoken wie Bitcoin sind für eine natürliche Person grundsätzlich steuerfreie Kapitalgewinne. Der Kanton besteuert das Vermögen trotzdem.'),
        L('If the trading looks commercial, the exemption stops. The ESTV paper says to look at nature, volume and financing.', 'Ziet de handel er commercieel uit, dan stopt de vrijstelling. Het ESTV-document zegt te kijken naar aard, omvang en financiering.', 'Si l’activité paraît commerciale, l’exonération s’arrête. Le document de l’AFC dit de regarder la nature, le volume et le financement.', 'Wirkt der Handel gewerblich, endet die Befreiung. Das ESTV-Dokument sagt, auf Art, Umfang und Finanzierung zu schauen.'),
        L('DAC8 does not apply as EU law. A Swiss CARF date is not confirmed here.', 'DAC8 geldt niet als EU-recht. Een Zwitserse CARF-datum is hier niet bevestigd.', 'DAC8 ne s’applique pas en tant que droit de l’UE. Une date suisse pour le CARF n’est pas confirmée ici.', 'DAC8 gilt nicht als EU-Recht. Ein Schweizer CARF-Datum ist hier nicht bestätigt.'),
        L('Moving your residence is a life decision. It is not a MiCA strategy.', 'Je verblijfplaats verplaatsen is een levensbeslissing. Het is geen MiCA-strategie.', 'Déplacer votre résidence est une décision de vie. Ce n’est pas une stratégie MiCA.', 'Deinen Wohnsitz zu verlegen ist eine Lebensentscheidung. Es ist keine MiCA-Strategie.'),
      ],
    },
    pro: {
      lede: L(
        'The Federal Council put the DLT blanket act fully into force on 1 August 2021. Parts of the Code of Obligations, on ledger-based securities, had already applied from 1 February 2021. FINMA licences a DLT trading facility under the Financial Market Infrastructure Act when the facility trades DLT securities multilaterally and also admits retail, custodies, or clears.',
        'De Bondsraad stelde de DLT-raamwet volledig in werking op 1 augustus 2021. Delen van het verbintenissenrecht, over effecten op een register, golden al vanaf 1 februari 2021. FINMA vergunt een DLT-handelssysteem onder de wet op de financiëlemarktinfrastructuur wanneer het systeem multilateraal in DLT-effecten handelt en ook particulieren toelaat, bewaart of afwikkelt.',
        'Le Conseil fédéral a mis pleinement en vigueur la loi-cadre DLT le 1er août 2021. Des parties du code des obligations, sur les droits-valeurs inscrits, s’appliquaient déjà depuis le 1er février 2021. La FINMA agrée un système de négociation DLT au titre de la loi sur l’infrastructure des marchés financiers lorsque le système négocie multilatéralement des droits-valeurs DLT et admet aussi le détail, conserve ou compense.',
        'Der Bundesrat hat das DLT-Mantelgesetz am 1. August 2021 vollständig in Kraft gesetzt. Teile des Obligationenrechts über Registerwertrechte galten schon seit dem 1. Februar 2021. Die FINMA bewilligt ein DLT-Handelssystem nach dem Finanzmarktinfrastrukturgesetz, wenn das System DLT-Effekten multilateral handelt und auch Privatkunden zulässt, verwahrt oder abwickelt.',
      ),
      points: [
        L('There is no passport in either direction. An EU CASP is not automatically allowed to serve Swiss clients, and a FINMA firm is not automatically allowed to serve EU clients.', 'Er is geen paspoort in beide richtingen. Een EU-CASP mag niet automatisch Zwitserse cliënten bedienen, en een FINMA-onderneming mag niet automatisch EU-cliënten bedienen.', 'Il n’y a pas de passeport dans les deux sens. Un CASP de l’UE n’est pas automatiquement autorisé à servir des clients suisses, et une entreprise FINMA n’est pas automatiquement autorisée à servir des clients de l’UE.', 'Es gibt keinen Pass in beide Richtungen. Ein EU-CASP darf nicht automatisch Schweizer Kunden bedienen, und ein FINMA-Unternehmen darf nicht automatisch EU-Kunden bedienen.'),
        L('ESMA’s April 2026 statement says third-country firms, outside narrow reverse solicitation, may not provide MiCA services to EU investors or solicit them.', 'De verklaring van ESMA van april 2026 zegt dat ondernemingen uit derde landen, buiten enge reverse solicitation, geen MiCA-diensten aan EU-beleggers mogen verlenen of hen mogen werven.', 'La déclaration de l’ESMA d’avril 2026 indique que les entreprises de pays tiers, hors sollicitation inversée étroite, ne peuvent pas fournir de services MiCA à des investisseurs de l’UE ni les solliciter.', 'Die ESMA-Erklärung vom April 2026 sagt, Drittlandsunternehmen dürfen ausserhalb enger umgekehrter Aufforderung keine MiCA-Dienste an EU-Anleger erbringen oder sie anwerben.'),
        L('Wealth tax is cantonal. The federal paper does not give you a canton-by-canton rate.', 'De vermogensbelasting is kantonaal. Het federale document geeft je geen tarief per kanton.', 'L’impôt sur la fortune est cantonal. Le document fédéral ne vous donne pas un taux canton par canton.', 'Die Vermögenssteuer ist kantonal. Das Bundesdokument gibt dir keinen Satz Kanton für Kanton.'),
        L('Insolvency segregation of crypto-based assets was an explicit aim of the 2021 package. It is not a substitute for holding your own keys.', 'Afscheiding van cryptogebaseerde activa bij faillissement was een uitdrukkelijk doel van het pakket van 2021. Het vervangt het zelf bewaren van je sleutels niet.', 'La ségrégation des actifs cryptos en faillite était un but explicite du paquet de 2021. Elle ne remplace pas la détention de vos propres clés.', 'Die Aussonderung kryptobasierter Vermögenswerte in der Insolvenz war ein ausdrückliches Ziel des Pakets von 2021. Sie ersetzt nicht, die eigenen Schlüssel zu halten.'),
      ],
    },
    flow: [
      { title: L('Stay in the EU', 'Blijf in de EU', 'Rester dans l’UE', 'In der EU bleiben'), body: L('Your platform needs a MiCA authorisation. DAC8 reporting starts with 2026 activity.', 'Je platform heeft een MiCA-vergunning nodig. DAC8-rapportering begint bij activiteit in 2026.', 'Votre plateforme a besoin d’un agrément MiCA. La déclaration DAC8 commence avec l’activité de 2026.', 'Deine Plattform braucht eine MiCA-Zulassung. Die DAC8-Meldung beginnt mit der Tätigkeit 2026.') },
      { title: L('Use a Swiss firm from the EU', 'Gebruik een Zwitserse onderneming vanuit de EU', 'Utiliser une entreprise suisse depuis l’UE', 'Ein Schweizer Unternehmen aus der EU nutzen'), body: L('The Swiss licence does not replace MiCA for the activity aimed at you.', 'De Zwitserse vergunning vervangt MiCA niet voor de activiteit die op jou is gericht.', 'L’agrément suisse ne remplace pas MiCA pour l’activité qui vous vise.', 'Die Schweizer Bewilligung ersetzt MiCA nicht für die Tätigkeit, die auf dich zielt.') },
      { title: L('Move your residence', 'Verplaats je verblijf', 'Déplacer votre résidence', 'Wohnsitz verlegen'), body: L('Tax residence is a facts test. Belgium’s exit tax on financial assets, which include cryptocurrencies, can apply when you leave. Read the FPS Finance page.', 'Fiscale woonplaats is een feitentest. De Belgische exitheffing op financiële activa, waaronder cryptomunten, kan gelden wanneer je vertrekt. Lees de pagina van de FOD Financiën.', 'La résidence fiscale est un test de faits. L’impôt de sortie belge sur les actifs financiers, qui incluent les cryptomonnaies, peut s’appliquer lorsque vous partez. Lisez la page du SPF Finances.', 'Der steuerliche Wohnsitz ist eine Faktenprüfung. Die belgische Wegzugssteuer auf Finanzvermögen, einschliesslich Kryptowährungen, kann gelten, wenn du gehst. Lies die Seite des FÖD Finanzen.') },
      { title: L('Hold the keys', 'Houd de sleutels', 'Gardez les clés', 'Halte die Schlüssel'), body: L('Self-custody does not grant you Swiss tax treatment and does not remove an EU platform’s report.', 'Zelf bewaren geeft je geen Zwitserse fiscale behandeling en haalt de melding van een EU-platform niet weg.', 'L’auto-conservation ne vous donne pas le traitement fiscal suisse et n’enlève pas la déclaration d’une plateforme de l’UE.', 'Selbstverwahrung gibt dir nicht die Schweizer Steuerbehandlung und nimmt die Meldung einer EU-Plattform nicht weg.') },
    ],
    means: {
      simple: L('Switzerland can be a serious place to hold bitcoin. It is not a side door into the EU market.', 'Zwitserland kan een serieuze plek zijn om bitcoin aan te houden. Het is geen zijdeur naar de EU-markt.', 'La Suisse peut être un endroit sérieux pour détenir du bitcoin. Ce n’est pas une porte dérobée vers le marché de l’UE.', 'Die Schweiz kann ein ernsthafter Ort sein, Bitcoin zu halten. Sie ist keine Seitentür in den EU-Markt.'),
      pro: L('Cite SIF for the 1 August 2021 in-force date, FINMA for the DLT-trading-facility licence, and ESTV for payment-token tax. Do not cite a CARF commencement date you have not verified.', 'Citeer SIF voor de inwerkingtreding op 1 augustus 2021, FINMA voor de vergunning van een DLT-handelssysteem en de ESTV voor de belasting van betalingstokens. Citeer geen CARF-startdatum die je niet hebt geverifieerd.', 'Citez le SFI pour l’entrée en vigueur du 1er août 2021, la FINMA pour l’agrément de système de négociation DLT et l’AFC pour l’impôt des jetons de paiement. Ne citez pas une date de début du CARF que vous n’avez pas vérifiée.', 'Zitiere das SIF für das Inkrafttreten am 1. August 2021, die FINMA für die Bewilligung eines DLT-Handelssystems und die ESTV für die Steuer auf Zahlungstoken. Zitiere kein CARF-Startdatum, das du nicht geprüft hast.'),
    },
    sources: [SRC.sifDlt, SRC.finmaDlt, SRC.estv, SRC.esmaEnd, SRC.fod],
  },
  {
    slug: 'monaco',
    title: L('Monaco', 'Monaco', 'Monaco', 'Monaco'),
    eyebrow: L('Narrower, not lighter', 'Enger, niet lichter', 'Plus étroit, pas plus léger', 'Enger, nicht lockerer'),
    analogy: L(
      'Monaco is not a lighter copy of MiCA. The law in force already demands an authorisation. The bill on the table would forbid most of what a bitcoin exchange does.',
      'Monaco is geen lichtere kopie van MiCA. De geldende wet eist al een vergunning. Het ontwerp op tafel zou het meeste verbieden van wat een bitcoinbeurs doet.',
      'Monaco n’est pas une copie allégée de MiCA. La loi en vigueur exige déjà un agrément. Le projet sur la table interdirait l’essentiel de ce que fait une plateforme de bitcoin.',
      'Monaco ist keine leichtere Kopie von MiCA. Das geltende Gesetz verlangt bereits eine Bewilligung. Der Entwurf auf dem Tisch würde das meiste verbieten, was eine Bitcoin-Börse tut.',
    ),
    simple: {
      lede: L(
        'Law No. 1.528 of 7 July 2022 regulates digital-asset and crypto-asset services in the Principality. Bill No. 1.131, deposited on 6 August 2026, would replace it with a shorter list of allowed services. The bill is not law.',
        'Wet nr. 1.528 van 7 juli 2022 regelt diensten op digitale activa en cryptoactiva in het vorstendom. Wetsontwerp nr. 1.131, ingediend op 6 augustus 2026, zou die wet vervangen door een kortere lijst van toegelaten diensten. Het ontwerp is geen wet.',
        'La loi n° 1.528 du 7 juillet 2022 régit les services sur actifs numériques et crypto-actifs dans la Principauté. Le projet de loi n° 1.131, déposé le 6 août 2026, la remplacerait par une liste plus courte de services autorisés. Le projet n’est pas une loi.',
        'Gesetz Nr. 1.528 vom 7. Juli 2022 regelt Dienste an digitalen Vermögenswerten und Kryptowerten in der Principauté. Gesetzentwurf Nr. 1.131, hinterlegt am 6. August 2026, würde es durch eine kürzere Liste erlaubter Dienste ersetzen. Der Entwurf ist kein Gesetz.',
      ),
      points: [
        L('The bill would allow only order reception and transmission, portfolio management and advice.', 'Het ontwerp zou alleen ontvangst en doorgifte van orders, portefeuillebeheer en advies toelaten.', 'Le projet n’autoriserait que la réception et la transmission d’ordres, la gestion de portefeuille et le conseil.', 'Der Entwurf würde nur die Annahme und Übermittlung von Aufträgen, die Portfolioverwaltung und die Beratung erlauben.'),
        L('It would prohibit custody, a trading platform, exchange for funds, exchange for other crypto-assets, execution, placing and transfer services.', 'Het zou bewaring, een handelsplatform, omwisseling tegen geld, omwisseling tegen andere cryptoactiva, uitvoering, plaatsing en overdrachtdiensten verbieden.', 'Il interdirait la conservation, une plateforme de négociation, l’échange contre des fonds, l’échange contre d’autres crypto-actifs, l’exécution, le placement et les services de transfert.', 'Er würde Verwahrung, eine Handelsplattform, Tausch gegen Geld, Tausch gegen andere Kryptowerte, Ausführung, Platzierung und Transferdienste verbieten.'),
        L('The government said the bill is deliberately not a local MiCA and is not meant to create a crypto-asset market in Monaco.', 'De regering zei dat het ontwerp bewust geen lokale MiCA is en niet bedoeld is om een cryptoactivamarkt in Monaco te creëren.', 'Le gouvernement a dit que le projet n’est volontairement pas un MiCA local et ne vise pas à créer un marché de crypto-actifs à Monaco.', 'Die Regierung sagte, der Entwurf sei bewusst kein lokales MiCA und solle keinen Kryptowerte-Markt in Monaco schaffen.'),
        L('This snapshot does not confirm the tax on a private person’s bitcoin gains in Monaco.', 'Deze momentopname bevestigt de belasting op de bitcoinwinst van een particulier in Monaco niet.', 'Cet instantané ne confirme pas l’impôt sur le gain en bitcoin d’une personne privée à Monaco.', 'Dieser Stand bestätigt die Steuer auf den Bitcoin-Gewinn einer Privatperson in Monaco nicht.'),
      ],
    },
    pro: {
      lede: L(
        'Until a new law is promulgated, cite Law 1.528, not the bill. Under that law, habitual professional services need a prior authorisation from the Minister of State after a consultative opinion, except a slice of services on financial tokens which go to the CCAF under Law 1.338. The authorised list is published on a government website.',
        'Tot een nieuwe wet is afgekondigd, citeer je wet 1.528, niet het ontwerp. Onder die wet hebben beroepsmatige diensten een voorafgaande vergunning van de minister van Staat nodig na een advies, behalve een deel van de diensten op financiële tokens die naar de CCAF gaan onder wet 1.338. De vergunde lijst wordt gepubliceerd op een website van de regering.',
        'Tant qu’une nouvelle loi n’est pas promulguée, citez la loi 1.528, pas le projet. Sous cette loi, les services habituels et professionnels exigent un agrément préalable du ministre d’État après avis consultatif, sauf une partie des services sur jetons financiers qui relèvent de la CCAF au titre de la loi 1.338. La liste des agréés est publiée sur un site du gouvernement.',
        'Bis ein neues Gesetz verkündet ist, zitierst du Gesetz 1.528, nicht den Entwurf. Nach diesem Gesetz brauchen gewerbsmässige Dienste eine vorherige Bewilligung des Staatsministers nach einer Stellungnahme, ausser ein Teil der Dienste an Finanz-Token, die nach Gesetz 1.338 an die CCAF gehen. Die Liste der Bewilligten wird auf einer Regierungswebsite veröffentlicht.',
      ),
      points: [
        L('Bill 1.131 was deposited with the National Council on 6 August 2026. Legimonaco recorded the deposit notice on 15 September 2026. Deposit is not enactment.', 'Wetsontwerp 1.131 werd op 6 augustus 2026 bij de Nationale Raad ingediend. Legimonaco noteerde het bericht van indiening op 15 september 2026. Indiening is geen afkondiging.', 'Le projet de loi 1.131 a été déposé au Conseil national le 6 août 2026. Legimonaco a publié l’avis de dépôt le 15 septembre 2026. Le dépôt n’est pas la promulgation.', 'Gesetzentwurf 1.131 wurde am 6. August 2026 beim Nationalrat hinterlegt. Legimonaco veröffentlichte die Hinterlegungsmitteilung am 15. September 2026. Hinterlegung ist nicht Verkündung.'),
        L('The bill names the CCAF as the authorising body, with opinions from the AMSF and the Monégasque Digital Security Agency.', 'Het ontwerp noemt de CCAF als vergunningsinstantie, met adviezen van de AMSF en het Monegaskische agentschap voor digitale veiligheid.', 'Le projet désigne la CCAF comme autorité d’agrément, avec avis de l’AMSF et de l’Agence monégasque de sécurité numérique.', 'Der Entwurf nennt die CCAF als Bewilligungsbehörde, mit Stellungnahmen der AMSF und der Monegassischen Agentur für digitale Sicherheit.'),
        L('Unique and non-fungible crypto-assets, and crypto-assets that are financial instruments, deposits or otherwise already regulated, are outside the bill’s scope. That does not pull bitcoin into the allowed-service list.', 'Unieke en niet-fungibele cryptoactiva, en cryptoactiva die financiële instrumenten, deposito’s of anders al geregeld zijn, vallen buiten het toepassingsgebied van het ontwerp. Dat haalt bitcoin niet in de lijst van toegelaten diensten.', 'Les crypto-actifs uniques et non fongibles, et ceux qui sont des instruments financiers, des dépôts ou déjà autrement réglementés, sont hors du champ du projet. Cela ne fait pas entrer le bitcoin dans la liste des services autorisés.', 'Einzigartige und nicht fungible Kryptowerte sowie Kryptowerte, die Finanzinstrumente, Einlagen oder sonst schon reguliert sind, liegen ausserhalb des Entwurfs. Das zieht Bitcoin nicht in die Liste der erlaubten Dienste.'),
        L('An EU resident using a Monégasque firm can still be a MiCA question on the firm’s side. Reverse solicitation is narrow.', 'Een EU-ingezetene die een Monegaskische onderneming gebruikt, kan aan de kant van de onderneming nog een MiCA-vraag zijn. Reverse solicitation is eng.', 'Un résident de l’UE qui utilise une entreprise monégasque peut encore être une question MiCA du côté de l’entreprise. La sollicitation inversée est étroite.', 'Ein EU-Ansässiger, der ein monegassisches Unternehmen nutzt, kann auf der Seite des Unternehmens weiterhin eine MiCA-Frage sein. Die umgekehrte Aufforderung ist eng.'),
      ],
    },
    flow: [
      { title: L('Law in force', 'Geldende wet', 'Loi en vigueur', 'Geltendes Gesetz'), body: L('Law 1.528: authorisation before you provide the services.', 'Wet 1.528: vergunning voor je de diensten verleent.', 'Loi 1.528 : agrément avant de fournir les services.', 'Gesetz 1.528: Bewilligung, bevor du die Dienste erbringst.') },
      { title: L('Bill on the table', 'Ontwerp op tafel', 'Projet sur la table', 'Entwurf auf dem Tisch'), body: L('Bill 1.131 would ban custody and exchange. Do not comply with a text that is not law, and do not ignore it in a plan.', 'Ontwerp 1.131 zou bewaring en omwisseling verbieden. Houd je niet aan een tekst die geen wet is, en negeer hem niet in een plan.', 'Le projet 1.131 interdirait la conservation et l’échange. Ne vous conformez pas à un texte qui n’est pas une loi, et ne l’ignorez pas dans un plan.', 'Entwurf 1.131 würde Verwahrung und Tausch verbieten. Richte dich nicht nach einem Text, der kein Gesetz ist, und ignoriere ihn in einem Plan nicht.') },
      { title: L('Check Legimonaco', 'Kijk op Legimonaco', 'Consultez Legimonaco', 'Prüfe Legimonaco'), body: L('The official journal and the bill page are the status, not a newsletter.', 'Het officiële blad en de ontwerppagina zijn de status, niet een nieuwsbrief.', 'Le journal officiel et la page du projet font foi, pas une lettre d’information.', 'Das Amtsblatt und die Entwurfsseite sind der Stand, nicht ein Newsletter.') },
      { title: L('If you live in the EU', 'Als je in de EU woont', 'Si vous vivez dans l’UE', 'Wenn du in der EU wohnst'), body: L('MiCA can still describe the service aimed at you.', 'MiCA kan de dienst die op jou is gericht nog beschrijven.', 'MiCA peut encore décrire le service qui vous vise.', 'MiCA kann den Dienst, der auf dich zielt, weiterhin beschreiben.') },
    ],
    means: {
      simple: L('Do not move bitcoin to Monaco for a lighter rulebook. The public bill goes the other way.', 'Verhuis bitcoin niet naar Monaco voor een lichter regelboek. Het openbare ontwerp gaat de andere kant op.', 'Ne déplacez pas de bitcoin à Monaco pour un règlement plus léger. Le projet public va dans l’autre sens.', 'Verlege Bitcoin nicht nach Monaco wegen eines leichteren Regelwerks. Der öffentliche Entwurf geht in die andere Richtung.'),
      pro: L('In a memo, put Law 1.528 in the “in force” column and bill 1.131 in the “deposited, not enacted” column. Quote the prohibited list from Article 4 of the bill only as a proposal. Re-check Legimonaco before you send the memo.', 'Zet in een nota wet 1.528 in de kolom “van kracht” en ontwerp 1.131 in de kolom “ingediend, niet afgekondigd”. Citeer de verbodslijst uit artikel 4 van het ontwerp alleen als voorstel. Kijk opnieuw op Legimonaco voor je de nota verstuurt.', 'Dans une note, placez la loi 1.528 dans la colonne « en vigueur » et le projet 1.131 dans la colonne « déposé, non promulgué ». Ne citez la liste d’interdictions de l’article 4 du projet que comme une proposition. Revérifiez Legimonaco avant d’envoyer la note.', 'Setze in einer Notiz Gesetz 1.528 in die Spalte „in Kraft“ und Entwurf 1.131 in die Spalte „hinterlegt, nicht verkündet“. Zitiere die Verbotsliste aus Artikel 4 des Entwurfs nur als Vorschlag. Prüfe Legimonaco erneut, bevor du die Notiz sendest.'),
    },
    sources: [SRC.monacoLaw, SRC.monacoBill, SRC.monacoGov, SRC.amsf, SRC.esmaEnd],
  },
  {
    slug: 'exchange',
    title: L('Choosing a platform', 'Een platform kiezen', 'Choisir une plateforme', 'Eine Plattform wählen'),
    eyebrow: L('For buying bitcoin', 'Om bitcoin te kopen', 'Pour acheter du bitcoin', 'Um Bitcoin zu kaufen'),
    analogy: L(
      'Picking a place to buy bitcoin is closer to picking a bank than picking a shop. The licence is public. The fit for you is not.',
      'Een plek kiezen om bitcoin te kopen lijkt meer op een bank kiezen dan op een winkel. De vergunning is openbaar. Of ze bij je past, is dat niet.',
      'Choisir où acheter du bitcoin ressemble plus à choisir une banque qu’une boutique. L’agrément est public. L’adéquation pour vous ne l’est pas.',
      'Einen Ort zu wählen, um Bitcoin zu kaufen, ähnelt eher der Wahl einer Bank als der eines Ladens. Die Zulassung ist öffentlich. Ob sie zu dir passt, ist es nicht.',
    ),
    simple: {
      lede: L(
        'Search the ESMA snapshot for the commercial name. Read the home country, the services, and whether the authorisation has an end date. Then read that country’s card.',
        'Zoek in de ESMA-momentopname op de handelsnaam. Lees het thuisland, de diensten en of de vergunning een einddatum heeft. Lees daarna de kaart van dat land.',
        'Cherchez le nom commercial dans l’instantané de l’ESMA. Lisez le pays d’origine, les services et si l’agrément a une date de fin. Lisez ensuite la fiche de ce pays.',
        'Suche im ESMA-Stand nach dem Handelsnamen. Lies das Herkunftsland, die Dienste und ob die Zulassung ein Enddatum hat. Lies danach die Karte dieses Landes.',
      ),
      points: [
        L('For buying bitcoin you usually care about exchange for funds, and about custody if the firm holds the coins.', 'Om bitcoin te kopen, gaat het meestal om omwisseling tegen geld, en om bewaring als de onderneming de munten aanhoudt.', 'Pour acheter du bitcoin, vous regardez en général l’échange contre des fonds, et la conservation si l’entreprise détient les pièces.', 'Um Bitcoin zu kaufen, geht es meist um den Tausch gegen Geld und um Verwahrung, wenn das Unternehmen die Münzen hält.'),
        L('A passport list shows where the firm notified its services. It is not a review of fees or of solvency.', 'Een paspoortlijst toont waar de onderneming haar diensten heeft genotificeerd. Het is geen beoordeling van kosten of van solvabiliteit.', 'Une liste de passeport montre où l’entreprise a notifié ses services. Ce n’est pas un examen des frais ni de la solvabilité.', 'Eine Passliste zeigt, wo das Unternehmen seine Dienste notifiziert hat. Sie ist keine Prüfung der Gebühren oder der Solvenz.'),
        L('A hit on the non-compliant list is a warning from a national authority. Read the reason and the date.', 'Een treffer op de lijst van niet-conforme entiteiten is een waarschuwing van een nationale autoriteit. Lees de reden en de datum.', 'Un résultat sur la liste des entités non conformes est un avertissement d’une autorité nationale. Lisez le motif et la date.', 'Ein Treffer auf der Liste der nicht konformen Unternehmen ist eine Warnung einer nationalen Behörde. Lies den Grund und das Datum.'),
        L('No hit is not a clean bill of health. ESMA says the files are republished about weekly and can lag the national register.', 'Geen treffer is geen schone lei. ESMA zegt dat de bestanden ongeveer wekelijks opnieuw worden gepubliceerd en achter kunnen lopen op het nationale register.', 'Aucun résultat n’est pas un certificat de bonne santé. L’ESMA dit que les fichiers sont republiés environ chaque semaine et peuvent retarder sur le registre national.', 'Kein Treffer ist kein Gesundheitszeugnis. Die ESMA sagt, die Dateien würden etwa wöchentlich neu veröffentlicht und könnten dem nationalen Register nachlaufen.'),
      ],
    },
    pro: {
      lede: L(
        'The interim register under Articles 109 and 110 is five CSV files: white papers other than ART and EMT, ART issuers, EMT issuers, authorised CASPs, and non-compliant entities. National authorities and the EBA feed it. Withdrawal of an authorisation stays in the file with an end date.',
        'Het interimregister onder de artikelen 109 en 110 bestaat uit vijf CSV-bestanden: whitepapers anders dan ART en EMT, ART-uitgevers, EMT-uitgevers, vergunde CASP’s en niet-conforme entiteiten. Nationale autoriteiten en de EBA voeden het. Intrekking van een vergunning blijft in het bestand met een einddatum.',
        'Le registre intérimaire au titre des articles 109 et 110 compte cinq fichiers CSV : livres blancs autres que ART et EMT, émetteurs d’ART, émetteurs d’EMT, CASP agréés et entités non conformes. Les autorités nationales et l’ABE l’alimentent. Le retrait d’un agrément reste dans le fichier avec une date de fin.',
        'Das Interimsregister nach den Artikeln 109 und 110 besteht aus fünf CSV-Dateien: Whitepaper ausser ART und EMT, ART-Emittenten, EMT-Emittenten, zugelassene CASP und nicht konforme Unternehmen. Nationale Behörden und die EBA speisen es. Der Entzug einer Zulassung bleibt in der Datei mit einem Enddatum.',
      ),
      points: [
        L('Match the service letters to the client’s actual path: fiat to bitcoin (c), custody (a), transfer out (j). A firm authorised only for advice does not cover a purchase.', 'Koppel de dienstletters aan het echte pad van de cliënt: fiat naar bitcoin (c), bewaring (a), overdracht naar buiten (j). Een onderneming die alleen voor advies is vergund, dekt een aankoop niet.', 'Reliez les lettres de services au parcours réel du client : monnaie fiduciaire vers bitcoin (c), conservation (a), transfert sortant (j). Une entreprise agréée seulement pour le conseil ne couvre pas un achat.', 'Ordne die Dienstbuchstaben dem tatsächlichen Weg des Kunden zu: Fiat zu Bitcoin (c), Verwahrung (a), Transfer nach aussen (j). Ein nur für Beratung zugelassenes Unternehmen deckt einen Kauf nicht.'),
        L('Home Member State is where the authorisation lives. Host countries on the passport list are notifications, not second licences.', 'De lidstaat van herkomst is waar de vergunning woont. Gastlanden op de paspoortlijst zijn kennisgevingen, geen tweede vergunningen.', 'L’État membre d’origine est là où vit l’agrément. Les pays d’accueil sur la liste de passeport sont des notifications, pas de seconds agréments.', 'Der Herkunftsmitgliedstaat ist der Ort der Zulassung. Aufnahmeländer auf der Passliste sind Notifikationen, keine zweiten Zulassungen.'),
        L('White-paper rows are a different file. ESMA states they are not approved. Do not tell a client a listed white paper was “cleared”.', 'Whitepaper-rijen zijn een ander bestand. ESMA zegt dat ze niet zijn goedgekeurd. Zeg een cliënt niet dat een vermelde whitepaper “is goedgekeurd”.', 'Les lignes de livres blancs sont un autre fichier. L’ESMA indique qu’ils ne sont pas approuvés. Ne dites pas à un client qu’un livre blanc listé a été « validé ».', 'Whitepaper-Zeilen sind eine andere Datei. Die ESMA sagt, sie seien nicht genehmigt. Sag einem Kunden nicht, ein gelistetes Whitepaper sei „freigegeben“.'),
        L('Complaints still go to the home authority’s procedure under Article 108. The register does not replace that path.', 'Klachten gaan nog naar de procedure van de autoriteit van herkomst onder artikel 108. Het register vervangt dat pad niet.', 'Les réclamations vont encore à la procédure de l’autorité d’origine au titre de l’article 108. Le registre ne remplace pas ce chemin.', 'Beschwerden gehen weiterhin an das Verfahren der Herkunftsbehörde nach Artikel 108. Das Register ersetzt diesen Weg nicht.'),
      ],
    },
    flow: [
      { title: L('Name', 'Naam', 'Nom', 'Name'), body: L('Type the commercial name, the legal name or the LEI.', 'Typ de handelsnaam, de juridische naam of de LEI.', 'Saisissez le nom commercial, la raison sociale ou le LEI.', 'Tippe den Handelsnamen, den rechtlichen Namen oder die LEI.') },
      { title: L('Services', 'Diensten', 'Services', 'Dienste'), body: L('Confirm custody or exchange-for-funds if that is what you need for bitcoin.', 'Bevestig bewaring of omwisseling tegen geld als je dat nodig hebt voor bitcoin.', 'Confirmez la conservation ou l’échange contre des fonds si c’est ce qu’il vous faut pour le bitcoin.', 'Bestätige Verwahrung oder Tausch gegen Geld, wenn du das für Bitcoin brauchst.') },
      { title: L('Home state', 'Thuisland', 'Pays d’origine', 'Herkunftsstaat'), body: L('Open the country card. Tax and the old grandfathering length still differ.', 'Open de landkaart. Belasting en de oude overgangsduur verschillen nog.', 'Ouvrez la fiche du pays. L’impôt et l’ancienne durée transitoire diffèrent encore.', 'Öffne die Länderkarte. Steuer und die alte Übergangsdauer unterscheiden sich noch.') },
      { title: L('Or your own keys', 'Of je eigen sleutels', 'Ou vos propres clés', 'Oder deine eigenen Schlüssel'), body: L('Self-custody removes the firm after the withdrawal. The withdrawal can still be reported and traced.', 'Zelf bewaren haalt de onderneming weg na de opname. De opname kan nog worden gemeld en gevolgd.', 'L’auto-conservation retire l’entreprise après le retrait. Le retrait peut encore être déclaré et tracé.', 'Selbstverwahrung nimmt das Unternehmen nach der Auszahlung heraus. Die Auszahlung kann noch gemeldet und verfolgt werden.') },
    ],
    means: {
      simple: L('A licensed platform can still fail, charge you, or report you. An unlisted platform can still be licensed next week. Use the snapshot date out loud.', 'Een vergund platform kan nog falen, je kosten aanrekenen of je melden. Een niet-vermeld platform kan volgende week nog vergund zijn. Zeg de datum van de momentopname hardop.', 'Une plateforme agréée peut encore échouer, vous facturer ou vous déclarer. Une plateforme absente peut encore être agréée la semaine suivante. Dites la date de l’instantané à voix haute.', 'Eine zugelassene Plattform kann trotzdem scheitern, dich belasten oder dich melden. Eine nicht gelistete Plattform kann nächste Woche trotzdem zugelassen sein. Sprich das Datum des Stands laut aus.'),
      pro: L('Record the snapshot date, the LEI and the service letters in the client note. Add the non-compliant search. State that ESMA’s weekly cadence means the national register can be ahead.', 'Noteer de datum van de momentopname, de LEI en de dienstletters in de cliëntnota. Voeg de zoekactie naar niet-conforme entiteiten toe. Zeg dat het wekelijkse ritme van ESMA betekent dat het nationale register voor kan lopen.', 'Notez la date de l’instantané, le LEI et les lettres de services dans la note client. Ajoutez la recherche des entités non conformes. Indiquez que le rythme hebdomadaire de l’ESMA signifie que le registre national peut être en avance.', 'Notiere das Datum des Stands, die LEI und die Dienstbuchstaben in der Kundennotiz. Füge die Suche nach nicht konformen Unternehmen hinzu. Sage, dass der Wochenrhythmus der ESMA bedeutet, dass das nationale Register voraus sein kann.'),
    },
    sources: [SRC.esmaMica, SRC.mica, SRC.esmaEnd],
  },
  {
    slug: 'token',
    title: L('Launching a token', 'Een token lanceren', 'Lancer un jeton', 'Einen Token auflegen'),
    eyebrow: L('Not a bitcoin product', 'Geen bitcoinproduct', 'Pas un produit bitcoin', 'Kein Bitcoin-Produkt'),
    analogy: L(
      'Bitcoin is already running. Launching a token is a different project: you are the offeror, and MiCA writes the steps before anyone in the Union is asked to buy.',
      'Bitcoin draait al. Een token lanceren is een ander project: jij bent de aanbieder, en MiCA schrijft de stappen voor iemand in de Unie wordt gevraagd te kopen.',
      'Le bitcoin tourne déjà. Lancer un jeton est un autre projet : vous êtes l’offreur, et MiCA écrit les étapes avant que quiconque dans l’Union soit invité à acheter.',
      'Bitcoin läuft schon. Einen Token aufzulegen ist ein anderes Projekt: du bist der Anbieter, und MiCA schreibt die Schritte, bevor jemand in der Union zum Kauf aufgefordert wird.',
    ),
    simple: {
      lede: L(
        'If the token is an e-money token or an asset-referenced token, you are in the stablecoin titles. If it is another crypto-asset, you are in the public-offer title: legal person, white paper, notification, publication. Exemptions exist. They close if you announce a listing.',
        'Is het token een e-moneytoken of een activagerelateerd token, dan zit je in de stablecoin-titels. Is het een ander cryptoactief, dan zit je in de titel over het openbare aanbod: rechtspersoon, whitepaper, notificatie, publicatie. Er zijn vrijstellingen. Die sluiten als je een notering aankondigt.',
        'Si le jeton est un jeton de monnaie électronique ou un jeton se référant à des actifs, vous êtes dans les titres sur les stablecoins. S’il s’agit d’un autre crypto-actif, vous êtes dans le titre sur l’offre au public : personne morale, livre blanc, notification, publication. Des exemptions existent. Elles se ferment si vous annoncez une cotation.',
        'Ist der Token ein E-Geld-Token oder ein vermögenswertereferenzierter Token, bist du in den Stablecoin-Titeln. Ist es ein anderer Kryptowert, bist du im Titel über das öffentliche Angebot: juristische Person, Whitepaper, Notifikation, Veröffentlichung. Es gibt Ausnahmen. Sie schliessen sich, wenn du eine Notierung ankündigst.',
      ),
      points: [
        L('A white paper is not approved by the authority. You are responsible for it.', 'Een whitepaper wordt niet goedgekeurd door de autoriteit. Jij bent er verantwoordelijk voor.', 'Un livre blanc n’est pas approuvé par l’autorité. Vous en êtes responsable.', 'Ein Whitepaper wird von der Behörde nicht genehmigt. Du bist dafür verantwortlich.'),
        L('From 23 December 2025 the machine-readable iXBRL format for white papers has applied. ESMA published the taxonomy on 5 August 2025.', 'Vanaf 23 december 2025 geldt het machineleesbare iXBRL-formaat voor whitepapers. ESMA publiceerde de taxonomie op 5 augustus 2025.', 'Depuis le 23 décembre 2025, le format iXBRL lisible par machine pour les livres blancs s’applique. L’ESMA a publié la taxonomie le 5 août 2025.', 'Seit dem 23. Dezember 2025 gilt das maschinenlesbare iXBRL-Format für Whitepaper. Die ESMA hat die Taxonomie am 5. August 2025 veröffentlicht.'),
        L('If you will also hold clients’ bitcoin or exchange it, that is a CASP authorisation on top.', 'Als je ook bitcoin van cliënten zult aanhouden of omwisselen, komt daar een CASP-vergunning bovenop.', 'Si vous détiendrez aussi le bitcoin de clients ou l’échangerez, un agrément CASP s’y ajoute.', 'Wenn du auch Bitcoin von Kunden halten oder tauschen wirst, kommt eine CASP-Zulassung dazu.'),
        L('Offers under €1,000,000 over 12 months, or to fewer than 150 persons per Member State, can skip the white paper. Read Article 4 before you rely on that.', 'Aanbiedingen onder 1.000.000 euro over 12 maanden, of aan minder dan 150 personen per lidstaat, kunnen de whitepaper overslaan. Lees artikel 4 voor je daarop steunt.', 'Les offres sous 1 000 000 € sur 12 mois, ou à moins de 150 personnes par État membre, peuvent se passer du livre blanc. Lisez l’article 4 avant de vous y fier.', 'Angebote unter 1.000.000 € in 12 Monaten oder an weniger als 150 Personen je Mitgliedstaat können das Whitepaper überspringen. Lies Artikel 4, bevor du dich darauf stützt.'),
      ],
    },
    pro: {
      lede: L(
        'Article 4(1) requires a legal person, a white paper drawn up, notified and published, and compliant marketing. Article 4(2) and (3) list the exemptions, including the €1,000,000 / 12-month cap and the ledger-reward exclusion. Article 4(4) switches the exemptions off when admission to trading is announced. Article 5 puts the trading platform on the hook if it admits an asset without the required white paper.',
        'Artikel 4, lid 1, vereist een rechtspersoon, een whitepaper die is opgesteld, genotificeerd en gepubliceerd, en conforme marketing. De leden 2 en 3 sommen de vrijstellingen op, waaronder het plafond van 1.000.000 euro per 12 maanden en de uitsluiting van registerbeloningen. Lid 4 zet de vrijstellingen uit wanneer toelating tot de handel wordt aangekondigd. Artikel 5 legt het handelsplatform vast als het een actief toelaat zonder de vereiste whitepaper.',
        'L’article 4, paragraphe 1, exige une personne morale, un livre blanc établi, notifié et publié, et une commercialisation conforme. Les paragraphes 2 et 3 listent les exemptions, dont le plafond de 1 000 000 € sur 12 mois et l’exclusion de la récompense de registre. Le paragraphe 4 éteint les exemptions lorsque l’admission à la négociation est annoncée. L’article 5 tient la plateforme si elle admet un actif sans le livre blanc requis.',
        'Artikel 4 Absatz 1 verlangt eine juristische Person, ein erstelltes, notifiziertes und veröffentlichtes Whitepaper und konforme Werbung. Die Absätze 2 und 3 zählen die Ausnahmen auf, darunter die Obergrenze von 1.000.000 € in 12 Monaten und den Ausschluss der Registerbelohnung. Absatz 4 schaltet die Ausnahmen aus, wenn die Zulassung zum Handel angekündigt wird. Artikel 5 nimmt die Handelsplattform in die Pflicht, wenn sie einen Vermögenswert ohne das erforderliche Whitepaper zulässt.',
      ),
      points: [
        L('EMT: issue and redeem at par (Title IV). ART: authorisation and reserve (Title III). Do not use the Article 4 exemptions for those tokens.', 'EMT: uitgeven en terugkopen tegen pari (titel IV). ART: vergunning en reserve (titel III). Gebruik de vrijstellingen van artikel 4 niet voor die tokens.', 'EMT : émettre et rembourser au pair (titre IV). ART : agrément et réserve (titre III). N’utilisez pas les exemptions de l’article 4 pour ces jetons.', 'EMT: zum Nennwert ausgeben und einlösen (Titel IV). ART: Zulassung und Reserve (Titel III). Nutze die Ausnahmen von Artikel 4 nicht für diese Token.'),
        L('A utility token for a good that does not exist yet may be offered for no more than 12 months from publication of the white paper.', 'Een utility-token voor een goed dat nog niet bestaat, mag niet langer dan 12 maanden vanaf publicatie van de whitepaper worden aangeboden.', 'Un jeton d’utilité pour un bien qui n’existe pas encore peut être offert pendant 12 mois au plus à compter de la publication du livre blanc.', 'Ein Utility-Token für ein Gut, das noch nicht existiert, darf höchstens 12 Monate ab Veröffentlichung des Whitepapers angeboten werden.'),
        L('Marketing cannot start before the white paper is published, where a white paper is required.', 'Marketing kan niet starten voor de whitepaper is gepubliceerd, waar een whitepaper vereist is.', 'La commercialisation ne peut pas commencer avant la publication du livre blanc, lorsqu’un livre blanc est requis.', 'Werbung darf nicht beginnen, bevor das Whitepaper veröffentlicht ist, wo ein Whitepaper erforderlich ist.'),
        L('iXBRL has applied since 23 December 2025. ESMA’s Excel showcases are voluntary and ESMA accepts no liability for them.', 'iXBRL geldt sinds 23 december 2025. De Excel-voorbeelden van ESMA zijn vrijwillig en ESMA aanvaardt er geen aansprakelijkheid voor.', 'L’iXBRL s’applique depuis le 23 décembre 2025. Les exemples Excel de l’ESMA sont volontaires et l’ESMA n’en accepte aucune responsabilité.', 'iXBRL gilt seit dem 23. Dezember 2025. Die Excel-Beispiele der ESMA sind freiwillig, und die ESMA übernimmt dafür keine Haftung.'),
      ],
    },
    flow: [
      { title: L('Classify', 'Classificeer', 'Qualifier', 'Einordnen'), body: L('EMT, ART, or other. Bitcoin is not your template.', 'EMT, ART of ander. Bitcoin is niet je sjabloon.', 'EMT, ART ou autre. Le bitcoin n’est pas votre modèle.', 'EMT, ART oder anderes. Bitcoin ist nicht deine Vorlage.') },
      { title: L('White paper', 'Whitepaper', 'Livre blanc', 'Whitepaper'), body: L('Draw it up in the required format. You own the content.', 'Stel ze op in het vereiste formaat. Jij bezit de inhoud.', 'Établissez-le dans le format requis. Le contenu vous appartient.', 'Erstelle es im erforderlichen Format. Der Inhalt gehört dir.') },
      { title: L('Notify and publish', 'Notificeer en publiceer', 'Notifier et publier', 'Notifizieren und veröffentlichen'), body: L('The authority is told. The public can read it. That is not an approval.', 'De autoriteit wordt ingelicht. Het publiek kan ze lezen. Dat is geen goedkeuring.', 'L’autorité est informée. Le public peut le lire. Ce n’est pas une approbation.', 'Die Behörde wird informiert. Die Öffentlichkeit kann es lesen. Das ist keine Genehmigung.') },
      { title: L('Reserves, if it is a stablecoin', 'Reserves, als het een stablecoin is', 'Réserves, si c’est un stablecoin', 'Reserven, wenn es ein Stablecoin ist'), body: L('EMT: par redemption. ART: reserve and authorisation. Then ask if you also need a CASP licence.', 'EMT: terugkoop tegen pari. ART: reserve en vergunning. Vraag daarna of je ook een CASP-vergunning nodig hebt.', 'EMT : remboursement au pair. ART : réserve et agrément. Demandez ensuite si vous avez aussi besoin d’un agrément CASP.', 'EMT: Einlösung zum Nennwert. ART: Reserve und Zulassung. Frag danach, ob du auch eine CASP-Zulassung brauchst.') },
    ],
    means: {
      simple: L('If your project is “hold bitcoin”, you do not need this module. If your project is “sell a new token in the EU”, you do, before the first euro comes in.', 'Is je project “bitcoin aanhouden”, dan heb je deze module niet nodig. Is je project “een nieuw token in de EU verkopen”, dan wel, voor de eerste euro binnenkomt.', 'Si votre projet est « détenir du bitcoin », vous n’avez pas besoin de ce module. S’il est « vendre un nouveau jeton dans l’UE », vous en avez besoin, avant le premier euro.', 'Wenn dein Projekt „Bitcoin halten“ ist, brauchst du dieses Modul nicht. Wenn es „einen neuen Token in der EU verkaufen“ ist, dann schon, bevor der erste Euro kommt.'),
      pro: L('Build the workplan as classify → exemption test under Article 4 → white paper and iXBRL → notification → marketing freeze until publication → CASP gap analysis if you touch client bitcoin. For EMT/ART, replace the exemption test with Title III or IV.', 'Bouw het werkplan als classificeren → vrijstellingstest onder artikel 4 → whitepaper en iXBRL → notificatie → marketingstop tot publicatie → CASP-gapanalyse als je bitcoin van cliënten aanraakt. Vervang voor EMT/ART de vrijstellingstest door titel III of IV.', 'Construisez le plan ainsi : qualifier → test d’exemption de l’article 4 → livre blanc et iXBRL → notification → gel de la commercialisation jusqu’à publication → analyse d’écart CASP si vous touchez au bitcoin de clients. Pour les EMT/ART, remplacez le test d’exemption par le titre III ou IV.', 'Baue den Arbeitsplan so: einordnen → Ausnahmetest nach Artikel 4 → Whitepaper und iXBRL → Notifikation → Marketingstopp bis zur Veröffentlichung → CASP-Lückenanalyse, wenn du Bitcoin von Kunden berührst. Ersetze bei EMT/ART den Ausnahmetest durch Titel III oder IV.'),
    },
    sources: [SRC.mica, SRC.esmaMica],
  },
  {
    slug: 'moving',
    title: L('Staying or leaving', 'Blijven of vertrekken', 'Rester ou partir', 'Bleiben oder gehen'),
    eyebrow: L('EU, Switzerland, Monaco', 'EU, Zwitserland, Monaco', 'UE, Suisse, Monaco', 'EU, Schweiz, Monaco'),
    analogy: L(
      'Moving country does not move the bitcoin’s rules with your suitcase. The platform’s licence follows the client’s location. The tax follows your residence. They are not the same move.',
      'Van land veranderen verplaatst de regels van bitcoin niet met je koffer. De vergunning van het platform volgt de plek van de cliënt. De belasting volgt je woonplaats. Het is niet dezelfde verhuizing.',
      'Changer de pays ne déplace pas les règles du bitcoin avec votre valise. L’agrément de la plateforme suit le lieu du client. L’impôt suit votre résidence. Ce n’est pas le même déménagement.',
      'Das Land zu wechseln verschiebt die Regeln von Bitcoin nicht mit dem Koffer. Die Zulassung der Plattform folgt dem Ort des Kunden. Die Steuer folgt deinem Wohnsitz. Es ist nicht derselbe Umzug.',
    ),
    simple: {
      lede: L(
        'Staying in the EU means a MiCA platform and DAC8 reporting. Switzerland has its own licence and, for private holders of payment tokens, a federal tax paper that treats gains as tax-free and wealth as taxable. Monaco’s bill would ban the exchange itself. None of this is a reason to move.',
        'In de EU blijven betekent een MiCA-platform en DAC8-rapportering. Zwitserland heeft een eigen vergunning en, voor particuliere houders van betalingstokens, een federaal belastingdocument dat winst als belastingvrij en vermogen als belastbaar behandelt. Het Monegaskische ontwerp zou de beurs zelf verbieden. Niets daarvan is een reden om te verhuizen.',
        'Rester dans l’UE signifie une plateforme MiCA et la déclaration DAC8. La Suisse a son propre agrément et, pour les détenteurs privés de jetons de paiement, un document fiscal fédéral qui traite les gains comme exonérés et la fortune comme imposable. Le projet monégasque interdirait la plateforme elle-même. Rien de cela n’est une raison de déménager.',
        'In der EU zu bleiben bedeutet eine MiCA-Plattform und DAC8-Meldung. Die Schweiz hat eine eigene Bewilligung und, für private Halter von Zahlungstoken, ein Bundesdokument, das Gewinne als steuerfrei und Vermögen als steuerbar behandelt. Der monegassische Entwurf würde die Börse selbst verbieten. Nichts davon ist ein Grund umzuziehen.',
      ),
      points: [
        L('Belgium: leaving can trigger the exit tax the FPS Finance describes for financial assets, including cryptocurrencies. Deferral exists. Selling within two years can make the tax due.', 'België: vertrekken kan de exitheffing activeren die de FOD Financiën beschrijft voor financiële activa, inclusief cryptomunten. Uitstel bestaat. Verkopen binnen twee jaar kan de belasting verschuldigd maken.', 'Belgique : partir peut déclencher l’impôt de sortie que le SPF Finances décrit pour les actifs financiers, y compris les cryptomonnaies. Un sursis existe. Vendre dans les deux ans peut rendre l’impôt dû.', 'Belgien: Wegzug kann die Wegzugssteuer auslösen, die der FÖD Finanzen für Finanzvermögen einschliesslich Kryptowährungen beschreibt. Aufschub gibt es. Ein Verkauf innerhalb von zwei Jahren kann die Steuer fällig machen.'),
        L('Switzerland: confirm tax residence with the canton. A holiday does not switch the ESTV paper on.', 'Zwitserland: bevestig de fiscale woonplaats bij het kanton. Een vakantie zet het ESTV-document niet aan.', 'Suisse : confirmez la résidence fiscale avec le canton. Des vacances n’allument pas le document de l’AFC.', 'Schweiz: bestätige den steuerlichen Wohnsitz beim Kanton. Ferien schalten das ESTV-Dokument nicht ein.'),
        L('Monaco: do not plan a bitcoin exchange there on the back of a bill that would prohibit it.', 'Monaco: plan daar geen bitcoinbeurs op de rug van een ontwerp dat ze zou verbieden.', 'Monaco : ne projetez pas une plateforme de bitcoin sur la base d’un projet qui l’interdirait.', 'Monaco: plane dort keine Bitcoin-Börse auf der Grundlage eines Entwurfs, der sie verbieten würde.'),
        L('Self-custody travels with you. The report a platform already filed does not unroll.', 'Zelf bewaren reist met je mee. De melding die een platform al indiende, rolt niet terug.', 'L’auto-conservation voyage avec vous. La déclaration qu’une plateforme a déjà déposée ne se déroule pas.', 'Selbstverwahrung reist mit dir. Die Meldung, die eine Plattform schon abgegeben hat, rollt sich nicht zurück.'),
      ],
    },
    pro: {
      lede: L(
        'Three stacks, not one “crypto relocation”. Stack one: where the service is provided (MiCA if it is in the Union, FINMA or Law 1.528 if it is in Switzerland or Monaco). Stack two: where you are tax-resident. Stack three: what a reporting provider has already collected under DAC8 for 2026.',
        'Drie stapels, niet één “cryptoverhuizing”. Stapel één: waar de dienst wordt verleend (MiCA als dat in de Unie is, FINMA of wet 1.528 als dat in Zwitserland of Monaco is). Stapel twee: waar je fiscaal inwoner bent. Stapel drie: wat een rapporterende dienstverlener al heeft verzameld onder DAC8 voor 2026.',
        'Trois piles, pas une « relocalisation crypto ». Pile un : où le service est fourni (MiCA s’il l’est dans l’Union, FINMA ou loi 1.528 s’il l’est en Suisse ou à Monaco). Pile deux : où vous êtes résident fiscal. Pile trois : ce qu’un prestataire déclarant a déjà collecté au titre de DAC8 pour 2026.',
        'Drei Stapel, nicht eine „Krypto-Verlagerung“. Stapel eins: wo der Dienst erbracht wird (MiCA, wenn in der Union, FINMA oder Gesetz 1.528, wenn in der Schweiz oder in Monaco). Stapel zwei: wo du steuerlich ansässig bist. Stapel drei: was ein meldender Dienstleister für 2026 unter DAC8 schon erhoben hat.',
      ),
      points: [
        L('ESMA’s reverse-solicitation warning survives a change of holiday address. A firm in a third country that chases EU clients is still in the April 2026 statement.', 'De waarschuwing van ESMA over reverse solicitation overleeft een wijziging van vakantieadres. Een onderneming in een derde land die EU-cliënten najaagt, staat nog in de verklaring van april 2026.', 'L’avertissement de l’ESMA sur la sollicitation inversée survit à un changement d’adresse de vacances. Une entreprise d’un pays tiers qui poursuit des clients de l’UE est encore dans la déclaration d’avril 2026.', 'Die Warnung der ESMA zur umgekehrten Aufforderung überlebt einen Wechsel der Ferienadresse. Ein Unternehmen in einem Drittland, das EU-Kunden verfolgt, steht noch in der Erklärung vom April 2026.'),
        L('Belgium’s photo moment of 31 December 2025 matters if you sell after leaving, because the exit rules and the capital-gains rules share the FPS Finance page. Get advice on the order of events.', 'Het Belgische fotomoment van 31 december 2025 telt als je verkoopt na vertrek, omdat de exitregels en de meerwaarderegels dezelfde pagina van de FOD Financiën delen. Vraag advies over de volgorde van de feiten.', 'La photo belge du 31 décembre 2025 compte si vous vendez après le départ, parce que les règles de sortie et de plus-value partagent la page du SPF Finances. Prenez conseil sur l’ordre des faits.', 'Der belgische Stichtag 31. Dezember 2025 zählt, wenn du nach dem Wegzug verkaufst, weil die Wegzugsregeln und die Gewinnregeln dieselbe Seite des FÖD Finanzen teilen. Hol Rat zur Reihenfolge der Tatsachen.'),
        L('EEA states are not Switzerland. Iceland, Liechtenstein and Norway are on ESMA’s grandfathering list, and incorporation into the EEA Agreement is a separate check.', 'EER-staten zijn niet Zwitserland. IJsland, Liechtenstein en Noorwegen staan op de overgangslijst van ESMA, en opname in de EER-overeenkomst is een aparte check.', 'Les États de l’EEE ne sont pas la Suisse. L’Islande, le Liechtenstein et la Norvège figurent sur la liste transitoire de l’ESMA, et l’incorporation dans l’accord EEE est une vérification distincte.', 'EWR-Staaten sind nicht die Schweiz. Island, Liechtenstein und Norwegen stehen auf der Übergangsliste der ESMA, und die Übernahme in das EWR-Abkommen ist eine eigene Prüfung.'),
        L('This module is a map of questions. It is not a relocation plan.', 'Deze module is een kaart van vragen. Het is geen verhuisplan.', 'Ce module est une carte de questions. Ce n’est pas un plan de déménagement.', 'Dieses Modul ist eine Karte von Fragen. Es ist kein Umzugsplan.'),
      ],
    },
    flow: [
      { title: L('EU', 'EU', 'UE', 'EU'), body: L('MiCA licence, DAC8 from 2026, national tax on the country card.', 'MiCA-vergunning, DAC8 vanaf 2026, nationale belasting op de landkaart.', 'Agrément MiCA, DAC8 depuis 2026, impôt national sur la fiche du pays.', 'MiCA-Zulassung, DAC8 ab 2026, nationale Steuer auf der Länderkarte.') },
      { title: L('Switzerland', 'Zwitserland', 'Suisse', 'Schweiz'), body: L('FINMA and the DLT Act. No MiCA passport. Private payment-token gains in principle tax-free, wealth tax cantonal.', 'FINMA en de DLT-wet. Geen MiCA-paspoort. Privéwinst op betalingstokens in beginsel belastingvrij, vermogensbelasting kantonaal.', 'FINMA et la loi DLT. Pas de passeport MiCA. Gains privés sur jetons de paiement en principe exonérés, impôt sur la fortune cantonal.', 'FINMA und das DLT-Gesetz. Kein MiCA-Pass. Private Gewinne auf Zahlungstoken grundsätzlich steuerfrei, Vermögenssteuer kantonal.') },
      { title: L('Monaco', 'Monaco', 'Monaco', 'Monaco'), body: L('Law 1.528 in force. Bill 1.131 would prohibit exchange and custody. Tax rate not confirmed here.', 'Wet 1.528 van kracht. Ontwerp 1.131 zou omwisseling en bewaring verbieden. Belastingtarief hier niet bevestigd.', 'Loi 1.528 en vigueur. Le projet 1.131 interdirait l’échange et la conservation. Taux d’impôt non confirmé ici.', 'Gesetz 1.528 in Kraft. Entwurf 1.131 würde Tausch und Verwahrung verbieten. Steuersatz hier nicht bestätigt.') },
      { title: L('Your keys', 'Je sleutels', 'Vos clés', 'Deine Schlüssel'), body: L('The wallet moves. The past report and the exit tax do not.', 'De wallet verhuist. De eerdere melding en de exitheffing niet.', 'Le portefeuille déménage. La déclaration passée et l’impôt de sortie, non.', 'Die Wallet zieht um. Die frühere Meldung und die Wegzugssteuer nicht.') },
    ],
    means: {
      simple: L('Decide where you live for tax with an adviser. Decide where the firm may serve you with the register. Do not use one answer for both.', 'Beslis waar je fiscaal woont met een adviseur. Beslis waar de onderneming je mag bedienen met het register. Gebruik niet één antwoord voor beide.', 'Décidez où vous vivez fiscalement avec un conseil. Décidez où l’entreprise peut vous servir avec le registre. N’utilisez pas une seule réponse pour les deux.', 'Entscheide mit einem Berater, wo du steuerlich wohnst. Entscheide mit dem Register, wo das Unternehmen dich bedienen darf. Nutze nicht eine Antwort für beides.'),
      pro: L('A file note should have three headings: service location and licence, tax residence and exit, reporting already triggered. If any heading is “unknown”, leave it unknown.', 'Een dossiernota heeft drie koppen: plaats van de dienst en vergunning, fiscale woonplaats en exit, rapportering die al is geactiveerd. Staat bij een kop “onbekend”, laat het onbekend.', 'Une note de dossier a trois titres : lieu du service et agrément, résidence fiscale et sortie, déclaration déjà déclenchée. Si un titre est « inconnu », laissez-le inconnu.', 'Eine Aktennotiz hat drei Überschriften: Ort des Dienstes und Zulassung, steuerlicher Wohnsitz und Wegzug, schon ausgelöste Meldung. Steht bei einer Überschrift „unbekannt“, lass es unbekannt.'),
    },
    sources: [SRC.mica, SRC.dac8Page, SRC.sifDlt, SRC.estv, SRC.monacoLaw, SRC.monacoBill, SRC.fod, SRC.esmaEnd],
  },
];
