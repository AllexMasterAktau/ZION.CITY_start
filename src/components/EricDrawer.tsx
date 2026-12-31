import React, { useEffect, useState } from 'react';
import { X, MessageSquareText, Send } from 'lucide-react';
import { Lang, ModuleId } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface EricDrawerProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onPreviewModule: (moduleId: ModuleId) => void;
}

interface EricExchange {
  query: string;
  reply: string;
  targetModule: ModuleId;
  targetLabel: string;
}

function inferModuleFromQuery(query: string): ModuleId {
  const q = query.toLowerCase();
  if (q.includes('сем') || q.includes('отбас') || q.includes('family') || q.includes('чат') || q.includes('календар')) return 'family';
  if (q.includes('новост') || q.includes('жаңал') || q.includes('news') || q.includes('лент')) return 'news';
  if (q.includes('журнал') || q.includes('сейф') || q.includes('документ') || q.includes('құжат') || q.includes('vault')) return 'journal';
  if (q.includes('добр') || q.includes('воля') || q.includes('ізгі') || q.includes('goodwill') || q.includes('суббот')) return 'goodwill';
  if (q.includes('орган') || q.includes('crm') || q.includes('сделк') || q.includes('ұйым') || q.includes('компан')) return 'organizations';
  if (q.includes('вещ') || q.includes('магаз') || q.includes('зат') || q.includes('things') || q.includes('купит')) return 'things';
  if (q.includes('сервис') || q.includes('запис') || q.includes('қызмет') || q.includes('service') || q.includes('шино')) return 'services';
  if (q.includes('финанс') || q.includes('кошел') || q.includes('баланс') || q.includes('қаржы') || q.includes('finance')) return 'finance';
  return 'organizations';
}

export function EricDrawer({ open, lang, onClose, onPreviewModule }: EricDrawerProps) {
  const t = TRANSLATIONS[lang].ericDrawer;
  const allModules = [...TRANSLATIONS[lang].modules.section1, ...TRANSLATIONS[lang].modules.section2];

  const [input, setInput] = useState('');
  const [activeExchange, setActiveExchange] = useState<EricExchange | null>(null);

  useEffect(() => {
    setActiveExchange(null);
  }, [lang]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    const matchedExample = t.examples.find((ex) => ex.query.toLowerCase() === trimmed.toLowerCase());
    if (matchedExample) {
      setActiveExchange(matchedExample);
    } else {
      const targetModule = inferModuleFromQuery(trimmed);
      const moduleInfo = allModules.find((m) => m.id === targetModule);
      setActiveExchange({
        query: trimmed,
        reply: `${t.customReplyPrefix} «${moduleInfo?.title ?? targetModule}» — ${moduleInfo?.meta ?? ''}.`,
        targetModule,
        targetLabel: `${t.openModuleAction}: ${moduleInfo?.title ?? targetModule}`,
      });
    }
    setInput('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#060910]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="eric-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-white/[0.14] bg-[rgba(10,14,23,0.92)] backdrop-blur-md text-[#F8FAFC]">
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.12] px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-[#38BDF8]">
              <MessageSquareText className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="eric-drawer-title" className="text-base font-semibold text-[#F8FAFC]">
                {t.title}
              </h2>
              <p className="mt-0.5 text-xs text-[#CBD5E1]">{t.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="rounded-xl border border-white/15 bg-white/[0.06] p-2 text-[#CBD5E1] transition-colors hover:text-[#F8FAFC] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          <div>
            <p className="mb-3 text-sm font-medium text-[#CBD5E1]">{t.examplesTitle}</p>
            <div className="space-y-2.5">
              {t.examples.map((ex, idx) => {
                const isSelected = activeExchange?.query === ex.query;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveExchange(ex)}
                    className={`w-full rounded-2xl border px-4 py-3 text-left text-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38BDF8] ${
                      isSelected
                        ? 'border-[#38BDF8]/70 bg-[#38BDF8]/15 text-[#F8FAFC]'
                        : 'border-white/[0.14] bg-white/[0.05] text-[#E2E8F0] hover:bg-white/[0.10]'
                    }`}
                  >
                    {ex.query}
                  </button>
                );
              })}
            </div>
          </div>

          {activeExchange && (
            <div className="rounded-2xl border border-white/[0.14] bg-white/[0.06] p-4 space-y-3">
              <div className="text-xs text-[#CBD5E1]">{activeExchange.query}</div>
              <p className="text-sm leading-relaxed text-[#F8FAFC]">{activeExchange.reply}</p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onPreviewModule(activeExchange.targetModule);
                }}
                className="inline-flex items-center justify-center rounded-xl bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-[#0B1220] transition-colors hover:bg-[#7DD3FC] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
              >
                {activeExchange.targetLabel}
              </button>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="border-t border-white/[0.12] bg-white/[0.04] p-4">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.inputPlaceholder}
              className="min-w-0 flex-1 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#CBD5E1]/60 focus:border-[#38BDF8] focus:outline-none"
            />
            <button
              type="submit"
              aria-label={t.sendButton}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#38BDF8] px-4 py-2.5 text-sm font-semibold text-[#0B1220] transition-colors hover:bg-[#7DD3FC] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{t.sendButton}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
