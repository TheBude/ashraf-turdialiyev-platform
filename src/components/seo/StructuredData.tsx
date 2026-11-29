import React from 'react';

interface StructuredDataProps {
  siteUrl?: string;
}

export default function StructuredData({
  siteUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://ashrafturdialiyev.uz',
}: StructuredDataProps) {
  const cleanUrl = siteUrl.replace(/\/$/, '');

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${cleanUrl}/#person`,
    name: 'Ashraf Turdialiyev',
    givenName: 'Ashraf',
    familyName: 'Turdialiyev',
    additionalName: 'Ashrafjon',
    alternateName: [
      'Ashraf',
      'Turdialiyev',
      'Ashraf Turdialiev',
      'Ashraf Turdiyaliev',
      'Ashrafjon Turdialiyev',
      'Ashrafjon Turdiyaliev',
      'Asraf Turdialiyev',
      'Asraf Turdiyaliev',
      'Ашраф Турдиалиев',
      'Ашрафжон Турдиалиев',
      'Ашраф',
      'Турдиалиев',
    ],
    description:
      'Ashraf Turdialiyev — young finance specialist and researcher from Samarkand, Uzbekistan. Fields: finance, monetary policy, economic analysis, international cooperation, historical-cultural tourism. 15+ scientific articles; IELTS 6.5; Central Bank of Uzbekistan internship.',
    url: cleanUrl,
    image: `${cleanUrl}/images/ashraf-turdialiyev-avatar.jpg`,
    gender: 'https://schema.org/Male',
    birthDate: '2004-07-15',
    birthPlace: { '@type': 'Place', name: 'Sazag‘on, Nurobod district, Samarkand region, Uzbekistan' },
    nationality: {
      '@type': 'Country',
      name: 'Uzbekistan',
    },
    jobTitle: ['Finance student & researcher', 'Independent tour guide (Samarkand)'],
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Samarkand Institute of Economics and Service' },
    ],
    knowsLanguage: ['uz', 'en', 'ru', 'tr', 'de'],
    knowsAbout: [
      'Finance',
      'Monetary policy',
      'Economic analysis',
      'Inflation',
      'Taxation',
      'Central banking',
      'Islamic finance',
      'International cooperation',
      'Historical and cultural tourism',
    ],
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': cleanUrl,
    },
    sameAs: ['https://orcid.org/0009-0002-2708-9976'],
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${cleanUrl}/#website`,
    url: cleanUrl,
    name: 'Ashraf Turdialiyev Official Platform',
    alternateName: [
      'Ashraf Turdialiyev',
      'Ashraf Turdiyaliev',
      'Ashraf',
      'Turdialiyev',
      'Ашраф Турдиалиев',
      'Ashraf Turdialiyev Platform',
    ],
    description:
      'Personal website of Ashraf Turdialiyev: profile, achievements and certificates, research articles, professional experience, travel and an interactive 3D globe.',
    publisher: {
      '@id': `${cleanUrl}/#person`,
    },
    inLanguage: ['uz', 'en', 'ru', 'tr'],
  };

  const profilePageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${cleanUrl}/#profilepage`,
    url: cleanUrl,
    name: 'Ashraf Turdialiyev — Finance Specialist & Researcher',
    description:
      'Profile, achievements, research and travel of Ashraf Turdialiyev.',
    mainEntity: {
      '@id': `${cleanUrl}/#person`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />
    </>
  );
}
