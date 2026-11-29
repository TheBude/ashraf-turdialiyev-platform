'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Lock, Mail, Loader2, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import ThemeSwitcher from '@/components/ui/ThemeSwitcher';

type AdminLang = 'uz' | 'en';

const T = {
  uz: {
    back: 'Saytga qaytish',
    title: 'Boshqaruv paneliga kirish',
    subtitle: 'Faqat sayt egasi uchun.',
    email: 'Elektron pochta',
    password: 'Parol',
    submit: 'Kirish',
    ok: 'Muvaffaqiyatli kirdingiz.',
    fail: 'Kirib bo‘lmadi. Pochta yoki parolni tekshiring.',
  },
  en: {
    back: 'Back to site',
    title: 'Sign in to the admin panel',
    subtitle: 'For the site owner only.',
    email: 'Email',
    password: 'Password',
    submit: 'Sign in',
    ok: 'Signed in.',
    fail: 'Could not sign in. Check your email and password.',
  },
};

export default function AdminLoginPage() {
  const router = useRouter();
  const [lang, setLang] = useState<AdminLang>('uz');
  const t = T[lang];
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || t.fail);
      toast.success(t.ok);
      router.push('/admin');
      router.refresh();
    } catch (err: any) {
      setError(err.message || t.fail);
    } finally {
      setLoading(false);
    }
  };

  const field =
    'w-full h-12 rounded-2xl bg-ink border border-line/15 pl-11 pr-4 text-sm focus:outline-none focus:border-turq transition';

  return (
    <div className="min-h-screen bg-ink text-fg font-body flex items-center justify-center p-4 relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 lattice opacity-60 [mask-image:radial-gradient(ellipse_at_50%_30%,black,transparent_70%)]" />
      <div aria-hidden className="absolute -top-40 -right-40 w-[50vw] h-[50vw] rounded-full bg-turq/20 blur-[120px]" />
      <div aria-hidden className="absolute -bottom-40 -left-40 w-[40vw] h-[40vw] rounded-full bg-brass/15 blur-[120px]" />

      <div className="relative w-full max-w-md panel p-8 sm:p-10 shadow-2xl space-y-7">
        <div className="flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold text-mute hover:text-turq transition">
            <ArrowLeft className="w-3.5 h-3.5" /> {t.back}
          </Link>
          <div className="flex items-center gap-2">
            <ThemeSwitcher compact />
            <div className="flex items-center p-1 rounded-full border border-line/15">
              {(['uz', 'en'] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase transition ${lang === l ? 'bg-turq text-ink' : 'text-mute hover:text-fg'}`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center">
          <span className="mx-auto w-16 h-16 rounded-full overflow-hidden ring-2 ring-turq/60 block">
            <img src="/images/ashraf-turdialiyev-avatar.jpg" alt="" className="w-full h-full object-cover" />
          </span>
          <h1 className="mt-5 font-display text-xl sm:text-2xl font-semibold">{t.title}</h1>
          <p className="mt-2 text-sm text-mute">{t.subtitle}</p>
        </div>

        <form onSubmit={submit} className="space-y-4">
          {error && (
            <div className="flex items-start gap-2.5 rounded-2xl border border-red-400/40 bg-red-400/10 text-red-400 px-4 py-3 text-sm">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <label className="block">
            <span className="block text-[11px] font-bold uppercase tracking-widest text-mute mb-2">{t.email}</span>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-mute" />
              <input type="email" required autoComplete="username" className={field} value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          </label>

          <label className="block">
            <span className="block text-[11px] font-bold uppercase tracking-widest text-mute mb-2">{t.password}</span>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-mute" />
              <input
                type={show ? 'text' : 'password'}
                required
                autoComplete="current-password"
                className={field + ' pr-12'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button type="button" onClick={() => setShow((v) => !v)} className="absolute right-4 top-1/2 -translate-y-1/2 text-mute hover:text-fg" aria-label="Show password">
                {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </label>

          <button type="submit" disabled={loading} className="btn-solid w-full justify-center disabled:opacity-60">
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {t.submit}
          </button>
        </form>
      </div>
    </div>
  );
}
