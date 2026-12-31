import React, { useEffect, useState } from 'react';
import { X, ExternalLink, CheckCircle2 } from 'lucide-react';
import { InfoModalType, Lang } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface InfoModalsProps {
  modal: InfoModalType;
  lang: Lang;
  onClose: () => void;
}

export function InfoModals({ modal, lang, onClose }: InfoModalsProps) {
  const t = TRANSLATIONS[lang].modals;
  const [supportEmail, setSupportEmail] = useState('');
  const [supportMsg, setSupportMsg] = useState('');
  const [supportSent, setSupportSent] = useState(false);

  useEffect(() => {
    setSupportSent(false);
  }, [modal, lang]);

  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal, onClose]);

  if (!modal) return null;

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportEmail.trim() || !supportMsg.trim()) return;
    setSupportSent(true);
    setSupportEmail('');
    setSupportMsg('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060910]/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/[0.14] bg-[rgba(10,14,23,0.92)] backdrop-blur-md text-[#F8FAFC]">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/[0.12] bg-[rgba(10,14,23,0.95)] px-6 py-4">
          <h2 id="info-modal-title" className="text-lg font-semibold text-[#F8FAFC]">
            {modal === 'privacy' && t.privacy.title}
            {modal === 'terms' && t.terms.title}
            {modal === 'support' && t.support.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="rounded-xl border border-white/15 bg-white/[0.06] p-2 text-[#CBD5E1] transition-colors hover:text-[#F8FAFC] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-5">
          {modal === 'privacy' && (
            <div className="space-y-4">
              {t.privacy.paragraphs.map((p, idx) => (
                <p key={idx} className="text-sm leading-relaxed text-[#E2E8F0]">
                  {p}
                </p>
              ))}
            </div>
          )}

          {modal === 'terms' && (
            <div className="space-y-4">
              {t.terms.paragraphs.map((p, idx) => (
                <p key={idx} className="text-sm leading-relaxed text-[#E2E8F0]">
                  {p}
                </p>
              ))}
            </div>
          )}

          {modal === 'support' && (
            <div className="space-y-5">
              <p className="text-sm leading-relaxed text-[#E2E8F0]">{t.support.intro}</p>

              <div className="divide-y divide-white/10 rounded-xl border border-white/[0.14] bg-white/[0.04]">
                {t.support.channels.map((ch, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                    <span className="text-[#CBD5E1]">{ch.label}</span>
                    {ch.value.startsWith('http') ? (
                      <a
                        href={ch.value}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[#38BDF8] hover:text-[#7DD3FC] hover:underline"
                      >
                        <span>@AllexMaster</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-medium text-[#F8FAFC]">{ch.value}</span>
                    )}
                  </div>
                ))}
              </div>

              <form onSubmit={handleSupportSubmit} className="space-y-3 rounded-xl border border-white/[0.14] bg-white/[0.04] p-4">
                <h3 className="text-sm font-semibold text-[#F8FAFC]">{t.support.formTitle}</h3>
                <input
                  type="text"
                  value={supportEmail}
                  onChange={(e) => setSupportEmail(e.target.value)}
                  placeholder={t.support.emailPlaceholder}
                  required
                  className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2 text-sm text-[#F8FAFC] placeholder-[#CBD5E1]/60 focus:border-[#38BDF8] focus:outline-none"
                />
                <textarea
                  rows={3}
                  value={supportMsg}
                  onChange={(e) => setSupportMsg(e.target.value)}
                  placeholder={t.support.messagePlaceholder}
                  required
                  className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2 text-sm text-[#F8FAFC] placeholder-[#CBD5E1]/60 focus:border-[#38BDF8] focus:outline-none"
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="rounded-xl bg-[#38BDF8] px-4 py-2 text-sm font-semibold text-[#0B1220] transition-colors hover:bg-[#7DD3FC] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
                  >
                    {t.support.sendButton}
                  </button>
                  {supportSent && (
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#D1FAE5]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#34D399]" aria-hidden="true" />
                      <span>{t.support.sentConfirm}</span>
                    </span>
                  )}
                </div>
              </form>
            </div>
          )}
        </div>

        <div className="flex justify-end border-t border-white/[0.12] px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2 text-sm font-medium text-[#F8FAFC] transition-colors hover:bg-white/[0.12] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
}
