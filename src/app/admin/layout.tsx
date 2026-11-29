import React from 'react';
import { getCurrentAdmin } from '@/lib/auth';
import { AdminLanguageProvider } from '@/context/AdminLanguageContext';
import AdminHeaderClient from '@/components/admin/AdminHeaderClient';
import AdminSidebarClient from '@/components/admin/AdminSidebarClient';

export const metadata = {
  title: 'Admin | Ashraf Turdialiyev',
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await getCurrentAdmin();

  return (
    <AdminLanguageProvider>
      <div className="admin-skin min-h-screen bg-ink text-fg font-body flex flex-col">
        {admin && <AdminHeaderClient admin={admin} />}
        <div className="flex-1 flex flex-col md:flex-row">
          {admin && <AdminSidebarClient />}
          <main className="flex-1 min-w-0 p-4 sm:p-8 lg:p-10">{children}</main>
        </div>
      </div>
    </AdminLanguageProvider>
  );
}
