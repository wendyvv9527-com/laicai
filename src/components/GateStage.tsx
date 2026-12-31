import { ArrowRight } from 'lucide-react';
import { TEMPLE_IMAGES } from '../data/fortunes';
import { IncenseSmokeCanvas } from './IncenseSmokeCanvas';

interface GateStageProps {
  onEnter: () => void;
}

const GATE_SMOKE_SOURCES = [0.41, 0.43];

export function GateStage({ onEnter }: GateStageProps) {
  return (
    <section className="relative flex min-h-[calc(100svh-65px)] w-full items-center justify-center overflow-hidden bg-[#F6EFE1]">
      {/* Full-bleed City God Temple courtyard painting brightened with morning glow */}
      <img
        src={TEMPLE_IMAGES.gate}
        alt="城隍庙晨光山门与青铜香炉"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-center brightness-110 saturate-105"
      />

      {/* Warm sunlit ivory translucent veil for bright, airy readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#FAF3E4]/65 via-[#F7ECDA]/42 to-[#F3E6CE]/82"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-radial from-[#FCF7EC]/55 via-[#F6EBD7]/20 to-transparent"
      />

      {/* Subtle courtyard incense smoke & floating golden motes */}
      <IncenseSmokeCanvas
        active
        sources={GATE_SMOKE_SOURCES}
        originY={0.78}
        intensity={0.72}
        embers
        tone="dark"
        className="absolute inset-0 h-full w-full"
      />

      {/* Center ceremonial content */}
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6 py-16 text-center">
        {/* Warm vermilion-trimmed ivory temple plaque */}
        <div className="mb-8 border-2 border-[#B88228]/70 bg-[#FCF7ED]/94 px-10 py-5 shadow-[0_18px_50px_rgba(92,58,24,0.22)] backdrop-blur-[2px]">
          <div className="border-b border-[#B88228]/35 pb-1.5">
            <p className="text-xs font-semibold tracking-[0.45em] text-[#9E2018]">城隍庙</p>
          </div>
          <h1 className="font-calligraphy mt-2 text-5xl font-normal tracking-[0.14em] text-[#2A1B12] sm:text-6xl md:text-7xl">
            财神殿
          </h1>
        </div>

        <p
          className="max-w-lg rounded-sm bg-[#FCF7ED]/72 px-5 py-3 text-base font-medium leading-8 text-[#362216] backdrop-blur-[2px] sm:text-lg"
          style={{ textWrap: 'balance' }}
        >
          晨风入廊，香烟袅袅。暂离尘嚣片刻，于此燃一炉清香、许一桩心愿，求一签问来年财运与前程。
        </p>

        {/* Quiet ritual path meta */}
        <div className="mt-5 flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-[#7A351E]">
          <span>入庙</span>
          <span aria-hidden="true">·</span>
          <span>敬香</span>
          <span aria-hidden="true">·</span>
          <span>许愿</span>
          <span aria-hidden="true">·</span>
          <span>求签</span>
        </div>

        <button
          type="button"
          onClick={onEnter}
          className="group mt-9 inline-flex min-h-12 cursor-pointer items-center gap-3 border border-[#E6C06D] bg-[#B82B22] px-9 py-3.5 text-base font-semibold tracking-[0.18em] text-[#FFF9EE] shadow-[0_12px_30px_rgba(184,43,34,0.34)] transition-all duration-200 hover:bg-[#9E2018] hover:shadow-[0_16px_36px_rgba(158,32,24,0.42)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E2018] whitespace-nowrap"
        >
          <span>跨槛入殿</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>

        <p className="mt-7 text-xs font-medium tracking-[0.12em] text-[#5C412A]/85">
          心诚则灵 · 仅作民俗文化体验与美好寄愿
        </p>
      </div>
    </section>
  );
}
