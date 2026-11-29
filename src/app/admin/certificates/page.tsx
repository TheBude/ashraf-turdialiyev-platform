import React from 'react';
import { redirect } from 'next/navigation';
import { getCurrentAdmin } from '@/lib/auth';
import prisma from '@/lib/prisma';
import CertificatesManager from '@/components/admin/CertificatesManager';

export const dynamic = 'force-dynamic';

export default async function AdminCertificatesPage() {
  const admin = await getCurrentAdmin();
  if (!admin) redirect('/admin/login');

  const rows = await prisma.certificate.findMany({ orderBy: [{ order: 'asc' }, { issueDate: 'desc' }] });
  return <CertificatesManager items={JSON.parse(JSON.stringify(rows))} />;
}
