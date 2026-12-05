import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Brain,
  CheckCircle2,
  Eye,
  Play,
  RotateCcw,
  Sparkles
} from 'lucide-react';

interface MindLabsSectionProps {
  exploredLabs: string[];
  onLabExplored: (labId: string) => void;
}

type LabTab = 'forgetting-curve' | 'chunking-test' | 'stroop-task';

interface ChunkSet {
  id: 'digits' | 'dates' | 'acronyms';
  label: string;
  display: string;
  normalizedTarget: string;
  chunkCount: string;
  explanation: string;
}

const CHUNK_SETS: ChunkSet[] = [
  {
    id: 'digits',
    label: 'Unchunked Digits (12)',
    display: '7 3 9 1 8 4 6 2 0 5 1 9',
    normalizedTarget: '739184620519',
    chunkCount: '12 separate items',
    explanation:
      'Without structure, 12 isolated digits exceed the ~4-slot capacity of working memory, causing rapid drop-off after the first few numbers.'
  },
  {
    id: 'dates',
    label: 'Chunked Years (3)',
    display: '1945 · 2026 · 1066',
    normalizedTarget: '194520261066',
    chunkCount: '3 meaningful chunks',
    explanation:
      'Twelve digits grouped into three familiar historical or calendar years occupy just 3 working memory slots—linking new input to long-term knowledge.'
  },
  {
    id: 'acronyms',
    label: 'Chunked Acronyms (3)',
    display: 'BBC · NASA · DNA',
    normalizedTarget: 'BBCNASADNA',
    chunkCount: '3 semantic chunks',
    explanation:
      'Ten letters grouped into recognisable acronyms compress effortlessly into 3 units. In school revision, grouping facts into named frameworks creates the same boost.'
  }
];

interface StroopColor {
  name: 'Red' | 'Blue' | 'Green' | 'Amber';
  hex: string;
}

const STROOP_COLORS: StroopColor[] = [
  { name: 'Red', hex: '#DC2626' },
  { name: 'Blue', hex: '#2563EB' },
  { name: 'Green', hex: '#059669' },
  { name: 'Amber', hex: '#D97706' }
];

interface StroopTrial {
  word: StroopColor['name'];
  ink: StroopColor;
  congruent: boolean;
}

function buildStroopTrials(): StroopTrial[] {
  const trials: StroopTrial[] = [];
  for (let i = 0; i < 4; i++) {
    const color = STROOP_COLORS[i % STROOP_COLORS.length];
    trials.push({ word: color.name, ink: color, congruent: true });
  }
  for (let i = 0; i < 4; i++) {
    const wordColor = STROOP_COLORS[i % STROOP_COLORS.length];
    const inkColor = STROOP_COLORS[(i + 1 + (i % 2)) % STROOP_COLORS.length];
    trials.push({ word: wordColor.name, ink: inkColor, congruent: false });
  }
  // Deterministic-feeling shuffle
  for (let i = trials.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [trials[i], trials[j]] = [trials[j], trials[i]];
  }
  return trials;
}

export function MindLabsSection({ exploredLabs, onLabExplored }: MindLabsSectionProps) {
  const [activeLab, setActiveLab] = useState<LabTab>('forgetting-curve');

  // --- Lab 1: Forgetting Curve State ---
  const [studyMethod, setStudyMethod] = useState<'passive' | 'retrieval'>('retrieval');
  const [initialFocus, setInitialFocus] = useState<number>(85);
  const [reviewDays, setReviewDays] = useState<number[]>([1, 3, 7]);

  // --- Lab 2: Working Memory & Chunking State ---
  const [selectedChunkId, setSelectedChunkId] = useState<'digits' | 'dates' | 'acronyms'>('digits');
  const [chunkPhase, setChunkPhase] = useState<'idle' | 'showing' | 'recall' | 'result'>('idle');
  const [flashSecondsLeft, setFlashSecondsLeft] = useState<number>(4);
  const [userRecallInput, setUserRecallInput] = useState<string>('');
  const [recallScore, setRecallScore] = useState<number | null>(null);

  // --- Lab 3: Stroop Attention Task State ---
  const [stroopPhase, setStroopPhase] = useState<'idle' | 'running' | 'complete'>('idle');
  const [stroopTrials, setStroopTrials] = useState<StroopTrial[]>(() => buildStroopTrials());
  const [trialIndex, setTrialIndex] = useState<number>(0);
  const [stroopResults, setStroopResults] = useState<
    { congruent: boolean; rtMs: number; correct: boolean }[]
  >([]);
  const trialStartRef = useRef<number>(0);

  // Mark initial lab explored on mount or switch
  useEffect(() => {
    onLabExplored(activeLab);
  }, [activeLab, onLabExplored]);

  // Lab 1 Curve Calculation
  const curveData = useMemo(() => {
    const points: { day: number; retention: number; reviewed: boolean }[] = [];
    const sortedReviews = [...reviewDays].sort((a, b) => a - b);
    let lastAnchorDay = 0;
    let anchorStrength = initialFocus;
    let stability = studyMethod === 'retrieval' ? 4.2 : 2.1;

    for (let day = 0; day <= 14; day += 0.5) {
      const hitReview = sortedReviews.includes(day);
      if (hitReview) {
        lastAnchorDay = day;
        // Retrieval practice boosts stability strongly; passive rereading gives short bump
        stability =
          studyMethod === 'retrieval'
            ? stability * 1.85
            : stability * 1.15;
        anchorStrength =
          studyMethod === 'retrieval'
            ? Math.min(99, Math.max(anchorStrength, 92))
            : Math.min(88, Math.max(anchorStrength * 0.85, 70));
      }
      const elapsed = day - lastAnchorDay;
      const retention = Math.max(
        8,
        Math.round(anchorStrength * Math.exp(-elapsed / stability))
      );
      points.push({ day, retention, reviewed: hitReview });
    }
    return points;
  }, [initialFocus, reviewDays, studyMethod]);

  const examDayRetention = curveData[curveData.length - 1]?.retention ?? 0;

  const toggleReviewDay = (day: number) => {
    setReviewDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day].sort((a, b) => a - b)
    );
  };

  // Lab 2 Timer Effect
  const activeChunkSet = CHUNK_SETS.find((c) => c.id === selectedChunkId) ?? CHUNK_SETS[0];

  useEffect(() => {
    if (chunkPhase !== 'showing') return;
    if (flashSecondsLeft <= 0) {
      setChunkPhase('recall');
      return;
    }
    const timer = window.setTimeout(() => {
      setFlashSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [chunkPhase, flashSecondsLeft]);

  const startChunkTest = () => {
    setUserRecallInput('');
    setRecallScore(null);
    setFlashSecondsLeft(4);
    setChunkPhase('showing');
  };

  const evaluateChunkRecall = () => {
    const cleanedUser = userRecallInput.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
    const target = activeChunkSet.normalizedTarget.toUpperCase();
    let matches = 0;
    for (let i = 0; i < target.length; i++) {
      if (cleanedUser[i] === target[i]) {
        matches++;
      }
    }
    const pct = Math.round((matches / target.length) * 100);
    setRecallScore(pct);
    setChunkPhase('result');
  };

  // Lab 3 Stroop Handlers
  const startStroop = () => {
    const fresh = buildStroopTrials();
    setStroopTrials(fresh);
    setTrialIndex(0);
    setStroopResults([]);
    setStroopPhase('running');
    trialStartRef.current = performance.now();
  };

  const handleStroopAnswer = (chosenName: StroopColor['name']) => {
    const now = performance.now();
    const rtMs = Math.max(120, Math.round(now - trialStartRef.current));
    const currentTrial = stroopTrials[trialIndex];
    const isCorrect = chosenName === currentTrial.ink.name;

    const updated = [
      ...stroopResults,
      { congruent: currentTrial.congruent, rtMs, correct: isCorrect }
    ];
    setStroopResults(updated);

    if (trialIndex + 1 >= stroopTrials.length) {
      setStroopPhase('complete');
    } else {
      setTrialIndex((prev) => prev + 1);
      trialStartRef.current = performance.now();
    }
  };

  const stroopSummary = useMemo(() => {
    const congruentList = stroopResults.filter((r) => r.congruent);
    const incongruentList = stroopResults.filter((r) => !r.congruent);
    const avgCong = congruentList.length
      ? Math.round(congruentList.reduce((acc, r) => acc + r.rtMs, 0) / congruentList.length)
      : 0;
    const avgIncong = incongruentList.length
      ? Math.round(incongruentList.reduce((acc, r) => acc + r.rtMs, 0) / incongruentList.length)
      : 0;
    const accuracy = stroopResults.length
      ? Math.round((stroopResults.filter((r) => r.correct).length / stroopResults.length) * 100)
      : 0;
    return {
      avgCong,
      avgIncong,
      interferenceMs: avgIncong - avgCong,
      accuracy
    };
  }, [stroopResults]);

  // SVG Coordinate conversion for Forgetting Curve
  const svgW = 620;
  const svgH = 290;
  const padL = 48;
  const padR = 24;
  const padT = 22;
  const padB = 42;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const toX = (day: number) => padL + (day / 14) * plotW;
  const toY = (ret: number) => padT + ((100 - ret) / 100) * plotH;

  const svgPath = curveData
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${toX(pt.day).toFixed(1)} ${toY(pt.retention).toFixed(1)}`)
    .join(' ');

  const svgArea = `${svgPath} L ${toX(14).toFixed(1)} ${toY(0).toFixed(1)} L ${toX(0).toFixed(1)} ${toY(0).toFixed(1)} Z`;

  return (
    <section id="mind-labs" className="py-16 sm:py-20 border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-slate-500 mb-2">
              Interactive Mind Labs · {exploredLabs.length}/3 Experiments Tried
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight">
              See How Your Brain Encodes, Holds &amp; Filters Information
            </h2>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start"
            role="tablist"
            aria-label="Choose cognitive psychology lab"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeLab === 'forgetting-curve'}
              onClick={() => setActiveLab('forgetting-curve')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                activeLab === 'forgetting-curve'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Forgetting Curve
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeLab === 'chunking-test'}
              onClick={() => setActiveLab('chunking-test')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                activeLab === 'chunking-test'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Working Memory
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeLab === 'stroop-task'}
              onClick={() => setActiveLab('stroop-task')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                activeLab === 'stroop-task'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Attention Stroop
            </button>
          </div>
        </div>

        {/* Two-Zone Sandbox Layout */}
        {activeLab === 'forgetting-curve' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Zone: Interactive Stage */}
            <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 sm:p-7 flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    14-Day Memory Retention Simulator
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Based on Hermann Ebbinghaus &amp; spaced retrieval research (Nature Reviews Psychology, 2022)
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {examDayRetention >= 65 ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      Strong Retention
                    </span>
                  ) : examDayRetention >= 40 ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
                      <Activity className="w-4 h-4" aria-hidden="true" />
                      Moderate Recall
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700">
                      <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                      High Decay Risk
                    </span>
                  )}
                </div>
              </div>

              <div className="w-full overflow-x-auto">
                <svg
                  viewBox={`0 0 ${svgW} ${svgH}`}
                  className="w-full h-auto min-w-[440px]"
                  role="img"
                  aria-label={`Memory retention curve ending at ${examDayRetention} percent on Day 14`}
                >
                  {/* Grid Lines */}
                  {[0, 25, 50, 75, 100].map((val) => {
                    const y = toY(val);
                    return (
                      <g key={val}>
                        <line
                          x1={padL}
                          y1={y}
                          x2={svgW - padR}
                          y2={y}
                          stroke="#E2E8F0"
                          strokeDasharray={val === 0 ? undefined : '4 4'}
                        />
                        <text
                          x={padL - 10}
                          y={y + 4}
                          textAnchor="end"
                          className="fill-slate-500 text-[11px] font-mono tabular-nums"
                        >
                          {val}%
                        </text>
                      </g>
                    );
                  })}

                  {/* X-axis Day markers */}
                  {[0, 1, 3, 7, 10, 14].map((d) => {
                    const x = toX(d);
                    return (
                      <g key={d}>
                        <line
                          x1={x}
                          y1={padT}
                          x2={x}
                          y2={svgH - padB}
                          stroke={reviewDays.includes(d) ? '#CBD5E1' : 'transparent'}
                          strokeDasharray="3 3"
                        />
                        <text
                          x={x}
                          y={svgH - 16}
                          textAnchor="middle"
                          className="fill-slate-600 text-[11px] font-mono tabular-nums"
                        >
                          Day {d}
                        </text>
                      </g>
                    );
                  })}

                  {/* Curve Fill & Stroke */}
                  <path
                    d={svgArea}
                    fill={studyMethod === 'retrieval' ? 'rgba(30, 58, 138, 0.08)' : 'rgba(217, 119, 6, 0.08)'}
                  />
                  <path
                    d={svgPath}
                    fill="none"
                    stroke={studyMethod === 'retrieval' ? '#1E3A8A' : '#D97706'}
                    strokeWidth="2.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Review Boost Points */}
                  {curveData
                    .filter((pt) => pt.reviewed)
                    .map((pt) => (
                      <g key={pt.day}>
                        <circle
                          cx={toX(pt.day)}
                          cy={toY(pt.retention)}
                          r="5"
                          fill="#FFFFFF"
                          stroke="#1E3A8A"
                          strokeWidth="2.5"
                        />
                        <text
                          x={toX(pt.day)}
                          y={toY(pt.retention) - 10}
                          textAnchor="middle"
                          className="fill-[#1E3A8A] text-[10px] font-semibold"
                        >
                          Review
                        </text>
                      </g>
                    ))}

                  {/* Exam Day Marker */}
                  <circle
                    cx={toX(14)}
                    cy={toY(examDayRetention)}
                    r="5.5"
                    fill={examDayRetention >= 65 ? '#059669' : examDayRetention >= 40 ? '#D97706' : '#DC2626'}
                  />
                </svg>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-slate-500 block">Projected Exam-Day Recall (Day 14)</span>
                  <span className="text-2xl font-semibold font-mono tabular-nums text-slate-900">
                    {examDayRetention}%
                  </span>
                </div>
                <p className="text-xs text-slate-600 max-w-md leading-relaxed">
                  {studyMethod === 'retrieval'
                    ? 'Each closed-book recall session doubles memory stability, flattening the curve even days later.'
                    : 'Passive rereading feels familiar immediately, but stability stays low and decays steeply before exam day.'}
                </p>
              </div>
            </div>

            {/* Right Zone: Controls & Concept Deck */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    1. Study Method
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setStudyMethod('retrieval')}
                      className={`px-3 py-2.5 text-sm font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        studyMethod === 'retrieval'
                          ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      Retrieval Practice
                    </button>
                    <button
                      type="button"
                      onClick={() => setStudyMethod('passive')}
                      className={`px-3 py-2.5 text-sm font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        studyMethod === 'passive'
                          ? 'bg-amber-600 text-white border-amber-600'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      Passive Rereading
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="focus-slider"
                      className="text-xs font-semibold uppercase tracking-wider text-slate-500"
                    >
                      2. Day 0 Understanding
                    </label>
                    <span className="text-sm font-mono tabular-nums font-medium text-slate-900">
                      {initialFocus}%
                    </span>
                  </div>
                  <input
                    id="focus-slider"
                    type="range"
                    min={40}
                    max={100}
                    step={5}
                    value={initialFocus}
                    onChange={(e) => setInitialFocus(Number(e.target.value))}
                    className="w-full accent-[#1E3A8A] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono tabular-nums text-slate-400 mt-1">
                    <span>40% Skimmed</span>
                    <span>70% Understood</span>
                    <span>100% Taught</span>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    3. Schedule Spaced Review Days
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {[1, 3, 7].map((day) => {
                      const active = reviewDays.includes(day);
                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => toggleReviewDay(day)}
                          className={`py-2 px-3 text-sm font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {active ? `✓ Day ${day}` : `+ Day ${day}`}
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    Toggle review days on and off to watch how spacing beats last-minute cramming.
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-200">
                <div className="flex items-start gap-3">
                  <Brain className="w-5 h-5 text-[#1E3A8A] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-sm text-slate-700 leading-relaxed">
                    <strong className="font-semibold text-slate-900">Why spacing works:</strong>{' '}
                    Waiting until you have almost forgotten forces your brain to work harder to retrieve the memory—and that desirable difficulty signals long-term importance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeLab === 'chunking-test' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Zone: Live Memory Stage */}
            <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between min-h-[360px]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    Working Memory &amp; Chunking Experiment
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Selected stimulus: {activeChunkSet.label} · {activeChunkSet.chunkCount}
                  </p>
                </div>
                {chunkPhase === 'showing' && (
                  <span className="font-mono tabular-nums text-sm font-semibold text-[#1E3A8A]">
                    Memorise: {flashSecondsLeft}s
                  </span>
                )}
              </div>

              <div className="my-8 flex flex-col items-center justify-center text-center min-h-[150px] bg-white border border-slate-200 rounded-lg p-6">
                {chunkPhase === 'idle' && (
                  <div className="space-y-4">
                    <p className="text-sm text-slate-600 max-w-md">
                      You will see a sequence for 4 seconds. When it disappears, type back as much as you can remember.
                    </p>
                    <button
                      type="button"
                      onClick={startChunkTest}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1E3A8A] rounded-lg hover:bg-[#172E6E] transition-colors cursor-pointer"
                    >
                      <Play className="w-4 h-4" aria-hidden="true" />
                      Start 4-Second Flash
                    </button>
                  </div>
                )}

                {chunkPhase === 'showing' && (
                  <div className="space-y-3">
                    <p className="font-mono text-2xl sm:text-3xl font-semibold tracking-wider text-slate-900">
                      {activeChunkSet.display}
                    </p>
                    <p className="text-xs text-slate-500">Hold this pattern in mind...</p>
                  </div>
                )}

                {chunkPhase === 'recall' && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      evaluateChunkRecall();
                    }}
                    className="w-full max-w-md space-y-4"
                  >
                    <label htmlFor="chunk-recall-input" className="block text-sm font-medium text-slate-800">
                      Type what you remember (spaces optional):
                    </label>
                    <input
                      id="chunk-recall-input"
                      type="text"
                      autoFocus
                      value={userRecallInput}
                      onChange={(e) => setUserRecallInput(e.target.value)}
                      placeholder="Type your recalled sequence..."
                      className="w-full px-4 py-2.5 text-center font-mono text-lg border border-slate-300 rounded-lg bg-slate-50 focus:bg-white focus:outline-2 focus:outline-[#1E3A8A]"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#1E3A8A] rounded-lg hover:bg-[#172E6E] cursor-pointer"
                    >
                      Check Recall Accuracy
                    </button>
                  </form>
                )}

                {chunkPhase === 'result' && (
                  <div className="w-full max-w-md space-y-4 text-left">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                      <span className="text-sm font-medium text-slate-600">Accuracy Score</span>
                      <span className="text-2xl font-mono tabular-nums font-semibold text-[#1E3A8A]">
                        {recallScore}%
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="text-slate-500 block mb-1">Target Sequence</span>
                        <span className="font-mono text-sm font-medium text-slate-900">
                          {activeChunkSet.display}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500 block mb-1">Your Recall</span>
                        <span className="font-mono text-sm font-medium text-slate-900">
                          {userRecallInput.trim() || '(blank)'}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={startChunkTest}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#1E3A8A] hover:underline cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      Try Again or Switch Stimulus
                    </button>
                  </div>
                )}
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                {activeChunkSet.explanation}
              </p>
            </div>

            {/* Right Zone: Stimulus Switcher & School Takeaway */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-6">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                  Choose Memory Load Type
                </span>
                <div className="space-y-2.5">
                  {CHUNK_SETS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedChunkId(item.id);
                        setChunkPhase('idle');
                      }}
                      className={`w-full text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                        selectedChunkId === item.id
                          ? 'border-[#1E3A8A] bg-[#1E3A8A]/5'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-slate-900">{item.label}</span>
                        <span className="text-xs font-mono text-slate-500">{item.chunkCount}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-slate-200 space-y-3">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-[#1E3A8A] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-sm text-slate-700 leading-relaxed">
                    <strong className="font-semibold text-slate-900">How this helps in school:</strong>{' '}
                    Instead of memorising 15 isolated biology terms or essay points, group them into 3–4 named categories (e.g., Cause, Mechanism, Evidence). Your working memory handles the chunks cleanly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeLab === 'stroop-task' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Zone: Stroop Experiment Stage */}
            <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between min-h-[360px]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    Selective Attention &amp; The Stroop Effect
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Rule: Select the INK COLOUR you see, ignoring what the word says.
                  </p>
                </div>
                {stroopPhase === 'running' && (
                  <span className="font-mono tabular-nums text-xs font-semibold text-slate-600">
                    Trial {trialIndex + 1} / {stroopTrials.length}
                  </span>
                )}
              </div>

              <div className="my-6 bg-white border border-slate-200 rounded-lg p-6 min-h-[190px] flex flex-col items-center justify-center text-center">
                {stroopPhase === 'idle' && (
                  <div className="space-y-4">
                    <p className="text-sm text-slate-600 max-w-md">
                      Reading words is automatic; naming ink colours requires deliberate executive control. Complete 8 rapid trials to measure your brain’s conflict cost in milliseconds.
                    </p>
                    <button
                      type="button"
                      onClick={startStroop}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1E3A8A] rounded-lg hover:bg-[#172E6E] cursor-pointer"
                    >
                      <Play className="w-4 h-4" aria-hidden="true" />
                      Start 8-Trial Stroop Test
                    </button>
                  </div>
                )}

                {stroopPhase === 'running' && (
                  <div className="w-full space-y-6">
                    <p
                      className="text-4xl sm:text-5xl font-bold tracking-wide select-none"
                      style={{ color: stroopTrials[trialIndex].ink.hex }}
                    >
                      {stroopTrials[trialIndex].word.toUpperCase()}
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-w-lg mx-auto">
                      {STROOP_COLORS.map((c) => (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => handleStroopAnswer(c.name)}
                          className="flex items-center justify-center gap-2 py-2.5 px-3 border border-slate-200 rounded-lg bg-slate-50 hover:bg-slate-100 active:scale-[0.98] text-sm font-medium text-slate-900 cursor-pointer"
                        >
                          <span
                            className="w-3 h-3 rounded-xs shrink-0"
                            style={{ backgroundColor: c.hex }}
                            aria-hidden="true"
                          />
                          <span>{c.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {stroopPhase === 'complete' && (
                  <div className="w-full max-w-lg space-y-5 text-left">
                    <div className="grid grid-cols-3 gap-4 border-b border-slate-200 pb-4">
                      <div>
                        <span className="text-xs text-slate-500 block">Matched (Congruent)</span>
                        <span className="text-xl font-mono tabular-nums font-semibold text-slate-900">
                          {stroopSummary.avgCong} ms
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 block">Conflict (Incongruent)</span>
                        <span className="text-xl font-mono tabular-nums font-semibold text-slate-900">
                          {stroopSummary.avgIncong} ms
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 block">Accuracy</span>
                        <span className="text-xl font-mono tabular-nums font-semibold text-emerald-700">
                          {stroopSummary.accuracy}%
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <div>
                        <div className="flex justify-between text-xs text-slate-600 mb-1">
                          <span>Matched Ink &amp; Word</span>
                          <span className="font-mono tabular-nums">{stroopSummary.avgCong} ms</span>
                        </div>
                        <div className="h-2.5 bg-slate-100 rounded-sm overflow-hidden">
                          <div
                            className="h-full bg-emerald-600 transition-all duration-300"
                            style={{
                              width: `${Math.min(100, Math.max(15, (stroopSummary.avgCong / Math.max(stroopSummary.avgIncong, stroopSummary.avgCong, 1)) * 100))}%`
                            }}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs text-slate-600 mb-1">
                          <span>Conflicting Ink &amp; Word</span>
                          <span className="font-mono tabular-nums">{stroopSummary.avgIncong} ms</span>
                        </div>
                        <div className="h-2.5 bg-slate-100 rounded-sm overflow-hidden">
                          <div
                            className="h-full bg-[#1E3A8A] transition-all duration-300"
                            style={{
                              width: `${Math.min(100, Math.max(15, (stroopSummary.avgIncong / Math.max(stroopSummary.avgIncong, stroopSummary.avgCong, 1)) * 100))}%`
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={startStroop}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#1E3A8A] hover:underline cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      Run Trials Again
                    </button>
                  </div>
                )}
              </div>

              <p className="text-xs text-slate-600">
                {stroopPhase === 'complete'
                  ? `Your interference gap was ${stroopSummary.interferenceMs >= 0 ? `+${stroopSummary.interferenceMs}` : stroopSummary.interferenceMs} ms—showing the extra effort your prefrontal cortex spends suppressing automatic habits.`
                  : 'Classic J. Ridley Stroop experiment (1935), still used today to measure executive attention.'}
              </p>
            </div>

            {/* Right Zone: Concept Explanation */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  What This Teaches About Studying
                </span>
                <h4 className="font-serif text-xl font-semibold text-slate-900">
                  Automatic Habits vs. Controlled Focus
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Your brain processes familiar cues—like reading a word or glancing at a bright notification banner—automatically. Filtering them out burns executive attention.
                </p>
                <div className="p-4 bg-[#F8FAFC] border border-slate-200 rounded-lg space-y-2">
                  <p className="text-xs font-semibold text-slate-900">Desk Setup Takeaway</p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Close unrelated browser tabs and silence pop-up badges while revising. Removing competing visual signals preserves cognitive speed for problem-solving.
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-200 flex items-start gap-3">
                <Eye className="w-5 h-5 text-[#1E3A8A] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-xs text-slate-600 leading-relaxed">
                  Tip: Try turning off phone lock-screen previews during your next 25-minute homework block.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
