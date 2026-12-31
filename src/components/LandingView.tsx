import { useState } from 'react';
import {
  Copy,
  Check,
  ExternalLink,
  MessageSquareText,
  Laptop,
  ShieldCheck,
  ChevronDown,
} from 'lucide-react';
import { InfoModalType, Lang, ModuleId } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { ModuleIcon } from './ModuleIcon';

interface LandingViewProps {
  lang: Lang;
  onScrollToDemo: () => void;
  onPreviewModule: (moduleId: ModuleId) => void;
  onOpenEric: () => void;
  onOpenModal: (modal: InfoModalType) => void;
}

export function LandingView({
  lang,
  onScrollToDemo,
  onPreviewModule,
  onOpenEric,
  onOpenModal,
}: LandingViewProps) {
  const t = TRANSLATIONS[lang];
  const [copiedField, setCopiedField] = useState<'login' | 'password' | null>(null);

  const handleCopy = async (field: 'login' | 'password', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Clipboard fallback ignored cleanly
    }
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((prev) => (prev === field ? null : prev));
    }, 1800);
  };

  return (
    <div className="flex flex-col">
      {/* SCREEN 1: 100vh exact composition — WEB 4.0 & Lion/Lamb unobstructed, bottom-center glass card */}
      <section className="flex min-h-screen flex-col items-center justify-end px-4 pt-16 pb-6 sm:px-6 sm:pb-10">
        <div className="dark-glass-hero w-full max-w-2xl rounded-2xl px-6 py-6 text-center sm:px-8 sm:py-7 space-y-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              {t.hero.title}
            </h1>
            <p className="text-base font-medium text-[#E2E8F0] sm:text-lg">
              {t.hero.subtitle}
            </p>
          </div>

          <p className="mx-auto max-w-[60ch] text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
            {t.hero.description}
          </p>

          <div className="pt-1">
            <button
              type="button"
              onClick={onScrollToDemo}
              className="inline-flex items-center gap-2 rounded-xl bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-[#0B1220] transition-colors hover:bg-[#7DD3FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] cursor-pointer"
            >
              <span>{t.hero.ctaScroll}</span>
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* SCREEN 2: Strictly centered, symmetrical, dark translucent backdrop */}
      <section
        id="demo-section"
        className="border-t border-white/[0.12] bg-[rgba(6,9,16,0.72)] backdrop-blur-[2px]"
      >
        <div className="mx-auto max-w-5xl px-4 py-14 text-center sm:px-6 sm:py-20 space-y-14">
          {/* Top Centered Demo Block */}
          <div className="dark-glass-card mx-auto max-w-2xl rounded-2xl px-6 py-8 sm:px-10 space-y-6">
            <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-xl border border-[rgba(52,211,153,0.35)] bg-[rgba(52,211,153,0.14)] px-4 py-2 text-xs sm:text-sm leading-relaxed text-[#D1FAE5]">
              <span className="font-mono-tabular font-semibold">[{t.demoBlock.betaTag}]</span>
              <span>{t.demoBlock.betaText}</span>
            </div>

            <div>
              <a
                href="https://zioncity.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#38BDF8] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#0B1220] transition-colors hover:bg-[#7DD3FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                <span>{t.demoBlock.openDemoLink}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Credentials with copy buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1 text-xs sm:text-sm">
              <div className="inline-flex items-center gap-2.5 rounded-xl border border-white/[0.14] bg-white/[0.05] px-3.5 py-2">
                <span className="text-[#CBD5E1]">
                  {t.demoBlock.loginLabel} —{' '}
                  <strong className="font-mono-tabular font-semibold text-[#F8FAFC]">
                    {t.demoBlock.loginValue}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy('login', t.demoBlock.loginValue)}
                  aria-label={`${t.demoBlock.copyAction} ${t.demoBlock.loginLabel}`}
                  className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/[0.06] px-2 py-1 text-[11px] font-medium text-[#E2E8F0] transition-colors hover:text-[#38BDF8] cursor-pointer"
                >
                  {copiedField === 'login' ? (
                    <>
                      <Check className="h-3 w-3 text-[#34D399]" aria-hidden="true" />
                      <span className="text-[#D1FAE5]">{t.demoBlock.copiedLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>{t.demoBlock.copyAction}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="inline-flex items-center gap-2.5 rounded-xl border border-white/[0.14] bg-white/[0.05] px-3.5 py-2">
                <span className="text-[#CBD5E1]">
                  {t.demoBlock.passwordLabel} —{' '}
                  <strong className="font-mono-tabular font-semibold text-[#F8FAFC]">
                    {t.demoBlock.passwordValue}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy('password', t.demoBlock.passwordValue)}
                  aria-label={`${t.demoBlock.copyAction} ${t.demoBlock.passwordLabel}`}
                  className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/[0.06] px-2 py-1 text-[11px] font-medium text-[#E2E8F0] transition-colors hover:text-[#38BDF8] cursor-pointer"
                >
                  {copiedField === 'password' ? (
                    <>
                      <Check className="h-3 w-3 text-[#34D399]" aria-hidden="true" />
                      <span className="text-[#D1FAE5]">{t.demoBlock.copiedLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>{t.demoBlock.copyAction}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Symmetrical Module Grid: 2 Rows x 4 Centered Cards */}
          <div className="space-y-12">
            {/* Row 1: For Life & Communication */}
            <div className="space-y-5">
              <h2 className="text-xl font-semibold tracking-tight text-[#F8FAFC]">
                {t.modules.section1Title}
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {t.modules.section1.map((mod) => (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => onPreviewModule(mod.id)}
                    className="dark-glass-card group flex flex-col items-center justify-between rounded-2xl p-5 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] cursor-pointer"
                  >
                    <div className="flex flex-col items-center space-y-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.14] bg-white/[0.06] text-[#E2E8F0] transition-colors group-hover:text-[#38BDF8]">
                        <ModuleIcon id={mod.id} className="h-5 w-5" />
                      </div>
                      <h3 className="text-base font-semibold text-[#F8FAFC]">{mod.title}</h3>
                      <p className="text-sm leading-relaxed text-[#CBD5E1]">{mod.description}</p>
                    </div>
                    <div className="mt-4 w-full border-t border-white/[0.10] pt-3 text-xs text-[#94A3B8] tabular-nums">
                      {mod.meta}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Row 2: For Work & Shopping */}
            <div className="space-y-5">
              <h2 className="text-xl font-semibold tracking-tight text-[#F8FAFC]">
                {t.modules.section2Title}
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {t.modules.section2.map((mod) => (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => onPreviewModule(mod.id)}
                    className="dark-glass-card group flex flex-col items-center justify-between rounded-2xl p-5 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] cursor-pointer"
                  >
                    <div className="flex flex-col items-center space-y-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.14] bg-white/[0.06] text-[#E2E8F0] transition-colors group-hover:text-[#38BDF8]">
                        <ModuleIcon id={mod.id} className="h-5 w-5" />
                      </div>
                      <h3 className="text-base font-semibold text-[#F8FAFC]">{mod.title}</h3>
                      <p className="text-sm leading-relaxed text-[#CBD5E1]">{mod.description}</p>
                    </div>
                    <div className="mt-4 w-full border-t border-white/[0.10] pt-3 text-xs text-[#94A3B8] tabular-nums">
                      {mod.meta}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Symmetrical Block: 3 Equal Centered Columns */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="dark-glass-card flex flex-col items-center justify-between rounded-2xl p-6 text-center space-y-4">
              <div className="flex flex-col items-center space-y-2.5">
                <MessageSquareText className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
                <h3 className="text-base font-semibold text-[#F8FAFC]">{t.bottom.ericTitle}</h3>
                <p className="text-sm leading-relaxed text-[#CBD5E1]">{t.bottom.ericDesc}</p>
              </div>
              <button
                type="button"
                onClick={onOpenEric}
                className="rounded-xl border border-white/[0.16] bg-white/[0.06] px-4 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/50 hover:text-[#38BDF8] cursor-pointer"
              >
                {t.bottom.ericAction}
              </button>
            </div>

            <div className="dark-glass-card flex flex-col items-center justify-between rounded-2xl p-6 text-center space-y-4">
              <div className="flex flex-col items-center space-y-2.5">
                <Laptop className="h-5 w-5 text-[#E2E8F0]" aria-hidden="true" />
                <h3 className="text-base font-semibold text-[#F8FAFC]">{t.bottom.platformsTitle}</h3>
                <p className="text-sm leading-relaxed text-[#CBD5E1]">{t.bottom.platformsDesc}</p>
              </div>
              <span className="text-xs text-[#94A3B8]">Web · iOS · D.I.O.S.</span>
            </div>

            <div className="dark-glass-card flex flex-col items-center justify-between rounded-2xl p-6 text-center space-y-4">
              <div className="flex flex-col items-center space-y-2.5">
                <ShieldCheck className="h-5 w-5 text-[#34D399]" aria-hidden="true" />
                <h3 className="text-base font-semibold text-[#F8FAFC]">{t.bottom.techTitle}</h3>
                <p className="text-sm leading-relaxed text-[#CBD5E1]">{t.bottom.techDesc}</p>
              </div>
              <a
                href="https://zion-tech-portal.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.16] bg-white/[0.06] px-4 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/50 hover:text-[#38BDF8]"
              >
                <span>{t.bottom.techPortalAction}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Centered Footer */}
          <footer className="border-t border-white/[0.12] pt-8 text-center text-xs sm:text-sm text-[#94A3B8] space-y-3">
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <button
                type="button"
                onClick={() => onOpenModal('privacy')}
                className="transition-colors hover:text-[#F8FAFC] cursor-pointer"
              >
                {t.footer.privacy}
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('terms')}
                className="transition-colors hover:text-[#F8FAFC] cursor-pointer"
              >
                {t.footer.terms}
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('support')}
                className="transition-colors hover:text-[#F8FAFC] cursor-pointer"
              >
                {t.footer.support}
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
              <span>{t.footer.domain}</span>
              <span aria-hidden="true" className="text-white/25">·</span>
              <a
                href="https://t.me/AllexMaster"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E2E8F0] transition-colors hover:text-[#38BDF8]"
              >
                {t.footer.attribution}
              </a>
            </div>
          </footer>
        </div>
      </section>
    </div>
  );
}
