import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/page-seo';
import AboutSection from '@/components/site/AboutSection';
import EducationSection from '@/components/site/EducationSection';
import SkillsSection from '@/components/site/SkillsSection';
import InterestsSection from '@/components/site/InterestsSection';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale, 'about');
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <div className="pt-20">
      <AboutSection locale={locale} />
      <EducationSection locale={locale} index="02" />
      <SkillsSection locale={locale} index="03" />
      <InterestsSection locale={locale} index="04" />
    </div>
  );
}
