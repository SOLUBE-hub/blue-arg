import React, { useState } from 'react';
import { BookOpen, Menu, Search, X, ZoomIn } from 'lucide-react';
import {
  ArchiveProgress,
  ArchiveRoute,
  countSolvedPuzzles,
  isRoom07LookupValid,
} from '../lib/archiveLogic';

interface ArchiveShellProps {
  currentRoute: ArchiveRoute;
  onNavigate: (route: ArchiveRoute | string) => void;
  progress: ArchiveProgress;
  onResetProgress: () => void;
  isVaultTheme?: boolean;
  children: React.ReactNode;
}

const NAV_ITEMS: { label: string; route: ArchiveRoute }[] = [
  { label: 'ホーム', route: '/' },
  { label: '団体概要', route: '/about' },
  { label: '邸宅の歴史', route: '/history' },
  { label: '収蔵資料', route: '/archive' },
  { label: '更新情報', route: '/news' },
];

export const ArchiveShell: React.FC<ArchiveShellProps> = ({
  currentRoute,
  onNavigate,
  progress,
  onResetProgress,
  isVaultTheme = false,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notebookOpen, setNotebookOpen] = useState(false);
  const [lookupInput, setLookupInput] = useState('');
  const [lookupMessage, setLookupMessage] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const solvedCount = countSolvedPuzzles(progress);
  const isRestrictedPage =
    currentRoute === '/research' || currentRoute === '/room-07' || currentRoute === '/visitor';

  const handleLinkClick = (route: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setMobileMenuOpen(false);
    setNotebookOpen(false);
    onNavigate(route);
  };

  const handleLookupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = lookupInput.trim();
    if (!raw) {
      setLookupMessage('資料番号またはURLパスを入力してください。');
      return;
    }
    if (isRoom07LookupValid(raw)) {
      setLookupMessage(null);
      setLookupInput('');
      setNotebookOpen(false);
      onNavigate('/archive/room07');
      return;
    }
    setLookupMessage(null);
    setLookupInput('');
    setNotebookOpen(false);
    onNavigate(raw);
  };

  const wrapperClasses = isVaultTheme
    ? 'vault-theme min-h-screen bg-[#181715] text-[#e8e3da] flex flex-col'
    : 'min-h-screen bg-[#f7f4ee] text-[#1c1917] archival-grain flex flex-col';

  const headerClasses = isVaultTheme
    ? 'sticky top-0 z-30 border-b border-[#3a352f] bg-[#181715]/95 backdrop-blur-sm'
    : 'sticky top-0 z-30 border-b border-[#d8d1c5] bg-[#f7f4ee]/95 backdrop-blur-sm';

  return (
    <div className={wrapperClasses}>
      {/* Strictly 3-zone Top Bar Contract */}
      <header className={headerClasses}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 md:gap-8 md:px-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#/"
            onClick={(e) => handleLinkClick('/', e)}
            className={`font-display text-lg font-semibold tracking-wide whitespace-nowrap shrink-0 md:text-xl ${
              isVaultTheme ? 'text-[#e8e3da]' : 'text-[#1c1917]'
            }`}
          >
            アルベール邸資料保存室
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          {!isRestrictedPage ? (
            <nav
              aria-label="主要ナビゲーション"
              className="hidden items-center gap-6 md:flex"
            >
              {NAV_ITEMS.map((item) => {
                const isActive =
                  currentRoute === item.route ||
                  (item.route === '/archive' &&
                    (currentRoute.startsWith('/documents/') ||
                      currentRoute === '/archive/room07'));
                return (
                  <a
                    key={item.route}
                    href={`#${item.route}`}
                    onClick={(e) => handleLinkClick(item.route, e)}
                    className={`relative py-1 text-sm whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? isVaultTheme
                          ? 'text-[#e8e3da] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-[#e8e3da]'
                          : 'text-[#1c1917] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-[#1c1917]'
                        : isVaultTheme
                          ? 'text-[#a69f93] hover:text-[#e8e3da]'
                          : 'text-[#57534e] hover:text-[#1c1917]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          ) : (
            <nav aria-label="制限区画ナビゲーション" className="hidden items-center gap-6 md:flex">
              <a
                href="#/archive"
                onClick={(e) => handleLinkClick('/archive', e)}
                className={`text-sm whitespace-nowrap shrink-0 transition-colors ${
                  isVaultTheme
                    ? 'text-[#a69f93] hover:text-[#e8e3da]'
                    : 'text-[#57534e] hover:text-[#1c1917]'
                }`}
              >
                公開目録へ戻る
              </a>
              <span
                className={`text-xs whitespace-nowrap shrink-0 ${
                  isVaultTheme ? 'text-[#8c8478]' : 'text-[#78716c]'
                }`}
              >
                非公開閲覧モード
              </span>
            </nav>
          )}

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#/research"
              onClick={(e) => handleLinkClick('/research', e)}
              className={`hidden md:inline-flex items-center justify-center rounded-sm px-4 py-2 text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors ${
                isVaultTheme
                  ? 'border border-[#5a5248] text-[#e8e3da] hover:bg-[#2a2723]'
                  : 'border border-[#1c1917] bg-[#1c1917] text-[#fbf9f5] hover:bg-[#332e2a]'
              }`}
            >
              研究記録閲覧
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
              aria-expanded={mobileMenuOpen}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-sm md:hidden ${
                isVaultTheme
                  ? 'border border-[#3a352f] text-[#e8e3da]'
                  : 'border border-[#d8d1c5] text-[#1c1917]'
              }`}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div
            className={`border-t px-5 py-4 md:hidden ${
              isVaultTheme
                ? 'border-[#3a352f] bg-[#1e1c19]'
                : 'border-[#d8d1c5] bg-[#fbf9f5]'
            }`}
          >
            <nav className="flex flex-col gap-1" aria-label="モバイルナビゲーション">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.route}
                  href={`#${item.route}`}
                  onClick={(e) => handleLinkClick(item.route, e)}
                  className={`flex min-h-[44px] items-center border-b text-base ${
                    isVaultTheme
                      ? 'border-[#2f2b26] text-[#e8e3da]'
                      : 'border-[#e7e2d8] text-[#1c1917]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#/research"
                onClick={(e) => handleLinkClick('/research', e)}
                className={`mt-3 flex min-h-[44px] items-center justify-center rounded-sm text-sm font-medium ${
                  isVaultTheme
                    ? 'border border-[#5a5248] text-[#e8e3da]'
                    : 'bg-[#1c1917] text-[#fbf9f5]'
                }`}
              >
                研究記録閲覧
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setNotebookOpen(true);
                }}
                className={`mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-sm border text-sm ${
                  isVaultTheme
                    ? 'border-[#3a352f] text-[#a69f93]'
                    : 'border-[#d8d1c5] text-[#57534e]'
                }`}
              >
                <BookOpen className="h-4 w-4" />
                <span>調査記録・資料照会 ({solvedCount}/6)</span>
              </button>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Quiet Institutional Footer */}
      <footer
        className={`border-t mt-16 ${
          isVaultTheme
            ? 'border-[#3a352f] bg-[#141311] text-[#a69f93]'
            : 'border-[#d8d1c5] bg-[#ece7de] text-[#57534e]'
        }`}
      >
        <div className="mx-auto max-w-6xl px-5 py-10 md:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="space-y-2">
              <p
                className={`font-display text-base font-semibold ${
                  isVaultTheme ? 'text-[#e8e3da]' : 'text-[#1c1917]'
                }`}
              >
                アルベール邸資料保存室 / Albert Estate Archive
              </p>
              <p className="text-xs leading-relaxed">
                設立 2018年 · 非営利歴史資料保存・研究団体 · 19世紀末建築・生活文化アーカイブ
              </p>
              <p className="text-xs leading-relaxed">
                本サイトに掲載されている人物・団体・記録・出来事はすべてフィクションです。実在の人物・団体とは一切関係ありません。
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 md:items-end">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
                <a
                  href="#/about"
                  onClick={(e) => handleLinkClick('/about', e)}
                  className="hover:underline whitespace-nowrap"
                >
                  保存方針
                </a>
                <a
                  href="#/archive"
                  onClick={(e) => handleLinkClick('/archive', e)}
                  className="hover:underline whitespace-nowrap"
                >
                  収蔵目録
                </a>
                <a
                  href="#/news"
                  onClick={(e) => handleLinkClick('/news', e)}
                  className="hover:underline whitespace-nowrap"
                >
                  更新情報
                </a>
                <button
                  type="button"
                  onClick={() => setNotebookOpen(true)}
                  className={`inline-flex items-center gap-1.5 hover:underline whitespace-nowrap ${
                    isVaultTheme ? 'text-[#d6c9b4]' : 'text-[#1f3448]'
                  }`}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>調査記録・資料照会（{solvedCount}/6）</span>
                </button>
              </div>
              <p className="font-mono text-xs tabular-nums">
                © 2018–2026 Albert Estate Archive (AEA)
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Investigation Notebook & Direct Path Lookup Drawer */}
      {notebookOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="notebook-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setNotebookOpen(false);
          }}
        >
          <div
            className={`flex h-full w-full max-w-md flex-col border-l shadow-xl ${
              isVaultTheme
                ? 'border-[#3a352f] bg-[#1e1c19] text-[#e8e3da]'
                : 'border-[#d8d1c5] bg-[#fbf9f5] text-[#1c1917]'
            }`}
          >
            <div
              className={`flex items-center justify-between border-b px-6 py-4 ${
                isVaultTheme ? 'border-[#3a352f]' : 'border-[#d8d1c5]'
              }`}
            >
              <div>
                <h2 id="notebook-title" className="font-display text-lg font-semibold">
                  調査記録・資料照会
                </h2>
                <p
                  className={`text-xs ${
                    isVaultTheme ? 'text-[#a69f93]' : 'text-[#57534e]'
                  }`}
                >
                  閲覧状況はブラウザ内に自動保存されます
                </p>
              </div>
              <button
                type="button"
                onClick={() => setNotebookOpen(false)}
                aria-label="調査記録を閉じる"
                className="flex h-10 w-10 items-center justify-center rounded-sm hover:bg-black/5"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
              {/* Direct URL / Accession Lookup */}
              <section className="space-y-3">
                <h3 className="font-display text-sm font-semibold">
                  目録パス・資料番号の直接照会
                </h3>
                <p
                  className={`text-xs leading-relaxed ${
                    isVaultTheme ? 'text-[#a69f93]' : 'text-[#57534e]'
                  }`}
                >
                  通常ナビゲーションに表示されない保管記録のパス（例：/archive/...）または資料番号を入力して直接照会できます。
                </p>
                <form onSubmit={handleLookupSubmit} className="flex gap-2">
                  <label htmlFor="archive-lookup-input" className="sr-only">
                    資料番号またはパス
                  </label>
                  <input
                    id="archive-lookup-input"
                    type="text"
                    value={lookupInput}
                    onChange={(e) => setLookupInput(e.target.value)}
                    placeholder="/archive/room07"
                    className={`flex-1 rounded-sm border px-3 py-2 text-sm font-mono ${
                      isVaultTheme
                        ? 'border-[#3a352f] bg-[#141311] text-[#e8e3da] placeholder-[#78716c]'
                        : 'border-[#bdb3a3] bg-white text-[#1c1917] placeholder-[#a8a29e]'
                    }`}
                  />
                  <button
                    type="submit"
                    className={`inline-flex items-center gap-1.5 rounded-sm px-4 py-2 text-xs font-medium whitespace-nowrap ${
                      isVaultTheme
                        ? 'bg-[#e8e3da] text-[#181715]'
                        : 'bg-[#1c1917] text-[#fbf9f5]'
                    }`}
                  >
                    <Search className="h-3.5 w-3.5" />
                    <span>照会</span>
                  </button>
                </form>
                {lookupMessage && (
                  <p className="text-xs text-[#7f2f23]">{lookupMessage}</p>
                )}
              </section>

              {/* Progress Checklist */}
              <section className="space-y-3 border-t pt-6 border-[#d8d1c5]/60">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-sm font-semibold">記録照合状況</h3>
                  <span className="font-mono text-xs tabular-nums">
                    {solvedCount} / 6 項目確認済み
                  </span>
                </div>
                <ul className="divide-y divide-[#d8d1c5]/50 text-sm">
                  {[
                    {
                      label: '第七保管室の所在照会',
                      sub: '更新情報・A-0007',
                      done: progress.solvedPuzzles.room07Found,
                      target: progress.solvedPuzzles.room07Found ? '/archive/room07' : '/news',
                    },
                    {
                      label: 'クララの日記・年代矛盾',
                      sub: '資料 A-0003',
                      done: progress.solvedPuzzles.claraContradiction,
                      target: '/documents/clara',
                    },
                    {
                      label: 'マルタの書簡・記号照合',
                      sub: '資料 A-0004',
                      done: progress.solvedPuzzles.martaCipher,
                      target: '/documents/marta',
                    },
                    {
                      label: '見取り図・未記載区画の発見',
                      sub: '資料 A-0006',
                      done: progress.solvedPuzzles.planRoom07,
                      target: '/documents/plan',
                    },
                    {
                      label: '研究記録の認証閲覧',
                      sub: 'HPP-1899',
                      done: progress.solvedPuzzles.researchUnlocked,
                      target: '/research',
                    },
                    {
                      label: '第七の扉・最終書簡の考察',
                      sub: 'E-04 記録',
                      done: progress.solvedPuzzles.heleneReflected,
                      target: progress.solvedPuzzles.researchUnlocked ? '/room-07' : '/research',
                    },
                  ].map((item) => (
                    <li key={item.label} className="flex items-center justify-between gap-3 py-3">
                      <button
                        type="button"
                        onClick={() => handleLinkClick(item.target)}
                        className="text-left hover:underline"
                      >
                        <div className="font-medium">{item.label}</div>
                        <div
                          className={`text-xs ${
                            isVaultTheme ? 'text-[#a69f93]' : 'text-[#78716c]'
                          }`}
                        >
                          {item.sub}
                        </div>
                      </button>
                      <span
                        className={`text-xs whitespace-nowrap font-mono ${
                          item.done
                            ? isVaultTheme
                              ? 'text-[#d6c9b4]'
                              : 'text-[#1f3448]'
                            : isVaultTheme
                              ? 'text-[#78716c]'
                              : 'text-[#a8a29e]'
                        }`}
                      >
                        {item.done ? '確認済み' : '未確認'}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Reset Action */}
              <section className="border-t pt-6 border-[#d8d1c5]/60">
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className={`text-xs underline underline-offset-4 ${
                      isVaultTheme
                        ? 'text-[#a69f93] hover:text-[#e8e3da]'
                        : 'text-[#78716c] hover:text-[#1c1917]'
                    }`}
                  >
                    閲覧記録を初期化する
                  </button>
                ) : (
                  <div className="space-y-3">
                    <p className="text-xs leading-relaxed">
                      保存された閲覧履歴および照合結果をすべて消去しますか？
                    </p>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          onResetProgress();
                          setConfirmReset(false);
                          setNotebookOpen(false);
                          onNavigate('/');
                        }}
                        className="rounded-sm bg-[#7f2f23] px-3 py-1.5 text-xs font-medium text-white"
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
  captionClassName = 'text-[#57534e]',
  borderClassName = 'border-[#d8d1c5] bg-[#ece7de] hover:border-[#6b4f35]',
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
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#57534e]">
            <span className="font-display text-sm">{alt}</span>
            <span className="mt-1 text-xs">画像データを準備中</span>
          </div>
        )}
        {!failed && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-sm bg-[#1c1917]/80 px-2.5 py-1 text-xs text-[#fbf9f5] opacity-90 transition-opacity group-hover:opacity-100">
            <ZoomIn className="h-3.5 w-3.5" />
            <span>拡大</span>
          </span>
        )}
      </button>
      {caption && (
        <figcaption className={`mt-2.5 text-xs leading-relaxed ${captionClassName}`}>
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
          <div className="relative max-h-[92vh] max-w-4xl w-full flex flex-col items-center">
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
              <p className="mt-3 text-center text-xs text-[#e8e3da]/85">{caption}</p>
            )}
          </div>
        </div>
      )}
    </figure>
  );
};
