import type { Source } from './types';

export const CHECKED = '2026-12-13';

function s(label: string, url: string): Source {
  return { label, url, lastChecked: CHECKED };
}

export const SRC = {
  mica: s(
    'Regulation (EU) 2023/1114 (MiCA)',
    'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32023R1114',
  ),
  micaSummary: s(
    'EUR-Lex summary of MiCA',
    'https://eur-lex.europa.eu/EN/legal-content/summary/european-crypto-assets-regulation-mica.html',
  ),
  esmaArt143: s(
    'ESMA interactive rulebook — Article 143',
    'https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-143-transitional-measures',
  ),
  esmaGrandfather: s(
    'ESMA — grandfathering periods under Article 143',
    'https://www.esma.europa.eu/document/list-grandfathering-periods-decided-member-states-under-mica',
  ),
  esmaEnd: s(
    'ESMA statement, 17 April 2026 — end of transitional periods',
    'https://www.esma.europa.eu/sites/default/files/2026-04/ESMA75-113276571-1679_Statement_on_the_end_of_transitional_periods_under_MiCA.pdf',
  ),
  esmaJune: s(
    'ESMA public statement, 23 June 2026',
    'https://www.esma.europa.eu/sites/default/files/2026-06/ESMA75-113276571-1710_Public_Statement_MiCA_transitional_period_ends.pdf',
  ),
  esmaMica: s(
    'ESMA — Markets in Crypto-Assets Regulation',
    'https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica',
  ),
  dac8Page: s(
    'European Commission — DAC8',
    'https://taxation-customs.ec.europa.eu/taxation/tax-transparency-cooperation/administrative-co-operation-and-mutual-assistance/directive-administrative-cooperation-dac/dac8_en',
  ),
  dac8Law: s(
    'Council Directive (EU) 2023/2226',
    'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32023L2226',
  ),
  tfr: s('Regulation (EU) 2023/1113', 'https://eur-lex.europa.eu/eli/reg/2023/1113/oj/eng'),
  tfrSummary: s(
    'EUR-Lex summary — transfers of funds and crypto-assets',
    'https://eur-lex.europa.eu/EN/legal-content/summary/information-accompanying-transfers-of-funds-and-certain-crypto-assets.html',
  ),
  amlr: s('Regulation (EU) 2024/1624 (AMLR)', 'https://eur-lex.europa.eu/eli/reg/2024/1624/oj/eng'),
  amlrSummary: s(
    'EUR-Lex summary — AMLR',
    'https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=oj%3AL_202401624',
  ),
  amla: s(
    'Regulation (EU) 2024/1620 (AMLA)',
    'https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=OJ%3AL_202401620',
  ),
  amlaSummary: s(
    'EUR-Lex summary — AMLA',
    'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=LEGISSUM%3A4776460',
  ),
  sifDlt: s(
    'Swiss SIF — DLT, blockchain and tokenisation',
    'https://www.sif.admin.ch/en/dlt-blockchain-en/',
  ),
  finmaDlt: s(
    'FINMA — licensing as a DLT trading facility',
    'https://www.finma.ch/en/authorisation/fintech/dlt-handelssystem/',
  ),
  estv: s(
    'ESTV — taxation of cryptocurrencies',
    'https://www.estv.admin.ch/de/kryptowaehrungen-besteuerung',
  ),
  monacoLaw: s(
    'Loi n° 1.528 du 7 juillet 2022 — Legimonaco',
    'https://legimonaco.mc/tnc/loi/2022/07-07-1.528/',
  ),
  monacoBill: s(
    'Projet de loi n° 1.131 — Legimonaco',
    'https://legimonaco.mc/projet/1.131/',
  ),
  monacoGov: s(
    'Gouvernement princier — bill on crypto-asset services, 12 August 2026',
    'https://www.gouv.mc/actualites/le-gouvernement-princier-depose-un-projet-de-loi-visant-a-moderniser-le-cadre-applicable-aux-prestataires-de-services-sur-crypto-actifs',
  ),
  amsf: s('AMSF — legal and regulatory framework', 'https://amsf.mc/reglementation'),
  fsma: s(
    'FSMA — Crypto Asset Service Provider',
    'https://www.fsma.be/nl/crypto-asset-service-provider-casp',
  ),
  fsmaEnd: s(
    'FSMA press release, 25 June 2026 — end of the transitional period',
    'https://www.fsma.be/nl/news/aanbieders-van-cryptoactivadiensten-einde-overgangsperiode',
  ),
  fod: s(
    'FPS Finance — capital gains tax',
    'https://fin.belgium.be/nl/particulieren/belastingaangifte/inkomsten/meerwaardebelasting',
  ),
  bmf: s(
    'BMF letter of 6 March 2025 on crypto-assets',
    'https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Einkommensteuer/2025-03-06-einzelfragen-kryptowerte-bmf-schreiben.pdf?__blob=publicationFile&v=5',
  ),
  belast: s(
    'Belastingdienst — crypto holdings (such as bitcoins)',
    'https://www.belastingdienst.nl/wps/wcm/connect/nl/werk-en-inkomen/content/cryptovaluta',
  ),
  impots: s(
    'impots.gouv.fr — gains on digital assets',
    'https://www.impots.gouv.fr/particulier/questions/comment-declarer-les-plus-ou-moins-values-sur-cessions-dactifs-numeriques',
  ),
  cgi: s(
    'CGI article 150 VH bis — Légifrance',
    'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000050366751',
  ),
  esmaHome: s('European Securities and Markets Authority', 'https://www.esma.europa.eu'),
  amlaHome: s('Anti-Money Laundering Authority (AMLA)', 'https://www.amla.europa.eu/index_en'),
  fatf: s('Financial Action Task Force (FATF)', 'https://www.fatf-gafi.org'),
  oecdTax: s('OECD — tax transparency (CRS and CARF)', 'https://www.oecd.org/tax/'),
  finma: s('FINMA — Swiss Financial Market Supervisory Authority', 'https://www.finma.ch/en/'),
  dora: s('Regulation (EU) 2022/2554 (DORA)', 'https://eur-lex.europa.eu/eli/reg/2022/2554/oj/eng'),
  mifid: s('Directive 2014/65/EU (MiFID II)', 'https://eur-lex.europa.eu/eli/dir/2014/65/oj/eng'),
  sanctionsRu: s('Council Regulation (EU) No 833/2014', 'https://eur-lex.europa.eu/eli/reg/2014/833/oj/eng'),
  btcPaper: s('Bitcoin: A Peer-to-Peer Electronic Cash System (2008)', 'https://bitcoin.org/bitcoin.pdf'),
  ctif: s('CTIF-CFI — Belgian Financial Intelligence Processing Unit', 'https://www.ctif-cfi.be'),
  ecbDigitalEuro: s('ECB — digital euro', 'https://www.ecb.europa.eu/euro/digital_euro/html/index.en.html'),
  nbb: s('National Bank of Belgium', 'https://www.nbb.be'),
  eba: s('European Banking Authority', 'https://www.eba.europa.eu'),
};
