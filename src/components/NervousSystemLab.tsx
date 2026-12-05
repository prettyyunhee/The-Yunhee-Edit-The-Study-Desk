import { useEffect, useState } from 'react';
import { Activity, HeartPulse, Play, Square, Wind } from 'lucide-react';

type NervousState = 'stress' | 'baseline' | 'sigh';

const STATE_DETAILS: Record<
  NervousState,
  {
    label: string;
    badge: string;
    heartRate: number;
    clarity: number;
    vagalTone: string;
    description: string;
    curvePoints: string;
  }
> = {
  stress: {
    label: 'Exam Panic (Sympathetic Spike)',
    badge: 'Elevated Adrenaline',
    heartRate: 112,
    clarity: 48,
    vagalTone: 'Low',
    description:
      'Adrenaline narrows attention to perceived threat. Prefrontal working memory drops, making even familiar facts feel temporarily blank.',
    curvePoints: 'M 40 165 Q 150 65, 290 52 T 560 45'
  },
  baseline: {
    label: 'Alert & Calm (Balanced Focus)',
    badge: 'Optimal Study Zone',
    heartRate: 72,
    clarity: 88,
    vagalTone: 'Steady',
    description:
      'Mild alertness keeps you engaged while steady parasympathetic tone leaves prefrontal reasoning and recall open.',
    curvePoints: 'M 40 120 Q 170 112, 300 115 T 560 110'
  },
  sigh: {
    label: 'Physiological Sigh (Vagus Brake)',
    badge: 'Active Recovery',
    heartRate: 62,
    clarity: 92,
    vagalTone: 'High',
    description:
      'Double nasal inhale + long slow mouth exhale expands collapsed alveoli and activates vagal braking, pulling heart rate down within 20–30 seconds.',
    curvePoints: 'M 40 55 Q 165 65, 285 115 T 560 155'
  }
};

export function NervousSystemLab() {
  const [nervousState, setNervousState] = useState<NervousState>('baseline');
  const [breathingActive, setBreathingActive] = useState<boolean>(false);
  const [breathTick, setBreathTick] = useState<number>(0);

  // 10-second breathing cycle: 0-1 Inhale 1, 2-3 Top-up Inhale 2, 4-9 Long Slow Exhale
  useEffect(() => {
    if (!breathingActive) return;
    const timer = window.setInterval(() => {
      setBreathTick((prev) => (prev + 1) % 10);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [breathingActive]);

  const activeData = STATE_DETAILS[nervousState];

  const getBreathPhase = () => {
    if (breathTick < 2) return { text: 'Inhale deeply through nose', scale: 1.15 };
    if (breathTick < 4) return { text: 'Second quick top-up inhale', scale: 1.28 };
    return { text: 'Long, slow exhale through mouth...', scale: 0.92 };
  };

  const breathPhase = getBreathPhase();

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-medium tracking-wider uppercase text-slate-500 mb-1">
            Interactive Physiology Lab · Brain-Body Connection
          </p>
          <h3 className="font-serif text-2xl font-semibold text-slate-900">
            How Your Nervous System Responds to Pressure &amp; Breath
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Select nervous system state">
          {(
            [
              { id: 'stress', text: 'Exam Stress' },
              { id: 'baseline', text: 'Steady Focus' },
              { id: 'sigh', text: 'Vagus Reset' }
            ] as { id: NervousState; text: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={nervousState === item.id}
              onClick={() => setNervousState(item.id)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                nervousState === item.id
                  ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                  : 'bg-[#F8FAFC] text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {item.text}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Stage: Physiological Curve & Live Metrics */}
        <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between space-y-5">
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm font-semibold text-slate-900">{activeData.label}</span>
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                nervousState === 'stress'
                  ? 'text-amber-700'
                  : nervousState === 'sigh'
                  ? 'text-emerald-700'
                  : 'text-[#1E3A8A]'
              }`}
            >
              <Activity className="w-3.5 h-3.5" aria-hidden="true" />
              {activeData.badge}
            </span>
          </div>

          <svg
            viewBox="0 0 600 200"
            className="w-full h-auto"
            role="img"
            aria-label={`Autonomic arousal curve for ${activeData.label}`}
          >
            {[40, 100, 160].map((y) => (
              <line
                key={y}
                x1="40"
                y1={y}
                x2="560"
                y2={y}
                stroke="#E2E8F0"
                strokeDasharray="4 4"
              />
            ))}
            <text x="12" y="45" className="fill-slate-400 text-[10px] font-mono">
              HIGH
            </text>
            <text x="12" y="105" className="fill-slate-400 text-[10px] font-mono">
              BAL
            </text>
            <text x="12" y="165" className="fill-slate-400 text-[10px] font-mono">
              CALM
            </text>
            <path
              d={activeData.curvePoints}
              fill="none"
              stroke={
                nervousState === 'stress'
                  ? '#D97706'
                  : nervousState === 'sigh'
                  ? '#059669'
                  : '#1E3A8A'
              }
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200">
            <div>
              <span className="text-xs text-slate-500 block">Heart Rate</span>
              <span className="text-xl font-mono tabular-nums font-semibold text-slate-900">
                {activeData.heartRate} bpm
              </span>
            </div>
            <div>
              <span className="text-xs text-slate-500 block">Prefrontal Recall</span>
              <span className="text-xl font-mono tabular-nums font-semibold text-slate-900">
                {activeData.clarity}%
              </span>
            </div>
            <div>
              <span className="text-xs text-slate-500 block">Vagus Tone</span>
              <span className="text-xl font-semibold text-slate-900">{activeData.vagalTone}</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {activeData.description}
          </p>
        </div>

        {/* Right Stage: Interactive Guided Physiological Sigh Pacer */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Wind className="w-4 h-4 text-[#1E3A8A]" aria-hidden="true" />
              <h4 className="text-base font-semibold text-slate-900">
                Try the 10-Second Vagus Reset
              </h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Stanford neuroscience studies found the physiological sigh (double inhale + long exhale) reduces stress faster than standard meditation.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center py-6 bg-[#F8FAFC] border border-slate-200 rounded-lg space-y-4">
            <div
              className="w-24 h-24 rounded-full border-2 border-[#1E3A8A]/30 bg-[#1E3A8A]/10 flex items-center justify-center transition-transform duration-700 ease-out"
              style={{
                transform: breathingActive ? `scale(${breathPhase.scale})` : 'scale(1)'
              }}
            >
              <HeartPulse className="w-7 h-7 text-[#1E3A8A]" aria-hidden="true" />
            </div>

            <div className="text-center px-4">
              <p className="text-sm font-semibold text-slate-900">
                {breathingActive ? breathPhase.text : 'Ready when you are'}
              </p>
              <p className="text-xs font-mono tabular-nums text-slate-500 mt-1">
                {breathingActive ? `Cycle second ${breathTick + 1} / 10` : '2 nasal inhales · 1 long exhale'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setBreathingActive((prev) => !prev);
              setBreathTick(0);
              if (!breathingActive) {
                setNervousState('sigh');
              }
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#1E3A8A] rounded-lg hover:bg-[#172E6E] cursor-pointer"
          >
            {breathingActive ? (
              <>
                <Square className="w-3.5 h-3.5" aria-hidden="true" />
                Stop Pacer
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                Start Guided Breath
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
