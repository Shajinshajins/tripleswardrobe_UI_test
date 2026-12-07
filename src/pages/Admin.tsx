import { useRef, useState } from 'react';
import {
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  KeyRound,
  Loader2,
  Copy,
  Check,
  ExternalLink,
  RefreshCw,
  LogOut,
  FileSpreadsheet,
} from 'lucide-react';
import {
  getSavedSheetUrl,
  saveSheetUrl,
  loadProducts,
  buildSampleCsv,
  SAMPLE_SHEET_HEADERS,
} from '@/lib/products';
import { WHATSAPP_NUMBER } from '@/lib/products';

const ADMIN_PASSWORD = 'triples2024';

type Role = 'admin' | 'staff';

interface AdminProps {
  onDataChanged: () => void;
}

const PRESETS = [
  {
    label: 'Jewelry + Clothing catalog',
    headers: SAMPLE_SHEET_HEADERS,
    rows: [
      'JW-101,"Kundan Maang Tikka","Gold-plated kundan tikka with pearl drops",1450,1700,"https://images.pexels.com/photos/30328034/pexels-photo-30328034.jpeg?auto=compress&cs=tinysrgb&h=900&w=700",jewelry,"Maang Tikka",,4',
      'CL-101,"Chanderi Cotton Kurta","Handloom chanderi kurta with subtle zari border",1890,,"https://images.pexels.com/photos/7920194/pexels-photo-7920194.jpeg?auto=compress&cs=tinysrgb&h=900&w=700",clothing,Kurtas,"S|M|L|XL",7',
    ],
  },
];

export function Admin({ onDataChanged }: AdminProps) {
  const [unlocked, setUnlocked] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [attempts, setAttempts] = useState(0);

  const [sheetUrl, setSheetUrl] = useState(getSavedSheetUrl());
  const [status, setStatus] = useState('');
  const [syncing, setSyncing] = useState(false);
  const [copied, setCopied] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setUnlocked(true);
      setError('');
    } else {
      setAttempts((a) => a + 1);
      setError(
        attempts >= 2
          ? 'Still incorrect. The default password is "triples2024" — change it in src/pages/Admin.tsx before going live.'
          : 'Incorrect password. Please try again.'
      );
      setPassword('');
    }
  };

  const handleSaveUrl = async () => {
    saveSheetUrl(sheetUrl);
    setSyncing(true);
    setStatus('');
    await loadProducts();
    setSyncing(false);
    setStatus(
      sheetUrl.trim()
        ? 'Sheet link saved. Products now load from your Google Sheet.'
        : 'Sheet link cleared. Showing built-in sample products.'
    );
    onDataChanged();
  };

  const handleCopyCsv = async () => {
    try {
      await navigator.clipboard.writeText(buildSampleCsv());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatus('Could not copy — please select the text manually.');
    }
  };

  const handleCsvFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result ?? '');
      const lines = text.split(/\r?\n/).filter((l) => l.trim());
      if (lines.length === 0) {
        setStatus('That file looks empty.');
        return;
      }
      const header = lines[0].toLowerCase();
      if (!header.includes('id') || !header.includes('name') || !header.includes('price')) {
        setStatus('CSV must have columns: id, name, price, image, category, subcategory, sizes, stock, description, originalprice.');
        return;
      }
      saveSheetUrl('');
      setStatus(
        `Read ${lines.length - 1} row(s) from "${file.name}". This preview confirms the format — connect the Google Sheet above to publish these rows to the site.`
      );
      onDataChanged();
    };
    reader.readAsText(file);
  };

  if (!unlocked) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-ink px-4 text-cream">
        <div className="w-full max-w-sm">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-gold-400/40">
              <ShieldCheck size={28} className="text-gold-300" />
            </div>
            <h1 className="font-serif text-3xl">Back Office</h1>
            <p className="mt-2 text-xs tracking-widest text-gold-300 uppercase">
              Triple S War Board
            </p>
          </div>
          <form onSubmit={handleUnlock} className="flex flex-col gap-4">
            <div className="relative">
              <KeyRound
                size={16}
                className="absolute top-1/2 left-4 -translate-y-1/2 text-cream/40"
              />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                autoFocus
                className="w-full rounded-xl border border-cream/15 bg-cream/5 py-3 pr-11 pl-10 text-sm outline-none transition-colors placeholder:text-cream/40 focus:border-gold-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute top-1/2 right-3 -translate-y-1/2 p-1 text-cream/40 hover:text-cream"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {error && (
              <p className="rounded-lg bg-red-500/15 px-3 py-2 text-xs leading-relaxed text-red-300">
                {error}
              </p>
            )}
            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-gold-500 py-3 text-sm tracking-wider text-ink uppercase transition-all hover:bg-gold-400"
            >
              <Lock size={14} /> Unlock
            </button>
          </form>
          <p className="mt-6 text-center text-[11px] leading-relaxed text-cream/40">
            Admins manage the catalog. Staff view is read-only.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/95 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <ShieldCheck size={20} className="text-gold-600" />
            <div>
              <p className="font-serif text-lg leading-none">Back Office</p>
              <p className="text-[10px] tracking-widest text-ink-muted uppercase">
                Signed in as Admin
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/"
              className="rounded-full border border-ink/15 px-4 py-2 text-xs tracking-wider uppercase transition-colors hover:border-ink/40"
            >
              View Site
            </a>
            <button
              onClick={() => setUnlocked(false)}
              aria-label="Lock back office"
              className="flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs tracking-wider text-cream uppercase transition-colors hover:bg-gold-700"
            >
              <LogOut size={13} /> Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <section className="rounded-2xl bg-white p-5 ring-1 ring-ink/5 sm:p-6">
          <div className="flex items-start gap-3">
            <FileSpreadsheet size={22} className="mt-0.5 flex-shrink-0 text-gold-600" />
            <div>
              <h2 className="font-serif text-2xl">Product Source</h2>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                Your catalog lives in a Google Sheet. Publish it, paste the link
                below, and every change reflects on the site automatically.
              </p>
            </div>
          </div>

          <ol className="mt-5 flex flex-col gap-2 text-sm text-ink-soft">
            {[
              'Create a Google Sheet with the column headers shown below (one product per row).',
              'Share → Publish to web → publish as "Comma-separated values (.csv)".',
              'Paste either the published CSV link or the normal sheet link here and save.',
            ].map((step, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-gold-100 text-[11px] font-medium text-gold-800">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>

          <div className="mt-5 rounded-xl bg-cream-dark/70 p-4">
            <p className="mb-2 text-xs font-medium tracking-wider text-ink-soft uppercase">
              Required column headers
            </p>
            <code className="block overflow-x-auto rounded-lg bg-ink px-3 py-2.5 text-[11px] leading-relaxed text-gold-200">
              {SAMPLE_SHEET_HEADERS}
            </code>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                onClick={handleCopyCsv}
                className="flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3.5 py-1.5 text-xs transition-colors hover:border-ink/40"
              >
                {copied ? <Check size={13} className="text-green-600" /> : <Copy size={13} />}
                {copied ? 'Copied' : 'Copy sample CSV'}
              </button>
              <button
                onClick={() => fileRef.current?.click()}
                className="flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3.5 py-1.5 text-xs transition-colors hover:border-ink/40"
              >
                <FileSpreadsheet size={13} /> Test a CSV file
              </button>
              <input
                ref={fileRef}
                type="file"
                accept=".csv,text/csv"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleCsvFile(f);
                  e.target.value = '';
                }}
              />
            </div>
          </div>

          <label className="mt-5 block text-xs font-medium tracking-wider text-ink-soft uppercase">
            Google Sheet link
          </label>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            <input
              value={sheetUrl}
              onChange={(e) => setSheetUrl(e.target.value)}
              placeholder="https://docs.google.com/spreadsheets/d/..."
              className="flex-1 rounded-xl border border-ink/10 bg-white px-4 py-3 text-sm outline-none transition-colors placeholder:text-ink-muted focus:border-gold-400"
            />
            <button
              onClick={handleSaveUrl}
              disabled={syncing}
              className="flex items-center justify-center gap-2 rounded-xl bg-ink px-6 py-3 text-xs tracking-wider text-cream uppercase transition-colors hover:bg-gold-700 disabled:opacity-60"
            >
              {syncing ? <Loader2 size={14} className="animate-spin" /> : <RefreshCw size={14} />}
              {syncing ? 'Syncing' : 'Save & Sync'}
            </button>
          </div>

          {status && (
            <p className="mt-3 rounded-lg bg-gold-50 px-3 py-2 text-xs leading-relaxed text-gold-800 ring-1 ring-gold-200">
              {status}
            </p>
          )}

          <div className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-ink-muted">
            <ExternalLink size={13} className="mt-0.5 flex-shrink-0" />
            <p>
              The sheet must be shared as &ldquo;Anyone with the link can
              view&rdquo; (or published to the web) for the site to read it.
              Changes can take a few minutes to propagate through Google&apos;s
              cache.
            </p>
          </div>

          <details className="mt-4 rounded-xl border border-ink/10 bg-cream/60 p-4">
            <summary className="cursor-pointer text-xs font-medium tracking-wider text-ink-soft uppercase">
              Example rows
            </summary>
            <div className="mt-3 flex flex-col gap-3">
              {PRESETS.map((preset) => (
                <div key={preset.label}>
                  <p className="mb-1.5 text-[11px] text-ink-muted">{preset.label}</p>
                  <div className="flex flex-col gap-1">
                    {preset.rows.map((row, i) => (
                      <code
                        key={i}
                        className="block overflow-x-auto rounded-lg bg-ink px-3 py-2 text-[10px] leading-relaxed text-gold-100"
                      >
                        {row}
                      </code>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </details>
        </section>

        <section className="mt-6 rounded-2xl bg-white p-5 ring-1 ring-ink/5 sm:p-6">
          <h2 className="font-serif text-2xl">Store Settings</h2>
          <dl className="mt-4 flex flex-col gap-3 text-sm">
            <div className="flex flex-col gap-1 rounded-xl bg-cream-dark/60 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <dt className="text-ink-muted">WhatsApp order number</dt>
              <dd className="font-medium">+{WHATSAPP_NUMBER}</dd>
            </div>
            <div className="flex flex-col gap-1 rounded-xl bg-cream-dark/60 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <dt className="text-ink-muted">Order flow</dt>
              <dd className="font-medium">Cart → WhatsApp checkout</dd>
            </div>
          </dl>
          <p className="mt-3 text-[11px] leading-relaxed text-ink-muted">
            To change the WhatsApp number or admin password, update the values
            in the project configuration before publishing.
          </p>
        </section>
      </main>
    </div>
  );
}
