import React, { useState } from 'react';
import { ArrowRight, Lock, Search } from 'lucide-react';
import {
  ARCHIVE_CATALOG,
  ARCHIVE_IMAGES,
  NEWS_ITEMS,
  OFFICIAL_TIMELINE,
} from '../data/archiveData';
import {
  ArchiveProgress,
  ArchiveRoute,
  isRoom07LookupValid,
} from '../lib/archiveLogic';
import { LightboxImage } from './ArchiveShell';

interface PageNavProps {
  onNavigate: (route: ArchiveRoute | string) => void;
}

export const HomePage: React.FC<PageNavProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* Institutional Hero Section */}
      <section className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:px-8 md:pt-14 md:pb-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs tracking-widest text-[#57534e]">
                ALBERT ESTATE ARCHIVE · EST. 2018
              </p>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.2] tracking-tight text-[#1c1917] md:text-5xl">
                アルベール邸
                <br />
                資料保存室
              </h1>
              <p className="mt-2 font-[var(--font-latin)] text-xl italic text-[#57534e]">
                Albert Estate Archive
              </p>
              <div className="mt-6 h-px w-16 bg-[#bdb3a3]" />
              <p className="mt-6 text-[15px] leading-[1.85] text-[#292524] max-w-prose">
                アルベール邸資料保存室は、19世紀末に建築されたアルベール邸に関する歴史資料の収集・保存・研究を目的とする非営利団体です。建築記録、所有者に関する文書、当時の生活用品、個人の書簡などを収集し、デジタルアーカイブを通じた資料公開を行っています。
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#/archive"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/archive');
                }}
                className="inline-flex items-center gap-2 rounded-sm bg-[#1c1917] px-5 py-3 text-sm font-medium text-[#fbf9f5] transition-colors hover:bg-[#332e2a]"
              >
                <span>収蔵資料を閲覧する</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#/history"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/history');
                }}
                className="text-sm text-[#1c1917] underline underline-offset-4 hover:text-[#6b4f35]"
              >
                邸宅の歴史を見る
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <LightboxImage
              src={ARCHIVE_IMAGES.mansion}
              alt="アルベール邸 外観（1890年代撮影・銀塩写真）"
              caption="図1 — アルベール邸 正面外観（1892年竣工直後に撮影された原板よりデジタル複製）"
              aspectClass="aspect-[16/10] lg:h-full"
              imageClassName="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Operational Utility Strip */}
      <section className="border-y border-[#d8d1c5] bg-[#ece7de]">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-4 text-xs text-[#57534e] sm:flex-row sm:items-center sm:justify-between md:px-8">
          <p className="tabular-nums">
            建築様式：ネオゴシック（1889–1892） · 公開資料：6点 · 非公開保管：1点
          </p>
          <p>邸宅は現在一般公開されていません。閲覧は本デジタル目録のみとなります。</p>
        </div>
      </section>

      {/* Three Primary Sections */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          <article className="flex flex-col border-t border-[#bdb3a3] pt-5">
            <span className="font-mono text-xs text-[#78716c]">01</span>
            <h2 className="mt-2 font-display text-xl font-semibold text-[#1c1917]">
              アルベール邸について
            </h2>
            <p className="mt-3 flex-1 text-sm leading-[1.85] text-[#57534e]">
              19世紀末に建築された邸宅の歴史とネオゴシック様式の建築的特徴、ならびにヴァレリー家に関する公式年表を紹介します。
            </p>
            <a
              href="#/history"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/history');
              }}
              className="mt-5 inline-flex items-center gap-1.5 text-sm text-[#1f3448] hover:underline"
            >
              <span>歴史資料を読む</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </article>

          <article className="flex flex-col border-t border-[#bdb3a3] pt-5">
            <span className="font-mono text-xs text-[#78716c]">02</span>
            <h2 className="mt-2 font-display text-xl font-semibold text-[#1c1917]">
              収蔵資料
            </h2>
            <p className="mt-3 flex-1 text-sm leading-[1.85] text-[#57534e]">
              現在公開されている建築記録、個人の日記、使用人の書簡、研究協力者の報告書、建築図面を閲覧できます。
            </p>
            <a
              href="#/archive"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/archive');
              }}
              className="mt-5 inline-flex items-center gap-1.5 text-sm text-[#1f3448] hover:underline"
            >
              <span>資料一覧へ</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </article>

          <article className="flex flex-col border-t border-[#bdb3a3] pt-5">
            <span className="font-mono text-xs text-[#78716c]">03</span>
            <h2 className="mt-2 font-display text-xl font-semibold text-[#1c1917]">
              保存方針・研究活動
            </h2>
            <p className="mt-3 flex-1 text-sm leading-[1.85] text-[#57534e]">
              原本性を重視する当団体の分類・公開方針と、資料間の記載矛盾に対する注釈基準について案内します。
            </p>
            <a
              href="#/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/about');
              }}
              className="mt-5 inline-flex items-center gap-1.5 text-sm text-[#1f3448] hover:underline"
            >
              <span>団体概要へ</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </article>
        </div>
      </section>

      {/* Latest News */}
      <section className="mx-auto max-w-6xl border-t border-[#d8d1c5] px-5 py-14 md:px-8">
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#1c1917]">お知らせ</h2>
            <p className="mt-1 text-xs text-[#78716c]">Recent Archive Updates</p>
          </div>
          <a
            href="#/news"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/news');
            }}
            className="text-sm text-[#1f3448] hover:underline whitespace-nowrap"
          >
            一覧を見る
          </a>
        </div>

        <ul className="mt-6 divide-y divide-[#d8d1c5] border-y border-[#d8d1c5]">
          {NEWS_ITEMS.slice(0, 3).map((item) => (
            <li key={item.code}>
              <a
                href="#/news"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/news');
                }}
                className="flex flex-col gap-1.5 py-4 transition-colors hover:bg-[#ece7de]/60 sm:flex-row sm:items-baseline sm:gap-8 sm:px-2"
              >
                <time className="font-mono text-xs tabular-nums text-[#78716c] shrink-0 sm:w-36">
                  {item.date}
                </time>
                <span className="text-sm text-[#1c1917]">{item.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export const AboutPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16">
      <p className="font-mono text-xs tracking-widest text-[#78716c]">ABOUT THE ARCHIVE</p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-[#1c1917] md:text-4xl">
        団体概要
      </h1>
      <div className="mt-6 h-px w-full bg-[#d8d1c5]" />

      <div className="mt-8 space-y-6 text-base leading-[1.9] text-[#292524] max-w-prose">
        <p className="archival-dropcap">
          アルベール邸資料保存室は、2018年に設立された資料保存・研究団体です。19世紀末に建築されたアルベール邸に関する資料を中心に、建築史、生活史、所有者の記録などを収集しています。
        </p>
        <p>
          当団体は、資料の原本性と保存状態を重視し、可能な限り原資料に忠実な形で情報を公開することを基本方針としています。怪奇的・超常的な解釈は排し、あくまで現存する文書と建築記録に基づく調査を行います。
        </p>
      </div>

      <section className="mt-14 grid grid-cols-1 gap-10 border-t border-[#d8d1c5] pt-10 md:grid-cols-2">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#1c1917]">活動方針</h2>
          <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[#292524]">
            <li>1. 原資料の保存と保全</li>
            <li>2. 資料の適切な分類と管理</li>
            <li>3. 歴史的情報の正確な記録</li>
            <li>4. 研究成果の公開</li>
          </ol>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-[#1c1917]">資料保存方針</h2>
          <div className="mt-4 space-y-3 text-sm leading-[1.85] text-[#292524]">
            <p>
              保存資料の原本性を尊重し、原則として記録の修正・削除は行わない。
            </p>
            <p>
              資料に不明点や矛盾がある場合には、原資料の記載を優先し、別途注釈を付すものとする。
            </p>
          </div>
        </div>
      </section>

      <section className="mt-14 border-t border-[#d8d1c5] pt-10">
        <h2 className="font-display text-xl font-semibold text-[#1c1917]">団体基本情報</h2>
        <dl className="mt-4 divide-y divide-[#d8d1c5] text-sm">
          {[
            ['正式名称', 'アルベール邸資料保存室（Albert Estate Archive / 略称：AEA）'],
            ['設立年', '2018年'],
            ['所在地', 'ヨーロッパ圏（非公開保管庫併設）'],
            ['活動内容', '歴史資料収集、19世紀末建築・生活文化研究、デジタルアーカイブ公開'],
          ].map(([term, def]) => (
            <div key={term} className="flex flex-col gap-1 py-3.5 sm:flex-row sm:gap-8">
              <dt className="text-xs text-[#78716c] sm:w-36 shrink-0">{term}</dt>
              <dd className="text-[#1c1917]">{def}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
};

export const HistoryPage: React.FC<PageNavProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
      <p className="font-mono text-xs tracking-widest text-[#78716c]">HISTORY OF ALBERT ESTATE</p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-[#1c1917] md:text-4xl">
        アルベール邸の歴史
      </h1>
      <div className="mt-6 h-px w-full bg-[#d8d1c5]" />

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-6 text-base leading-[1.9] text-[#292524] lg:col-span-7">
          <p className="archival-dropcap">
            アルベール邸は、19世紀末にアルベール・ヴァレリーによって建築された邸宅です。1889年に建築が開始され、1892年に完成したとされています。
          </p>
          <p>
            建築には当時のネオゴシック様式の影響が見られ、石造りの外壁、尖頭アーチ、装飾的な窓枠などが特徴です。完成後はヴァレリー家の住居として使用されました。邸宅には居住区、応接室、書庫、使用人区画、地下保管区画が存在します。
          </p>

          <blockquote className="my-8 border-y border-[#d8d1c5] py-6 text-center font-display text-lg italic leading-relaxed text-[#292524]">
            「人間は事実によって幸福になるのではない。事実をどのように受け止めるかによって幸福になる。」
            <footer className="mt-2 font-body text-xs not-italic text-[#78716c]">
              — アルベール・ヴァレリー（所有者経歴書 抜粋）
            </footer>
          </blockquote>

          <p className="text-sm text-[#57534e]">
            現在は一般公開されておらず、建物の保存状況についても詳細は公開されていません。
          </p>
        </div>

        <div className="lg:col-span-5">
          <LightboxImage
            src={ARCHIVE_IMAGES.albert}
            alt="アルベール・ヴァレリー 肖像（1890年代）"
            caption="所有者：アルベール・ヴァレリー（1868年3月14日生・公式記録）"
            aspectClass="aspect-[3/4]"
          />
        </div>
      </div>

      {/* Official Timeline */}
      <section className="mt-16 border-t border-[#d8d1c5] pt-10">
        <h2 className="font-display text-2xl font-semibold text-[#1c1917]">公式年表</h2>
        <p className="mt-2 text-xs leading-relaxed text-[#78716c]">
          本年表は現在確認されている公式資料に基づいて作成されています。一部の記録については、原資料との照合を継続しています。
        </p>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#bdb3a3] text-xs text-[#78716c]">
                <th className="py-2.5 pr-6 font-normal w-36">年月</th>
                <th className="py-2.5 pr-6 font-normal">出来事</th>
                <th className="py-2.5 font-normal">注記</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#d8d1c5]">
              {OFFICIAL_TIMELINE.map((row) => (
                <tr key={row.year + row.event}>
                  <td className="py-3.5 pr-6 font-mono text-xs tabular-nums text-[#57534e] whitespace-nowrap">
                    {row.year}
                  </td>
                  <td className="py-3.5 pr-6 text-[#1c1917]">{row.event}</td>
                  <td className="py-3.5 text-xs text-[#78716c]">{row.note ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex flex-wrap gap-6 text-sm">
          <a
            href="#/documents/clara"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/documents/clara');
            }}
            className="text-[#1f3448] underline underline-offset-4"
          >
            資料 A-0003（クララの日記）を照合する
          </a>
          <a
            href="#/documents/owner"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/documents/owner');
            }}
            className="text-[#1f3448] underline underline-offset-4"
          >
            資料 A-0002（所有者経歴書）を見る
          </a>
        </div>
      </section>
    </div>
  );
};

interface ArchiveCatalogPageProps extends PageNavProps {
  progress: ArchiveProgress;
}

export const ArchiveCatalogPage: React.FC<ArchiveCatalogPageProps> = ({
  onNavigate,
  progress,
}) => {
  const [a0007Open, setA0007Open] = useState(false);
  const [lookupInput, setLookupInput] = useState('');
  const [lookupError, setLookupError] = useState<string | null>(null);

  const handleA0007Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRoom07LookupValid(lookupInput)) {
      setLookupError(null);
      setA0007Open(false);
      onNavigate('/archive/room07');
      return;
    }
    setLookupError(
      '照会先が見つかりません。更新情報に記載された保管区画のパス（例：/archive/...）を確認してください。'
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
      <p className="font-mono text-xs tracking-widest text-[#78716c]">DIGITAL ARCHIVE</p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-[#1c1917] md:text-4xl">
        収蔵資料一覧
      </h1>
      <p className="mt-4 max-w-prose text-sm leading-[1.85] text-[#57534e]">
        アルベール邸資料保存室が所蔵する資料のうち、現在公開可能なものを掲載しています。資料番号、名称、年代、公開状態をご確認ください。
      </p>

      <div className="mt-8 overflow-x-auto border-y border-[#bdb3a3]">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#bdb3a3] bg-[#ece7de]/70 text-xs text-[#57534e]">
              <th className="py-3 pl-4 pr-4 font-normal">資料番号</th>
              <th className="py-3 pr-4 font-normal">資料名</th>
              <th className="py-3 pr-4 font-normal">年代</th>
              <th className="py-3 pr-4 font-normal">所蔵場所</th>
              <th className="py-3 pr-4 font-normal">公開状態</th>
              <th className="py-3 pr-4 font-normal text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#d8d1c5]">
            {ARCHIVE_CATALOG.map((entry) => {
              const isUnlockedRoom07 =
                entry.id === 'A-0007' && progress.solvedPuzzles.room07Found;
              return (
                <tr
                  key={entry.id}
                  className="transition-colors hover:bg-[#ece7de]/50"
                >
                  <td className="py-4 pl-4 pr-4 font-mono text-xs tabular-nums text-[#57534e] whitespace-nowrap">
                    {entry.id}
                  </td>
                  <td className="py-4 pr-4 font-medium text-[#1c1917]">{entry.title}</td>
                  <td className="py-4 pr-4 font-mono text-xs tabular-nums text-[#57534e] whitespace-nowrap">
                    {entry.period}
                  </td>
                  <td className="py-4 pr-4 text-xs text-[#57534e] whitespace-nowrap">
                    {entry.location}
                  </td>
                  <td className="py-4 pr-4 text-xs whitespace-nowrap">
                    <span
                      className={
                        entry.status === '公開' || isUnlockedRoom07
                          ? 'text-[#1f3448]'
                          : 'text-[#7f2f23]'
                      }
                    >
                      {isUnlockedRoom07 ? '照会済み（管理用）' : entry.status}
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
                        className="inline-flex items-center gap-1 text-xs text-[#1f3448] underline underline-offset-4 hover:text-[#1c1917]"
                      >
                        <span>閲覧する</span>
                        <ArrowRight className="h-3 w-3" />
                      </a>
                    ) : isUnlockedRoom07 ? (
                      <a
                        href="#/archive/room07"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('/archive/room07');
                        }}
                        className="inline-flex items-center gap-1 text-xs text-[#1f3448] underline underline-offset-4"
                      >
                        <span>管理記録を開く</span>
                        <ArrowRight className="h-3 w-3" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setA0007Open(true);
                          setLookupError(null);
                        }}
                        className="inline-flex items-center gap-1 text-xs text-[#7f2f23] underline underline-offset-4 hover:text-[#1c1917]"
                      >
                        <Lock className="h-3 w-3" />
                        <span>詳細を確認</span>
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* A-0007 Detail Panel */}
      <section className="mt-10 border border-[#d8d1c5] bg-[#fbf9f5] p-6 md:p-8">
        <p className="font-mono text-xs text-[#7f2f23]">A-0007 · 非公開収蔵記録</p>
        <h2 className="mt-2 font-display text-xl font-semibold text-[#1c1917]">
          未登録の鍵
        </h2>
        <dl className="mt-4 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4 border-t border-[#d8d1c5] pt-4">
          <div>
            <dt className="text-xs text-[#78716c]">年代</dt>
            <dd className="mt-1 font-mono text-xs">不明</dd>
          </div>
          <div>
            <dt className="text-xs text-[#78716c]">保存状態</dt>
            <dd className="mt-1 text-xs">良好</dd>
          </div>
          <div>
            <dt className="text-xs text-[#78716c]">所蔵場所</dt>
            <dd className="mt-1 text-xs">第七保管室</dd>
          </div>
          <div>
            <dt className="text-xs text-[#78716c]">公開区分</dt>
            <dd className="mt-1 text-xs text-[#7f2f23]">通常目録外</dd>
          </div>
        </dl>
        <p className="mt-4 text-xs leading-relaxed text-[#57534e]">
          備考：本資料についての詳細な記録は確認されていません。更新情報に保管区画の整理記録が残っている場合があります。
        </p>
      </section>

      {/* A-0007 Access Gate Modal */}
      {a0007Open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="a0007-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setA0007Open(false);
          }}
        >
          <div className="w-full max-w-md border border-[#bdb3a3] bg-[#fbf9f5] p-6 shadow-xl">
            <p className="font-mono text-xs text-[#7f2f23]">RESTRICTED RECORD · A-0007</p>
            <h2
              id="a0007-modal-title"
              className="mt-2 font-display text-xl font-semibold text-[#1c1917]"
            >
              通常目録からの閲覧制限
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#57534e]">
              資料 A-0007（未登録の鍵）は通常の公開目録から除外されています。保管記録へ進むには、更新情報から確認できる管理用パスを入力してください。
            </p>
            <form onSubmit={handleA0007Submit} className="mt-5 space-y-3">
              <label htmlFor="a0007-path" className="block text-xs text-[#57534e]">
                管理用照会パス
              </label>
              <input
                id="a0007-path"
                type="text"
                value={lookupInput}
                onChange={(e) => setLookupInput(e.target.value)}
                placeholder="/archive/..."
                className="w-full rounded-sm border border-[#bdb3a3] bg-white px-3 py-2.5 font-mono text-sm text-[#1c1917]"
              />
              {lookupError && (
                <p className="text-xs leading-relaxed text-[#7f2f23]">{lookupError}</p>
              )}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setA0007Open(false)}
                  className="px-3 py-2 text-xs text-[#57534e] hover:text-[#1c1917]"
                >
                  閉じる
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[#1c1917] px-4 py-2 text-xs font-medium text-[#fbf9f5] hover:bg-[#332e2a]"
                >
                  <Search className="h-3.5 w-3.5" />
                  <span>照会する</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export const NewsPage: React.FC<PageNavProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16">
      <p className="font-mono text-xs tracking-widest text-[#78716c]">NEWS &amp; UPDATES</p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-[#1c1917] md:text-4xl">
        更新情報
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-[#57534e]">
        収蔵資料の整理・分類変更・デジタル化に関する記録です。
      </p>

      <div className="mt-10 divide-y divide-[#d8d1c5] border-y border-[#bdb3a3]">
        {NEWS_ITEMS.map((item) => (
          <article key={item.code} className="py-7 space-y-2.5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#78716c]">
              <time className="tabular-nums">{item.date}</time>
              <span aria-hidden="true">·</span>
              <span>{item.reference}</span>
            </div>
            <h2 className="font-display text-xl font-semibold text-[#1c1917]">
              {item.title}
            </h2>
            <p className="text-sm leading-[1.85] text-[#292524]">{item.body}</p>
            {item.hintNote && (
              <p className="pt-1 font-mono text-xs text-[#6b4f35]">
                {item.hintNote}
                <span className="mx-2 text-[#bdb3a3]">/</span>
                <a
                  href="#/archive/room07"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/archive/room07');
                  }}
                  className="underline underline-offset-4 hover:text-[#1c1917]"
                >
                  照会先を確認
                </a>
              </p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};

export const NotFoundPage: React.FC<PageNavProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-2xl px-5 py-20 text-center md:py-28">
      <p className="font-mono text-xs tracking-widest text-[#78716c]">404 · RECORD NOT FOUND</p>
      <h1 className="mt-4 font-display text-2xl font-semibold text-[#1c1917] md:text-3xl">
        お探しの資料は見つかりませんでした。
      </h1>
      <div className="mx-auto mt-8 max-w-md space-y-4 text-sm leading-[1.9] text-[#57534e]">
        <p>資料の所在を確認できない場合、当団体では原則として新たな記録を作成しません。</p>
        <p className="text-[#1c1917] font-medium">
          ただし、存在しないことと、存在しなかったことは同じではありません。
        </p>
      </div>
      <div className="mt-10 flex justify-center gap-6 text-sm">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="rounded-sm bg-[#1c1917] px-5 py-2.5 text-xs font-medium text-[#fbf9f5]"
        >
          トップページへ戻る
        </a>
        <a
          href="#/archive"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/archive');
          }}
          className="py-2.5 text-xs text-[#1f3448] underline underline-offset-4"
        >
          収蔵資料一覧を見る
        </a>
      </div>
    </div>
  );
};
