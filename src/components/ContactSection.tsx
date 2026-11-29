'use client';

import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Loader2, MapPin, Send } from 'lucide-react';
import { toast } from 'sonner';
import { useLanguage } from '@/context/LanguageContext';
import { FREETOUR_URL, ORCID, ORCID_URL, L, pick } from '@/content/profile';

const T = {
  title: { uz: 'Xabar yuborish', en: 'Send a message', ru: 'Отправить сообщение', tr: 'Mesaj gönder' } as L,
  lead: {
    uz: 'Hamkorlik, ilmiy muloqot yoki savollar uchun yozing.',
    en: 'Write to me about collaboration, research or questions.',
    ru: 'Пишите по вопросам сотрудничества, науки и других вопросов.',
    tr: 'İş birliği, bilimsel diyalog veya sorular için yazın.',
  } as L,
  name: { uz: 'Ismingiz', en: 'Your name', ru: 'Ваше имя', tr: 'Adınız' } as L,
  email: { uz: 'Elektron pochta', en: 'Email', ru: 'Эл. почта', tr: 'E-posta' } as L,
  subject: { uz: 'Mavzu', en: 'Subject', ru: 'Тема', tr: 'Konu' } as L,
  message: { uz: 'Xabar', en: 'Message', ru: 'Сообщение', tr: 'Mesaj' } as L,
  send: { uz: 'Yuborish', en: 'Send', ru: 'Отправить', tr: 'Gönder' } as L,
  sending: { uz: 'Yuborilmoqda…', en: 'Sending…', ru: 'Отправка…', tr: 'Gönderiliyor…' } as L,
  ok: { uz: 'Xabaringiz yuborildi. Rahmat!', en: 'Your message has been sent. Thank you!', ru: 'Сообщение отправлено. Спасибо!', tr: 'Mesajınız gönderildi. Teşekkürler!' } as L,
  err: { uz: 'Yuborib bo‘lmadi. Qayta urinib ko‘ring.', en: 'Could not send. Please try again.', ru: 'Не удалось отправить. Попробуйте ещё раз.', tr: 'Gönderilemedi. Lütfen tekrar deneyin.' } as L,
  where: { uz: 'Samarqand, O‘zbekiston', en: 'Samarkand, Uzbekistan', ru: 'Самарканд, Узбекистан', tr: 'Semerkant, Özbekistan' } as L,
};

export default function ContactSection() {
  const { lang } = useLanguage();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const field =
    'w-full rounded-2xl bg-panel border border-line/15 px-5 py-4 text-sm focus:outline-none focus:border-turq transition placeholder:text-mute/60';

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || pick(T.err, lang));
      setDone(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      toast.success(pick(T.ok, lang));
    } catch (err: any) {
      toast.error(err.message || pick(T.err, lang));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
      <div className="lg:col-span-5 space-y-8">
        <div>
          <p className="eyebrow">{pick(T.title, lang)}</p>
          <p className="mt-4 font-display text-2xl sm:text-3xl font-semibold leading-snug">{pick(T.lead, lang)}</p>
        </div>

        <ul className="space-y-3">
          <li className="panel p-5 flex items-center gap-4">
            <MapPin className="w-5 h-5 text-turq shrink-0" />
            <span className="text-sm font-semibold">{pick(T.where, lang)}</span>
          </li>
          <li>
            <a href={ORCID_URL} target="_blank" rel="noopener noreferrer" className="panel panel-hover p-5 flex items-center justify-between gap-4 group">
              <span className="flex items-center gap-4">
                <span className="w-9 h-9 rounded-full bg-[#A6CE39] text-white text-xs font-bold flex items-center justify-center">iD</span>
                <span className="font-mono text-sm font-semibold">{ORCID}</span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-mute group-hover:text-turq transition" />
            </a>
          </li>
          <li>
            <a href={FREETOUR_URL} target="_blank" rel="noopener noreferrer" className="panel panel-hover p-5 flex items-center justify-between gap-4 group">
              <span className="text-sm font-semibold">freetour.com — Samarkand</span>
              <ArrowUpRight className="w-4 h-4 text-mute group-hover:text-turq transition" />
            </a>
          </li>
        </ul>
      </div>

      <form onSubmit={submit} className="lg:col-span-7 space-y-4">
        {done && (
          <div className="flex items-center gap-3 rounded-2xl border border-turq/40 bg-turq/10 text-turq px-5 py-4 text-sm font-semibold">
            <CheckCircle2 className="w-5 h-5" /> {pick(T.ok, lang)}
          </div>
        )}
        <div className="grid sm:grid-cols-2 gap-4">
          <input required maxLength={100} className={field} placeholder={pick(T.name, lang)} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input required type="email" maxLength={200} className={field} placeholder={pick(T.email, lang)} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <input required maxLength={200} className={field} placeholder={pick(T.subject, lang)} value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
        <textarea required maxLength={5000} rows={7} className={field + ' resize-none'} placeholder={pick(T.message, lang)} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        <button type="submit" disabled={busy} className="btn-solid disabled:opacity-60">
          {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          {busy ? pick(T.sending, lang) : pick(T.send, lang)}
        </button>
      </form>
    </div>
  );
}
