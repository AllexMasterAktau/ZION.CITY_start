import { FontScale, Lang } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface HeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  fontScale: FontScale;
  onChangeFontScale: (scale: FontScale) => void;
  onScrollToTop: () => void;
  onScrollToDemo: () => void;
}

const LANG_OPTIONS: { code: Lang; short: string; title: string }[] = [
  { code: 'ru', short: 'RU', title: 'Русский' },
  { code: 'kk', short: 'KZ', title: 'Қазақша' },
  { code: 'en', short: 'EN', title: 'English' },
];

export function Header({
  lang,
  onChangeLang,
  fontScale,
  onChangeFontScale,
  onScrollToTop,
  onScrollToDemo,
}: HeaderProps) {
  const t = TRANSLATIONS[lang].header;

  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-14 border-b border-white/[0.08] bg-[rgba(6,9,16,0.32)] backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <button
          type="button"
          onClick={onScrollToTop}
          className="text-left text-base sm:text-lg font-semibold tracking-tight text-[#F8FAFC] transition-colors hover:text-[#38BDF8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8] whitespace-nowrap shrink-0 cursor-pointer"
        >
          ZION.CITY
        </button>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* RU / KZ / EN */}
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-lg border border-white/15 bg-[rgba(10,14,23,0.55)] p-0.5"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  title={opt.title}
                  aria-label={opt.title}
                  aria-pressed={active}
                  onClick={() => onChangeLang(opt.code)}
                  className={`rounded-md px-2 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38BDF8] ${
                    active
                      ? 'bg-[#38BDF8] text-[#0B1220] font-semibold'
                      : 'text-[#CBD5E1] hover:text-[#F8FAFC]'
                  }`}
                >
                  {opt.short}
                </button>
              );
            })}
          </div>

          {/* - / А / + */}
          <div
            role="group"
            aria-label={t.fontScaleLabel}
            className="inline-flex items-center rounded-lg border border-white/15 bg-[rgba(10,14,23,0.55)] p-0.5"
          >
            <button
              type="button"
              onClick={() => onChangeFontScale('sm')}
              aria-label={t.fontSmaller}
              aria-pressed={fontScale === 'sm'}
              className={`min-w-[26px] rounded-md px-1.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38BDF8] ${
                fontScale === 'sm' ? 'bg-white/20 text-[#F8FAFC]' : 'text-[#CBD5E1] hover:text-[#F8FAFC]'
              }`}
            >
              -
            </button>
            <button
              type="button"
              onClick={() => onChangeFontScale('md')}
              aria-label={t.fontDefault}
              aria-pressed={fontScale === 'md'}
              className={`min-w-[26px] rounded-md px-1.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38BDF8] ${
                fontScale === 'md' ? 'bg-white/20 text-[#F8FAFC]' : 'text-[#CBD5E1] hover:text-[#F8FAFC]'
              }`}
            >
              А
            </button>
            <button
              type="button"
              onClick={() => onChangeFontScale('lg')}
              aria-label={t.fontLarger}
              aria-pressed={fontScale === 'lg'}
              className={`min-w-[26px] rounded-md px-1.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38BDF8] ${
                fontScale === 'lg' ? 'bg-white/20 text-[#F8FAFC]' : 'text-[#CBD5E1] hover:text-[#F8FAFC]'
              }`}
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={onScrollToDemo}
            className="rounded-lg border border-white/20 bg-[rgba(10,14,23,0.65)] px-3 py-1.5 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/60 hover:text-[#38BDF8] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
          >
            {t.toDemo}
          </button>
        </div>
      </div>
    </header>
  );
}
