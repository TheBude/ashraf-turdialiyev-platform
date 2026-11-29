import type { Metadata } from 'next';
import './globals.css';
import { Manrope, Unbounded } from 'next/font/google';
import { Toaster } from 'sonner';
import { LanguageProvider } from '@/context/LanguageContext';
import { ThemeProvider } from '@/context/ThemeContext';
import StructuredData from '@/components/seo/StructuredData';

const manrope = Manrope({ subsets: ['latin', 'latin-ext', 'cyrillic'], variable: '--font-body', display: 'swap' });
const unbounded = Unbounded({ subsets: ['latin', 'latin-ext', 'cyrillic'], variable: '--font-display', display: 'swap', weight: ['400', '500', '600', '700'] });

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://ashrafturdialiyev.uz';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Ashraf Turdialiyev | Finance Specialist & Researcher',
    template: '%s | Ashraf Turdialiyev',
  },
  description:
    'Official personal brand platform of Ashraf Turdialiyev (Ashraf Turdiyaliev / Ашраф Турдиалиев): young researcher in finance, monetary policy and economic analysis from Samarkand, Uzbekistan.',
  keywords: [
    // Exact and single-word keywords
    'Ashraf Turdialiyev',
    'Ashraf',
    'Turdialiyev',
    'Ashrafjon Turdialiyev',
    'Ashrafjon',
    // Common alternative spellings and misspellings
    'Ashraf Turdiyaliev',
    'Ashraf Turdialiev',
    'Asraf Turdialiyev',
    'Asraf Turdiyaliev',
    'Ashraf Turdyaliev',
    // Cyrillic (Uzbek & Russian)
    'Ашраф Турдиалиев',
    'Ашрафжон Турдиалиев',
    'Ашраф Турдиялиев',
    'Ашраф',
    'Турдиалиев',
    // Topical & Professional Keywords
    'Finance researcher Uzbekistan',
    'Samarkand',
    'Ashraf Turdialiyev Portfolio',
    'Ashraf Turdialiyev Official Website',
  ],
  authors: [{ name: 'Ashraf Turdialiyev', url: siteUrl }],
  creator: 'Ashraf Turdialiyev',
  publisher: 'Ashraf Turdialiyev',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      'uz-UZ': `${siteUrl}/uz`,
      'en-US': `${siteUrl}/en`,
      'ru-RU': `${siteUrl}/ru`,
      'tr-TR': `${siteUrl}/tr`,
    },
  },
  openGraph: {
    title: 'Ashraf Turdialiyev | Finance Specialist & Researcher',
    description:
      'Official personal brand platform of Ashraf Turdialiyev (Ashraf Turdiyaliev / Ашраф Турдиалиев): young researcher in finance, monetary policy and economic analysis from Samarkand, Uzbekistan.',
    url: siteUrl,
    type: 'profile',
    firstName: 'Ashraf',
    lastName: 'Turdialiyev',
    gender: 'male',
    username: 'ashrafturdialiyev',
    locale: 'uz_UZ',
    alternateLocale: ['en_US', 'ru_RU', 'tr_TR'],
    siteName: 'Ashraf Turdialiyev',
    images: [
      {
        url: '/images/ashraf-turdialiyev-avatar.jpg',
        width: 1200,
        height: 630,
        alt: 'Ashraf Turdialiyev — Finance Specialist & Researcher',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ashraf Turdialiyev | Finance Specialist & Researcher',
    description:
      'Young researcher in finance, monetary policy and economic analysis from Samarkand, Uzbekistan.',
    images: ['/images/ashraf-turdialiyev-avatar.jpg'],
    
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION || '3180fe00f463381c',
  },
};

const themeScript = `
  (function() {
    try {
      var match = document.cookie.match(new RegExp('(^| )ashraf_theme=([^;]+)'));
      var cookieTheme = match ? match[2] : null;
      var storedTheme = localStorage.getItem('ashraf_theme');
      var theme = cookieTheme || storedTheme || 'dark';
      var isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
      if (isDark) {
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
      } else {
        document.documentElement.classList.add('light');
        document.documentElement.classList.remove('dark');
      }
    } catch(e) {}
  })();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark scroll-smooth ${manrope.variable} ${unbounded.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <StructuredData />
      </head>
      <body className="grain min-h-screen bg-ink text-fg font-body antialiased selection:bg-turq selection:text-ink transition-colors duration-300">
        <ThemeProvider>
          <LanguageProvider>
            {children}
            <Toaster position="top-right" richColors />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
