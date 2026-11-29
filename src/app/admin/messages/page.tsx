import React from 'react';
import { redirect } from 'next/navigation';
import { getCurrentAdmin } from '@/lib/auth';
import prisma from '@/lib/prisma';
import MessagesManager from '@/components/admin/MessagesManager';

export const dynamic = 'force-dynamic';

export default async function AdminMessagesPage() {
  const admin = await getCurrentAdmin();
  if (!admin) redirect('/admin/login');

  const rows = await prisma.contactMessage.findMany({ orderBy: { createdAt: 'desc' } });
  return <MessagesManager items={JSON.parse(JSON.stringify(rows))} />;
}
