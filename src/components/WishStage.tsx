import { ArrowRight } from 'lucide-react';
import { WISH_CATEGORIES } from '../data/fortunes';
import { WishCategory } from '../types/temple';
import { templeAudio } from '../utils/templeAudio';

interface WishStageProps {
  selectedCategory: WishCategory;
  onSelectCategory: (cat: WishCategory) => void;
  wishText: string;
  onChangeWishText: (text: string) => void;
  wishSubmitted: boolean;
  onSubmitWish: () => void;
  onProceedToDraw: () => void;
}

export function WishStage({
  selectedCategory,
  onSelectCategory,
  wishText,
  onChangeWishText,
  wishSubmitted,
  onSubmitWish,
  onProceedToDraw,
}: WishStageProps) {
  const handleSubmit = () => {
    if (wishSubmitted) return;
    const finalText = wishText.trim() || selectedCategory.presets[0];
    if (!wishText.trim()) {
      onChangeWishText(finalText);
    }
    templeAudio.playSealStamp();
    setTimeout(() => templeAudio.playBell(293.66, 2.8, 0.14), 160);
    onSubmitWish();
  };

  return (
    <section className="relative mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
      <div className="grid items-stretch gap-8 lg:grid-cols-12">
        {/* Left: Hanging vermilion wishing plaque on sunlit ivory backdrop */}
        <div className="temple-panel relative flex flex-col items-center justify-center overflow-hidden px-6 py-12 lg:col-span-5">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
              wishSubmitted ? 'opacity-100' : 'opacity-55'
            }`}
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(235, 184, 72, 0.24), transparent 68%)',
            }}
          />

          <div className="relative z-10 flex flex-col items-center">
            <div className="h-14 w-[3px] bg-gradient-to-b from-[#C7963A] to-[#B82B22]" />
            <div className="h-3 w-3 rounded-full border border-[#E6C06D] bg-[#B82B22]" />

            {/* Joyful vermilion wishing plaque */}
            <div className="animate-lantern relative mt-1 flex min-h-[340px] w-[250px] flex-col items-center justify-between border-2 border-[#E2BA64] bg-gradient-to-b from-[#C13227] via-[#A9241B] to-[#871B14] px-6 py-8 text-center shadow-[0_22px_48px_rgba(120,42,24,0.28)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 border border-[#F3D58E]/50"
              />

              <div>
                <p className="text-xs tracking-[0.35em] text-[#FBE6B2]">祈愿牌</p>
                <p className="font-calligraphy mt-2 text-3xl tracking-[0.2em] text-[#FFF8EB]">
                  求 · {selectedCategory.label}
                </p>
              </div>

              <div className="my-5 flex-1 px-1">
                <p className="text-sm leading-7 text-[#FFF1D6]">
                  {wishText.trim() || selectedCategory.presets[0]}
                </p>
              </div>

              {wishSubmitted ? (
                <div className="animate-stamp border-2 border-[#FFF8EB] bg-[#9E2018] px-3 py-1 text-xs font-bold tracking-[0.22em] text-[#FFF9EE] shadow-md">
                  诚心已达
                </div>
              ) : (
                <span className="text-xs tracking-[0.28em] text-[#F5D896]/90">
                  城隍庙财神殿
                </span>
              )}
            </div>

            {/* Golden tassel */}
            <div className="mt-1 h-2 w-2 rounded-full bg-[#C7963A]" />
            <div className="flex gap-[3px]">
              <div className="h-12 w-[2px] bg-[#C13227]" />
              <div className="h-14 w-[2px] bg-[#C7963A]" />
              <div className="h-12 w-[2px] bg-[#C13227]" />
            </div>
          </div>
        </div>

        {/* Right: Light ivory wish editor */}
        <div className="temple-panel flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
          <div>
            <p className="text-xs font-semibold tracking-[0.26em] text-[#B88228]">
              第二步 · 默念许愿
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[0.06em] text-[#2A1B12] sm:text-3xl">
              写下心中所盼，悬牌祈愿
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#5C4430]">
              择定祈愿门类，亲手写下一句最真诚的心愿；亦可点选下方吉语，再奉上祈愿牌。
            </p>

            {/* Category selector tabs */}
            <div
              role="tablist"
              aria-label="祈愿门类"
              className="mt-7 grid grid-cols-3 gap-2 sm:grid-cols-6"
            >
              {WISH_CATEGORIES.map((cat) => {
                const active = cat.id === selectedCategory.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    disabled={wishSubmitted}
                    onClick={() => {
                      templeAudio.playWoodFish(0.07);
                      onSelectCategory(cat);
                    }}
                    className={`min-h-10 cursor-pointer border px-3 py-2 text-sm font-medium tracking-[0.12em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#9E2018] whitespace-nowrap disabled:cursor-default ${
                      active
                        ? 'border-[#9E2018] bg-[#B82B22] text-[#FFF9EE]'
                        : 'border-[#B88228]/35 bg-[#FBF6EA] text-[#5C4430] hover:border-[#9E2018]/65 hover:text-[#9E2018]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Wish textarea */}
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between text-xs font-medium text-[#6A4E38]">
                <label htmlFor="wish-input" className="tracking-[0.16em]">
                  心愿全文
                </label>
                <span className="tabular-nums">{wishText.length} / 100</span>
              </div>
              <textarea
                id="wish-input"
                rows={4}
                maxLength={100}
                disabled={wishSubmitted}
                value={wishText}
                onChange={(e) => onChangeWishText(e.target.value)}
                placeholder={selectedCategory.presets[0]}
                className="w-full resize-none border border-[#B88228]/40 bg-[#FFFDF8] p-4 text-base leading-7 text-[#2A1B12] placeholder:text-[#9E8468] focus:border-[#9E2018] focus:outline-none disabled:opacity-75"
              />
            </div>

            {/* Preset quick fills */}
            {!wishSubmitted && (
              <div className="mt-4 space-y-2">
                <p className="text-xs font-medium tracking-[0.16em] text-[#7A5D44]">
                  常用吉语（点选填入）
                </p>
                <div className="flex flex-col gap-2">
                  {selectedCategory.presets.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => onChangeWishText(preset)}
                      className="cursor-pointer border border-[#B88228]/25 bg-[#FAF2E1]/80 px-4 py-2.5 text-left text-sm text-[#4D3623] transition-colors duration-150 hover:border-[#9E2018]/50 hover:bg-[#F3E5CA] hover:text-[#2A1B12]"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-8">
            {!wishSubmitted ? (
              <button
                type="button"
                onClick={handleSubmit}
                className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 border border-[#E6C06D] bg-[#B82B22] px-6 py-3 text-base font-semibold tracking-[0.16em] text-[#FFF9EE] shadow-[0_10px_26px_rgba(184,43,34,0.28)] transition-colors duration-200 hover:bg-[#9E2018] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2018] whitespace-nowrap"
              >
                <span>奉上祈愿</span>
              </button>
            ) : (
              <div className="space-y-4">
                <p className="text-center text-sm font-medium tracking-[0.1em] text-[#9E2018]">
                  祈愿牌已悬于财神殿前，接下来请摇筒求签。
                </p>
                <button
                  type="button"
                  onClick={onProceedToDraw}
                  className="group inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 border border-[#E6C06D] bg-[#B82B22] px-6 py-3 text-base font-semibold tracking-[0.16em] text-[#FFF9EE] shadow-[0_10px_26px_rgba(184,43,34,0.28)] transition-colors duration-200 hover:bg-[#9E2018] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2018] whitespace-nowrap"
                >
                  <span>前往抽签</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
