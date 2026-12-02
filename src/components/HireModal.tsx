import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Phone, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HireModalProps {
  open: boolean;
  onClose: () => void;
}

const NEED_OPTIONS = [
  'Full-Stack Web Platform',
  'AI / Gemini LLM Integration',
  'UX & Performance Audit',
  'Event / Campus Portal',
  'Internship / Software Role',
];

const TIMELINE_OPTIONS = ['Immediate / ASAP', '2 – 4 Weeks', '1 – 3 Months', 'Exploring'];

export const HireModal: React.FC<HireModalProps> = ({ open, onClose }) => {
  const [step, setStep] = useState(1);
  const [need, setNeed] = useState(NEED_OPTIONS[0]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const briefText = `Hi Rynal,\n\nName: ${name || '(Not provided)'}\nEmail: ${email || '(Not provided)'}\nNeed: ${need}\nTimeline: ${timeline}\n\nDetails:\n${details || 'Looking forward to discussing this with you.'}`;
  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(`[${need}] Inquiry`)}&body=${encodeURIComponent(briefText)}`;

  const copyBrief = () => {
    navigator.clipboard?.writeText(briefText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      id="modal"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 backdrop-blur-md p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Hire Rynal D'Souza"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl rounded-[2rem] border border-[var(--line)] bg-[var(--panel)] p-6 sm:p-8 text-[var(--fg)] shadow-2xl rv"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Top Step Meta */}
        <div className="flex items-center gap-2 text-xs font-mono-label text-[var(--muted)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--live-green)]" />
          <span>HIRE ME · {step} OF 4</span>
        </div>
        <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight">
          {step === 1 && 'Tell me what you need built.'}
          {step === 2 && 'What is your timeline?'}
          {step === 3 && 'Share your details.'}
          {step === 4 && 'Ready to send.'}
        </h2>

        {/* Progress Bar */}
        <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-[var(--surface)]">
          <div
            className="h-full rounded-full bg-[var(--fg)] transition-all duration-300"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>

        {/* Step Content */}
        <div className="mt-6">
          {step === 1 && (
            <div className="space-y-2.5">
              {NEED_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setNeed(opt)}
                  className={`flex w-full items-center justify-between rounded-full border px-5 py-3 text-sm font-medium transition cursor-pointer ${
                    need === opt
                      ? 'border-[var(--fg)] bg-[var(--fg)] text-[var(--background)]'
                      : 'border-[var(--line)] bg-[var(--background)]/40 text-[var(--fg)] hover:border-[var(--muted)]'
                  }`}
                >
                  <span>{opt}</span>
                  <span
                    className={`h-3.5 w-3.5 rounded-full border ${
                      need === opt ? 'border-[var(--background)] bg-[var(--live-green)]' : 'border-[var(--muted)]'
                    }`}
                  />
                </button>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-2.5">
              {TIMELINE_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setTimeline(opt)}
                  className={`flex w-full items-center justify-between rounded-full border px-5 py-3 text-sm font-medium transition cursor-pointer ${
                    timeline === opt
                      ? 'border-[var(--fg)] bg-[var(--fg)] text-[var(--background)]'
                      : 'border-[var(--line)] bg-[var(--background)]/40 text-[var(--fg)] hover:border-[var(--muted)]'
                  }`}
                >
                  <span>{opt}</span>
                  <span
                    className={`h-3.5 w-3.5 rounded-full border ${
                      timeline === opt
                        ? 'border-[var(--background)] bg-[var(--live-green)]'
                        : 'border-[var(--muted)]'
                    }`}
                  />
                </button>
              ))}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-[0.875rem] border border-[var(--line)] bg-[var(--background)]/50 px-4 py-2.5 text-sm text-[var(--fg)] focus:outline-none focus:border-[var(--fg)]"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="w-full rounded-[0.875rem] border border-[var(--line)] bg-[var(--background)]/50 px-4 py-2.5 text-sm text-[var(--fg)] focus:outline-none focus:border-[var(--fg)]"
                />
              </div>
              <textarea
                rows={4}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Tell me about the product, key goals, or role..."
                className="w-full rounded-[0.875rem] border border-[var(--line)] bg-[var(--background)]/50 px-4 py-2.5 text-sm text-[var(--fg)] focus:outline-none focus:border-[var(--fg)]"
              />
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--background)]/60 p-4 text-xs font-mono-label whitespace-pre-wrap text-[var(--fg)]">
                {briefText}
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={mailtoUrl}
                  className="btn-primary-pill inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium"
                >
                  Open Email App
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={copyBrief}
                  className="btn-secondary-pill inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium cursor-pointer"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Copied Brief!' : 'Copy Brief'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="mt-7 flex items-center justify-between border-t border-[var(--line)] pt-5">
          <div className="flex items-center gap-3 text-xs text-[var(--muted)]">
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1 hover:text-[var(--fg)]"
            >
              <Phone className="h-3.5 w-3.5" />
              Call
            </a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-[var(--fg)]">
              <Github className="h-3.5 w-3.5" />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-[var(--fg)]">
              <Linkedin className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="flex items-center gap-2">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="btn-secondary-pill px-4 py-2 text-xs font-medium cursor-pointer"
              >
                Back
              </button>
            )}
            {step < 4 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                className="btn-primary-pill inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold cursor-pointer"
              >
                Next
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  onClose();
                }}
                className="btn-secondary-pill px-4 py-2 text-xs font-medium cursor-pointer"
              >
                Done
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
