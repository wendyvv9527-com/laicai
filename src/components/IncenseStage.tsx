import { useMemo, useState } from 'react';
import { ArrowRight, Flame } from 'lucide-react';
import { INCENSE_OPTIONS, TEMPLE_IMAGES } from '../data/fortunes';
import { IncenseOption } from '../types/temple';
import { templeAudio } from '../utils/templeAudio';
import { IncenseSmokeCanvas } from './IncenseSmokeCanvas';

interface IncenseStageProps {
  selectedIncense: IncenseOption;
  onSelectIncense: (opt: IncenseOption) => void;
  isLit: boolean;
  onLightIncense: () => void;
  bowCompleted: boolean;
  onCompleteBow: () => void;
  onProceedToWish: () => void;
}

export function IncenseStage({
  selectedIncense,
  onSelectIncense,
  isLit,
  onLightIncense,
  bowCompleted,
  onCompleteBow,
  onProceedToWish,
}: IncenseStageProps) {
  const [bowing, setBowing] = useState(false);
  const [bowCount, setBowCount] = useState(0);

  const stickPositions = useMemo(() => {
    if (selectedIncense.sticks === 1) return [0.5];
    return [0.435, 0.5, 0.565];
  }, [selectedIncense.sticks]);

  const handleLight = () => {
    if (isLit) return;
    templeAudio.playIgnite();
    setTimeout(() => templeAudio.playBell(260, 2.8, 0.13), 180);
    onLightIncense();
  };

  const handleBow = () => {
    if (!isLit || bowing || bowCompleted) return;
    setBowing(true);
    setBowCount(1);
    templeAudio.playWoodFish(0.16);
    setTimeout(() => {
      setBowCount(2);
      templeAudio.playWoodFish(0.16);
    }, 800);
    setTimeout(() => {
      setBowCount(3);
      templeAudio.playBell(196, 3.6, 0.17);
    }, 1600);
    setTimeout(() => {
      setBowing(false);
      onCompleteBow();
    }, 2400);
  };

  return (
    <section className="relative mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
      <div className="grid items-stretch gap-8 lg:grid-cols-12">
        {/* Left: Sunlit shrine card with Cai Shen portrait & antique bronze burner */}
        <div className="temple-panel relative flex flex-col items-center justify-between overflow-hidden p-6 sm:p-8 lg:col-span-7">
          {/* Soft golden halo behind deity */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 top-0 h-80 transition-opacity duration-700 ${
              isLit || bowCompleted ? 'opacity-100' : 'opacity-65'
            }`}
            style={{
              background:
                'radial-gradient(circle at 50% 34%, rgba(235, 184, 72, 0.28), rgba(184, 43, 34, 0.06) 44%, transparent 72%)',
            }}
          />

          {/* Carved gilt lintel plaque */}
          <div className="relative z-10 mb-4 border-y border-[#B88228]/55 px-8 py-1.5 text-center">
            <span className="font-calligraphy text-2xl tracking-[0.35em] text-[#9E2018]">
              正财神殿
            </span>
          </div>

          {/* Framed deity portrait */}
          <div
            className={`relative z-10 w-full max-w-[300px] overflow-hidden border-2 border-[#C79A4A] bg-[#EFE3CC] shadow-[0_18px_40px_rgba(92,58,24,0.22)] transition-transform duration-300 ${
              bowing ? 'animate-bow' : ''
            }`}
          >
            <div className="aspect-[4/4.6] w-full overflow-hidden">
              <img
                src={TEMPLE_IMAGES.deity}
                alt="文财神爷画像，手执如意与元宝"
                referrerPolicy="no-referrer"
                className="h-full w-full scale-[1.18] object-cover object-[50%_72%] brightness-105"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 shadow-[inset_0_0_18px_rgba(120,76,32,0.22)]"
            />
          </div>

          {/* Interactive bronze incense burner with live rising smoke */}
          <div className="relative z-10 mt-2 h-48 w-full max-w-md select-none">
            <IncenseSmokeCanvas
              active={isLit}
              sources={stickPositions}
              originY={0.28}
              intensity={bowCompleted ? 1.35 : 1.05}
              embers={isLit}
              tone="light"
              className="absolute inset-0 h-full w-full"
            />

            {/* Candles flanking the burner */}
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-6 flex flex-col items-center sm:left-10"
            >
              <div className="animate-candle h-6 w-3 rounded-full bg-gradient-to-t from-[#E87A24] via-[#FFD266] to-[#FFF9E2] shadow-[0_0_16px_rgba(240,162,48,0.75)]" />
              <div className="h-14 w-3.5 bg-gradient-to-b from-[#C73329] to-[#8C1C16] shadow-sm" />
              <div className="h-2.5 w-8 bg-[#9A743B]" />
            </div>
            <div
              aria-hidden="true"
              className="absolute right-6 bottom-6 flex flex-col items-center sm:right-10"
            >
              <div
                className="animate-candle h-6 w-3 rounded-full bg-gradient-to-t from-[#E87A24] via-[#FFD266] to-[#FFF9E2] shadow-[0_0_16px_rgba(240,162,48,0.75)]"
                style={{ animationDelay: '0.6s' }}
              />
              <div className="h-14 w-3.5 bg-gradient-to-b from-[#C73329] to-[#8C1C16] shadow-sm" />
              <div className="h-2.5 w-8 bg-[#9A743B]" />
            </div>

            {/* Incense sticks & warm bronze tripod SVG */}
            <svg
              viewBox="0 0 360 190"
              className="relative z-10 h-full w-full"
              role="img"
              aria-label="青铜香炉与清香"
            >
              <defs>
                <linearGradient id="bronzeBodyLight" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0%" stopColor="#B08448" />
                  <stop offset="45%" stopColor="#7A552A" />
                  <stop offset="100%" stopColor="#4A3218" />
                </linearGradient>
                <linearGradient id="bronzeRimLight" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#DFBA73" />
                  <stop offset="100%" stopColor="#7F592E" />
                </linearGradient>
                <radialGradient id="emberTipLight" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFF5C2" />
                  <stop offset="45%" stopColor="#F06A1E" />
                  <stop offset="100%" stopColor="rgba(240,90,20,0)" />
                </radialGradient>
              </defs>

              {/* Incense sticks */}
              {stickPositions.map((frac, idx) => {
                const x = frac * 360;
                const lean = selectedIncense.sticks === 1 ? 0 : (idx - 1) * 5;
                return (
                  <g key={idx}>
                    <line
                      x1={x}
                      y1="118"
                      x2={x + lean * 0.35}
                      y2="98"
                      stroke="#A82920"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                    <line
                      x1={x + lean * 0.35}
                      y1="98"
                      x2={x + lean}
                      y2={isLit ? 56 : 48}
                      stroke="#8E6C3F"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                    {isLit && (
                      <g className="animate-ember">
                        <circle cx={x + lean} cy={55} r="8.5" fill="url(#emberTipLight)" />
                        <circle cx={x + lean} cy={55} r="2.2" fill="#FFF9E0" />
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Burner handles */}
              <path
                d="M110 120 C88 112, 86 92, 108 98"
                fill="none"
                stroke="#9C733B"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M250 120 C272 112, 274 92, 252 98"
                fill="none"
                stroke="#9C733B"
                strokeWidth="7"
                strokeLinecap="round"
              />

              {/* Legs */}
              <path d="M138 158 L128 182 L144 182 L152 158 Z" fill="#5E4020" />
              <path d="M222 158 L232 182 L216 182 L208 158 Z" fill="#5E4020" />
              <path d="M174 162 L173 184 L187 184 L186 162 Z" fill="#462E15" />

              {/* Burner belly */}
              <path
                d="M108 116 C106 154, 134 168, 180 168 C226 168, 254 154, 252 116 Z"
                fill="url(#bronzeBodyLight)"
                stroke="#CFA155"
                strokeWidth="1.2"
              />
              <path
                d="M118 134 Q180 144 242 134"
                fill="none"
                stroke="#F2D28B"
                strokeOpacity="0.6"
                strokeWidth="1.5"
              />
              <text
                x="180"
                y="153"
                textAnchor="middle"
                fill="#F7E1AC"
                fillOpacity="0.9"
                fontSize="14"
                fontFamily="Noto Serif SC, serif"
                letterSpacing="4"
              >
                招财进宝
              </text>

              {/* Ash mound */}
              <ellipse cx="180" cy="116" rx="68" ry="11" fill="url(#bronzeRimLight)" />
              <ellipse cx="180" cy="115" rx="58" ry="8" fill="#B5AA9A" />
            </svg>
          </div>

          <p className="relative z-10 text-xs font-medium tracking-[0.2em] text-[#6A4E38]">
            {bowing
              ? `三拜祈福 · 第 ${bowCount} 拜`
              : bowCompleted
                ? '香火已通 · 诚心已上达天听'
                : isLit
                  ? '清香已燃 · 请叩拜敬礼'
                  : '选好心香后 · 点击右方点燃清香'}
          </p>
        </div>

        {/* Right: Light parchment ritual controls panel */}
        <div className="temple-panel flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.26em] text-[#B88228]">
              第一步 · 敬香礼拜
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[0.06em] text-[#2A1B12] sm:text-3xl">
              择香入炉，静心三拜
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#5C4430]">
              拜财神不在香烛贵重，贵在一念清净真诚。请择一炉所求之香，亲手点燃并向财神爷行三拜礼。
            </p>

            {/* Incense selection list */}
            <div className="mt-7 divide-y divide-[#B88228]/20 border-y border-[#B88228]/25">
              {INCENSE_OPTIONS.map((opt) => {
                const active = opt.id === selectedIncense.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={isLit}
                    onClick={() => {
                      templeAudio.playWoodFish(0.08);
                      onSelectIncense(opt);
                    }}
                    className={`flex w-full cursor-pointer items-start justify-between gap-4 py-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#9E2018] disabled:cursor-default ${
                      active ? 'text-[#9E2018]' : 'text-[#5E4532] hover:text-[#2A1B12]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className={`inline-block h-2.5 w-2.5 rotate-45 border ${
                            active
                              ? 'border-[#9E2018] bg-[#B82B22]'
                              : 'border-[#B88228]/55 bg-transparent'
                          }`}
                        />
                        <span className="text-base font-semibold tracking-[0.06em]">
                          {opt.name}
                        </span>
                      </div>
                      <p className="mt-1 pl-[20px] text-xs text-[#7A5D44]">{opt.subtitle}</p>
                    </div>
                    <span className="shrink-0 whitespace-nowrap text-xs font-medium tabular-nums text-[#A16E1D]">
                      {opt.sticks} 柱
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-5 text-xs font-medium leading-6 text-[#6E4A24]">
              {selectedIncense.blessing}
            </p>
          </div>

          <div className="mt-8 space-y-3">
            {!isLit && (
              <button
                type="button"
                onClick={handleLight}
                className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 border border-[#E6C06D] bg-[#B82B22] px-6 py-3 text-base font-semibold tracking-[0.14em] text-[#FFF9EE] shadow-[0_10px_26px_rgba(184,43,34,0.28)] transition-colors duration-200 hover:bg-[#9E2018] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2018] whitespace-nowrap"
              >
                <Flame className="h-4 w-4 text-[#FFE082]" />
                <span>点燃清香</span>
              </button>
            )}

            {isLit && !bowCompleted && (
              <button
                type="button"
                disabled={bowing}
                onClick={handleBow}
                className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 border border-[#E6C06D] bg-[#B82B22] px-6 py-3 text-base font-semibold tracking-[0.14em] text-[#FFF9EE] shadow-[0_10px_26px_rgba(184,43,34,0.28)] transition-colors duration-200 hover:bg-[#9E2018] disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2018] whitespace-nowrap"
              >
                <span>{bowing ? '正在三拜敬礼…' : '敬香叩拜（三拜）'}</span>
              </button>
            )}

            {bowCompleted && (
              <button
                type="button"
                onClick={onProceedToWish}
                className="group inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 border border-[#E6C06D] bg-[#B82B22] px-6 py-3 text-base font-semibold tracking-[0.14em] text-[#FFF9EE] shadow-[0_10px_26px_rgba(184,43,34,0.28)] transition-colors duration-200 hover:bg-[#9E2018] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2018] whitespace-nowrap"
              >
                <span>前往许愿</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
