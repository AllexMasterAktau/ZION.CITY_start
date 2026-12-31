import { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { Lang, ModuleId } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { ModuleIcon } from './ModuleIcon';

interface ModulePreviewModalProps {
  moduleId: ModuleId | null;
  lang: Lang;
  onClose: () => void;
}

export function ModulePreviewModal({ moduleId, lang, onClose }: ModulePreviewModalProps) {
  const t = TRANSLATIONS[lang];
  const allModules = [...t.modules.section1, ...t.modules.section2];
  const mod = moduleId ? allModules.find((m) => m.id === moduleId) : null;

  useEffect(() => {
    if (!moduleId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [moduleId, onClose]);

  if (!mod) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060910]/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="module-preview-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-2xl border border-white/[0.14] bg-[rgba(10,14,23,0.92)] backdrop-blur-md text-[#F8FAFC]">
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.12] px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-[#38BDF8]">
              <ModuleIcon id={mod.id} className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs text-[#94A3B8]">{t.modules.previewBadge}</div>
              <h2 id="module-preview-title" className="text-base font-semibold text-[#F8FAFC]">
                {mod.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.modules.closePreview}
            className="rounded-xl border border-white/15 bg-white/[0.06] p-2 text-[#CBD5E1] transition-colors hover:text-[#F8FAFC] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-4">
          <div className="text-sm font-medium text-[#E2E8F0]">{mod.previewHeading}</div>

          <div className="divide-y divide-white/10 rounded-xl border border-white/[0.12] bg-white/[0.04]">
            {mod.previewItems.map((item, idx) => (
              <div key={idx} className="px-4 py-3 text-left">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="font-medium text-[#F8FAFC]">{item.label}</span>
                  <span className="font-mono-tabular text-xs font-semibold text-[#38BDF8] shrink-0">
                    {item.value}
                  </span>
                </div>
                {item.note && (
                  <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">{item.note}</p>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-[#E2E8F0] transition-colors hover:text-[#F8FAFC] cursor-pointer"
            >
              {t.modules.closePreview}
            </button>

            <a
              href="https://zioncity.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-[#0B1220] transition-colors hover:bg-[#7DD3FC]"
            >
              <span>{t.modules.openPlatformButton}</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
