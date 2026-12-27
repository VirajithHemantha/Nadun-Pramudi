import React, { useEffect, useState } from 'react';
import { Check, Link as LinkIcon, MessageSquare, Wand2 } from 'lucide-react';
import { INVITATION } from './invitation';
import { PREFIXES, buildGuestLink, formatDisplayName } from './guest';

const { first: groomName, second: brideName } = INVITATION.couple;

function buildMessage(displayName: string, link: string) {
  return `Dear ${displayName} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${groomName} & ${brideName}`;
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Fallback for browsers/contexts without the async clipboard API
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }
}

export default function Admin() {
  const [prefix, setPrefix] = useState<string>('Mr.');
  const [guestName, setGuestName] = useState('');
  const [generated, setGenerated] = useState<{ displayName: string; link: string; message: string } | null>(null);
  const [toast, setToast] = useState('');
  const [error, setError] = useState('');

  const liveDisplayName = formatDisplayName(prefix, guestName);

  // Any change to the inputs makes the last generated link stale.
  useEffect(() => {
    setGenerated(null);
  }, [prefix, guestName]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2000);
    return () => clearTimeout(t);
  }, [toast]);

  const generate = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!liveDisplayName) {
      setError('Please enter a guest name.');
      return;
    }
    setError('');
    const link = buildGuestLink(window.location.origin, liveDisplayName);
    setGenerated({ displayName: liveDisplayName, link, message: buildMessage(liveDisplayName, link) });
  };

  const copyLink = async () => {
    if (!generated) return;
    await copyText(generated.link);
    setToast('Link copied!');
  };

  const copyMessage = async () => {
    if (!generated) return;
    await copyText(generated.message);
    setToast('Message copied!');
  };

  const fieldClass =
    'w-full p-4 rounded-xl border border-[#C5D8FB] focus:outline-none focus:border-[#0066FF] bg-[#F2F7FF] text-[#333333] font-medium transition-colors';
  const labelClass = 'block text-sm font-bold text-[#1A4CA3] uppercase tracking-wider';

  return (
    <div className="min-h-[100dvh] bg-[#F2F7FF] p-4 md:p-12 font-sans text-[#12366F]">
      <div className="max-w-3xl mx-auto bg-white p-6 md:p-12 rounded-3xl shadow-xl border border-[#0066FF]/20">
        <h1 className="text-3xl md:text-4xl text-center font-['Playfair_Display'] text-[#0066FF] mb-2">{groomName} &amp; {brideName}</h1>
        <h2 className="text-xl text-center text-[#12366F] mb-8 tracking-widest font-bold">Invitation Link Generator</h2>

        <form onSubmit={generate} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label htmlFor="prefix" className={labelClass}>Select Prefix</label>
              <select id="prefix" value={prefix} onChange={(e) => setPrefix(e.target.value)} className={fieldClass}>
                {PREFIXES.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2 md:col-span-2">
              <label htmlFor="guestName" className={labelClass}>Guest Name</label>
              <input
                id="guestName"
                type="text"
                placeholder="e.g. Sanjaya"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className={fieldClass}
              />
            </div>
          </div>

          <div className="text-sm text-[#1A4CA3]">
            Greeting:{' '}
            {liveDisplayName ? (
              <span className="font-semibold text-[#12366F]">Dear {liveDisplayName} ❤️</span>
            ) : (
              <span className="italic text-gray-400">enter a guest name</span>
            )}
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex flex-col sm:flex-row gap-4 justify-end">
            <button
              type="submit"
              className="flex items-center justify-center gap-2 px-6 py-4 bg-[#12366F] text-white font-bold uppercase tracking-wider text-sm rounded-xl hover:bg-[#0B2550] transition-all shadow-lg"
            >
              <Wand2 className="w-5 h-5" />
              Generate Link
            </button>
            <button
              type="button"
              onClick={copyLink}
              disabled={!generated}
              className="flex items-center justify-center gap-2 px-6 py-4 bg-white border-2 border-[#0066FF] text-[#0066FF] font-bold uppercase tracking-wider text-sm rounded-xl hover:bg-[#0066FF] hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-[#0066FF]"
            >
              <LinkIcon className="w-5 h-5" />
              Copy Link Only
            </button>
            <button
              type="button"
              onClick={copyMessage}
              disabled={!generated}
              className="flex items-center justify-center gap-2 px-6 py-4 bg-[#0066FF] text-white font-bold uppercase tracking-wider text-sm rounded-xl hover:bg-[#0052CC] transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <MessageSquare className="w-5 h-5" />
              Copy Full Message
            </button>
          </div>
        </form>

        {generated && (
          <div className="mt-10 pt-8 border-t border-[#0066FF]/20 space-y-6">
            <div>
              <h3 className={`${labelClass} mb-3`}>Generated Link</h3>
              <a
                href={generated.link}
                target="_blank"
                rel="noreferrer"
                className="block break-all bg-[#F2F7FF] p-4 rounded-xl border border-[#C5D8FB] text-[#0066FF] font-medium hover:underline"
              >
                {generated.link}
              </a>
            </div>
            <div>
              <h3 className={`${labelClass} mb-3`}>Message Preview</h3>
              <div className="bg-[#F2F7FF] p-6 rounded-2xl border border-[#C5D8FB] whitespace-pre-wrap break-words text-sm md:text-base text-[#333333] leading-relaxed">
                {generated.message}
              </div>
            </div>
          </div>
        )}
      </div>

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 px-5 py-3 rounded-full bg-[#12366F] text-white text-sm font-semibold shadow-xl"
        >
          <Check className="w-4 h-4" />
          {toast}
        </div>
      )}
    </div>
  );
}
