import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/page-seo';
import AchievementsSection from '@/components/site/AchievementsSection';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale, 'certificates');
}

export default async function CertificatesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <div className="pt-20">
      <AchievementsSection locale={locale} full index="01" />
    </div>
  );
}
