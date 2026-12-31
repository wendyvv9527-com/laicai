import { useEffect, useRef, useState } from 'react';
import { Download, RotateCcw } from 'lucide-react';
import { FORTUNE_LOTS, TEMPLE_IMAGES } from '../data/fortunes';
import { FortuneLot, IncenseOption, JiaobeiOutcome, WishCategory } from '../types/temple';
import { downloadFortuneCard } from '../utils/exportFortuneCard';
import { templeAudio } from '../utils/templeAudio';

type DrawPhase = 'idle' | 'shaking' | 'stick_drawn' | 'revealed';

interface DrawStageProps {
  selectedIncense: IncenseOption;
  selectedCategory: WishCategory;
  wishText: string;
  onSaveRecord: (lot: FortuneLot) => void;
  onRestartRitual: () => void;
  externalLot?: FortuneLot | null;
  onClearExternalLot?: () => void;
}

function MoonBlock({ face, tossing }: { face: 'flat' | 'round'; tossing: 'left' | 'right' | null }) {
  const animClass =
    tossing === 'left'
      ? 'animate-block-left'
      : tossing === 'right'
        ? 'animate-block-right'
        : '';

  return (
    <div className={`relative h-24 w-32 ${animClass}`}>
      <svg viewBox="0 0 140 90" className="h-full w-full drop-shadow-[0_10px_14px_rgba(92,52,24,0.28)]">
        <defs>
          <linearGradient id="moonRoundLight" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#D63B30" />
            <stop offset="55%" stopColor="#A9241B" />
            <stop offset="100%" stopColor="#72140E" />
          </linearGradient>
          <linearGradient id="moonFlatLight" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#F0D2A4" />
            <stop offset="55%" stopColor="#D3A26C" />
            <stop offset="100%" stopColor="#A1703F" />
          </linearGradient>
        </defs>
        {face === 'round' ? (
          <path
            d="M16 62 C26 14, 114 14, 124 62 C100 50, 40 50, 16 62 Z"
            fill="url(#moonRoundLight)"
            stroke="#F2D28B"
            strokeOpacity="0.6"
            strokeWidth="1.5"
          />
        ) : (
          <path
            d="M16 62 C26 22, 114 22, 124 62 C100 48, 40 48, 16 62 Z"
            fill="url(#moonFlatLight)"
            stroke="#9E2018"
            strokeWidth="2.5"
          />
        )}
        <text
          x="70"
          y="46"
          textAnchor="middle"
          fontSize="12"
          fontFamily="Noto Serif SC, serif"
          fill={face === 'round' ? 'rgba(255,244,220,0.9)' : 'rgba(110,22,16,0.85)'}
        >
          {face === 'round' ? '阴' : '阳'}
        </text>
      </svg>
    </div>
  );
}

export function DrawStage({
  selectedIncense,
  selectedCategory,
  wishText,
  onSaveRecord,
  onRestartRitual,
  externalLot = null,
  onClearExternalLot,
}: DrawStageProps) {
  const [phase, setPhase] = useState<DrawPhase>(externalLot ? 'revealed' : 'idle');
  const [drawnLot, setDrawnLot] = useState<FortuneLot | null>(externalLot);
  const [jiaobeiCount, setJiaobeiCount] = useState(0);
  const [tossing, setTossing] = useState(false);
  const [jiaobeiResult, setJiaobeiResult] = useState<JiaobeiOutcome | null>(null);
  const [blockFaces, setBlockFaces] = useState<['flat' | 'round', 'flat' | 'round']>([
    'flat',
    'round',
  ]);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    if (externalLot) {
      setDrawnLot(externalLot);
      setPhase('revealed');
    }
  }, [externalLot]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const handleShakeDraw = () => {
    if (phase === 'shaking') return;
    clearTimers();
    onClearExternalLot?.();
    setPhase('shaking');
    setJiaobeiResult(null);
    setJiaobeiCount(0);

    templeAudio.playBambooRattle(4);
    timersRef.current.push(
      window.setTimeout(() => templeAudio.playBambooRattle(5), 380),
      window.setTimeout(() => templeAudio.playBambooRattle(4), 780),
      window.setTimeout(() => templeAudio.playBambooRattle(3), 1180),
      window.setTimeout(() => {
        const picked = FORTUNE_LOTS[Math.floor(Math.random() * FORTUNE_LOTS.length)];
        setDrawnLot(picked);
        setPhase('stick_drawn');
        templeAudio.playBell(329.63, 2.4, 0.14);
      }, 1520)
    );
  };

  const handleTossJiaobei = () => {
    if (tossing || !drawnLot) return;
    setTossing(true);
    templeAudio.playJiaobeiDrop();

    const nextCount = jiaobeiCount + 1;
    setJiaobeiCount(nextCount);

    let outcome: JiaobeiOutcome;
    if (nextCount >= 2) {
      outcome = 'sheng';
    } else {
      const r = Math.random();
      outcome = r < 0.72 ? 'sheng' : r < 0.88 ? 'xiao' : 'yin';
    }

    timersRef.current.push(
      window.setTimeout(() => {
        setTossing(false);
        setJiaobeiResult(outcome);
        if (outcome === 'sheng') {
          setBlockFaces(['flat', 'round']);
          templeAudio.playBell(261.63, 3.0, 0.16);
        } else if (outcome === 'xiao') {
          setBlockFaces(['flat', 'flat']);
          templeAudio.playWoodFish(0.14);
        } else {
          setBlockFaces(['round', 'round']);
          templeAudio.playWoodFish(0.14);
        }
      }, 920)
    );
  };

  const handleRevealLot = () => {
    if (!drawnLot) return;
    templeAudio.playSealStamp();
    setPhase('revealed');
    onSaveRecord(drawnLot);
  };

  const handleDrawAgain = () => {
    clearTimers();
    onClearExternalLot?.();
    setDrawnLot(null);
    setJiaobeiResult(null);
    setJiaobeiCount(0);
    setPhase('idle');
  };

  const effectiveWish = wishText.trim() || selectedCategory.presets[0];

  if (phase === 'revealed' && drawnLot) {
    return (
      <section className="mx-auto w-full max-w-4xl px-5 py-8 sm:px-8 sm:py-12">
        <article className="xuan-paper animate-scroll-reveal relative overflow-hidden border-2 border-[#B82B22] p-6 text-[#2A1B12] shadow-[0_24px_60px_rgba(106,72,34,0.18)] sm:p-10">
          {/* Inner hairline gold border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 border border-[#C7963A]/65"
          />

          <div className="relative z-10">
            <div className="flex flex-col items-center border-b border-[#B82B22]/22 pb-6 text-center">
              <p className="text-xs font-semibold tracking-[0.3em] text-[#8A5F28]">
                城隍庙 · 财神殿灵签
              </p>

              <div className="relative mt-4 flex flex-wrap items-center justify-center gap-4">
                <h2 className="font-calligraphy text-5xl font-normal tracking-[0.14em] text-[#2A1B12] sm:text-6xl">
                  {drawnLot.numeral}
                </h2>
                <span className="animate-stamp inline-block border-2 border-[#B82B22] bg-[#B82B22] px-3 py-1 text-sm font-bold tracking-[0.2em] text-[#FFF9EE] shadow-sm">
                  {drawnLot.grade}
                </span>
              </div>

              <p className="mt-3 text-lg font-semibold tracking-[0.12em] text-[#9E2018] sm:text-xl">
                {drawnLot.title}
              </p>
            </div>

            <div className="mx-auto my-7 max-w-xl border-y border-[#C7963A]/45 bg-[#FFFDF7]/80 px-6 py-6 text-center">
              <div className="grid gap-2.5 text-xl font-semibold tracking-[0.22em] text-[#2A1B12] sm:text-2xl">
                {drawnLot.poem.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>

            <div className="mx-auto max-w-2xl space-y-6">
              <div>
                <h3 className="text-sm font-bold tracking-[0.2em] text-[#9E2018]">解曰</h3>
                <p className="mt-2 text-base leading-8 text-[#36261B]">{drawnLot.meaning}</p>
              </div>

              <div className="grid gap-5 border-y border-[#C7963A]/35 py-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-bold tracking-[0.22em] text-[#9E2018]">财运</h4>
                  <p className="mt-1.5 text-sm leading-7 text-[#402E21]">{drawnLot.wealth}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold tracking-[0.22em] text-[#9E2018]">事业</h4>
                  <p className="mt-1.5 text-sm leading-7 text-[#402E21]">{drawnLot.career}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold tracking-[0.22em] text-[#9E2018]">和合</h4>
                  <p className="mt-1.5 text-sm leading-7 text-[#402E21]">{drawnLot.love}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold tracking-[0.22em] text-[#9E2018]">平安</h4>
                  <p className="mt-1.5 text-sm leading-7 text-[#402E21]">{drawnLot.health}</p>
                </div>
              </div>

              <div className="bg-[#C7963A]/12 px-5 py-4">
                <p className="text-sm leading-7 text-[#523819]">
                  <span className="font-bold text-[#9E2018]">开运锦囊：</span>
                  {drawnLot.advice}
                </p>
              </div>

              <div className="flex flex-col gap-2 border-t border-[#B82B22]/16 pt-5 text-xs leading-6 text-[#6E5136] sm:flex-row sm:items-center sm:justify-between">
                <p>
                  所求（{selectedCategory.label}）：{effectiveWish}
                </p>
                <p className="shrink-0 whitespace-nowrap">
                  利方：{drawnLot.luckyDirection} · 吉色：{drawnLot.luckyColor}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => downloadFortuneCard(drawnLot, effectiveWish, selectedCategory.label)}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 border border-[#9E2018] bg-[#B82B22] px-6 py-2.5 text-sm font-semibold tracking-[0.14em] text-[#FFF9EE] transition-colors hover:bg-[#9E2018] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2018] whitespace-nowrap"
              >
                <Download className="h-4 w-4" />
                <span>保存签文卡</span>
              </button>

              <button
                type="button"
                onClick={handleDrawAgain}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 border border-[#8A5F28]/55 bg-[#FFFDF7] px-6 py-2.5 text-sm font-semibold tracking-[0.14em] text-[#4E351A] transition-colors hover:bg-[#F3E5CA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A5F28] whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4" />
                <span>再求一签</span>
              </button>

              <button
                type="button"
                onClick={onRestartRitual}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 px-4 py-2.5 text-sm font-medium tracking-[0.1em] text-[#6E5136] underline decoration-[#C7963A]/70 underline-offset-4 transition-colors hover:text-[#2A1B12] whitespace-nowrap"
              >
                重返山门
              </button>
            </div>

            <p className="mt-6 text-center text-xs text-[#8A6D4B]">
              香火记录：{selectedIncense.name} · 已自动收入右上「签簿」· 祝您财运亨通，顺遂平安
            </p>
          </div>
        </article>
      </section>
    );
  }

  return (
    <section className="relative mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
      <div className="grid items-stretch gap-8 lg:grid-cols-12">
        {/* Left: Antique bamboo fortune stick cylinder */}
        <div className="temple-panel relative flex flex-col items-center justify-center overflow-hidden p-6 sm:p-8 lg:col-span-6">
          <div className="relative w-full max-w-[340px]">
            <div
              className={`relative overflow-hidden border-2 border-[#C79A4A] shadow-[0_20px_48px_rgba(92,58,24,0.22)] ${
                phase === 'shaking' ? 'animate-qian-shake' : ''
              }`}
            >
              <img
                src={TEMPLE_IMAGES.qianTong}
                alt="刻云纹乌木签筒与朱砂竹签"
                referrerPolicy="no-referrer"
                className="aspect-[3/4] w-full object-cover object-center brightness-110"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A1B12]/40 via-transparent to-transparent"
              />
            </div>

            {phase === 'stick_drawn' && drawnLot && (
              <div className="animate-stick-rise absolute inset-x-0 top-6 flex justify-center">
                <div className="flex flex-col items-center border-2 border-[#F2D28B] bg-gradient-to-b from-[#B82B22] via-[#B82B22] to-[#D6B57D] px-4 py-6 text-center shadow-[0_18px_36px_rgba(92,42,20,0.4)]">
                  <span className="text-xs tracking-[0.25em] text-[#FFF8EB]">灵签</span>
                  <span className="writing-vertical mt-3 font-calligraphy text-2xl tracking-[0.2em] text-[#2A1B12]">
                    {drawnLot.numeral}
                  </span>
                </div>
              </div>
            )}
          </div>

          <p className="mt-5 text-xs font-medium tracking-[0.2em] text-[#6A4E38]">
            {phase === 'shaking'
              ? '诚心默念心愿 · 签筒晃动中…'
              : phase === 'stick_drawn' && drawnLot
                ? `已抽出 ${drawnLot.numeral} · 请掷筊确认`
                : '静心凝神 · 点击右方摇筒求签'}
          </p>
        </div>

        {/* Right: Controls & Jiaobei Moon Blocks */}
        <div className="temple-panel flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.26em] text-[#B88228]">
              第三步 · 摇筒求签
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[0.06em] text-[#2A1B12] sm:text-3xl">
              {phase === 'stick_drawn' ? '掷筊问卜，请示准签' : '摇筒抽签，静候吉音'}
            </h2>

            <div className="mt-5 border-y border-[#B88228]/25 py-4 text-sm leading-7 text-[#5C4430]">
              <p>
                <span className="font-semibold text-[#9E2018]">所奉心香：</span>
                {selectedIncense.name}
              </p>
              <p className="mt-1">
                <span className="font-semibold text-[#9E2018]">
                  所许心愿（{selectedCategory.label}）：
                </span>
                {effectiveWish}
              </p>
            </div>

            {phase === 'stick_drawn' && drawnLot ? (
              <div className="mt-7">
                <p className="text-sm leading-7 text-[#4D3623]">
                  您已摇出 <span className="font-semibold text-[#9E2018]">{drawnLot.numeral}</span>
                  。依城隍庙古礼，可轻掷「圣筊」（一阴一阳即准签）以示诚意，亦可直接展签解意。
                </p>

                <div className="mt-6 flex flex-col items-center justify-center border border-[#B88228]/30 bg-[#F4E9D4]/80 py-8">
                  <div className="flex items-center justify-center gap-6">
                    <MoonBlock face={blockFaces[0]} tossing={tossing ? 'left' : null} />
                    <MoonBlock face={blockFaces[1]} tossing={tossing ? 'right' : null} />
                  </div>
                  <p className="mt-4 min-h-6 text-sm font-medium tracking-[0.14em] text-[#9E2018]">
                    {tossing
                      ? '筊杯落地中…'
                      : jiaobeiResult === 'sheng'
                        ? '圣杯（一阴一阳）· 财神爷已准此签'
                        : jiaobeiResult === 'xiao'
                          ? '笑杯（两阳）· 神明含笑，不妨再掷一次'
                          : jiaobeiResult === 'yin'
                            ? '阴杯（两阴）· 略待片刻，再诚心掷一次'
                            : '请点击下方「掷筊问卜」'}
                  </p>
                </div>
              </div>
            ) : (
              <p className="mt-7 text-sm leading-8 text-[#5C4430]">
                请在心中将方才的祈愿默念三遍，随后轻点「摇筒求签」。待竹签跃出签筒，即可掷筊确认、展开宣纸灵签。
              </p>
            )}
          </div>

          <div className="mt-8 space-y-3">
            {phase === 'idle' && (
              <button
                type="button"
                onClick={handleShakeDraw}
                className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center border border-[#E6C06D] bg-[#B82B22] px-6 py-3 text-base font-semibold tracking-[0.18em] text-[#FFF9EE] shadow-[0_10px_26px_rgba(184,43,34,0.28)] transition-colors hover:bg-[#9E2018] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2018] whitespace-nowrap"
              >
                摇筒求签
              </button>
            )}

            {phase === 'shaking' && (
              <button
                type="button"
                disabled
                className="inline-flex min-h-12 w-full items-center justify-center border border-[#E6C06D]/70 bg-[#9E2018] px-6 py-3 text-base font-semibold tracking-[0.18em] text-[#FFF9EE]/90 whitespace-nowrap"
              >
                正在摇筒…
              </button>
            )}

            {phase === 'stick_drawn' && (
              <>
                {jiaobeiResult === 'sheng' ? (
                  <button
                    type="button"
                    onClick={handleRevealLot}
                    className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center border border-[#E6C06D] bg-[#B82B22] px-6 py-3 text-base font-semibold tracking-[0.18em] text-[#FFF9EE] shadow-[0_10px_26px_rgba(184,43,34,0.28)] transition-colors hover:bg-[#9E2018] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2018] whitespace-nowrap"
                  >
                    展签解意
                  </button>
                ) : (
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      disabled={tossing}
                      onClick={handleTossJiaobei}
                      className="inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center border border-[#E6C06D] bg-[#B82B22] px-6 py-3 text-base font-semibold tracking-[0.16em] text-[#FFF9EE] shadow-[0_10px_26px_rgba(184,43,34,0.28)] transition-colors hover:bg-[#9E2018] disabled:opacity-70 whitespace-nowrap"
                    >
                      {tossing ? '掷筊中…' : jiaobeiResult ? '再掷一次' : '掷筊问卜'}
                    </button>
                    <button
                      type="button"
                      onClick={handleRevealLot}
                      className="inline-flex min-h-12 cursor-pointer items-center justify-center border border-[#B88228]/55 bg-[#FFFDF7] px-6 py-3 text-sm font-medium tracking-[0.14em] text-[#5C3D22] transition-colors hover:border-[#9E2018] hover:text-[#9E2018] whitespace-nowrap"
                    >
                      直接展签
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
