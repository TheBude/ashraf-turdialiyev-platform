import type { Metadata } from 'next';

export const SITE_URL = 'https://ashrafturdialiyev.uz';

const LOCALES = ['uz', 'en', 'ru', 'tr'] as const;
type Locale = (typeof LOCALES)[number];

const OG_LOCALE: Record<Locale, string> = {
  uz: 'uz_UZ',
  en: 'en_US',
  ru: 'ru_RU',
  tr: 'tr_TR',
};

export type PageKey =
  | 'about'
  | 'certificates'
  | 'contact'
  | 'experience'
  | 'globe'
  | 'research'
  | 'travels';

type Copy = { title: string; description: string };

// Page titles do NOT include the site name: the root layout title template
// appends " | Ashraf Turdialiyev" automatically.
const PAGE_COPY: Record<PageKey, Record<Locale, Copy>> = {
  about: {
    uz: { title: 'Men haqimda: ta’lim, ko‘nikmalar, qiziqishlar', description: 'Ashraf Turdialiyevning tarjimai holi: Samarqand iqtisodiyot va servis instituti, til bilish darajasi (IELTS 6.5), ko‘nikmalar va qiziqishlar.' },
    en: { title: 'About: education, skills and interests', description: 'Biography of Ashraf Turdialiyev: Samarkand Institute of Economics and Service, language levels (IELTS 6.5), skills and interests.' },
    ru: { title: 'Обо мне: образование, навыки, интересы', description: 'Биография Ашрафа Турдиалиева: Самаркандский институт экономики и сервиса, уровень языков (IELTS 6.5), навыки и интересы.' },
    tr: { title: 'Hakkımda: eğitim, beceriler ve ilgi alanları', description: 'Ashraf Turdialiyev’in biyografisi: Semerkant Ekonomi ve Hizmet Enstitüsü, dil seviyeleri (IELTS 6.5), beceriler ve ilgi alanları.' },
  },
  certificates: {
    uz: { title: 'Yutuqlar va sertifikatlar', description: 'IELTS 6.5, moliya olimpiadasida 1-o‘rin, Zakovat-QUIZ, Coursera va boshqa diplom va sertifikatlar.' },
    en: { title: 'Achievements and certificates', description: 'IELTS 6.5, 1st place in a finance olympiad, Zakovat-QUIZ, Coursera and other diplomas and certificates.' },
    ru: { title: 'Достижения и сертификаты', description: 'IELTS 6.5, 1 место на олимпиаде по финансам, Zakovat-QUIZ, Coursera и другие дипломы и сертификаты.' },
    tr: { title: 'Başarılar ve sertifikalar', description: 'IELTS 6.5, finans olimpiyatında 1. lik, Zakovat-QUIZ, Coursera ve diğer diploma ve sertifikalar.' },
  },
  experience: {
    uz: { title: 'Kasbiy faoliyat va tajriba', description: 'Markaziy bank Samarqand boshqarmasida amaliyot, Samarqandda mustaqil gid, xalqaro hamkorlik bo‘limi va ta’lim markazidagi tajriba.' },
    en: { title: 'Professional experience', description: 'Internship at the Central Bank’s Samarkand office, independent guide in Samarkand, international cooperation department and teaching experience.' },
    ru: { title: 'Профессиональный опыт', description: 'Стажировка в Самаркандском управлении Центрального банка, независимый гид в Самарканде, отдел международного сотрудничества и преподавание.' },
    tr: { title: 'Mesleki deneyim', description: 'Merkez Bankası Semerkant müdürlüğünde staj, Semerkant’ta bağımsız rehberlik, uluslararası iş birliği bölümü ve eğitmenlik deneyimi.' },
  },
  research: {
    uz: { title: 'Ilmiy maqolalar va tadqiqotlar', description: 'Moliya, inflyatsiya, soliq va monetar siyosat bo‘yicha 15 dan ortiq ilmiy maqola. PDF, DOI va nashr sertifikatlari.' },
    en: { title: 'Research articles', description: 'More than 15 scientific articles on finance, inflation, taxation and monetary policy, with PDFs, DOIs and publication certificates.' },
    ru: { title: 'Научные статьи', description: 'Более 15 научных статей по финансам, инфляции, налогам и монетарной политике: PDF, DOI и сертификаты публикаций.' },
    tr: { title: 'Bilimsel makaleler', description: 'Finans, enflasyon, vergi ve para politikası üzerine 15’ten fazla bilimsel makale; PDF, DOI ve yayın sertifikaları.' },
  },
  travels: {
    uz: { title: 'Xalqaro sayohatlar', description: 'Ashraf Turdialiyev bo‘lgan 8 ta davlat: O‘zbekiston, Turkiya, Germaniya, Fransiya, Lyuksemburg, Shveysariya, Italiya va Monako.' },
    en: { title: 'International travel', description: 'The 8 countries Ashraf Turdialiyev has visited: Uzbekistan, Türkiye, Germany, France, Luxembourg, Switzerland, Italy and Monaco.' },
    ru: { title: 'Международные путешествия', description: '8 стран, где побывал Ашраф Турдиалиев: Узбекистан, Турция, Германия, Франция, Люксембург, Швейцария, Италия и Монако.' },
    tr: { title: 'Uluslararası seyahatler', description: 'Ashraf Turdialiyev’in bulunduğu 8 ülke: Özbekistan, Türkiye, Almanya, Fransa, Lüksemburg, İsviçre, İtalya ve Monako.' },
  },
  globe: {
    uz: { title: 'Interaktiv 3D globus', description: 'Tashrif buyurilgan 8 davlatni ko‘rsatuvchi interaktiv 3D Yer shari.' },
    en: { title: 'Interactive 3D globe', description: 'An interactive 3D Earth globe showing the 8 countries visited.' },
    ru: { title: 'Интерактивный 3D-глобус', description: 'Интерактивный 3D-глобус с 8 посещёнными странами.' },
    tr: { title: 'Etkileşimli 3D küre', description: 'Ziyaret edilen 8 ülkeyi gösteren etkileşimli 3D Dünya küresi.' },
  },
  contact: {
    uz: { title: 'Aloqa', description: 'Hamkorlik, ilmiy muloqot yoki savollar uchun Ashraf Turdialiyevga xabar yuboring.' },
    en: { title: 'Contact', description: 'Send a message to Ashraf Turdialiyev about collaboration, research or questions.' },
    ru: { title: 'Контакты', description: 'Напишите Ашрафу Турдиалиеву по вопросам сотрудничества, науки и других вопросов.' },
    tr: { title: 'İletişim', description: 'İş birliği, bilimsel diyalog veya sorular için Ashraf Turdialiyev’e mesaj gönderin.' },
  },
};

export function normalizeLocale(locale: string): Locale {
  return (LOCALES as readonly string[]).includes(locale) ? (locale as Locale) : 'uz';
}

/** Self-referencing canonical + hreflang alternates for one page. */
export function localizedAlternates(locale: string, path = '') {
  const loc = normalizeLocale(locale);
  const suffix = path ? `/${path}` : '';
  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[l] = `/${l}${suffix}`;
  languages['x-default'] = `/uz${suffix}`;
  return { canonical: `/${loc}${suffix}`, languages };
}

function socialMeta(
  locale: Locale,
  path: string,
  title: string,
  description: string,
  image = '/images/og-image.jpg',
  type: 'website' | 'article' = 'website'
): Pick<Metadata, 'openGraph' | 'twitter'> {
  const suffix = path ? `/${path}` : '';
  return {
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${locale}${suffix}`,
      type,
      siteName: 'Ashraf Turdialiyev Platform',
      images: [{ url: image, width: 1200, height: 630, alt: title }],
      locale: OG_LOCALE[locale],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

/** Metadata for a static page: unique title/description + correct canonical. */
export function buildPageMetadata(locale: string, page: PageKey): Metadata {
  const loc = normalizeLocale(locale);
  const { title, description } = PAGE_COPY[page][loc];
  return {
    title,
    description,
    alternates: localizedAlternates(loc, page),
    ...socialMeta(loc, page, title, description),
  };
}

/** Home page: keeps the layout's default title, only fixes canonical/hreflang. */
export function buildHomeMetadata(locale: string): Metadata {
  return { alternates: localizedAlternates(locale, '') };
}
