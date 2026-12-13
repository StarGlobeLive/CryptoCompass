import { L } from './locale';
import { SRC } from './sources';
import type { Guide } from './types';

export const guides: Guide[] = [
  {
    slug: 'read-a-row',
    title: L('How to read a CASP row', 'Een CASP-rij lezen', 'Lire une ligne CASP', 'Eine CASP-Zeile lesen'),
    lede: L(
      'The ESMA file is a register extract, not a rating. These are the fields that change what a bitcoin holder should do next.',
      'Het ESMA-bestand is een registeruittreksel, geen rating. Dit zijn de velden die veranderen wat een bitcoinhouder daarna doet.',
      'Le fichier de l’ESMA est un extrait de registre, pas une note. Voici les champs qui changent ce qu’un détenteur de bitcoin doit faire ensuite.',
      'Die ESMA-Datei ist ein Registerauszug, keine Bewertung. Das sind die Felder, die ändern, was ein Bitcoin-Halter als Nächstes tun sollte.',
    ),
    sections: [
      {
        heading: L('Name and LEI', 'Naam en LEI', 'Nom et LEI', 'Name und LEI'),
        body: L('Match the legal name, not only the brand. Brands are shared. The LEI is the entity.', 'Koppel de juridische naam, niet alleen het merk. Merken worden gedeeld. De LEI is de entiteit.', 'Reliez la raison sociale, pas seulement la marque. Les marques se partagent. Le LEI est l’entité.', 'Ordne den rechtlichen Namen zu, nicht nur die Marke. Marken werden geteilt. Die LEI ist die Einheit.'),
      },
      {
        heading: L('Services', 'Diensten', 'Services', 'Dienste'),
        body: L('Letter c is exchange for funds, the usual path from euros to bitcoin. Letter a is custody. Letter j is a transfer. Advice alone (h) does not let the firm sell you bitcoin.', 'Letter c is omwisseling tegen geld, het gebruikelijke pad van euro naar bitcoin. Letter a is bewaring. Letter j is een overdracht. Alleen advies (h) laat de onderneming je geen bitcoin verkopen.', 'La lettre c est l’échange contre des fonds, le chemin habituel de l’euro vers le bitcoin. La lettre a est la conservation. La lettre j est un transfert. Le seul conseil (h) ne permet pas à l’entreprise de vous vendre du bitcoin.', 'Buchstabe c ist der Tausch gegen Geld, der übliche Weg vom Euro zu Bitcoin. Buchstabe a ist Verwahrung. Buchstabe j ist ein Transfer. Nur Beratung (h) erlaubt dem Unternehmen nicht, dir Bitcoin zu verkaufen.'),
      },
      {
        heading: L('End date', 'Einddatum', 'Date de fin', 'Enddatum'),
        body: L('If an end date is filled, the authorisation stopped. The row stays so you can see the withdrawal.', 'Is een einddatum ingevuld, dan is de vergunning gestopt. De rij blijft zodat je de intrekking ziet.', 'Si une date de fin est remplie, l’agrément a cessé. La ligne reste pour que vous voyiez le retrait.', 'Ist ein Enddatum gefüllt, hat die Zulassung aufgehört. Die Zeile bleibt, damit du den Entzug siehst.'),
      },
    ],
    sources: [SRC.esmaMica, SRC.mica],
  },
  {
    slug: 'keys-and-reports',
    title: L('Keys, the Travel Rule and DAC8', 'Sleutels, de Travel Rule en DAC8', 'Clés, règle de voyage et DAC8', 'Schlüssel, Travel Rule und DAC8'),
    lede: L(
      'Three different questions get collapsed into “is self-custody private?”. Separate them.',
      'Drie verschillende vragen worden samengeperst tot “is zelf bewaren privé?”. Scheid ze.',
      'Trois questions différentes sont écrasées dans « l’auto-conservation est-elle privée ? ». Séparez-les.',
      'Drei verschiedene Fragen werden zu „ist Selbstverwahrung privat?“ zusammengezogen. Trenne sie.',
    ),
    sections: [
      {
        heading: L('Who can move the coins', 'Wie de munten kan verplaatsen', 'Qui peut déplacer les pièces', 'Wer die Münzen bewegen kann'),
        body: L('Only the keys. That is a technical fact, not a legal exemption.', 'Alleen de sleutels. Dat is een technisch feit, geen wettelijke vrijstelling.', 'Seules les clés. C’est un fait technique, pas une exemption légale.', 'Nur die Schlüssel. Das ist eine technische Tatsache, keine gesetzliche Ausnahme.'),
      },
      {
        heading: L('Who must identify a transfer', 'Wie een overdracht moet identificeren', 'Qui doit identifier un transfert', 'Wer einen Transfer identifizieren muss'),
        body: L('A provider in the Union, under Regulation (EU) 2023/1113. A gift from your wallet to a friend, with no provider, is outside that regulation. A withdrawal from an exchange is not.', 'Een dienstverlener in de Unie, onder Verordening (EU) 2023/1113. Een gift uit je wallet aan een vriend, zonder dienstverlener, valt buiten die verordening. Een opname van een beurs niet.', 'Un prestataire dans l’Union, au titre du règlement (UE) 2023/1113. Un don de votre portefeuille à un ami, sans prestataire, est hors de ce règlement. Un retrait depuis une plateforme ne l’est pas.', 'Ein Dienstleister in der Union, nach der Verordnung (EU) 2023/1113. Ein Geschenk aus deiner Wallet an einen Freund, ohne Dienstleister, liegt ausserhalb dieser Verordnung. Eine Auszahlung von einer Börse nicht.'),
      },
      {
        heading: L('Who tells the tax office', 'Wie de belastingdienst vertelt', 'Qui parle à l’administration', 'Wer dem Finanzamt berichtet'),
        body: L('A reporting provider, under DAC8, for 2026 activity. You still file your own return. The wallet does not file DAC8.', 'Een rapporterende dienstverlener, onder DAC8, voor activiteit in 2026. Jij dient nog je eigen aangifte in. De wallet dient DAC8 niet in.', 'Un prestataire déclarant, au titre de DAC8, pour l’activité de 2026. Vous déposez encore votre déclaration. Le portefeuille ne dépose pas DAC8.', 'Ein meldender Dienstleister, nach DAC8, für die Tätigkeit 2026. Du gibst weiterhin deine eigene Erklärung ab. Die Wallet gibt DAC8 nicht ab.'),
      },
    ],
    sources: [SRC.tfrSummary, SRC.dac8Page],
  },
  {
    slug: 'belgium-2026',
    title: L('A bitcoin sale in Belgium in 2026', 'Een bitcoinverkoop in België in 2026', 'Une vente de bitcoin en Belgique en 2026', 'Ein Bitcoin-Verkauf in Belgien 2026'),
    lede: L(
      'Two official pages matter, and they answer different questions. Neither is your assessment.',
      'Twee officiële pagina’s tellen, en ze beantwoorden verschillende vragen. Geen van beide is jouw aanslag.',
      'Deux pages officielles comptent, et elles répondent à des questions différentes. Aucune n’est votre imposition.',
      'Zwei offizielle Seiten zählen, und sie beantworten verschiedene Fragen. Keine ist deine Veranlagung.',
    ),
    sections: [
      {
        heading: L('The platform', 'Het platform', 'La plateforme', 'Die Plattform'),
        body: L('If it served you after 1 July 2026, the FSMA says it needed a CASP authorisation. The 25 June 2026 press release said none had an FSMA licence yet. Check the snapshot, not that sentence, for a later name.', 'Bedient het je na 1 juli 2026, dan zegt de FSMA dat het een CASP-vergunning nodig had. Het persbericht van 25 juni 2026 zei dat nog niemand een FSMA-vergunning had. Kijk in de momentopname, niet in die zin, voor een latere naam.', 'Si elle vous a servi après le 1er juillet 2026, la FSMA dit qu’elle avait besoin d’un agrément CASP. Le communiqué du 25 juin 2026 disait qu’aucun n’avait encore d’agrément FSMA. Regardez l’instantané, pas cette phrase, pour un nom plus récent.', 'Hat sie dich nach dem 1. Juli 2026 bedient, sagt die FSMA, sie habe eine CASP-Zulassung gebraucht. Die Pressemitteilung vom 25. Juni 2026 sagte, noch niemand habe eine FSMA-Zulassung. Schau für einen späteren Namen in den Stand, nicht in diesen Satz.'),
      },
      {
        heading: L('The gain', 'De meerwaarde', 'Le gain', 'Der Gewinn'),
        body: L('FPS Finance: 10% on realised gains on financial assets, cryptocurrencies included, from 1 January 2026, with a €10,000 exemption for tax year 2027 and a 31 December 2025 photo moment. Costs are not deducted on that page’s formula.', 'FOD Financiën: 10% op gerealiseerde meerwaarden op financiële activa, inclusief cryptomunten, vanaf 1 januari 2026, met een vrijstelling van 10.000 euro voor aanslagjaar 2027 en een fotomoment op 31 december 2025. Kosten worden niet afgetrokken in de formule op die pagina.', 'SPF Finances : 10 % sur les gains réalisés sur actifs financiers, cryptomonnaies incluses, depuis le 1er janvier 2026, avec une exonération de 10 000 € pour l’exercice 2027 et une photo au 31 décembre 2025. Les frais ne sont pas déduits dans la formule de cette page.', 'FÖD Finanzen: 10 % auf realisierte Gewinne auf Finanzvermögen, einschliesslich Kryptowährungen, ab dem 1. Januar 2026, mit einer Befreiung von 10.000 € für das Steuerjahr 2027 und einem Stichtag am 31. Dezember 2025. Kosten werden in der Formel dieser Seite nicht abgezogen.'),
      },
      {
        heading: L('The report', 'De melding', 'La déclaration', 'Die Meldung'),
        body: L('DAC8 collection starts with 2026. The Belgian filing date of the provider is not confirmed on the Commission page. Do not invent 30 June or any other national deadline here.', 'DAC8-verzameling start met 2026. De Belgische indieningsdatum van de dienstverlener is niet bevestigd op de pagina van de Commissie. Verzin hier geen 30 juni of een andere nationale deadline.', 'La collecte DAC8 commence avec 2026. La date belge de dépôt du prestataire n’est pas confirmée sur la page de la Commission. N’inventez pas ici un 30 juin ni une autre échéance nationale.', 'Die DAC8-Erhebung beginnt mit 2026. Das belgische Abgabedatum des Dienstleisters ist auf der Seite der Kommission nicht bestätigt. Erfinde hier keinen 30. Juni und keine andere nationale Frist.'),
      },
    ],
    sources: [SRC.fsma, SRC.fsmaEnd, SRC.fod, SRC.dac8Page],
  },
  {
    slug: 'scenarios',
    title: L('Three situations, three stacks', 'Drie situaties, drie stapels', 'Trois situations, trois piles', 'Drei Situationen, drei Stapel'),
    lede: L(
      'Licence, tax residence and reporting do not move together. Write them on three lines.',
      'Vergunning, fiscale woonplaats en rapportering bewegen niet samen. Schrijf ze op drie regels.',
      'Agrément, résidence fiscale et déclaration ne bougent pas ensemble. Écrivez-les sur trois lignes.',
      'Zulassung, steuerlicher Wohnsitz und Meldung bewegen sich nicht zusammen. Schreibe sie auf drei Zeilen.',
    ),
    sections: [
      {
        heading: L('You stay in the Union', 'Je blijft in de Unie', 'Vous restez dans l’Union', 'Du bleibst in der Union'),
        body: L('The firm needs MiCA. DAC8 can see 2026 platform activity. Tax is the country card, and several cards honestly say the rate is not confirmed here.', 'De onderneming heeft MiCA nodig. DAC8 kan platformactiviteit van 2026 zien. Belasting is de landkaart, en verschillende kaarten zeggen eerlijk dat het tarief hier niet is bevestigd.', 'L’entreprise a besoin de MiCA. DAC8 peut voir l’activité de plateforme de 2026. L’impôt est la fiche du pays, et plusieurs fiches disent honnêtement que le taux n’est pas confirmé ici.', 'Das Unternehmen braucht MiCA. DAC8 kann Plattformtätigkeit von 2026 sehen. Die Steuer ist die Länderkarte, und mehrere Karten sagen ehrlich, dass der Satz hier nicht bestätigt ist.'),
      },
      {
        heading: L('You look at Switzerland', 'Je kijkt naar Zwitserland', 'Vous regardez la Suisse', 'Du schaust auf die Schweiz'),
        body: L('FINMA is not a MiCA passport. Private payment-token gains are in principle tax-free under the ESTV paper, and wealth tax is cantonal. Leaving Belgium can trigger the exit tax first.', 'FINMA is geen MiCA-paspoort. Privéwinst op betalingstokens is in beginsel belastingvrij volgens het ESTV-document, en de vermogensbelasting is kantonaal. België verlaten kan eerst de exitheffing activeren.', 'La FINMA n’est pas un passeport MiCA. Les gains privés sur jetons de paiement sont en principe exonérés selon le document de l’AFC, et l’impôt sur la fortune est cantonal. Quitter la Belgique peut d’abord déclencher l’impôt de sortie.', 'Die FINMA ist kein MiCA-Pass. Private Gewinne auf Zahlungstoken sind nach dem ESTV-Dokument grundsätzlich steuerfrei, und die Vermögenssteuer ist kantonal. Belgien zu verlassen kann zuerst die Wegzugssteuer auslösen.'),
      },
      {
        heading: L('You look at Monaco', 'Je kijkt naar Monaco', 'Vous regardez Monaco', 'Du schaust auf Monaco'),
        body: L('Law 1.528 is in force. Bill 1.131 would prohibit exchange and custody. The private tax rate is not confirmed in this snapshot.', 'Wet 1.528 is van kracht. Ontwerp 1.131 zou omwisseling en bewaring verbieden. Het particuliere belastingtarief is in deze momentopname niet bevestigd.', 'La loi 1.528 est en vigueur. Le projet 1.131 interdirait l’échange et la conservation. Le taux d’impôt privé n’est pas confirmé dans cet instantané.', 'Gesetz 1.528 ist in Kraft. Entwurf 1.131 würde Tausch und Verwahrung verbieten. Der private Steuersatz ist in diesem Stand nicht bestätigt.'),
      },
    ],
    sources: [SRC.estv, SRC.monacoBill, SRC.fod, SRC.esmaEnd],
  },
];
