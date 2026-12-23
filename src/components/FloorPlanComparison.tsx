import React, { useState } from 'react';
import { checkStage4 } from '../lib/archiveLogic';
import { PUZZLE_LIST } from '../data/archiveData';
import { InlineHintPanel } from './ArchiveShell';

export type PlanMode = 'A' | 'B' | 'C' | 'overlay';

interface ThreePlanViewerProps {
  initialMode?: PlanMode;
  solved?: boolean;
  onSolved?: () => void;
  showAnswerForm?: boolean;
}

/**
 * Ver.3.0 3-Blueprint Structural Comparison:
 * - Plan A (1892 公式平面図): 6 rooms (01-06). Both north gaps drawn as thick masonry walls.
 * - Plan B (1901 修繕記録図面): Reveals TWO unmapped voids -> Candidate W (3.4×3.0m) & Candidate E (4.2×3.8m).
 * - Plan C (家具配置・保管設備配置図): Proves Candidate W is chimney/pipe duct (D-01), while Candidate E
 *   (East wing behind 書庫 = Stage 3 EAST clue!) contains an unexplained vault door, shelving & lightproof wall -> Room 07!
 */
export const ThreePlanViewer: React.FC<ThreePlanViewerProps> = ({
  initialMode = 'A',
  solved = false,
  onSolved,
  showAnswerForm = false,
}) => {
  const [mode, setMode] = useState<PlanMode>(initialMode);
  const [overlayTop, setOverlayTop] = useState<'B' | 'C'>('B');
  const [opacity, setOpacity] = useState(65);
  const [answer, setAnswer] = useState(solved ? '07' : '');
  const [feedback, setFeedback] = useState<string | null>(null);

  const stage4Meta = PUZZLE_LIST[3];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkStage4(answer)) {
      setFeedback(
        '照合一致：図面Bの2候補のうち、北西(W)は配管ダクト D-01 と判明しました。図面Cの保管設備と第3段階の方角（EAST）が指す北東の未記載区画は「07（第七保管室）」です。'
      );
      onSolved?.();
    } else {
      setFeedback(
        '一致しません。図面A・B・Cの3枚を切り替えまたは重ね合わせ、書庫の東側に隠された区画の2桁番号を確認してください。'
      );
    }
  };

  const renderPlanSvg = (variant: 'A' | 'B' | 'C', isOverlayLayer = false) => {
    const bg = isOverlayLayer ? 'transparent' : '#f8f9fb';
    const strokeMain =
      variant === 'C' ? '#9a7b3e' : variant === 'B' ? '#233859' : '#142238';
    const hatchId = `v3-hatch-${variant}-${isOverlayLayer ? 'ov' : 'base'}`;

    return (
      <svg
        viewBox="0 0 640 460"
        className="w-full h-auto block select-none"
        role="img"
        aria-label={
          variant === 'A'
            ? '図面A 1892年 公式平面図'
            : variant === 'B'
              ? '図面B 1901年 修繕記録図面'
              : '図面C 家具配置・保管設備配置図'
        }
      >
        <defs>
          <pattern
            id={hatchId}
            width="8"
            height="8"
            patternTransform="rotate(45 0 0)"
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="8"
              stroke={variant === 'B' ? '#233859' : '#8c95a6'}
              strokeWidth="0.9"
              strokeOpacity="0.45"
            />
          </pattern>
        </defs>

        <rect width="640" height="460" fill={bg} />

        {!isOverlayLayer && (
          <>
            <rect
              x="16"
              y="16"
              width="608"
              height="428"
              fill="none"
              stroke="#b4bcc9"
              strokeWidth="1"
            />
            <text
              x="34"
              y="42"
              fill="#142238"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              {variant === 'A'
                ? 'PLAN A · 1892年 公式平面図（6区画）'
                : variant === 'B'
                  ? 'PLAN B · 1901年 修繕実測図面（候補2箇所）'
                  : 'PLAN C · 家具配置・保管設備配置図'}
            </text>
            <text
              x="604"
              y="42"
              textAnchor="end"
              fill="#687385"
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
            >
              SCALE 1:120 · 外寸 28.0×16.0m
            </text>

            {/* Compass Rose indicating EAST */}
            <g transform="translate(572, 102)">
              <circle cx="0" cy="0" r="16" fill="none" stroke="#b4bcc9" strokeWidth="0.9" />
              <line x1="0" y1="12" x2="0" y2="-12" stroke="#142238" strokeWidth="1" />
              <polygon points="0,-13 -3,-5 3,-5" fill="#142238" />
              <text x="0" y="-20" textAnchor="middle" fontSize="9" fill="#4b5565" fontFamily="IBM Plex Mono, monospace">N</text>
              <text x="23" y="3" textAnchor="start" fontSize="9" fontWeight="600" fill="#9a7b3e" fontFamily="IBM Plex Mono, monospace">E</text>
              <text x="-23" y="3" textAnchor="end" fontSize="9" fill="#687385" fontFamily="IBM Plex Mono, monospace">W</text>
            </g>
          </>
        )}

        {/* Footprint */}
        <g transform="translate(0, 26)">
          <rect
            x="56"
            y="72"
            width="464"
            height="280"
            fill={isOverlayLayer ? 'none' : '#ffffff'}
            stroke={strokeMain}
            strokeWidth="2"
          />

          {/* 05 使用人区画 (West North) */}
          <rect x="56" y="72" width="110" height="140" fill="transparent" stroke={strokeMain} strokeWidth="1.2" />
          {!isOverlayLayer && (
            <>
              <text x="111" y="136" textAnchor="middle" fontSize="11" fill="#142238" fontFamily="Shippori Mincho, serif">05 使用人区画</text>
              <text x="111" y="153" textAnchor="middle" fontSize="9" fill="#687385" fontFamily="IBM Plex Mono, monospace">5.2m × 4.8m</text>
            </>
          )}

          {/* Candidate W (between 05 and 06: x=166..220) */}
          {variant === 'A' && (
            <g>
              <rect x="166" y="72" width="54" height="140" fill={`url(#${hatchId})`} stroke={strokeMain} strokeWidth="1.2" />
              <rect x="171" y="134" width="44" height="16" fill="#fff" fillOpacity="0.92" />
              <text x="193" y="146" textAnchor="middle" fontSize="8.5" fill="#4b5565" fontFamily="Noto Serif JP, serif">壁厚部W</text>
            </g>
          )}
          {variant === 'B' && (
            <g>
              <rect x="166" y="72" width="54" height="140" fill="rgba(35, 56, 89, 0.08)" stroke="#233859" strokeWidth="1.6" strokeDasharray="4 3" />
              <text x="193" y="132" textAnchor="middle" fontSize="9" fontWeight="600" fill="#233859" fontFamily="IBM Plex Mono, monospace">候補W</text>
              <text x="193" y="148" textAnchor="middle" fontSize="8" fill="#233859" fontFamily="IBM Plex Mono, monospace">3.4×3.0m</text>
              <text x="193" y="164" textAnchor="middle" fontSize="7.5" fill="#4b5565" fontFamily="Noto Serif JP, serif">空間あり</text>
            </g>
          )}
          {variant === 'C' && (
            <g>
              <rect x="166" y="72" width="54" height="140" fill="#eceff4" stroke="#687385" strokeWidth="1.2" />
              <circle cx="193" cy="116" r="10" fill="none" stroke="#687385" strokeWidth="1" />
              <line x1="193" y1="126" x2="193" y2="178" stroke="#687385" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="193" y="196" textAnchor="middle" fontSize="7.5" fill="#4b5565" fontFamily="IBM Plex Mono, monospace">D-01 配管</text>
            </g>
          )}

          {/* 06 地下保管区画 (North Center) */}
          <rect x="220" y="72" width="122" height="140" fill="transparent" stroke={strokeMain} strokeWidth="1.2" />
          {!isOverlayLayer && (
            <>
              <text x="281" y="136" textAnchor="middle" fontSize="11" fill="#142238" fontFamily="Shippori Mincho, serif">06 地下保管区画</text>
              <text x="281" y="153" textAnchor="middle" fontSize="9" fill="#687385" fontFamily="IBM Plex Mono, monospace">6.2m × 4.8m</text>
            </>
          )}

          {/* 03 書庫 (North East Center) */}
          <rect x="342" y="72" width="106" height="140" fill="transparent" stroke={strokeMain} strokeWidth="1.2" />
          {!isOverlayLayer && (
            <>
              <text x="395" y="136" textAnchor="middle" fontSize="11" fill="#142238" fontFamily="Shippori Mincho, serif">03 書庫</text>
              <text x="395" y="153" textAnchor="middle" fontSize="9" fill="#687385" fontFamily="IBM Plex Mono, monospace">5.8m × 5.4m</text>
            </>
          )}
          {variant === 'C' && (
            <g>
              {/* Shelving units along east wall */}
              <rect x="435" y="92" width="10" height="44" fill="#d5d9e2" stroke="#4b5565" strokeWidth="0.8" />
              <rect x="435" y="154" width="10" height="42" fill="#d5d9e2" stroke="#4b5565" strokeWidth="0.8" />
              {/* Concealed pivot door gap */}
              <line x1="448" y1="138" x2="448" y2="152" stroke="#7f2929" strokeWidth="2.8" />
            </g>
          )}

          {/* Candidate E / ROOM 07 (East of 書庫: x=448..520) */}
          {variant === 'A' && (
            <g>
              <rect x="448" y="72" width="72" height="140" fill={`url(#${hatchId})`} stroke={strokeMain} strokeWidth="1.2" />
              <rect x="461" y="134" width="46" height="16" fill="#fff" fillOpacity="0.92" />
              <text x="484" y="146" textAnchor="middle" fontSize="8.5" fill="#4b5565" fontFamily="Noto Serif JP, serif">外壁厚部E</text>
            </g>
          )}
          {variant === 'B' && (
            <g>
              <rect x="448" y="72" width="72" height="140" fill="rgba(35, 56, 89, 0.08)" stroke="#233859" strokeWidth="1.6" strokeDasharray="4 3" />
              <text x="484" y="132" textAnchor="middle" fontSize="9" fontWeight="600" fill="#233859" fontFamily="IBM Plex Mono, monospace">候補E</text>
              <text x="484" y="148" textAnchor="middle" fontSize="8" fill="#233859" fontFamily="IBM Plex Mono, monospace">4.2×3.8m</text>
              <text x="484" y="164" textAnchor="middle" fontSize="7.5" fill="#4b5565" fontFamily="Noto Serif JP, serif">空間あり</text>
            </g>
          )}
          {variant === 'C' && (
            <g>
              <rect
                x="448"
                y="72"
                width="72"
                height="140"
                fill="rgba(127, 41, 41, 0.12)"
                stroke="#7f2929"
                strokeWidth="2.2"
              />
              {/* Storage cabinets & vault equipment */}
              <rect x="498" y="84" width="14" height="32" fill="#fff" stroke="#7f2929" strokeWidth="1" />
              <rect x="498" y="156" width="14" height="30" fill="#fff" stroke="#7f2929" strokeWidth="1" />
              <rect x="456" y="120" width="24" height="28" fill="#fff" stroke="#7f2929" strokeWidth="1" />
              <text x="476" y="103" textAnchor="middle" fontSize="8" fill="#7f2929" fontFamily="IBM Plex Mono, monospace">棚</text>
              <text x="468" y="138" textAnchor="middle" fontSize="10" fontWeight="600" fill="#7f2929" fontFamily="IBM Plex Mono, monospace">07</text>
              <text x="476" y="174" textAnchor="middle" fontSize="7.5" fill="#7f2929" fontFamily="IBM Plex Mono, monospace">鍵設備</text>
              <text x="484" y="201" textAnchor="middle" fontSize="7.5" fill="#7f2929" fontFamily="Noto Serif JP, serif">施錠扉あり</text>
            </g>
          )}

          {/* South Wing: 04, 02, 01 */}
          <rect x="56" y="212" width="164" height="140" fill="transparent" stroke={strokeMain} strokeWidth="1.2" />
          <rect x="220" y="212" width="150" height="140" fill="transparent" stroke={strokeMain} strokeWidth="1.2" />
          <rect x="370" y="212" width="150" height="140" fill="transparent" stroke={strokeMain} strokeWidth="1.2" />
          {!isOverlayLayer && (
            <>
              <text x="138" y="278" textAnchor="middle" fontSize="11" fill="#142238" fontFamily="Shippori Mincho, serif">04 主寝室</text>
              <text x="138" y="295" textAnchor="middle" fontSize="9" fill="#687385" fontFamily="IBM Plex Mono, monospace">6.8m × 5.4m</text>

              <text x="295" y="278" textAnchor="middle" fontSize="11" fill="#142238" fontFamily="Shippori Mincho, serif">02 食堂</text>
              <text x="295" y="295" textAnchor="middle" fontSize="9" fill="#687385" fontFamily="IBM Plex Mono, monospace">7.6m × 6.2m</text>

              <text x="445" y="278" textAnchor="middle" fontSize="11" fill="#142238" fontFamily="Shippori Mincho, serif">01 応接室</text>
              <text x="445" y="295" textAnchor="middle" fontSize="9" fill="#687385" fontFamily="IBM Plex Mono, monospace">8.4m × 6.2m</text>
            </>
          )}

          {/* Bottom dimension bar */}
          {!isOverlayLayer && (
            <g>
              <line x1="56" y1="376" x2="520" y2="376" stroke="#687385" strokeWidth="0.9" />
              <line x1="56" y1="370" x2="56" y2="382" stroke="#687385" strokeWidth="0.9" />
              <line x1="520" y1="370" x2="520" y2="382" stroke="#687385" strokeWidth="0.9" />
              <text x="288" y="394" textAnchor="middle" fontSize="10" fill="#4b5565" fontFamily="IBM Plex Mono, monospace">
                {variant === 'A'
                  ? '外寸 28.0m（公式記載：6区画）'
                  : variant === 'B'
                    ? '実測内訳：20.4m ＋ 候補W 3.4m ＋ 候補E 4.2m ＝ 28.0m'
                    : '設備照合：候補W＝配管ダクト / 候補E（書庫東側）＝施錠保管棚'}
              </text>
            </g>
          )}
        </g>
      </svg>
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#d5d9e2] pb-4">
        <div className="inline-flex flex-wrap items-center gap-1 rounded-sm bg-[#eceff4] p-1">
          {([
            ['A', '図面A（公式平面図）'],
            ['B', '図面B（修繕図面）'],
            ['C', '図面C（設備配置図）'],
            ['overlay', '重ね合わせ'],
          ] as [PlanMode, string][]).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setMode(key)}
              className={`rounded-sm px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                mode === key
                  ? 'bg-white text-[#142238] shadow-xs'
                  : 'text-[#4b5565] hover:text-[#142238]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {mode === 'overlay' && (
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#4b5565]">
            <button
              type="button"
              onClick={() => setOverlayTop((prev) => (prev === 'B' ? 'C' : 'B'))}
              className="rounded-sm border border-[#b4bcc9] bg-white px-2.5 py-1"
            >
              重ね層：{overlayTop === 'B' ? '図面B' : '図面C'}
            </button>
            <label htmlFor="v3-overlay-opacity">透過度</label>
            <input
              id="v3-overlay-opacity"
              type="range"
              min={0}
              max={100}
              value={opacity}
              onChange={(e) => setOpacity(Number(e.target.value))}
              className="w-28 accent-[#142238]"
            />
            <span className="font-mono tabular-nums w-8 text-right">{opacity}%</span>
          </div>
        )}
      </div>

      <div className="border border-[#d5d9e2] bg-[#f8f9fb] p-3">
        {mode === 'overlay' ? (
          <div className="relative">
            {renderPlanSvg('A', false)}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ opacity: opacity / 100 }}
            >
              {renderPlanSvg(overlayTop, true)}
            </div>
          </div>
        ) : (
          renderPlanSvg(mode, false)
        )}
      </div>

      {showAnswerForm && (
        <form
          onSubmit={handleSubmit}
          className="border border-[#b4bcc9] bg-white p-5 space-y-3"
        >
          <p className="font-mono text-xs text-[#9a7b3e]">第4段階：存在しない部屋</p>
          <label htmlFor="stage4-room-input" className="block text-sm font-medium text-[#142238]">
            3つの図面と第3段階の方角を照合し、特定された未記載区画の2桁番号を入力してください
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              id="stage4-room-input"
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="例：00"
              className="flex-1 rounded-sm border border-[#b4bcc9] bg-[#f6f7f9] px-3 py-2 font-mono text-sm text-[#142238]"
            />
            <button
              type="submit"
              className="rounded-sm bg-[#142238] px-5 py-2 text-sm font-medium text-white hover:bg-[#233859] whitespace-nowrap"
            >
              区画を照合
            </button>
          </div>
          {(feedback || solved) && (
            <p className={`text-xs leading-relaxed ${solved ? 'text-[#142238]' : 'text-[#7f2929]'}`}>
              {feedback ?? '照合済み：北東区画（書庫の東側）= 07（第七保管室）'}
            </p>
          )}
          <InlineHintPanel puzzle={stage4Meta} />
        </form>
      )}
    </div>
  );
};
