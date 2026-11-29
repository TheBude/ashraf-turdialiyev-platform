import React from 'react';
import { redirect } from 'next/navigation';
import { getCurrentAdmin } from '@/lib/auth';
import prisma from '@/lib/prisma';
import ResearchManager from '@/components/admin/ResearchManager';

export const dynamic = 'force-dynamic';

export default async function AdminResearchPage() {
  const admin = await getCurrentAdmin();
  if (!admin) redirect('/admin/login');

  const rows = await prisma.publication.findMany({ orderBy: [{ year: 'desc' }, { createdAt: 'asc' }] });
  return <ResearchManager items={JSON.parse(JSON.stringify(rows))} />;
}
