'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useAdminLanguage } from '@/context/AdminLanguageContext';
import { adminCopy } from './adminCopy';

export default function AdminLogoutButton() {
  const router = useRouter();
  const { adminLang } = useAdminLanguage();
  const c = adminCopy(adminLang);
  const [busy, setBusy] = useState(false);

  const logout = async () => {
    setBusy(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      toast.success(c.signedOut);
      router.push('/admin/login');
      router.refresh();
    } catch {
      toast.error(c.common.error);
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      onClick={logout}
      disabled={busy}
      className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border border-line/15 text-xs font-semibold text-mute hover:text-red-400 hover:border-red-400/50 transition disabled:opacity-50"
      title={c.signOut}
    >
      {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <LogOut className="w-3.5 h-3.5" />}
      <span className="hidden sm:inline">{c.signOut}</span>
    </button>
  );
}
