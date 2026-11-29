import React from 'react';
import type { Metadata } from 'next';
import { buildHomeMetadata } from '@/lib/page-seo';
import Hero from '@/components/site/Hero';
import StatsStrip from '@/components/site/StatsStrip';
import Marquee from '@/components/site/Marquee';
import AboutSection from '@/components/site/AboutSection';
import EducationSection from '@/components/site/EducationSection';
import AchievementsSection from '@/components/site/AchievementsSection';
import ExperienceSection from '@/components/site/ExperienceSection';
import ResearchSection from '@/components/site/ResearchSection';
import SkillsSection from '@/components/site/SkillsSection';
import InterestsSection from '@/components/site/InterestsSection';
import TravelSection from '@/components/site/TravelSection';
import { UI, pick } from '@/content/profile';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildHomeMetadata(locale);
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const keywords = pick(UI.hero.focus, locale).split(' · ');

  return (
    <>
      <Hero locale={locale} />
      <StatsStrip locale={locale} />
      <Marquee items={keywords} />
      <AboutSection locale={locale} />
      <EducationSection locale={locale} />
      <AchievementsSection locale={locale} />
      <ExperienceSection locale={locale} />
      <ResearchSection locale={locale} />
      <SkillsSection locale={locale} />
      <InterestsSection locale={locale} />
      <TravelSection locale={locale} />
    </>
  );
}
