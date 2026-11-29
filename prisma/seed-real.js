/**
 * Replaces the original demo/placeholder content with Ashraf Turdialiyev's real data
 * (source: Ashraf_Turdialiyev_Veb_Sayt_Malumotlari.docx + the documents in "Erishilgan natijalar"
 * and "Ilmiy tadqiqot ishlar").
 *
 * Usage:  node prisma/seed-real.js
 * It is idempotent: it clears the content tables it manages and re-inserts the real rows.
 * Users, contact messages, site settings and media assets are never touched.
 */
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

/* ---------------- Publications ---------------- */
const publications = [
  {
    n: 1,
    title: 'Characteristics of Tax Incentives in Service Enterprises',
    authors: 'Ashraf Turdialiev, Zarif Ahrorov',
    journal: 'American Journal of Business Practice, Vol. 2, No. 2 (Feb 2025), E-ISSN: 2997-934X',
    year: 2025,
    abstract:
      'In this article, the importance of tax incentives in the activity of service enterprises is methodologically analyzed. Based on the importance of service enterprises, the application of tax incentives, the opinions of economists and an analysis of the current situation are presented in the work.',
    tags: ['Tax', 'Tax incentives', 'Service enterprises', 'Tax burden'],
  },
  {
    n: 2,
    title: 'Moliyaviy inqirozlar, ularning sabablari va ularning mamlakatlar iqtisodiyotiga ta’siri',
    authors: 'Ahrorov Zarif, Turdialiyev Ashraf, Xasatullayev Nodirbek',
    journal: 'New Renaissance, Vol. 1, Issue 10 (ISSN: 3030-3753)',
    year: 2024,
    doi: 'https://doi.org/10.5281/zenodo.14277901',
    abstract:
      'This article provides information about the major global financial crises, their causes, and their impact on economies. Specifically, it explores the origins, consequences, and effects of the 1929 "Great Depression," the 1997 "Asian Financial Crisis," and the 2008 "Global Financial Crisis."',
    tags: ['Financial crisis', 'Great Depression', 'Asian crisis', '2008'],
  },
  {
    n: 3,
    title: 'Nega 1 dollar 7 so‘m emas',
    authors: 'Turdialiyev Ashraf, Xasatullayev Nodirbek',
    journal: 'Modern Science and Research, Vol. 3, Issue 12 (ISSN: 2181-3906)',
    year: 2024,
    doi: 'https://doi.org/10.5281/zenodo.14307518',
    abstract:
      'This article is aimed at studying the place, causes and consequences of inflation in the economic system, in which the experience of monetary policy of Uzbekistan after independence is widely covered. Uzbekistan’s reforms to reduce inflation, monetary reform (denomination), and measures to ensure the stability of the national currency are noted separately.',
    tags: ['Inflation', 'Monetary policy', 'Denomination', 'Uzbekistan'],
  },
  {
    n: 4,
    title: 'Налогообложение банковской деятельности',
    authors: 'Ashraf Turdialiev, Shokhzod Khujamurotov',
    journal: 'Образование, наука и инновационные идеи в мире',
    year: 2025,
    abstract:
      'This article analyzes the taxation system of banking activities and its impact on the financial sector of Uzbekistan. The study examines key taxes such as profit tax, VAT, income tax, social tax, property tax, and land tax.',
    tags: ['Banking', 'Taxation', 'VAT', 'Uzbekistan'],
  },
  {
    n: 5,
    title: 'The Effect of Government Spending on Economic Growth',
    authors: 'Ashraf Turdialiev, Shokhzod Khujamurotov',
    journal: 'Journal of New Century Innovations, Vol. 76, Issue 1 (May 2025)',
    year: 2025,
    abstract:
      'Government spending plays a pivotal role in shaping the economic trajectory of a nation. This article explores the multifaceted relationship between government spending and economic growth, drawing on theoretical frameworks, empirical evidence, and international case studies, including China’s infrastructure-led growth model and Greece’s fiscal crisis.',
    tags: ['Government spending', 'Economic growth', 'Fiscal policy', 'Public debt'],
  },
  {
    n: 6,
    title: 'The Role of Commercial Banks in Investment Activity: Trends, Problems and Solutions',
    authors: 'Shokhzod Khujamurotov, Ashraf Turdialiev',
    journal: 'Ta’lim innovatsiyasi va integratsiyasi, No. 45, Vol. 1 (May 2025), ISSN: 3030-3621',
    year: 2025,
    abstract:
      'Analysis of the role of commercial banks in the activity of investment, the trends of recent years, the problems faced and proposed solutions for them: investment portfolio management, risk management and ways to optimize, diversify and effectively manage banks’ investments.',
    tags: ['Commercial banks', 'Investment', 'Risk management', 'Diversification'],
  },
  {
    n: 7,
    title: 'How Inflation Affects Investment Strategies',
    authors: 'Ashraf Turdialiyev, Shokhzod Khujamurotov',
    journal: 'World Scientific Research Journal, Vol. 39, Issue 1 (May 2025)',
    year: 2025,
    abstract:
      'Inflation plays a critical role in shaping investment strategies, influencing both individual and institutional decision-making. This article examines the effects of inflation on equities, bonds, real estate, and commodities, and offers insights into inflation-hedging, sector rotation and diversification in global markets.',
    tags: ['Inflation', 'Investment', 'Stagflation', 'Monetary policy'],
  },
  {
    n: 8,
    title: 'Islamic Insurance — Takaful: Principles and Opportunities',
    authors: 'Shokhzod Khujamurotov, Ashraf Turdialiyev',
    journal: 'Tadqiqotlar (jahon ilmiy-metodik jurnali), No. 60, Vol. 4 (April 2025), ISSN: 3030-3613',
    year: 2025,
    abstract:
      'This article analyzes the essence, key principles, and distinguishing features of the Takaful system, a form of insurance compliant with Sharia law, and examines the opportunities and challenges of introducing it in Uzbekistan.',
    tags: ['Takaful', 'Islamic finance', 'Insurance', 'Uzbekistan'],
  },
  {
    n: 9,
    title: 'How Geopolitical Tensions React to Financial Markets',
    authors: 'Ashraf Turdialiyev, Shokhzod Khujamurotov',
    journal: 'Tadqiqotlar (jahon ilmiy-metodik jurnali), No. 60, Vol. 4 (April 2025), ISSN: 3030-3613',
    year: 2025,
    abstract:
      'Geopolitical tensions — from military conflicts and trade wars to political instability — have a significant impact on global financial markets. This article explores how markets respond to geopolitical disruptions, analyzing the Russia–Ukraine conflict and the U.S.–China trade war.',
    tags: ['Geopolitical risk', 'Financial markets', 'Volatility', 'Safe-haven assets'],
  },
  {
    n: 10,
    title: 'Central Banks’ Interest Rate Policy and the Fight Against Inflation',
    authors: 'Ashraf Turdialiyev, Shokhzod Khujamurotov',
    journal: 'Tadqiqotlar (jahon ilmiy-metodik jurnali), No. 60, Vol. 4 (April 2025), ISSN: 3030-3613',
    year: 2025,
    abstract:
      'This article analyzes the mechanism by which central banks combat inflation through interest rate policy, based on the experiences of the United States, the European Union, Turkey, and Uzbekistan, and highlights the theoretical foundations through the views of Paul Krugman and John Taylor.',
    tags: ['Central bank', 'Interest rate', 'Inflation', 'Taylor rule'],
  },
  {
    n: 11,
    title: 'O‘zbekistonda moliya bozorlari islohotlari',
    authors: 'Shokhzod Khujamurotov, Ashraf Turdialiyev',
    journal: 'Tadqiqotlar (jahon ilmiy-metodik jurnali), No. 60, Vol. 4 (April 2025), ISSN: 3030-3613',
    year: 2025,
    abstract:
      'Uzbekistan’s financial markets have been undergoing rapid reforms and modernization in recent years. The article analyzes the current state, effectiveness and future prospects of financial market reforms, including the banking sector, capital market, insurance and fintech.',
    tags: ['Financial markets', 'Reforms', 'Fintech', 'Uzbekistan'],
  },
];

/* ---------------- Certificates / achievements ---------------- */
const mk = (en, uz, ru, tr) => ({ title: en, titleUz: uz, titleRu: ru, titleTr: tr });
const certificates = [
  {
    ...mk(
      'IELTS Academic — Overall 6.5 (CEFR B2)',
      'IELTS Academic — umumiy ball 6.5 (CEFR B2)',
      'IELTS Academic — общий балл 6.5 (CEFR B2)',
      'IELTS Academic — genel puan 6.5 (CEFR B2)'
    ),
    issuer: 'British Council · IDP · Cambridge',
    issueDate: new Date('2026-10-29'),
    credentialId: '26UZ542827TURA004A',
    imageUrl: '/documents/thumbs/ielts-trf.webp',
    credentialUrl: '/documents/awards/ielts-trf.pdf',
    category: 'LANGUAGE',
    order: 1,
  },
  {
    ...mk(
      '"Finance" online olympiad — certificate of honour (1st place)',
      '«Moliya» fanidan onlayn olimpiada — faxriy yorliq (1-o‘rin)',
      'Онлайн-олимпиада по предмету «Финансы» — почётная грамота (1 место)',
      '«Finans» dersinden çevrim içi olimpiyat — onur belgesi (1. sıra)'
    ),
    issuer: 'TSUE Samarkand branch — Department of Finance, Taxes and Banking',
    issueDate: new Date('2025-01-06'),
    imageUrl: '/documents/thumbs/finance-olympiad-2025.webp',
    credentialUrl: '/documents/awards/finance-olympiad-2025.pdf',
    category: 'OLYMPIAD',
    order: 2,
  },
  {
    ...mk(
      '"Zakovat-QUIZ" inter-university contest — diploma, 1st place (team Quiz Hub)',
      '«Zakovat-QUIZ» OTMlararo tanlovi — diplom, 1-o‘rin (Quiz Hub jamoasi)',
      'Межвузовский конкурс «Zakovat-QUIZ» — диплом, 1 место (команда Quiz Hub)',
      '«Zakovat-QUIZ» üniversiteler arası yarışması — diploma, 1. sıra (Quiz Hub takımı)'
    ),
    issuer: 'Samarkand State University of Architecture and Civil Engineering',
    issueDate: new Date('2024-01-01'),
    imageUrl: '/documents/thumbs/zakovat-quiz-2024.webp',
    credentialUrl: '/documents/awards/zakovat-quiz-2024.pdf',
    category: 'COMPETITION',
    order: 3,
  },
  {
    ...mk(
      '"Human rights expert" contest — Diploma of the 2nd degree',
      '«Inson huquqlari bilimdoni» tanlovi — II-darajali diplom',
      'Конкурс «Знаток прав человека» — диплом II степени',
      '«İnsan hakları bilgini» yarışması — II. derece diploma'
    ),
    issuer: 'Tashkent State University of Economics, Samarkand branch',
    issueDate: new Date('2023-12-11'),
    imageUrl: '/documents/thumbs/human-rights-2023.webp',
    credentialUrl: '/documents/awards/human-rights-2023.pdf',
    category: 'COMPETITION',
    order: 4,
  },
  {
    ...mk(
      '"World of Finance" — diploma (financial literacy)',
      '«Moliya Dunyosi» — diplom (moliyaviy savodxonlik)',
      '«Мир финансов» — диплом (финансовая грамотность)',
      '«Finans Dünyası» — diploma (finansal okuryazarlık)'
    ),
    issuer: 'Finlit.uz · Visa',
    issueDate: new Date('2023-12-26'),
    imageUrl: '/documents/thumbs/moliya-dunyosi-2023.webp',
    credentialUrl: '/documents/awards/moliya-dunyosi-2023.pdf',
    category: 'COURSE',
    order: 5,
  },
  {
    ...mk(
      'Tableau Public for Project Management and Beyond — Project Certificate',
      'Tableau Public for Project Management and Beyond — loyiha sertifikati',
      'Tableau Public for Project Management and Beyond — сертификат проекта',
      'Tableau Public for Project Management and Beyond — proje sertifikası'
    ),
    issuer: 'Coursera Project Network',
    issueDate: new Date('2023-12-04'),
    credentialId: 'KFKEAFXM2EVB',
    imageUrl: '/documents/thumbs/coursera-tableau.webp',
    credentialUrl: 'https://coursera.org/verify/KFKEAFXM2EVB',
    category: 'COURSE',
    order: 6,
  },
  {
    ...mk(
      'Foreign language proficiency certificate — English, B2',
      'Chet tilini bilish darajasi to‘g‘risida sertifikat — ingliz tili, B2',
      'Сертификат о знании иностранного языка — английский, B2',
      'Yabancı dil yeterlilik sertifikası — İngilizce, B2'
    ),
    issuer: 'Agency for Assessment of Knowledge and Competences (Uzbekistan)',
    issueDate: new Date('2023-06-07'),
    imageUrl: '/documents/thumbs/b2-national.webp',
    credentialUrl: '/documents/awards/b2-national.pdf',
    category: 'LANGUAGE',
    order: 7,
  },
  {
    ...mk(
      'Regional English olympiad — diploma, 1st place',
      'Viloyat bo‘yicha ingliz tili fan olimpiadasi — darajali diplom, 1-o‘rin',
      'Областная олимпиада по английскому языку — диплом, 1 место',
      'Vilayet çapında İngilizce olimpiyatı — diploma, 1. sıra'
    ),
    issuer: 'Humanities Academy',
    issueDate: new Date('2022-06-05'),
    imageUrl: '/documents/thumbs/english-olympiad.webp',
    credentialUrl: '/documents/awards/english-olympiad.pdf',
    category: 'OLYMPIAD',
    order: 8,
  },
  {
    ...mk(
      'Regional mathematics olympiad — certificate of honour, 1st place',
      'Viloyat bo‘yicha matematika fanidan olimpiada — faxriy yorliq, 1-o‘rin',
      'Областная олимпиада по математике — почётная грамота, 1 место',
      'Vilayet çapında matematik olimpiyatı — onur belgesi, 1. sıra'
    ),
    issuer: 'Humanities Academy',
    issueDate: new Date('2024-09-20'),
    imageUrl: '/documents/thumbs/math-olympiad.webp',
    credentialUrl: '/documents/awards/math-olympiad.pdf',
    category: 'OLYMPIAD',
    order: 9,
  },
  {
    ...mk(
      'Motivation letter — Statistics Committee scholarship programme',
      'Motivatsion xat — Statistika qo‘mitasi stipendiya dasturi',
      'Мотивационное письмо — стипендиальная программа Комитета по статистике',
      'Motivasyon mektubu — İstatistik Komitesi burs programı'
    ),
    issuer: 'Tashkent State University of Economics, Samarkand branch',
    issueDate: new Date('2025-01-01'),
    imageUrl: '/documents/thumbs/motivation-letter.webp',
    credentialUrl: '/documents/awards/motivation-letter.pdf',
    category: 'DOCUMENT',
    order: 10,
  },
];

/* ---------------- Publication certificates (one per article) ---------------- */
// Dates as printed on the certificates; 1 January means "only the year is known".
const PUBLICATION_CERT_DATES = {
  1: '2025-02-26', 2: '2024-12-04', 3: '2024-12-08', 4: '2025-01-01', 5: '2025-05-08', 6: '2025-05-08',
  7: '2025-05-08', 8: '2025-04-22', 9: '2025-04-22', 10: '2025-04-22', 11: '2025-04-22',
};
const PUB_PREFIX = {
  en: 'Publication certificate',
  uz: 'Nashr sertifikati',
  ru: 'Сертификат о публикации',
  tr: 'Yayın sertifikası',
};

/* ---------------- Globe pins (8 countries) ---------------- */
const NOTE_GENERIC = {
  en: 'On every trip he strives to study in depth the history, culture, economic model, architecture and customs of the country.',
  uz: 'Har bir safar davomida u mazkur mamlakatlarning tarixi, madaniyati, iqtisodiy modeli, arxitekturasi hamda urf-odatlarini chuqur o‘rganishga intiladi.',
  ru: 'В каждой поездке он стремится глубоко изучить историю, культуру, экономическую модель, архитектуру и обычаи страны.',
  tr: 'Her seyahatinde ülkenin tarihini, kültürünü, ekonomik modelini, mimarisini ve geleneklerini derinlemesine incelemeye çalışır.',
};
const NOTE_HISTORY = {
  en: 'Left a special impression with its rich historical heritage.',
  uz: 'Boy tarixiy merosi bilan alohida taassurot qoldirgan.',
  ru: 'Особое впечатление произвело богатое историческое наследие.',
  tr: 'Zengin tarihî mirasıyla özel bir izlenim bıraktı.',
};
const NOTE_NATURE = {
  en: 'Drew his attention with its unique natural landscapes.',
  uz: 'Betakror tabiat manzaralari bilan e’tiborini tortgan.',
  ru: 'Привлекла уникальными природными пейзажами.',
  tr: 'Eşsiz doğa manzaralarıyla dikkatini çekti.',
};
const NOTE_FIN = {
  en: 'A world banking and financial centre — he got acquainted with its economic environment.',
  uz: 'Jahon bank-moliya markazi — iqtisodiy muhiti bilan yaqindan tanishgan.',
  ru: 'Мировой банковско-финансовый центр — он познакомился с его экономической средой.',
  tr: 'Dünya bankacılık ve finans merkezi — ekonomik ortamıyla yakından tanıştı.',
};
const NOTE_SWISS = {
  en: 'Unique natural landscapes and a world banking and financial centre.',
  uz: 'Betakror tabiat manzaralari va jahon bank-moliya markazi.',
  ru: 'Уникальные природные пейзажи и мировой банковско-финансовый центр.',
  tr: 'Eşsiz doğa manzaraları ve dünya bankacılık ve finans merkezi.',
};
const NOTE_HOME = {
  en: 'Homeland. Independent tour guide in Samarkand — introducing foreign visitors to the city’s centuries-old history.',
  uz: 'Tug‘ilgan yurt. Samarqandda mustaqil gid — xorijiy sayyohlarga shaharning ko‘p asrlik tarixini tanishtiradi.',
  ru: 'Родина. Независимый гид в Самарканде — знакомит иностранных гостей с многовековой историей города.',
  tr: 'Doğduğu yurt. Semerkant’ta bağımsız rehber — yabancı konuklara şehrin yüzyıllık tarihini tanıtır.',
};

const g = (code, en, uz, ru, tr, lat, lng, note, cover, city, category, order) => ({
  title: en,
  titleUz: uz,
  titleRu: ru,
  titleTr: tr,
  country: en,
  countryCode: code,
  city: city || null,
  latitude: lat,
  longitude: lng,
  description: note.en,
  descriptionUz: note.uz,
  descriptionRu: note.ru,
  descriptionTr: note.tr,
  category,
  coverImage: cover || null,
  photos: JSON.stringify(cover ? [cover] : []),
  status: 'PUBLISHED',
  featured: true,
  order,
});

const globe = [
  g('UZ', 'Uzbekistan', 'O‘zbekiston', 'Узбекистан', 'Özbekistan', 39.6542, 66.9597, NOTE_HOME, '/images/profile/freetour.webp', 'Samarkand', 'CULTURAL', 1),
  g('TR', 'Türkiye', 'Turkiya', 'Турция', 'Türkiye', 41.0082, 28.9784, NOTE_HISTORY, '/images/profile/travel-turkey.webp', null, 'CULTURAL', 2),
  g('DE', 'Germany', 'Germaniya', 'Германия', 'Almanya', 50.1109, 8.6821, NOTE_GENERIC, '/images/profile/travel-frankfurt.webp', 'Frankfurt', 'EXPEDITION', 3),
  g('FR', 'France', 'Fransiya', 'Франция', 'Fransa', 48.8566, 2.3522, NOTE_HISTORY, '/images/profile/travel-paris.webp', 'Paris', 'CULTURAL', 4),
  g('LU', 'Luxembourg', 'Lyuksemburg', 'Люксембург', 'Lüksemburg', 49.6116, 6.1319, NOTE_FIN, null, null, 'SCHOLARLY', 5),
  g('CH', 'Switzerland', 'Shveysariya', 'Швейцария', 'İsviçre', 46.8182, 8.2275, NOTE_SWISS, '/images/profile/travel-switzerland.webp', null, 'ALPINE', 6),
  g('IT', 'Italy', 'Italiya', 'Италия', 'İtalya', 41.9028, 12.4964, NOTE_NATURE, null, null, 'ALPINE', 7),
  g('MC', 'Monaco', 'Monako', 'Монако', 'Monako', 43.7384, 7.4246, NOTE_GENERIC, null, null, 'EXPEDITION', 8),
];

async function main() {
  console.log('Clearing placeholder content…');
  await prisma.publication.deleteMany();
  await prisma.certificate.deleteMany();
  await prisma.globeLocation.deleteMany();
  await prisma.destination.deleteMany();
  await prisma.visitedCountry.deleteMany();
  await prisma.timelineEvent.deleteMany();
  await prisma.audienceStat.deleteMany();

  console.log('Seeding publications…');
  for (const p of publications) {
    const n = String(p.n).padStart(2, '0');
    await prisma.publication.create({
      data: {
        title: p.title,
        authors: p.authors,
        journal: p.journal,
        year: p.year,
        doi: p.doi || null,
        link: `/documents/certificates/publication-cert-${n}.pdf`,
        pdfUrl: `/documents/articles/article-${n}.pdf`,
        abstract: p.abstract,
        tags: JSON.stringify(p.tags),
        citations: 0,
        featured: p.n === 2,
      },
    });
  }

  console.log('Seeding certificates…');
  for (const c of certificates) {
    await prisma.certificate.create({ data: { featured: true, ...c } });
  }

  console.log('Seeding publication certificates…');
  for (const p of publications) {
    const n = String(p.n).padStart(2, '0');
    await prisma.certificate.create({
      data: {
        title: `${PUB_PREFIX.en}: ${p.title}`,
        titleUz: `${PUB_PREFIX.uz}: ${p.title}`,
        titleRu: `${PUB_PREFIX.ru}: ${p.title}`,
        titleTr: `${PUB_PREFIX.tr}: ${p.title}`,
        issuer: p.journal.split(',')[0],
        issueDate: new Date(PUBLICATION_CERT_DATES[p.n]),
        imageUrl: `/documents/thumbs/publication-cert-${n}.webp`,
        credentialUrl: `/documents/certificates/publication-cert-${n}.pdf`,
        category: 'PUBLICATION',
        featured: true,
        order: 100 + p.n,
      },
    });
  }

  console.log('Seeding globe locations…');
  for (const l of globe) {
    await prisma.globeLocation.create({ data: { visitDate: new Date('2025-01-01'), ...l } });
  }

  console.log('Done.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
