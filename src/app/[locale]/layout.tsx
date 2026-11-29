import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { LanguageProvider } from '@/context/LanguageContext';
import { Language } from '@/lib/translations';

const NAME_VARIANTS = [
  'Ashraf Turdialiyev',
  'Ashraf',
  'Turdialiyev',
  'Ashrafjon Turdialiyev',
  'Ashraf Turdiyaliev',
  'Ashraf Turdialiev',
  'Ашраф Турдиалиев',
];

const META_TRANSLATIONS: Record<
  string,
  { title: string; description: string; keywords: string[] }
> = {
  uz: {
    title: 'Ashraf Turdialiyev — Moliya mutaxassisi va tadqiqotchi',
    description:
      'Ashraf Turdialiyev — moliya, monetar siyosat va iqtisodiy tahlil yo‘nalishidagi yosh tadqiqotchi: 15 dan ortiq ilmiy maqola, IELTS 6.5, Markaziy bank amaliyoti, xalqaro sayohatlar va 3D globus.',
    keywords: [...NAME_VARIANTS, 'moliya', 'monetar siyosat', 'iqtisodiy tahlil', 'tadqiqotchi', 'Samarqand', 'Markaziy bank', 'ilmiy maqolalar'],
  },
  en: {
    title: 'Ashraf Turdialiyev — Finance Specialist & Researcher',
    description:
      'Ashraf Turdialiyev — young researcher in finance, monetary policy and economic analysis from Samarkand: 15+ scientific articles, IELTS 6.5, Central Bank internship, international travel and an interactive 3D globe.',
    keywords: [...NAME_VARIANTS, 'finance', 'monetary policy', 'economic analysis', 'researcher', 'Samarkand', 'Central Bank of Uzbekistan', 'IELTS'],
  },
  ru: {
    title: 'Ашраф Турдиалиев — специалист по финансам и исследователь',
    description:
      'Ашраф Турдиалиев — молодой исследователь в области финансов, монетарной политики и экономического анализа из Самарканда: более 15 научных статей, IELTS 6.5, стажировка в Центральном банке, путешествия и 3D-глобус.',
    keywords: [...NAME_VARIANTS, 'финансы', 'монетарная политика', 'экономический анализ', 'исследователь', 'Самарканд', 'Центральный банк Узбекистана'],
  },
  tr: {
    title: 'Ashraf Turdialiyev — Finans Uzmanı ve Araştırmacı',
    description:
      'Ashraf Turdialiyev — Semerkant’lı, finans, para politikası ve ekonomik analiz alanında genç araştırmacı: 15’ten fazla bilimsel makale, IELTS 6.5, Merkez Bankası stajı, uluslararası seyahatler ve 3D küre.',
    keywords: [...NAME_VARIANTS, 'finans', 'para politikası', 'ekonomik analiz', 'araştırmacı', 'Semerkant', 'Özbekistan Merkez Bankası'],
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const meta = META_TRANSLATIONS[locale] || META_TRANSLATIONS.en;

  return {
    title: {
      default: meta.title,
      template: `%s | Ashraf Turdialiyev`,
    },
    description: meta.description,
    keywords: meta.keywords,
    authors: [{ name: 'Ashraf Turdialiyev' }],
    // NOTE: canonical/hreflang are set per page (see src/lib/page-seo.ts).
    // A layout-level canonical would point every sub-page at the home page.
    metadataBase: new URL('https://ashrafturdialiyev.uz'),
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `https://ashrafturdialiyev.uz/${locale}`,
      type: 'website',
      siteName: 'Ashraf Turdialiyev Platform',
      images: [
        {
          url: '/images/og-image.jpg',
          width: 1200,
          height: 630,
          alt: meta.title,
        },
      ],
      locale: locale === 'uz' ? 'uz_UZ' : locale === 'ru' ? 'ru_RU' : locale === 'tr' ? 'tr_TR' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: ['/images/og-image.jpg'],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const activeLocale: Language = ['uz', 'en', 'ru', 'tr'].includes(locale)
    ? (locale as Language)
    : 'uz';

  return (
    <LanguageProvider initialLocale={activeLocale}>
      <div className="min-h-screen bg-ink text-fg flex flex-col overflow-x-clip selection:bg-turq selection:text-ink">
        <Header />
        <main className="flex-1 relative z-10">{children}</main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
