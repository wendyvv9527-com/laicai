import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { DrawStage } from './components/DrawStage';
import { GateStage } from './components/GateStage';
import { HistoryDrawer } from './components/HistoryDrawer';
import { IncenseStage } from './components/IncenseStage';
import { WishStage } from './components/WishStage';
import { INCENSE_OPTIONS, TEMPLE_IMAGES, WISH_CATEGORIES } from './data/fortunes';
import {
  FortuneLot,
  IncenseOption,
  RitualStep,
  SavedFortuneRecord,
  WishCategory,
} from './types/temple';
import { templeAudio } from './utils/templeAudio';

const STORAGE_KEY = 'chenghuangmiao_fortune_records_v1';

const NAV_STEPS: { id: RitualStep; label: string }[] = [
  { id: 'gate', label: '入庙' },
  { id: 'incense', label: '敬香' },
  { id: 'wish', label: '许愿' },
  { id: 'draw', label: '求签' },
];

export default function App() {
  const [step, setStep] = useState<RitualStep>('gate');
  const [soundOn, setSoundOn] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Ritual state
  const [selectedIncense, setSelectedIncense] = useState<IncenseOption>(INCENSE_OPTIONS[0]);
  const [incenseLit, setIncenseLit] = useState(false);
  const [bowCompleted, setBowCompleted] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState<WishCategory>(WISH_CATEGORIES[0]);
  const [wishText, setWishText] = useState('');
  const [wishSubmitted, setWishSubmitted] = useState(false);

  const [viewingHistoryLot, setViewingHistoryLot] = useState<FortuneLot | null>(null);

  // Saved fortune log persisted in localStorage
  const [records, setRecords] = useState<SavedFortuneRecord[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as SavedFortuneRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // Ignore storage quota errors
    }
  }, [records]);

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    templeAudio.enabled = next;
    if (next) {
      templeAudio.playWoodFish(0.08);
    }
  };

  const handleEnterTemple = () => {
    templeAudio.playBell(196, 3.2, 0.14);
    setStep('incense');
  };

  const handleSaveRecord = (lot: FortuneLot) => {
    const finalWish = wishText.trim() || selectedCategory.presets[0];
    const newRec: SavedFortuneRecord = {
      id: `${Date.now()}-${lot.id}`,
      timestamp: Date.now(),
      incenseName: selectedIncense.name,
      wishCategoryLabel: selectedCategory.label,
      wishText: finalWish,
      lot,
    };
    setRecords((prev) => [newRec, ...prev].slice(0, 50));
  };

  const handleSelectHistoryRecord = (rec: SavedFortuneRecord) => {
    const matchedCat =
      WISH_CATEGORIES.find((c) => c.label === rec.wishCategoryLabel) ?? WISH_CATEGORIES[0];
    setSelectedCategory(matchedCat);
    setWishText(rec.wishText);
    setViewingHistoryLot(rec.lot);
    setStep('draw');
  };

  const handleRestartRitual = () => {
    setViewingHistoryLot(null);
    setIncenseLit(false);
    setBowCompleted(false);
    setWishText('');
    setWishSubmitted(false);
    setStep('gate');
  };

  const handleNavClick = (target: RitualStep) => {
    setViewingHistoryLot(null);
    templeAudio.playWoodFish(0.06);
    setStep(target);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#F6EFE1] text-[#2A1B12]">
      {/* Persistent inner sanctuary backdrop softly veiled in sunlit ivory */}
      {step !== 'gate' && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <img
            src={TEMPLE_IMAGES.sanctuary}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full scale-[1.18] object-cover object-top opacity-22 saturate-110 brightness-125"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF4E8]/85 via-[#F6EEDC]/78 to-[#EFE3CD]/94" />
          <div className="absolute bottom-0 left-0 h-56 w-80 bg-gradient-to-tr from-[#F2E7D3] via-[#F2E7D3]/96 to-transparent" />
        </div>
      )}

      {/* Three-zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-[#B88228]/25 bg-[#FCF7ED]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:gap-8 sm:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('gate')}
            className="font-calligraphy shrink-0 cursor-pointer whitespace-nowrap text-xl tracking-[0.16em] text-[#9E2018] sm:text-2xl"
          >
            城隍庙财神殿
          </button>

          {/* Zone 2: Clean single-line ritual navigation links */}
          <nav
            aria-label="祈福流程"
            className="hidden items-center gap-7 text-sm md:flex"
          >
            {NAV_STEPS.map((item) => {
              const active = step === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative shrink-0 cursor-pointer whitespace-nowrap py-1 tracking-[0.14em] transition-colors ${
                    active
                      ? 'font-semibold text-[#9E2018]'
                      : 'text-[#6A4E38] hover:text-[#2A1B12]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#B82B22]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary utility button */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="shrink-0 cursor-pointer whitespace-nowrap border border-[#B88228]/55 bg-[#FBF4E6] px-4 py-1.5 text-xs font-medium tracking-[0.14em] text-[#5C3D22] transition-colors hover:border-[#9E2018] hover:bg-[#F3E5CB] hover:text-[#9E2018]"
          >
            签簿{records.length > 0 ? `（${records.length}）` : ''}
          </button>
        </div>

        {/* Compact mobile ritual rail (stays within <=15% height) */}
        <nav
          aria-label="移动端祈福流程"
          className="flex items-center justify-around border-t border-[#B88228]/18 bg-[#F8F1E3]/90 py-2 text-xs md:hidden"
        >
          {NAV_STEPS.map((item) => {
            const active = step === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`whitespace-nowrap px-2 py-0.5 tracking-[0.12em] ${
                  active ? 'font-semibold text-[#9E2018]' : 'text-[#6A4E38]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Active ritual stage */}
      <main className="relative z-10 min-h-[calc(100svh-65px)]">
        {step === 'gate' && <GateStage onEnter={handleEnterTemple} />}

        {step === 'incense' && (
          <IncenseStage
            selectedIncense={selectedIncense}
            onSelectIncense={setSelectedIncense}
            isLit={incenseLit}
            onLightIncense={() => setIncenseLit(true)}
            bowCompleted={bowCompleted}
            onCompleteBow={() => setBowCompleted(true)}
            onProceedToWish={() => {
              templeAudio.playWoodFish(0.1);
              setStep('wish');
            }}
          />
        )}

        {step === 'wish' && (
          <WishStage
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            wishText={wishText}
            onChangeWishText={setWishText}
            wishSubmitted={wishSubmitted}
            onSubmitWish={() => setWishSubmitted(true)}
            onProceedToDraw={() => {
              templeAudio.playWoodFish(0.1);
              setStep('draw');
            }}
          />
        )}

        {step === 'draw' && (
          <DrawStage
            selectedIncense={selectedIncense}
            selectedCategory={selectedCategory}
            wishText={wishText}
            onSaveRecord={handleSaveRecord}
            onRestartRitual={handleRestartRitual}
            externalLot={viewingHistoryLot}
            onClearExternalLot={() => setViewingHistoryLot(null)}
          />
        )}
      </main>

      {/* Subtle corner audio toggle */}
      <button
        type="button"
        onClick={handleToggleSound}
        aria-label={soundOn ? '关闭庙宇音效' : '开启庙宇音效'}
        title={soundOn ? '关闭音效' : '开启音效'}
        className="fixed right-4 bottom-4 z-30 flex h-10 w-10 cursor-pointer items-center justify-center border border-[#B88228]/45 bg-[#FCF7ED]/95 text-[#9E2018] shadow-md backdrop-blur-sm transition-colors hover:border-[#9E2018] hover:bg-[#F5E8CE]"
      >
        {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
      </button>

      {/* Saved Fortune Log Drawer */}
      <HistoryDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        records={records}
        onSelectRecord={handleSelectHistoryRecord}
        onDeleteRecord={(id) => setRecords((prev) => prev.filter((r) => r.id !== id))}
        onClearAll={() => setRecords([])}
      />
    </div>
  );
}
