import { useEffect, useState } from 'react';
import { FontScale, InfoModalType, Lang, ModuleId } from './types';
import { TRANSLATIONS } from './i18n/translations';
import { Header } from './components/Header';
import { LandingView } from './components/LandingView';
import { EricDrawer } from './components/EricDrawer';
import { InfoModals } from './components/InfoModals';
import { ModulePreviewModal } from './components/ModulePreviewModal';

const STORAGE_LANG_KEY = 'zion_city_lang';
const STORAGE_FONT_KEY = 'zion_city_font_scale';

const PRIMARY_BG_SRC = '/ZION.CITY.jpg';
const WORKSPACE_BG_SRC = '/assets/aistudio/_________________________________0464b8ea.png';

function loadStoredLang(): Lang {
  try {
    const val = window.localStorage.getItem(STORAGE_LANG_KEY);
    if (val === 'ru' || val === 'kk' || val === 'en') {
      return val;
    }
  } catch {
    // Ignore storage errors
  }
  return 'ru';
}

function loadStoredFontScale(): FontScale {
  try {
    const val = window.localStorage.getItem(STORAGE_FONT_KEY);
    if (val === 'sm' || val === 'md' || val === 'lg') {
      return val;
    }
  } catch {
    // Ignore storage errors
  }
  return 'md';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(loadStoredLang);
  const [fontScale, setFontScale] = useState<FontScale>(loadStoredFontScale);
  const [bgStage, setBgStage] = useState<'primary' | 'workspace' | 'missing'>('primary');
  const [previewModule, setPreviewModule] = useState<ModuleId | null>(null);
  const [ericOpen, setEricOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<InfoModalType>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_FONT_KEY, fontScale);
    } catch {
      // Ignore storage errors
    }
    const px = fontScale === 'sm' ? '14px' : fontScale === 'lg' ? '18px' : '16px';
    document.documentElement.style.fontSize = px;
  }, [fontScale]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToDemo = () => {
    const el = document.getElementById('demo-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBgError = () => {
    if (bgStage === 'primary') {
      setBgStage('workspace');
    } else {
      setBgStage('missing');
    }
  };

  return (
    <div className="relative min-h-screen text-[#F8FAFC]">
      {/* Fixed background: ZION.CITY.jpg (or workspace Lion & Lamb asset fallback) */}
      <div className="fixed inset-0 -z-20 bg-[#060910]">
        {bgStage !== 'missing' ? (
          <img
            src={bgStage === 'primary' ? PRIMARY_BG_SRC : WORKSPACE_BG_SRC}
            alt="ZION.CITY Web 4.0"
            referrerPolicy="no-referrer"
            onError={handleBgError}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#060910] p-6 text-center">
            <p className="rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2 text-xs text-[#CBD5E1]">
              {TRANSLATIONS[lang].bgFallbackNotice}
            </p>
          </div>
        )}
      </div>

      {/* Subtle top-to-bottom readability scrim keeping WEB 4.0 and Lion unobstructed */}
      <div
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(6, 9, 16, 0.14) 0%, rgba(6, 9, 16, 0.22) 55%, rgba(6, 9, 16, 0.45) 100%)',
        }}
        aria-hidden="true"
      />

      <Header
        lang={lang}
        onChangeLang={setLang}
        fontScale={fontScale}
        onChangeFontScale={setFontScale}
        onScrollToTop={scrollToTop}
        onScrollToDemo={scrollToDemo}
      />

      <LandingView
        lang={lang}
        onScrollToDemo={scrollToDemo}
        onPreviewModule={(id) => setPreviewModule(id)}
        onOpenEric={() => setEricOpen(true)}
        onOpenModal={setActiveModal}
      />

      <ModulePreviewModal
        moduleId={previewModule}
        lang={lang}
        onClose={() => setPreviewModule(null)}
      />

      <EricDrawer
        open={ericOpen}
        lang={lang}
        onClose={() => setEricOpen(false)}
        onPreviewModule={(mod) => setPreviewModule(mod)}
      />

      <InfoModals
        modal={activeModal}
        lang={lang}
        onClose={() => setActiveModal(null)}
      />
    </div>
  );
}
