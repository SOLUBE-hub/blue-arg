import React, { useState } from 'react';
import { checkPlanRoom07 } from '../lib/archiveLogic';
import { ROOM_PLAN_INFO } from '../data/archiveData';

interface FloorPlanComparisonProps {
  solved: boolean;
  onSolved: () => void;
}

export const FloorPlanComparison: React.FC<FloorPlanComparisonProps> = ({
  solved,
  onSolved,
}) => {
  const [mode, setMode] = useState<'side-by-side' | 'overlay'>('side-by-side');
  const [overlayOpacity, setOverlayOpacity] = useState<number>(65);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<string | null>(
    solved ? 'room-07-void' : null
  );

  const handleZoneClick = (zoneId: string, label: string) => {
    setSelectedRoom(zoneId);
    if (checkPlanRoom07(zoneId)) {
      setFeedback(
        '一致確認：図面Bの北翼東側（03 書庫と 06 地下保管区画の間）に、公式図面Aへ記載されていない 4.2m × 3.8m の区画が確認されました。'
      );
      onSolved();
    } else {
      setFeedback(
        `${label} は公式図面Aと修繕記録Bで寸法が一致しています。壁厚の合計に矛盾が残る北側境界を確認してください。`
      );
    }
  };

  const renderPlanSvg = (variant: 'A' | 'B' | 'overlay-base' | 'overlay-top') => {
    const isB = variant === 'B' || variant === 'overlay-top';
    const bgColor = variant === 'overlay-top' ? 'transparent' : '#f4efe6';
    const lineColor = isB ? '#1f3448' : '#2d2926';
    const hatchId = `hatch-${variant}`;

    return (
      <svg
        viewBox="0 0 600 440"
        className="w-full h-auto block select-none"
        role="img"
        aria-label={isB ? '図面B 修繕時寸法記録' : '図面A 公式建築図面'}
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
              stroke={isB ? '#7f2f23' : '#9c9284'}
              strokeWidth={isB ? '1.2' : '0.8'}
              strokeOpacity={isB ? '0.65' : '0.5'}
            />
          </pattern>
        </defs>

        <rect width="600" height="440" fill={bgColor} />

        {/* Architectural framing border */}
        {variant !== 'overlay-top' && (
          <>
            <rect
              x="16"
              y="16"
              width="568"
              height="408"
              fill="none"
              stroke="#bdb3a3"
              strokeWidth="1"
            />
            <rect
              x="22"
              y="22"
              width="556"
              height="396"
              fill="none"
              stroke="#d8d1c5"
              strokeWidth="0.6"
            />
            <text
              x="36"
              y="44"
              fill="#57534e"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              {isB ? 'PLAN B · 修繕時実測記録（1899–1902）' : 'PLAN A · 公式建築図面（1892年）'}
            </text>
            <text
              x="562"
              y="44"
              textAnchor="end"
              fill="#78716c"
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
            >
              SCALE 1:120
            </text>
            {/* Compass North */}
            <g transform="translate(534, 96)">
              <circle cx="0" cy="0" r="14" fill="none" stroke="#8c8478" strokeWidth="0.8" />
              <line x1="0" y1="12" x2="0" y2="-12" stroke="#2d2926" strokeWidth="1" />
              <polygon points="0,-12 -3,-4 3,-4" fill="#2d2926" />
              <text
                x="0"
                y="-17"
                textAnchor="middle"
                fontSize="9"
                fill="#57534e"
                fontFamily="IBM Plex Mono, monospace"
              >
                N
              </text>
            </g>
          </>
        )}

        {/* Outer Mansion Footprint: shifted down for clean dimension clearance */}
        <g transform="translate(0, 18)">
          <rect
            x="60"
            y="74"
            width="430"
            height="268"
            fill={variant === 'overlay-top' ? 'none' : '#fbf9f5'}
            stroke={lineColor}
            strokeWidth={isB ? '1.8' : '2.2'}
          />

          {/* Room 05: 使用人区画 (Left West Wing) */}
          <g
            className={isB ? 'cursor-pointer' : ''}
            onClick={() => isB && handleZoneClick('room-05', '05 使用人区画')}
          >
            <rect
              x="60"
              y="74"
              width="126"
              height="134"
              fill="transparent"
              stroke={lineColor}
              strokeWidth="1.2"
            />
            {variant !== 'overlay-top' && (
              <>
                <text x="123" y="132" textAnchor="middle" fontSize="11" fill="#1c1917" fontFamily="Shippori Mincho, serif">
                  05 使用人区画
                </text>
                <text x="123" y="149" textAnchor="middle" fontSize="9.5" fill="#78716c" fontFamily="IBM Plex Mono, monospace">
                  5.2m × 4.8m
                </text>
              </>
            )}
          </g>

          {/* Room 04: 主寝室 (Center South-West / West Lower) */}
          <g
            className={isB ? 'cursor-pointer' : ''}
            onClick={() => isB && handleZoneClick('room-04', '04 主寝室')}
          >
            <rect
              x="60"
              y="208"
              width="174"
              height="134"
              fill="transparent"
              stroke={lineColor}
              strokeWidth="1.2"
            />
            {variant !== 'overlay-top' && (
              <>
                <text x="147" y="272" textAnchor="middle" fontSize="11" fill="#1c1917" fontFamily="Shippori Mincho, serif">
                  04 主寝室
                </text>
                <text x="147" y="289" textAnchor="middle" fontSize="9.5" fill="#78716c" fontFamily="IBM Plex Mono, monospace">
                  6.8m × 5.4m
                </text>
              </>
            )}
          </g>

          {/* Room 06: 地下保管区画入口 (Center North) */}
          <g
            className={isB ? 'cursor-pointer' : ''}
            onClick={() => isB && handleZoneClick('room-06', '06 地下保管区画')}
          >
            <rect
              x="186"
              y="74"
              width="138"
              height="134"
              fill="transparent"
              stroke={lineColor}
              strokeWidth="1.2"
            />
            {variant !== 'overlay-top' && (
              <>
                <text x="255" y="132" textAnchor="middle" fontSize="11" fill="#1c1917" fontFamily="Shippori Mincho, serif">
                  06 地下保管区画
                </text>
                <text x="255" y="149" textAnchor="middle" fontSize="9.5" fill="#78716c" fontFamily="IBM Plex Mono, monospace">
                  6.2m × 4.8m
                </text>
              </>
            )}
          </g>

          {/* CONCEALED 7TH ZONE (x: 324..390, y: 74..208) */}
          {!isB ? (
            <g>
              <rect
                x="324"
                y="74"
                width="66"
                height="134"
                fill={`url(#${hatchId})`}
                stroke={lineColor}
                strokeWidth="1.2"
              />
              <rect x="331" y="131" width="52" height="18" fill="#fbf9f5" fillOpacity="0.92" />
              <text
                x="357"
                y="144"
                textAnchor="middle"
                fontSize="9"
                fill="#57534e"
                fontFamily="Noto Serif JP, serif"
              >
                外壁厚部
              </text>
            </g>
          ) : (
            <g
              role="button"
              tabIndex={0}
              aria-label="未記載の空間（4.2m × 3.8m）を調査する"
              className="cursor-pointer focus:outline-none"
              onClick={() => handleZoneClick('room-07-void', '未記載区画')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleZoneClick('room-07-void', '未記載区画');
                }
              }}
            >
              <rect
                x="324"
                y="74"
                width="66"
                height="134"
                fill={
                  selectedRoom === 'room-07-void' || solved
                    ? 'rgba(127, 47, 35, 0.22)'
                    : `url(#${hatchId})`
                }
                stroke="#7f2f23"
                strokeWidth={selectedRoom === 'room-07-void' || solved ? '2.4' : '1.6'}
                strokeDasharray="4 3"
              />
              <rect x="329" y="114" width="56" height="54" rx="2" fill="#fbf9f5" fillOpacity="0.92" />
              <text
                x="357"
                y="129"
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fill="#7f2f23"
                fontFamily="IBM Plex Mono, monospace"
              >
                ?
              </text>
              <text
                x="357"
                y="146"
                textAnchor="middle"
                fontSize="8.5"
                fill="#7f2f23"
                fontFamily="IBM Plex Mono, monospace"
              >
                4.2×3.8m
              </text>
              <text
                x="357"
                y="161"
                textAnchor="middle"
                fontSize="8.5"
                fill="#7f2f23"
                fontFamily="Noto Serif JP, serif"
              >
                {solved ? '第7区画' : '未記載'}
              </text>
            </g>
          )}

          {/* Room 03: 書庫 (North East) */}
          <g
            className={isB ? 'cursor-pointer' : ''}
            onClick={() => isB && handleZoneClick('room-03', '03 書庫')}
          >
            <rect
              x="390"
              y="74"
              width="100"
              height="134"
              fill="transparent"
              stroke={lineColor}
              strokeWidth="1.2"
            />
            {variant !== 'overlay-top' && (
              <>
                <text x="440" y="132" textAnchor="middle" fontSize="11" fill="#1c1917" fontFamily="Shippori Mincho, serif">
                  03 書庫
                </text>
                <text x="440" y="149" textAnchor="middle" fontSize="9.5" fill="#78716c" fontFamily="IBM Plex Mono, monospace">
                  5.8m × 5.4m
                </text>
              </>
            )}
          </g>

          {/* Room 02: 食堂 (South Center) */}
          <g
            className={isB ? 'cursor-pointer' : ''}
            onClick={() => isB && handleZoneClick('room-02', '02 食堂')}
          >
            <rect
              x="234"
              y="208"
              width="132"
              height="134"
              fill="transparent"
              stroke={lineColor}
              strokeWidth="1.2"
            />
            {variant !== 'overlay-top' && (
              <>
                <text x="300" y="272" textAnchor="middle" fontSize="11" fill="#1c1917" fontFamily="Shippori Mincho, serif">
                  02 食堂
                </text>
                <text x="300" y="289" textAnchor="middle" fontSize="9.5" fill="#78716c" fontFamily="IBM Plex Mono, monospace">
                  7.6m × 6.2m
                </text>
              </>
            )}
          </g>

          {/* Room 01: 応接室 (South East) */}
          <g
            className={isB ? 'cursor-pointer' : ''}
            onClick={() => isB && handleZoneClick('room-01', '01 応接室')}
          >
            <rect
              x="366"
              y="208"
              width="124"
              height="134"
              fill="transparent"
              stroke={lineColor}
              strokeWidth="1.2"
            />
            {variant !== 'overlay-top' && (
              <>
                <text x="428" y="272" textAnchor="middle" fontSize="11" fill="#1c1917" fontFamily="Shippori Mincho, serif">
                  01 応接室
                </text>
                <text x="428" y="289" textAnchor="middle" fontSize="9.5" fill="#78716c" fontFamily="IBM Plex Mono, monospace">
                  8.4m × 6.2m
                </text>
              </>
            )}
          </g>

          {/* Dimension Line Bottom */}
          {variant !== 'overlay-top' && (
            <g>
              <line x1="60" y1="364" x2="490" y2="364" stroke="#78716c" strokeWidth="0.9" />
              <line x1="60" y1="358" x2="60" y2="370" stroke="#78716c" strokeWidth="0.9" />
              <line x1="490" y1="358" x2="490" y2="370" stroke="#78716c" strokeWidth="0.9" />
              <text
                x="275"
                y="381"
                textAnchor="middle"
                fontSize="10"
                fill="#57534e"
                fontFamily="IBM Plex Mono, monospace"
              >
                {isB ? '実測外寸 26.0m（内訳合計 21.8m ＋ 未記載 4.2m）' : '公称外寸 26.0m（6区画記載）'}
              </text>
            </g>
          )}

          {/* Outer North Dimension Marker — clear above roof wall */}
          {isB && (
            <g>
              <line x1="324" y1="62" x2="390" y2="62" stroke="#7f2f23" strokeWidth="1" />
              <line x1="324" y1="57" x2="324" y2="67" stroke="#7f2f23" strokeWidth="1" />
              <line x1="390" y1="57" x2="390" y2="67" stroke="#7f2f23" strokeWidth="1" />
              <text
                x="357"
                y="53"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="600"
                fill="#7f2f23"
                fontFamily="IBM Plex Mono, monospace"
              >
                +4.2m
              </text>
            </g>
          )}
        </g>
      </svg>
    );
  };

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-col gap-4 border-b border-[#d8d1c5] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex items-center gap-1 rounded-sm bg-[#ece7de] p-1">
          <button
            type="button"
            onClick={() => setMode('side-by-side')}
            className={`rounded-sm px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
              mode === 'side-by-side'
                ? 'bg-[#fbf9f5] text-[#1c1917] shadow-xs'
                : 'text-[#57534e] hover:text-[#1c1917]'
            }`}
          >
            並列比較（図面A / 図面B）
          </button>
          <button
            type="button"
            onClick={() => setMode('overlay')}
            className={`rounded-sm px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
              mode === 'overlay'
                ? 'bg-[#fbf9f5] text-[#1c1917] shadow-xs'
                : 'text-[#57534e] hover:text-[#1c1917]'
            }`}
          >
            重ね合わせ比較
          </button>
        </div>

        {mode === 'overlay' && (
          <div className="flex items-center gap-3 text-xs text-[#57534e]">
            <label htmlFor="overlay-slider" className="whitespace-nowrap">
              図面B 透過度
            </label>
            <input
              id="overlay-slider"
              type="range"
              min={0}
              max={100}
              value={overlayOpacity}
              onChange={(e) => setOverlayOpacity(Number(e.target.value))}
              className="w-32 accent-[#1f3448]"
            />
            <span className="font-mono tabular-nums w-9 text-right">{overlayOpacity}%</span>
          </div>
        )}
      </div>

      {/* Viewer Surface */}
      {mode === 'side-by-side' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="border border-[#d8d1c5] bg-[#f4efe6] p-3">
            {renderPlanSvg('A')}
            <p className="mt-2 px-1 text-xs text-[#57534e]">
              図面A：公式建築図面（主要6区画のみ記載）
            </p>
          </div>
          <div className="border border-[#d8d1c5] bg-[#f4efe6] p-3">
            {renderPlanSvg('B')}
            <p className="mt-2 px-1 text-xs text-[#57534e]">
              図面B：修繕時実測記録（違和感のある区画をクリックして確認できます）
            </p>
          </div>
        </div>
      ) : (
        <div className="relative mx-auto max-w-3xl border border-[#d8d1c5] bg-[#f4efe6] p-3">
          <div className="relative">
            {renderPlanSvg('overlay-base')}
            <div
              className="absolute inset-0 pointer-events-auto"
              style={{ opacity: overlayOpacity / 100 }}
            >
              {renderPlanSvg('overlay-top')}
            </div>
          </div>
          <p className="mt-2 px-1 text-xs text-[#57534e]">
            透過スライダーで図面AとBを重ね、公式図面では「外壁厚部」とされていた北側の余白をクリックしてください。
          </p>
        </div>
      )}

      {/* Inspection Feedback */}
      {(feedback || solved) && (
        <div
          className={`border px-5 py-4 text-sm leading-relaxed ${
            solved
              ? 'border-[#1f3448]/40 bg-[#ece7de] text-[#1c1917]'
              : 'border-[#d8d1c5] bg-[#fbf9f5] text-[#57534e]'
          }`}
        >
          {feedback ??
            '確認済み：図面Aでは壁厚として処理されていた北翼東側に、実測記録Bでは 4.2m × 3.8m の未記載区画が確認されています。'}
        </div>
      )}

      {/* Room Dimensions Table */}
      <div className="overflow-x-auto border-t border-[#d8d1c5] pt-6">
        <h3 className="font-display text-base font-semibold mb-3">各区画寸法対照表</h3>
        <table className="w-full min-w-[520px] text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-[#bdb3a3] text-xs text-[#57534e]">
              <th className="py-2.5 pr-4 font-normal">区画</th>
              <th className="py-2.5 pr-4 font-normal">名称</th>
              <th className="py-2.5 pr-4 font-normal">公称寸法</th>
              <th className="py-2.5 font-normal">照合所見</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#d8d1c5]">
            {ROOM_PLAN_INFO.map((room) => (
              <tr key={room.id}>
                <td className="py-3 pr-4 font-mono text-xs tabular-nums text-[#57534e]">
                  {room.id}
                </td>
                <td className="py-3 pr-4 font-medium">{room.name}</td>
                <td className="py-3 pr-4 font-mono text-xs tabular-nums">{room.dims}</td>
                <td className="py-3 text-[#57534e]">{room.note}</td>
              </tr>
            ))}
            <tr className={solved ? 'bg-[#ece7de]/70' : ''}>
              <td className="py-3 pr-4 font-mono text-xs tabular-nums text-[#7f2f23]">
                07
              </td>
              <td className="py-3 pr-4 font-medium text-[#7f2f23]">
                {solved ? '未記載区画（第7区画）' : '記載なし'}
              </td>
              <td className="py-3 pr-4 font-mono text-xs tabular-nums text-[#7f2f23]">
                4.2m × 3.8m
              </td>
              <td className="py-3 text-[#57534e]">
                {solved
                  ? '図面Aでは外壁厚部として省略。修繕記録Bのみで寸法を確認。'
                  : '図面Bの北側境界をクリックして照合してください。'}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
