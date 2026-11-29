'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, Trash2, Check, CheckCheck } from 'lucide-react';
import { toast } from 'sonner';
import { useAdminLanguage } from '@/context/AdminLanguageContext';
import { adminCopy } from './adminCopy';

interface Msg {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  isReplied: boolean;
  createdAt: string;
}

export default function MessagesManager({ items }: { items: Msg[] }) {
  const router = useRouter();
  const { adminLang } = useAdminLanguage();
  const c = adminCopy(adminLang);
  const [list, setList] = useState<Msg[]>(items);
  const [open, setOpen] = useState<string | null>(null);

  const patch = async (m: Msg, data: Partial<Msg>) => {
    const res = await fetch(`/api/contact/${m.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) return toast.error(c.common.error);
    setList((l) => l.map((x) => (x.id === m.id ? { ...x, ...data } : x)));
    router.refresh();
  };

  const toggleOpen = (m: Msg) => {
    const next = open === m.id ? null : m.id;
    setOpen(next);
    if (next && !m.isRead) patch(m, { isRead: true });
  };

  const remove = async (m: Msg) => {
    if (!window.confirm(c.common.confirmDelete)) return;
    const res = await fetch(`/api/contact/${m.id}`, { method: 'DELETE' });
    if (!res.ok) return toast.error(c.common.error);
    setList((l) => l.filter((x) => x.id !== m.id));
    toast.success(c.common.deleted);
    router.refresh();
  };

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="font-display text-3xl font-semibold">{c.messages.title}</h1>
        <p className="mt-2 text-sm text-mute">{c.messages.hint}</p>
      </div>

      {list.length === 0 ? (
        <div className="panel p-12 text-center text-mute">{c.common.empty}</div>
      ) : (
        <ul className="space-y-3">
          {list.map((m) => {
            const isOpen = open === m.id;
            return (
              <li key={m.id} className={`panel overflow-hidden ${!m.isRead ? '!border-turq/50' : ''}`}>
                <button onClick={() => toggleOpen(m)} className="w-full text-left p-5 flex items-center gap-4">
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${m.isRead ? 'bg-line/20' : 'bg-turq'}`} />
                  <div className="min-w-0 flex-1">
                    <p className={`text-sm truncate ${m.isRead ? '' : 'font-bold'}`}>{m.subject}</p>
                    <p className="text-xs text-mute truncate">
                      {m.name} · {m.email}
                    </p>
                  </div>
                  {m.isReplied && <span className="chip !text-turq !border-turq/40 hidden sm:inline-flex">{c.messages.replied}</span>}
                  <span className="text-[11px] font-mono text-mute shrink-0">{new Date(m.createdAt).toLocaleDateString()}</span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 border-t border-line/10 pt-4 space-y-4">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{m.message}</p>
                    <div className="flex flex-wrap gap-2">
                      <a href={`mailto:${m.email}?subject=Re: ${encodeURIComponent(m.subject)}`} className="btn-solid !py-2 !px-4 !text-xs">
                        <Mail className="w-3.5 h-3.5" /> {c.messages.reply}
                      </a>
                      <button onClick={() => patch(m, { isReplied: !m.isReplied })} className="btn-outline !py-2 !px-4 !text-xs">
                        <CheckCheck className="w-3.5 h-3.5" /> {c.messages.markReplied}
                      </button>
                      <button onClick={() => patch(m, { isRead: false })} className="btn-outline !py-2 !px-4 !text-xs">
                        <Check className="w-3.5 h-3.5" /> {c.messages.markUnread}
                      </button>
                      <button onClick={() => remove(m)} className="btn-outline !py-2 !px-4 !text-xs hover:!text-red-400 hover:!border-red-400/50">
                        <Trash2 className="w-3.5 h-3.5" /> {c.common.delete}
                      </button>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
