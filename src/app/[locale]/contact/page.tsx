import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/page-seo';
import ContactSection from '@/components/ContactSection';
import SectionHeader from '@/components/site/SectionHeader';
import { UI, pick } from '@/content/profile';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale, 'contact');
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <div className="pt-32 sm:pt-40 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader index="01" eyebrow={pick(UI.nav.contact, locale)} title={pick(UI.sections.contact, locale)} />
        <div className="mt-14">
          <ContactSection />
        </div>
      </div>
    </div>
  );
}
