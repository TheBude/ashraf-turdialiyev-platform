'use client';

import React, { useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Pencil, Trash2, X, Upload, Loader2, ExternalLink, Search, FileText } from 'lucide-react';
import { toast } from 'sonner';
import { useAdminLanguage } from '@/context/AdminLanguageContext';
import { adminCopy } from './adminCopy';

export type FieldDef = {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'number' | 'date' | 'select' | 'file';
  options?: { value: string; label: string }[];
  accept?: string;
  wide?: boolean;
  required?: boolean;
  rows?: number;
};

interface Props {
  title: string;
  hint?: string;
  endpoint: string;
  uploadCategory: string;
  items: any[];
  fields: FieldDef[];
  emptyForm: Record<string, any>;
  /** form values -> API payload */
  toPayload?: (form: Record<string, any>) => Record<string, any>;
  /** DB item -> form values */
  toForm?: (item: any) => Record<string, any>;
  renderItem: (item: any) => { title: string; meta?: string; badge?: string; thumb?: string | null; href?: string | null };
  searchText?: (item: any) => string;
}

const input =
  'w-full rounded-2xl bg-ink border border-line/15 px-4 py-3 text-sm text-fg focus:outline-none focus:border-turq transition placeholder:text-mute/60';

export default function ContentManager({
  title,
  hint,
  endpoint,
  uploadCategory,
  items,
  fields,
  emptyForm,
  toPayload,
  toForm,
  renderItem,
  searchText,
}: Props) {
  const router = useRouter();
  const { adminLang } = useAdminLanguage();
  const c = adminCopy(adminLang);

  const [list, setList] = useState<any[]>(items);
  const [editing, setEditing] = useState<string | 'new' | null>(null);
  const [form, setForm] = useState<Record<string, any>>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const [q, setQ] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);
  const uploadKey = useRef<string>('');

  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return list;
    return list.filter((i) => (searchText ? searchText(i) : JSON.stringify(i)).toLowerCase().includes(s));
  }, [list, q, searchText]);

  const openNew = () => {
    setForm(emptyForm);
    setEditing('new');
  };
  const openEdit = (item: any) => {
    setForm(toForm ? toForm(item) : { ...item });
    setEditing(item.id);
  };

  const onUpload = async (file: File) => {
    const key = uploadKey.current;
    setUploading(key);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('category', uploadCategory);
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || c.common.error);
      setForm((f) => ({ ...f, [key]: data.url }));
    } catch (e: any) {
      toast.error(e.message || c.common.error);
    } finally {
      setUploading(null);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const body = toPayload ? toPayload(form) : form;
      const isNew = editing === 'new';
      const res = await fetch(isNew ? endpoint : `${endpoint}/${editing}`, {
        method: isNew ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || c.common.error);
      setList((l) => (isNew ? [data, ...l] : l.map((i) => (i.id === data.id ? data : i))));
      toast.success(c.common.saved);
      setEditing(null);
      router.refresh();
    } catch (err: any) {
      toast.error(err.message || c.common.error);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (item: any) => {
    if (!window.confirm(c.common.confirmDelete)) return;
    try {
      const res = await fetch(`${endpoint}/${item.id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error((await res.json()).error || c.common.error);
      setList((l) => l.filter((i) => i.id !== item.id));
      toast.success(c.common.deleted);
      router.refresh();
    } catch (err: any) {
      toast.error(err.message || c.common.error);
    }
  };

  const isImage = (u: string) => /\.(png|jpe?g|webp|gif)(\?|$)/i.test(u);

  return (
    <div className="max-w-6xl space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold">{title}</h1>
          {hint && <p className="mt-2 text-sm text-mute max-w-2xl">{hint}</p>}
        </div>
        <button onClick={openNew} className="btn-solid">
          <Plus className="w-4 h-4" /> {c.common.add}
        </button>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-mute" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={c.common.search} className={input + ' !pl-11 !rounded-full'} />
      </div>

      {shown.length === 0 ? (
        <div className="panel p-12 text-center text-mute">{c.common.empty}</div>
      ) : (
        <ul className="space-y-3">
          {shown.map((item) => {
            const r = renderItem(item);
            return (
              <li key={item.id} className="panel p-4 flex items-center gap-4">
                <div className="w-16 h-16 shrink-0 rounded-xl overflow-hidden bg-panel2 border border-line/10 flex items-center justify-center">
                  {r.thumb && isImage(r.thumb) ? (
                    <img src={r.thumb} alt="" className="w-full h-full object-cover object-top" loading="lazy" />
                  ) : (
                    <FileText className="w-5 h-5 text-mute" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-sm leading-snug line-clamp-2">{r.title}</p>
                  <p className="mt-1 text-xs text-mute truncate">{r.meta}</p>
                </div>
                {r.badge && <span className="chip hidden sm:inline-flex">{r.badge}</span>}
                <div className="flex items-center gap-1.5 shrink-0">
                  {r.href && (
                    <a href={r.href} target="_blank" rel="noopener noreferrer" className="icon-btn" title={c.common.open}>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  <button onClick={() => openEdit(item)} className="icon-btn" title={c.common.edit}>
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => remove(item)} className="icon-btn hover:!text-red-400 hover:!border-red-400/50" title={c.common.delete}>
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {/* hidden shared file input */}
      <input
        ref={fileRef}
        type="file"
        className="hidden"
        onChange={(e) => e.target.files?.[0] && onUpload(e.target.files[0])}
      />

      {editing && (
        <div className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm flex justify-end" onClick={() => setEditing(null)}>
          <form
            onSubmit={save}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl h-full bg-panel border-l border-line/10 overflow-y-auto p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold">{editing === 'new' ? c.common.add : c.common.edit}</h2>
              <button type="button" onClick={() => setEditing(null)} className="icon-btn" aria-label={c.common.cancel}>
                <X className="w-4 h-4" />
              </button>
            </div>

            {fields.map((f) => (
              <label key={f.key} className="block">
                <span className="block text-[11px] font-bold uppercase tracking-widest text-mute mb-2">
                  {f.label}
                  {!f.required && <span className="ml-2 normal-case tracking-normal font-normal opacity-70">({c.common.optional})</span>}
                </span>

                {f.type === 'textarea' ? (
                  <textarea
                    className={input + ' resize-y'}
                    rows={f.rows || 4}
                    required={f.required}
                    value={form[f.key] ?? ''}
                    onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  />
                ) : f.type === 'select' ? (
                  <select className={input} value={form[f.key] ?? ''} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}>
                    {f.options?.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                ) : f.type === 'file' ? (
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <input
                        className={input}
                        required={f.required}
                        placeholder="/uploads/… or https://…"
                        value={form[f.key] ?? ''}
                        onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                      />
                      <button
                        type="button"
                        className="btn-outline !px-4 shrink-0"
                        onClick={() => {
                          uploadKey.current = f.key;
                          if (fileRef.current) {
                            fileRef.current.accept = f.accept || 'image/*,application/pdf';
                            fileRef.current.click();
                          }
                        }}
                      >
                        {uploading === f.key ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                      </button>
                    </div>
                    {form[f.key] && isImage(form[f.key]) && (
                      <img src={form[f.key]} alt="" className="h-28 rounded-xl border border-line/10 object-cover" />
                    )}
                  </div>
                ) : (
                  <input
                    className={input}
                    type={f.type}
                    required={f.required}
                    value={form[f.key] ?? ''}
                    onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  />
                )}
              </label>
            ))}

            <div className="flex gap-3 pt-2 sticky bottom-0 bg-panel py-4">
              <button type="submit" disabled={saving} className="btn-solid disabled:opacity-60">
                {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                {saving ? c.common.saving : c.common.save}
              </button>
              <button type="button" onClick={() => setEditing(null)} className="btn-outline">
                {c.common.cancel}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
