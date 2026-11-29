import React from 'react';
import { redirect } from 'next/navigation';
import { getCurrentAdmin } from '@/lib/auth';
import prisma from '@/lib/prisma';
import AdminOverviewClient from '@/components/admin/AdminOverviewClient';

export const dynamic = 'force-dynamic';

export default async function AdminOverviewPage() {
  const admin = await getCurrentAdmin();
  if (!admin) redirect('/admin/login');

  const [publications, certificates, globe, media, unread, recent] = await Promise.all([
    prisma.publication.count(),
    prisma.certificate.count(),
    prisma.globeLocation.count(),
    prisma.mediaAsset.count(),
    prisma.contactMessage.count({ where: { isRead: false } }),
    prisma.contactMessage.findMany({ orderBy: { createdAt: 'desc' }, take: 4 }),
  ]);

  return (
    <AdminOverviewClient
      counts={{ publications, certificates, globe, media, unread }}
      recent={recent.map((m) => ({
        id: m.id,
        name: m.name,
        subject: m.subject,
        isRead: m.isRead,
        createdAt: m.createdAt.toISOString(),
      }))}
    />
  );
}
