import React, { useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Menu,
  Search,
  Volume2,
  VolumeX,
  X,
  ZoomIn,
} from 'lucide-react';
import { PUZZLE_LIST, PuzzleMeta } from '../data/archiveData';
import {
  ArchiveRoute,
  ArchiveStateV3,
  countClearedStages,
  getActiveEffects,
} from '../lib/archiveLogic';
import { AudioSettings } from '../lib/audioEngine';

interface ArchiveShellProps {
  currentRoute: ArchiveRoute;
  onNavigate: (route: ArchiveRoute | string) => void;
  state: ArchiveStateV3;
  onResetState: () => void;
  audioSettings: AudioSettings;
  onUpdateAudio: (next: AudioSettings) => void;
  isVaultTheme?: boolean;
  children: React.ReactNode;
}

const NAV_ITEMS: { label: string; route: ArchiveRoute }[] = [
  { label: 'ホーム', route: '/' },
  { label: '団体概要', route: '/about' },
  { label: '歴史・年表', route: '/history' },
  { label: '人物紹介', route: '/people' },
  { label: '収蔵資料', route: '/archive' },
];

export const ArchiveShell: React.FC<ArchiveShellProps> = ({
  currentRoute,
  onNavigate,
  state,
  onResetState,
  audioSettings,
  onUpdateAudio,
  isVaultTheme = false,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [pathInput, setPathInput] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [expandedPuzzle, setExpandedPuzzle] = useState<string | null>(null);
  const [revealedHintCounts, setRevealedHintCounts] = useState<Record<string, number>>({});

  const clearedCount = countClearedStages(state);
  const effects = getActiveEffects(state);
  // E10: Temporarily hide standard navigation once entering /room-07 or /visitor
  const hideStandardNav =
    (currentRoute === '/room-07' && effects.E10_hideNavInRoom07) ||
    currentRoute === '/visitor';

  const handleLink = (route: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setMobileMenuOpen(false);
    setDrawerOpen(false);
    onNavigate(route);
  };

  const handlePathLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pathInput.trim()) return;
    const raw = pathInput.trim();
    setPathInput('');
    setDrawerOpen(false);
    onNavigate(raw);
  };

  const handleRevealNextHint = (puzzleId: string) => {
    setRevealedHintCounts((prev) => ({
      ...prev,
      [puzzleId]: Math.min(3, (prev[puzzleId] ?? 0) + 1),
    }));
  };

  const shellClass = isVaultTheme
    ? 'vault-theme vault-noise min-h-screen bg-[#11161f] text-[#e8e6e0] flex flex-col'
    : 'min-h-screen bg-[#f6f7f9] text-[#142238] archival-surface flex flex-col';

  const headerClass = isVaultTheme
    ? 'sticky top-0 z-30 border-b border-[#2e3746] bg-[#11161f]/95 backdrop-blur-sm'
    : 'sticky top-0 z-30 border-b border-[#d5d9e2] bg-white/95 backdrop-blur-sm';

  return (
    <div className={shellClass}>
      <header className={headerClass}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 md:gap-8 md:px-8">
          {/* Zone 1: Wordmark */}
          <a
            href="#/"
            onClick={(e) => handleLink('/', e)}
            className={`font-display text-lg font-semibold tracking-wide whitespace-nowrap shrink-0 md:text-xl ${
              isVaultTheme ? 'text-[#e8e6e0]' : 'text-[#142238]'
            }`}
          >
            アルベール邸資料保存室
          </a>

          {/* Zone 2: Nav links (hidden under E10 in final vault / ending) */}
          {!hideStandardNav ? (
            <nav aria-label="主要ナビゲーション" className="hidden items-center gap-6 md:flex">
              {NAV_ITEMS.map((item) => {
                const active =
                  currentRoute === item.route ||
                  (item.route === '/archive' &&
                    (currentRoute.startsWith('/archive/') ||
                      currentRoute.startsWith('/documents/')));
                return (
                  <a
                    key={item.route}
                    href={`#${item.route}`}
                    onClick={(e) => handleLink(item.route, e)}
                    className={`relative py-1 text-sm whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'text-[#142238] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#9a7b3e]'
                        : isVaultTheme
                          ? 'text-[#a3aab8] hover:text-[#e8e6e0]'
                          : 'text-[#4b5565] hover:text-[#142238]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          ) : (
            <div className="hidden items-center gap-4 text-xs text-[#a3aab8] md:flex">
              <span>制限閲覧区画</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{state.viewerId}</span>
            </div>
          )}

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-2 shrink-0">
            {!hideStandardNav ? (
              <a
                href="#/research"
                onClick={(e) => handleLink('/research', e)}
                className={`hidden md:inline-flex items-center justify-center rounded-sm px-4 py-2 text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors ${
                  isVaultTheme
                    ? 'border border-[#475266] text-[#e8e6e0] hover:bg-[#19202b]'
                    : 'bg-[#142238] text-white hover:bg-[#233859]'
                }`}
              >
                研究記録
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="hidden md:inline-flex items-center justify-center rounded-sm border border-[#475266] px-4 py-2 text-xs font-medium text-[#e8e6e0] hover:bg-[#19202b] whitespace-nowrap shrink-0"
              >
                閲覧支援
              </button>
            )}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
              aria-expanded={mobileMenuOpen}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-sm md:hidden ${
                isVaultTheme
                  ? 'border border-[#2e3746] text-[#e8e6e0]'
                  : 'border border-[#d5d9e2] text-[#142238]'
              }`}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div
            className={`border-t px-5 py-4 md:hidden ${
              isVaultTheme
                ? 'border-[#2e3746] bg-[#19202b]'
                : 'border-[#d5d9e2] bg-white'
            }`}
          >
            <nav className="flex flex-col gap-1" aria-label="モバイルナビゲーション">
              {!hideStandardNav &&
                NAV_ITEMS.map((item) => (
                  <a
                    key={item.route}
                    href={`#${item.route}`}
                    onClick={(e) => handleLink(item.route, e)}
                    className={`flex min-h-[44px] items-center border-b text-base ${
                      isVaultTheme
                        ? 'border-[#2e3746] text-[#e8e6e0]'
                        : 'border-[#eceff4] text-[#142238]'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              <a
                href="#/preservation"
                onClick={(e) => handleLink('/preservation', e)}
                className={`flex min-h-[44px] items-center border-b text-base ${
                  isVaultTheme
                    ? 'border-[#2e3746] text-[#e8e6e0]'
                    : 'border-[#eceff4] text-[#142238]'
                }`}
              >
                資料保存規定
              </a>
              <a
                href="#/news"
                onClick={(e) => handleLink('/news', e)}
                className={`flex min-h-[44px] items-center border-b text-base ${
                  isVaultTheme
                    ? 'border-[#2e3746] text-[#e8e6e0]'
                    : 'border-[#eceff4] text-[#142238]'
                }`}
              >
                更新情報
              </a>
              <a
                href="#/research"
                onClick={(e) => handleLink('/research', e)}
                className={`mt-3 flex min-h-[44px] items-center justify-center rounded-sm text-sm font-medium ${
                  isVaultTheme
                    ? 'border border-[#475266] text-[#e8e6e0]'
                    : 'bg-[#142238] text-white'
                }`}
              >
                研究記録（HPP-1899）
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setDrawerOpen(true);
                }}
                className={`mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-sm border text-sm ${
                  isVaultTheme
                    ? 'border-[#2e3746] text-[#a3aab8]'
                    : 'border-[#d5d9e2] text-[#4b5565]'
                }`}
              >
                <BookOpen className="h-4 w-4" />
                <span>調査記録・ヒント・音響（{clearedCount}/8）</span>
              </button>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Quiet Institutional Footer */}
      <footer
        className={`mt-16 border-t ${
          isVaultTheme
            ? 'border-[#2e3746] bg-[#0c1017] text-[#a3aab8]'
            : 'border-[#d5d9e2] bg-white text-[#4b5565]'
        }`}
      >
        <div className="mx-auto max-w-6xl px-5 py-10 md:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="space-y-2 max-w-xl">
              <p
                className={`font-display text-base font-semibold ${
                  isVaultTheme ? 'text-[#e8e6e0]' : 'text-[#142238]'
                }`}
              >
                アルベール邸資料保存室 / Albert Estate Archive (AEA)
              </p>
              <p className="text-xs leading-relaxed">
                設立 2018年 · 非営利歴史資料保存・研究団体 · 19世紀末建築・生活文化デジタルアーカイブ
              </p>
              <p className="text-xs leading-relaxed">
                本サイトに掲載されている人物・団体・記録・出来事はすべてフィクションです。実在の人物・団体とは一切関係ありません。
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 md:items-end">
              {!hideStandardNav && (
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
                  <a
                    href="#/preservation"
                    onClick={(e) => handleLink('/preservation', e)}
                    className="hover:underline whitespace-nowrap"
                  >
                    資料保存規定
                  </a>
                  <a
                    href="#/news"
                    onClick={(e) => handleLink('/news', e)}
                    className="hover:underline whitespace-nowrap"
                  >
                    更新履歴
                  </a>
                  <a
                    href="#/archive/inventory"
                    onClick={(e) => handleLink('/archive/inventory', e)}
                    className="hover:underline whitespace-nowrap"
                  >
                    所蔵台帳
                  </a>
                  {effects.E06_accessLogR001 && (
                    <a
                      href="#/access-log"
                      onClick={(e) => handleLink('/access-log', e)}
                      className="font-mono text-[#7f2929] hover:underline whitespace-nowrap"
                    >
                      ACCESS LOG
                    </a>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 text-xs">
                <button
                  type="button"
                  onClick={() =>
                    onUpdateAudio({ ...audioSettings, enabled: !audioSettings.enabled })
                  }
                  className="inline-flex items-center gap-1.5 hover:underline whitespace-nowrap"
                  aria-label="音響の切り替え"
                >
                  {audioSettings.enabled && !audioSettings.muted ? (
                    <Volume2 className="h-3.5 w-3.5" />
                  ) : (
                    <VolumeX className="h-3.5 w-3.5" />
                  )}
                  <span>音響：{audioSettings.enabled ? (audioSettings.muted ? 'ミュート' : 'ON') : 'OFF'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className={`inline-flex items-center gap-1.5 hover:underline whitespace-nowrap ${
                    isVaultTheme ? 'text-[#c2a467]' : 'text-[#142238] font-medium'
                  }`}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>調査記録・ヒント（{clearedCount}/8）</span>
                </button>
              </div>
              <p className="font-mono text-xs tabular-nums">
                © 2018–2026 Albert Estate Archive · 識別子：{state.viewerId}
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Investigation Notebook, 3-Tier Hints, Audio & Reset Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-heading"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div
            className={`flex h-full w-full max-w-md flex-col border-l shadow-xl ${
              isVaultTheme
                ? 'border-[#2e3746] bg-[#19202b] text-[#e8e6e0]'
                : 'border-[#d5d9e2] bg-white text-[#142238]'
            }`}
          >
            <div
              className={`flex items-center justify-between border-b px-6 py-4 ${
                isVaultTheme ? 'border-[#2e3746]' : 'border-[#d5d9e2]'
              }`}
            >
              <div>
                <h2 id="drawer-heading" className="font-display text-lg font-semibold">
                  調査記録・ヒント・環境設定
                </h2>
                <p className={`text-xs ${isVaultTheme ? 'text-[#a3aab8]' : 'text-[#687385]'}`}>
                  進行状況はブラウザ内（localStorage）にのみ保存されます
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="閉じる"
                className="flex h-10 w-10 items-center justify-center rounded-sm hover:bg-black/5"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
              {/* Direct Path Lookup */}
              <section className="space-y-2.5">
                <h3 className="font-display text-sm font-semibold">目録パス直接照会</h3>
                <form onSubmit={handlePathLookup} className="flex gap-2">
                  <label htmlFor="drawer-path-input" className="sr-only">
                    ページパス
                  </label>
                  <input
                    id="drawer-path-input"
                    type="text"
                    value={pathInput}
                    onChange={(e) => setPathInput(e.target.value)}
                    placeholder="/archive/inventory"
                    className={`flex-1 rounded-sm border px-3 py-2 font-mono text-xs ${
                      isVaultTheme
                        ? 'border-[#2e3746] bg-[#11161f] text-[#e8e6e0]'
                        : 'border-[#b4bcc9] bg-[#f6f7f9] text-[#142238]'
                    }`}
                  />
                  <button
                    type="submit"
                    className={`inline-flex items-center gap-1 rounded-sm px-3.5 py-2 text-xs font-medium ${
                      isVaultTheme ? 'bg-[#e8e6e0] text-[#11161f]' : 'bg-[#142238] text-white'
                    }`}
                  >
                    <Search className="h-3.5 w-3.5" />
                    <span>移動</span>
                  </button>
                </form>
              </section>

              {/* Audio Controls */}
              <section className="space-y-3 border-t pt-5 border-[#d5d9e2]/30">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-semibold">音響設定（初期OFF）</h3>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateAudio({ ...audioSettings, enabled: !audioSettings.enabled })
                    }
                    className={`rounded-sm border px-3 py-1 text-xs ${
                      audioSettings.enabled
                        ? 'border-[#9a7b3e] text-[#9a7b3e]'
                        : isVaultTheme
                          ? 'border-[#2e3746] text-[#a3aab8]'
                          : 'border-[#d5d9e2] text-[#4b5565]'
                    }`}
                  >
                    {audioSettings.enabled ? '再生有効' : 'OFF'}
                  </button>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <label htmlFor="audio-volume" className="shrink-0">
                    音量
                  </label>
                  <input
                    id="audio-volume"
                    type="range"
                    min={0}
                    max={100}
                    value={Math.round(audioSettings.volume * 100)}
                    onChange={(e) =>
                      onUpdateAudio({
                        ...audioSettings,
                        volume: Number(e.target.value) / 100,
                      })
                    }
                    className="flex-1 accent-[#142238]"
                  />
                  <span className="font-mono tabular-nums w-9 text-right">
                    {Math.round(audioSettings.volume * 100)}%
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateAudio({ ...audioSettings, muted: !audioSettings.muted })
                  }
                  className="text-xs underline underline-offset-4"
                >
                  {audioSettings.muted ? 'ミュートを解除' : '一時停止・ミュート'}
                </button>
                <p className={`text-xs ${isVaultTheme ? 'text-[#a3aab8]' : 'text-[#687385]'}`}>
                  ※音響OFFのままでも全謎解きを完全に攻略できます。
                </p>
              </section>

              {/* 8-Stage Progress + 3-Tier Hints */}
              <section className="space-y-3 border-t pt-5 border-[#d5d9e2]/30">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-sm font-semibold">全8段階 進行・ヒント</h3>
                  <span className="font-mono text-xs tabular-nums">{clearedCount} / 8</span>
                </div>

                <div className="divide-y divide-[#d5d9e2]/40">
                  {PUZZLE_LIST.map((puzzle) => {
                    const cleared = state.stages[puzzle.id];
                    const isOpen = expandedPuzzle === puzzle.id;
                    const hintCount = revealedHintCounts[puzzle.id] ?? 0;
                    return (
                      <div key={puzzle.id} className="py-2.5">
                        <button
                          type="button"
                          onClick={() => setExpandedPuzzle(isOpen ? null : puzzle.id)}
                          className="flex w-full items-center justify-between gap-2 text-left text-sm"
                        >
                          <span className="font-medium">{puzzle.title}</span>
                          <span className="flex items-center gap-2 shrink-0">
                            <span
                              className={`font-mono text-xs ${
                                cleared
                                  ? isVaultTheme
                                    ? 'text-[#c2a467]'
                                    : 'text-[#9a7b3e]'
                                  : isVaultTheme
                                    ? 'text-[#a3aab8]'
                                    : 'text-[#687385]'
                              }`}
                            >
                              {cleared ? '完了' : '未'}
                            </span>
                            {isOpen ? (
                              <ChevronUp className="h-4 w-4" />
                            ) : (
                              <ChevronDown className="h-4 w-4" />
                            )}
                          </span>
                        </button>

                        {isOpen && (
                          <div className="mt-2.5 space-y-2 pl-1 text-xs">
                            <button
                              type="button"
                              onClick={() => handleLink(puzzle.pageRoute)}
                              className={`underline underline-offset-4 ${
                                isVaultTheme ? 'text-[#c2a467]' : 'text-[#233859]'
                              }`}
                            >
                              対象ページへ移動
                            </button>
                            {puzzle.hints.slice(0, hintCount).map((h, i) => (
                              <p
                                key={i}
                                className={`leading-relaxed border-t pt-2 ${
                                  isVaultTheme
                                    ? 'border-[#2e3746] text-[#d0d5df]'
                                    : 'border-[#eceff4] text-[#4b5565]'
                                }`}
                              >
                                <span className="font-mono font-medium mr-1">ヒント{i + 1}:</span>
                                {h}
                              </p>
                            ))}
                            {hintCount < 3 && (
                              <button
                                type="button"
                                onClick={() => handleRevealNextHint(puzzle.id)}
                                className={`block rounded-sm border px-3 py-1.5 text-xs ${
                                  isVaultTheme
                                    ? 'border-[#2e3746] hover:bg-[#11161f]'
                                    : 'border-[#d5d9e2] hover:bg-[#f6f7f9]'
                                }`}
                              >
                                ヒント {hintCount + 1} を開く（全3段階）
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Safe Reset */}
              <section className="border-t pt-5 border-[#d5d9e2]/30">
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="text-xs underline underline-offset-4 text-[#7f2929]"
                  >
                    進行データを初期化する（音響設定は保持）
                  </button>
                ) : (
                  <div className="space-y-3">
                    <p className="text-xs leading-relaxed">
                      閲覧履歴・全8段階の解答状態・最終選択を初期化します。よろしいですか？
                    </p>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          onResetState();
                          setConfirmReset(false);
                          setDrawerOpen(false);
                          onNavigate('/');
                        }}
                        className="rounded-sm bg-[#7f2929] px-3 py-1.5 text-xs font-medium text-white"
                      >
                        初期化する
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="text-xs underline"
                      >
                        キャンセル
                      </button>
                    </div>
                  </div>
                )}
              </section>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* Reusable Document Metadata Header Block (Ver.3.0 §9-2) */
export const DocMetaBlock: React.FC<{
  accession: string;
  date: string;
  author: string;
  condition: string;
  visibility: string;
  description: string;
}> = ({ accession, date, author, condition, visibility, description }) => (
  <section className="mt-6 border border-[#d5d9e2] bg-white p-5">
    <dl className="grid grid-cols-2 gap-4 text-xs sm:grid-cols-5">
      <div>
        <dt className="text-[#687385]">資料番号</dt>
        <dd className="mt-1 font-mono tabular-nums text-[#142238] font-medium">{accession}</dd>
      </div>
      <div>
        <dt className="text-[#687385]">作成年月日</dt>
        <dd className="mt-1 font-mono tabular-nums text-[#142238]">{date}</dd>
      </div>
      <div>
        <dt className="text-[#687385]">作成者</dt>
        <dd className="mt-1 text-[#142238]">{author}</dd>
      </div>
      <div>
        <dt className="text-[#687385]">保存状態</dt>
        <dd className="mt-1 text-[#142238]">{condition}</dd>
      </div>
      <div>
        <dt className="text-[#687385]">公開区分</dt>
        <dd className="mt-1 text-[#142238]">{visibility}</dd>
      </div>
    </dl>
    <p className="mt-4 border-t border-[#eceff4] pt-3 text-sm leading-relaxed text-[#4b5565]">
      {description}
    </p>
  </section>
);

/* Reusable In-Page 3-Stage Hint Panel */
export const InlineHintPanel: React.FC<{ puzzle: PuzzleMeta }> = ({ puzzle }) => {
  const [level, setLevel] = useState(0);
  return (
    <div className="mt-4 border-t border-[#d5d9e2] pt-3 space-y-2">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setLevel((prev) => Math.min(3, prev + 1))}
          disabled={level >= 3}
          className="text-xs text-[#233859] underline underline-offset-4 disabled:text-[#687385] disabled:no-underline"
        >
          {level === 0
            ? 'ヒント1を表示'
            : level < 3
              ? `ヒント${level + 1}を表示（全3段階）`
              : '全ヒントを表示済み'}
        </button>
      </div>
      {puzzle.hints.slice(0, level).map((h, i) => (
        <p key={i} className="text-xs leading-relaxed text-[#4b5565]">
          <span className="font-mono font-medium mr-1">ヒント{i + 1}:</span>
          {h}
        </p>
      ))}
    </div>
  );
};

/* Lightbox Zoom Image with Fallback */
interface LightboxImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  imageClassName?: string;
  captionClassName?: string;
  borderClassName?: string;
}

export const LightboxImage: React.FC<LightboxImageProps> = ({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[3/4]',
  imageClassName = 'object-cover',
  captionClassName = 'text-[#4b5565]',
  borderClassName = 'border-[#d5d9e2] bg-[#eceff4] hover:border-[#9a7b3e]',
}) => {
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <figure className="w-full">
      <button
        type="button"
        onClick={() => !failed && setOpen(true)}
        aria-label={`${alt} を拡大表示`}
        className={`group relative block w-full overflow-hidden border text-left transition-colors ${borderClassName} ${aspectClass}`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`h-full w-full ${imageClassName} transition-transform duration-300 group-hover:scale-[1.02]`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#4b5565]">
            <span className="font-display text-sm">{alt}</span>
            <span className="mt-1 text-xs">図版データ代替表示</span>
          </div>
        )}
        {!failed && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-sm bg-[#142238]/85 px-2.5 py-1 text-xs text-white opacity-90 group-hover:opacity-100">
            <ZoomIn className="h-3.5 w-3.5" />
            <span>拡大</span>
          </span>
        )}
      </button>
      {caption && (
        <figcaption className={`mt-2 text-xs leading-relaxed ${captionClassName}`}>
          {caption}
        </figcaption>
      )}

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${alt} 拡大図版`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col items-center">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="拡大表示を閉じる"
              className="mb-3 self-end inline-flex items-center gap-1.5 rounded-sm border border-white/30 bg-black/50 px-3 py-1.5 text-xs text-white hover:bg-black/80"
            >
              <X className="h-4 w-4" />
              <span>閉じる</span>
            </button>
            <img
              src={src}
              alt={alt}
              referrerPolicy="no-referrer"
              className="max-h-[78vh] w-auto max-w-full border border-white/20 object-contain"
            />
            {caption && (
              <p className="mt-3 text-center text-xs text-white/85">{caption}</p>
            )}
          </div>
        </div>
      )}
    </figure>
  );
};
