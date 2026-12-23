import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ARCHIVE_CATALOG,
  ARCHIVE_PHOTOGRAPHS,
  PUZZLE_LIST,
} from '../data/archiveData';
import {
  ArchiveRoute,
  ArchiveStateV3,
  checkStage1,
  getActiveEffects,
} from '../lib/archiveLogic';
import { InlineHintPanel, LightboxImage } from './ArchiveShell';

interface NavProps {
  onNavigate: (route: ArchiveRoute | string) => void;
  state: ArchiveStateV3;
}

export const ArchiveCatalogPage: React.FC<NavProps> = ({ onNavigate, state }) => {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
      <p className="font-mono text-xs tracking-widest text-[#9a7b3e]">DIGITAL ARCHIVE</p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-[#142238] md:text-4xl">
        収蔵資料一覧
      </h1>
      <p className="mt-4 max-w-prose text-sm leading-[1.85] text-[#4b5565]">
        種別ごとの索引または個別資料番号から各記録を閲覧できます。
      </p>

      {/* Sub-archive Category Index */}
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {[
          { label: '写真資料', sub: 'photographs', route: '/archive/photographs' },
          { label: '書簡一覧', sub: 'correspondence', route: '/archive/correspondence' },
          { label: '建築資料', sub: 'architecture', route: '/archive/architecture' },
          { label: '医療・観察', sub: 'medical', route: '/archive/medical' },
          { label: '所蔵台帳・欠番', sub: 'inventory', route: '/archive/inventory' },
        ].map((cat) => (
          <a
            key={cat.route}
            href={`#${cat.route}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(cat.route);
            }}
            className="border border-[#d5d9e2] bg-white px-4 py-3 text-left transition-colors hover:border-[#9a7b3e]"
          >
            <div className="font-display text-sm font-semibold text-[#142238]">{cat.label}</div>
            <div className="mt-0.5 font-mono text-[11px] text-[#687385]">{cat.sub}</div>
          </a>
        ))}
      </div>

      {/* Main Catalog Table */}
      <div className="mt-10 overflow-x-auto border-y border-[#b4bcc9] bg-white">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#b4bcc9] bg-[#eceff4] text-xs text-[#4b5565]">
              <th className="py-3 pl-4 pr-4 font-normal">資料番号</th>
              <th className="py-3 pr-4 font-normal">資料名</th>
              <th className="py-3 pr-4 font-normal">年代</th>
              <th className="py-3 pr-4 font-normal">公開区分</th>
              <th className="py-3 pr-4 font-normal text-right">閲覧</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#d5d9e2]">
            {ARCHIVE_CATALOG.map((entry) => {
              const isA0007Unlocked = entry.id === 'A-0007' && state.stages.s1;
              return (
                <tr key={entry.id} className="hover:bg-[#f6f7f9]">
                  <td className="py-4 pl-4 pr-4 font-mono text-xs tabular-nums text-[#4b5565]">
                    {entry.id}
                  </td>
                  <td className="py-4 pr-4 font-medium text-[#142238]">{entry.title}</td>
                  <td className="py-4 pr-4 font-mono text-xs tabular-nums text-[#687385]">
                    {entry.period}
                  </td>
                  <td className="py-4 pr-4 text-xs">
                    <span
                      className={
                        entry.status === '公開' || isA0007Unlocked
                          ? 'text-[#233859]'
                          : 'text-[#687385]'
                      }
                    >
                      {isA0007Unlocked ? '台帳照会済み（詳細表示可）' : entry.status}
                    </span>
                  </td>
                  <td className="py-4 pr-4 text-right whitespace-nowrap">
                    {entry.route ? (
                      <a
                        href={`#${entry.route}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(entry.route!);
                        }}
                        className="inline-flex items-center gap-1 text-xs text-[#233859] underline underline-offset-4"
                      >
                        <span>開く</span>
                        <ArrowRight className="h-3 w-3" />
                      </a>
                    ) : (
                      <a
                        href="#/archive/inventory"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('/archive/inventory');
                        }}
                        className="text-xs text-[#687385] underline underline-offset-4"
                      >
                        {isA0007Unlocked ? '照合済み詳細' : '所在確認中'}
                      </a>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const PhotographsPage: React.FC<NavProps> = ({ state }) => {
  const effects = getActiveEffects(state);
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
      <p className="font-mono text-xs tracking-widest text-[#9a7b3e]">ARCHIVE · PHOTOGRAPHS</p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-[#142238] md:text-4xl">
        写真資料アーカイブ
      </h1>
      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
        {ARCHIVE_PHOTOGRAPHS.map((photo) => (
          <article key={photo.id} className="border border-[#d5d9e2] bg-white p-5 space-y-3">
            <div className="flex items-baseline justify-between font-mono text-xs text-[#687385]">
              <span>{photo.code}</span>
              <span>原板デジタル複製</span>
            </div>
            <LightboxImage
              src={photo.src}
              alt={photo.title}
              caption={photo.caption}
              aspectClass={photo.id === 'p1' ? 'aspect-[16/10]' : 'aspect-[3/4]'}
            />
            <h2 className="font-display text-lg font-semibold text-[#142238]">{photo.title}</h2>
            {/* E02: Subtle photo metadata anomaly after viewing 3+ documents */}
            {effects.E02_photoCaptionAnomaly && (
              <p className="border-t border-[#eceff4] pt-2 text-xs text-[#7f2929]">
                {photo.e02Note}
              </p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};

export const CorrespondenceIndexPage: React.FC<NavProps> = ({ onNavigate }) => (
  <div className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16 space-y-8">
    <div>
      <p className="font-mono text-xs tracking-widest text-[#9a7b3e]">ARCHIVE · CORRESPONDENCE</p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-[#142238] md:text-4xl">
        書簡・日記資料索引
      </h1>
    </div>
    <div className="divide-y divide-[#d5d9e2] border-y border-[#b4bcc9] bg-white">
      {[
        { id: 'A-0003', title: 'クララの日記（1894–1898）', route: '/documents/clara' },
        { id: 'A-0004', title: 'マルタの書簡（1897–1904・4通）', route: '/documents/marta' },
        { id: 'A-0002-N', title: 'アルベールの研究メモ', route: '/documents/alber-note' },
        { id: 'E-04-L', title: 'エレーヌの手紙・断片記録', route: '/documents/helene-letter' },
      ].map((doc) => (
        <a
          key={doc.id}
          href={`#${doc.route}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(doc.route);
          }}
          className="flex items-center justify-between px-6 py-5 hover:bg-[#f6f7f9]"
        >
          <div>
            <span className="font-mono text-xs text-[#687385]">{doc.id}</span>
            <h2 className="mt-1 font-display text-lg font-semibold text-[#142238]">{doc.title}</h2>
          </div>
          <ArrowRight className="h-4 w-4 text-[#233859]" />
        </a>
      ))}
    </div>
  </div>
);

export const ArchitectureIndexPage: React.FC<NavProps> = ({ onNavigate, state }) => {
  const effects = getActiveEffects(state);
  return (
    <div className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16 space-y-8">
      <div>
        <p className="font-mono text-xs tracking-widest text-[#9a7b3e]">ARCHIVE · ARCHITECTURE</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-[#142238] md:text-4xl">
          建築資料・図面索引
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#4b5565]">
          1892年竣工時の公式平面図（図面A）に加え、1901年の修繕記録付属図面（図面B）および家具・保管設備配置図（図面C）を照合できます。
        </p>
      </div>
      <div className="divide-y divide-[#d5d9e2] border-y border-[#b4bcc9] bg-white">
        {[
          { code: '図面A', title: '1892年 公式平面図（主要6区画）', route: '/documents/plan-a' },
          { code: '図面B', title: '1901年 修繕記録付属図面（余白候補2箇所）', route: '/documents/plan-b' },
          { code: '図面C', title: '家具配置・保管設備配置図（照合解答欄あり）', route: '/documents/plan-c' },
        ].map((p) => (
          <a
            key={p.code}
            href={`#${p.route}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(p.route);
            }}
            className="flex items-center justify-between px-6 py-5 hover:bg-[#f6f7f9]"
          >
            <div>
              <span className="font-mono text-xs text-[#9a7b3e]">{p.code}</span>
              <h2 className="mt-1 font-display text-lg font-semibold text-[#142238]">{p.title}</h2>
            </div>
            <ArrowRight className="h-4 w-4 text-[#233859]" />
          </a>
        ))}
        {/* E03: Unlisted link appears after Stage 3 (EAST) */}
        {effects.E03_unlistedRoom07Link && (
          <a
            href="#/documents/plan-c"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/documents/plan-c');
            }}
            className="flex items-center justify-between bg-[#f6f7f9] px-6 py-5 text-[#7f2929] hover:bg-[#eceff4]"
          >
            <div>
              <span className="font-mono text-xs">EAST · 照合検出</span>
              <h2 className="mt-1 font-display text-lg font-semibold">
                未登録区画（東翼・書庫裏）の再検査へ
              </h2>
            </div>
            <ArrowRight className="h-4 w-4" />
          </a>
        )}
      </div>
    </div>
  );
};

export const MedicalIndexPage: React.FC<NavProps> = ({ onNavigate }) => (
  <div className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16 space-y-8">
    <div>
      <p className="font-mono text-xs tracking-widest text-[#9a7b3e]">ARCHIVE · MEDICAL</p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-[#142238] md:text-4xl">
        医療・観察資料索引
      </h1>
    </div>
    <div className="divide-y divide-[#d5d9e2] border-y border-[#b4bcc9] bg-white">
      {[
        { id: 'A-0005', title: '医師の研究報告（1903年8月14日）', route: '/documents/medical-report' },
        { id: 'A-0005-E', title: 'エドワードの追記・後悔の記録', route: '/documents/edward-report' },
        { id: 'HPP-1899', title: '幸福認識研究計画（研究記録ハブ）', route: '/research' },
      ].map((doc) => (
        <a
          key={doc.id}
          href={`#${doc.route}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(doc.route);
          }}
          className="flex items-center justify-between px-6 py-5 hover:bg-[#f6f7f9]"
        >
          <div>
            <span className="font-mono text-xs text-[#687385]">{doc.id}</span>
            <h2 className="mt-1 font-display text-lg font-semibold text-[#142238]">{doc.title}</h2>
          </div>
          <ArrowRight className="h-4 w-4 text-[#233859]" />
        </a>
      ))}
    </div>
  </div>
);

export const InventoryPage: React.FC<NavProps & { onSolveStage1: () => void }> = ({
  onNavigate,
  state,
  onSolveStage1,
}) => {
  const [input, setInput] = useState(state.stages.s1 ? 'A-0007' : '');
  const [feedback, setFeedback] = useState<string | null>(null);
  const stage1Meta = PUZZLE_LIST[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkStage1(input)) {
      setFeedback(
        '照合一致：欠番資料「A-0007（未登録の鍵）」の旧台帳記録が展開されました。'
      );
      onSolveStage1();
    } else {
      setFeedback('該当する欠番資料は確認できません。更新情報と資料目録の番号列を確認してください。');
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16 space-y-8">
      <div>
        <p className="font-mono text-xs tracking-widest text-[#9a7b3e]">ARCHIVE · INVENTORY</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-[#142238] md:text-4xl">
          所蔵台帳・欠番照合
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#4b5565]">
          旧台帳の整理中に確認された欠番資料・非公開資料を照会するための管理画面です。
        </p>
      </div>

      <form onSubmit={handleSubmit} className="border border-[#b4bcc9] bg-white p-6 space-y-4">
        <p className="font-mono text-xs text-[#9a7b3e]">第1段階：存在しない資料</p>
        <label htmlFor="stage1-input" className="block text-sm font-medium text-[#142238]">
          通常の目録とは異なる扱いを受けている欠番資料番号を入力してください
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            id="stage1-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="例：A-0000"
            className="flex-1 rounded-sm border border-[#b4bcc9] bg-[#f6f7f9] px-3 py-2 font-mono text-sm text-[#142238]"
          />
          <button
            type="submit"
            className="rounded-sm bg-[#142238] px-5 py-2 text-sm font-medium text-white hover:bg-[#233859] whitespace-nowrap"
          >
            台帳照会
          </button>
        </div>
        {feedback && (
          <p className={`text-xs leading-relaxed ${state.stages.s1 ? 'text-[#142238]' : 'text-[#7f2929]'}`}>
            {feedback}
          </p>
        )}
        <InlineHintPanel puzzle={stage1Meta} />
      </form>

      {state.stages.s1 && (
        <section className="animate-reveal border border-[#142238] bg-white p-6 space-y-4">
          <p className="font-mono text-xs text-[#9a7b3e]">UNLISTED RECORD · A-0007</p>
          <h2 className="font-display text-xl font-semibold text-[#142238]">
            未登録の鍵（旧台帳 照合詳細）
          </h2>
          <p className="text-sm leading-[1.9] text-[#263245]">
            1904年以降の整理台帳に「保管区画：第七保管室」として1度だけ記載された真鍮製の鍵。所在は公式図面には載っておらず、同時に保管されていた資料群は A-0003（クララの日記）・A-0004（マルタの書簡）・A-0005（医師の研究報告）と番号が連続しています。
          </p>
          <div className="flex flex-wrap gap-5 pt-2 text-sm">
            <a
              href="#/documents/clara"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/documents/clara');
              }}
              className="text-[#233859] underline underline-offset-4"
            >
              次は A-0003（クララの日記）を調査する
            </a>
            <a
              href="#/archive/architecture"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/archive/architecture');
              }}
              className="text-[#233859] underline underline-offset-4"
            >
              建築資料索引へ
            </a>
          </div>
        </section>
      )}
    </div>
  );
};
