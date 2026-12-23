import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ANOMALOUS_NEWS_ITEM,
  ARCHIVE_IMAGES,
  INITIAL_NEWS_ITEMS,
  OFFICIAL_TIMELINE,
  PEOPLE_PROFILES,
  PRESERVATION_CORE_QUOTE,
} from '../data/archiveData';
import { ArchiveRoute, ArchiveStateV3, getActiveEffects } from '../lib/archiveLogic';
import { LightboxImage } from './ArchiveShell';

interface NavProps {
  onNavigate: (route: ArchiveRoute | string) => void;
}

export const HomePage: React.FC<NavProps & { state: ArchiveStateV3 }> = ({
  onNavigate,
  state,
}) => {
  const effects = getActiveEffects(state);
  const newsPreview = effects.E05_newsAnomaly
    ? [ANOMALOUS_NEWS_ITEM, ...INITIAL_NEWS_ITEMS.slice(0, 2)]
    : INITIAL_NEWS_ITEMS;

  return (
    <div>
      {/* Institutional Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:px-8 md:pt-14 md:pb-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs tracking-widest text-[#687385]">
                ALBERT ESTATE ARCHIVE · EST. 2018
              </p>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.2] tracking-tight text-[#142238] md:text-5xl">
                アルベール邸
                <br />
                資料保存室
              </h1>
              <p className="mt-2 font-[var(--font-latin)] text-xl italic text-[#4b5565]">
                Albert Estate Archive
              </p>
              <div className="mt-6 h-[1.5px] w-14 bg-[#9a7b3e]" />
              <p className="mt-6 text-[15px] leading-[1.9] text-[#263245] max-w-prose">
                アルベール邸資料保存室は、19世紀末に建築されたアルベール邸に関する歴史資料の収集・保存・研究を行う非営利学術団体です。建築史・居住者の生活史・原資料の原本性に関する調査を進め、デジタルアーカイブを通じて公開しています。
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#/archive"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/archive');
                }}
                className="inline-flex items-center gap-2 rounded-sm bg-[#142238] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#233859]"
              >
                <span>収蔵資料を閲覧する</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#/about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/about');
                }}
                className="text-sm text-[#142238] underline underline-offset-4 hover:text-[#9a7b3e]"
              >
                団体概要・保存方針
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <LightboxImage
              src={ARCHIVE_IMAGES.mansion}
              alt="アルベール邸 外観（1892年竣工直後）"
              caption="図1 — アルベール邸 正面外観（1889年着工・1892年竣工）"
              aspectClass="aspect-[16/10] lg:h-full"
            />
          </div>
        </div>
      </section>

      {/* Operational Info Strip */}
      <section className="border-y border-[#d5d9e2] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-4 text-xs text-[#4b5565] sm:flex-row sm:items-center sm:justify-between md:px-8">
          <p className="tabular-nums">
            資料公開状況：公開目録 6点 · 非公開／確認中 1点 · 建築図面 3種
          </p>
          <p>邸宅本体は一般公開していません。すべての照会は本デジタル目録で受け付けています。</p>
        </div>
      </section>

      {/* Three Key Columns */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          <article className="flex flex-col border-t border-[#142238]/30 pt-5">
            <span className="font-mono text-xs text-[#9a7b3e]">01</span>
            <h2 className="mt-2 font-display text-xl font-semibold text-[#142238]">
              研究活動と沿革
            </h2>
            <p className="mt-3 flex-1 text-sm leading-[1.85] text-[#4b5565]">
              19世紀末ネオゴシック建築の構造研究、所有者および関係者の公的記録整理、原本照合の活動について紹介します。
            </p>
            <a
              href="#/history"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/history');
              }}
              className="mt-5 inline-flex items-center gap-1.5 text-sm text-[#233859] hover:underline"
            >
              <span>歴史・年表を見る</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </article>

          <article className="flex flex-col border-t border-[#142238]/30 pt-5">
            <span className="font-mono text-xs text-[#9a7b3e]">02</span>
            <h2 className="mt-2 font-display text-xl font-semibold text-[#142238]">
              収蔵資料目録
            </h2>
            <p className="mt-3 flex-1 text-sm leading-[1.85] text-[#4b5565]">
              写真資料、個人日記、書簡、医師の観察報告書、および建築図面（図面A〜C）と所蔵台帳を公開しています。
            </p>
            <a
              href="#/archive"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/archive');
              }}
              className="mt-5 inline-flex items-center gap-1.5 text-sm text-[#233859] hover:underline"
            >
              <span>資料一覧へ</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </article>

          <article className="flex flex-col border-t border-[#142238]/30 pt-5">
            <span className="font-mono text-xs text-[#9a7b3e]">03</span>
            <h2 className="mt-2 font-display text-xl font-semibold text-[#142238]">
              資料保存規定
            </h2>
            <p className="mt-3 flex-1 text-sm leading-[1.85] text-[#4b5565]">
              原本性の保持、複製・修復の基準、書簡の分類・参照規則、閲覧制限と記録の取り扱い方針を定めています。
            </p>
            <a
              href="#/preservation"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/preservation');
              }}
              className="mt-5 inline-flex items-center gap-1.5 text-sm text-[#233859] hover:underline"
            >
              <span>規定を読む</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </article>
        </div>
      </section>

      {/* Initial Announcements */}
      <section className="mx-auto max-w-6xl border-t border-[#d5d9e2] px-5 py-14 md:px-8">
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#142238]">お知らせ</h2>
            <p className="mt-1 text-xs text-[#687385]">Announcements &amp; Updates</p>
          </div>
          <a
            href="#/news"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/news');
            }}
            className="text-sm text-[#233859] hover:underline whitespace-nowrap"
          >
            更新履歴すべて
          </a>
        </div>
        <ul className="mt-6 divide-y divide-[#d5d9e2] border-y border-[#d5d9e2] bg-white">
          {newsPreview.map((item) => (
            <li key={item.id}>
              <a
                href="#/news"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/news');
                }}
                className="flex flex-col gap-1 px-4 py-4 transition-colors hover:bg-[#f6f7f9] sm:flex-row sm:items-baseline sm:gap-8"
              >
                <time
                  className={`font-mono text-xs tabular-nums shrink-0 sm:w-28 ${
                    item.id === 'n-e05' ? 'text-[#7f2929]' : 'text-[#687385]'
                  }`}
                >
                  {item.date}
                </time>
                <span
                  className={`text-sm ${
                    item.id === 'n-e05' ? 'text-[#7f2929] font-medium' : 'text-[#142238]'
                  }`}
                >
                  {item.title}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export const AboutPage: React.FC<NavProps> = ({ onNavigate }) => (
  <div className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16">
    <p className="font-mono text-xs tracking-widest text-[#9a7b3e]">ABOUT THE ARCHIVE</p>
    <h1 className="mt-3 font-display text-3xl font-semibold text-[#142238] md:text-4xl">
      団体概要
    </h1>
    <div className="mt-6 h-px w-full bg-[#d5d9e2]" />

    <div className="mt-8 space-y-6 text-base leading-[1.9] text-[#263245] max-w-prose">
      <p className="archival-dropcap">
        アルベール邸資料保存室（Albert Estate Archive / 略称：AEA）は、2018年に設立された架空の非営利資料保存・研究団体です。19世紀末に建築されたアルベール邸を中心に、建築史、生活文化、所有者および関係者の記録を収集・保存しています。
      </p>
    </div>

    <section className="mt-12 border border-[#b4bcc9] bg-white p-7 space-y-3">
      <h2 className="font-display text-xl font-semibold text-[#142238]">資料保存方針</h2>
      <p className="text-sm leading-[1.95] text-[#142238] font-medium">
        「{PRESERVATION_CORE_QUOTE}」
      </p>
      <p className="text-xs text-[#687385]">
        詳細な複製・修復基準、書簡の分類・参照規則については
        <a
          href="#/preservation"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/preservation');
          }}
          className="ml-1 text-[#233859] underline underline-offset-4"
        >
          資料保存規定
        </a>
        をご参照ください。
      </p>
    </section>

    <section className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
      <div className="border-t border-[#d5d9e2] pt-5">
        <h2 className="font-display text-lg font-semibold text-[#142238]">活動内容</h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#4b5565]">
          <li>・ 歴史資料の収集・保存・保全</li>
          <li>・ 19世紀末ネオゴシック建築史の研究</li>
          <li>・ 所有者および居住者の歴史調査</li>
          <li>・ 写真・書簡・日記のデジタルアーカイブ化</li>
          <li>・ 研究成果および照合注釈の公開</li>
        </ul>
      </div>
      <div className="border-t border-[#d5d9e2] pt-5">
        <h2 className="font-display text-lg font-semibold text-[#142238]">組織体制</h2>
        <dl className="mt-3 divide-y divide-[#eceff4] text-sm">
          {[
            ['設立年', '2018年'],
            ['運営形態', '非営利研究・資料保存団体'],
            ['保管施設', '第一〜第三保管室（公開管理対象）'],
            ['照合担当', '資料分類係・建築史調査班'],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 py-2.5">
              <dt className="text-[#687385]">{k}</dt>
              <dd className="text-[#142238]">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  </div>
);

export const HistoryPage: React.FC<NavProps> = ({ onNavigate }) => (
  <div className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
    <p className="font-mono text-xs tracking-widest text-[#9a7b3e]">HISTORY &amp; CHRONOLOGY</p>
    <h1 className="mt-3 font-display text-3xl font-semibold text-[#142238] md:text-4xl">
      邸宅の歴史・公式年表
    </h1>
    <div className="mt-6 h-px w-full bg-[#d5d9e2]" />

    <p className="mt-6 max-w-prose text-sm leading-[1.9] text-[#4b5565]">
      アルベール邸は1889年に着工され、1892年に完成したネオゴシック様式の石造邸宅です。本年表は公的記録に基づきますが、一部の資料については原資料との照合作業を継続しています。
    </p>

    <div className="mt-8 overflow-x-auto border-y border-[#b4bcc9] bg-white">
      <table className="w-full min-w-[520px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-[#b4bcc9] bg-[#eceff4] text-xs text-[#4b5565]">
            <th className="py-3 pl-4 pr-6 font-normal w-36">年月</th>
            <th className="py-3 pr-6 font-normal">出来事</th>
            <th className="py-3 pr-4 font-normal">照合状況</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#d5d9e2]">
          {OFFICIAL_TIMELINE.map((ev) => (
            <tr key={ev.year + ev.event}>
              <td className="py-3.5 pl-4 pr-6 font-mono text-xs tabular-nums text-[#4b5565] whitespace-nowrap">
                {ev.year}
              </td>
              <td className="py-3.5 pr-6 text-[#142238]">{ev.event}</td>
              <td className="py-3.5 pr-4 text-xs text-[#687385]">{ev.note ?? '確認済み'}</td>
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
        className="text-[#233859] underline underline-offset-4"
      >
        クララの日記（A-0003）と照合する
      </a>
      <a
        href="#/archive/architecture"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/archive/architecture');
        }}
        className="text-[#233859] underline underline-offset-4"
      >
        建築図面（図面A・B・C）を見る
      </a>
    </div>
  </div>
);

export const PeoplePage: React.FC<NavProps> = ({ onNavigate }) => (
  <div className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
    <p className="font-mono text-xs tracking-widest text-[#9a7b3e]">PEOPLE &amp; RECORDS</p>
    <h1 className="mt-3 font-display text-3xl font-semibold text-[#142238] md:text-4xl">
      人物紹介
    </h1>
    <p className="mt-4 max-w-prose text-sm leading-[1.85] text-[#4b5565]">
      アルベール邸に関係する5名の人物について、公式記録で確認されている事項と、後年の資料照合で示唆された所見を区別して掲載しています。
    </p>

    <div className="mt-10 divide-y divide-[#d5d9e2] border-y border-[#b4bcc9]">
      {PEOPLE_PROFILES.map((person) => (
        <section key={person.id} className="grid grid-cols-1 gap-8 py-10 md:grid-cols-12">
          <div className="md:col-span-3">
            {person.portrait ? (
              <LightboxImage
                src={person.portrait}
                alt={`${person.name} 肖像`}
                caption={person.latin}
                aspectClass="aspect-[3/4]"
              />
            ) : (
              <div className="flex aspect-[3/4] flex-col items-center justify-center border border-[#d5d9e2] bg-[#eceff4] p-6 text-center">
                <span className="font-display text-3xl font-semibold text-[#142238]/60">
                  {person.initials}
                </span>
                <span className="mt-3 font-mono text-xs text-[#687385]">{person.latin}</span>
                <span className="mt-1 text-xs text-[#687385]">肖像写真 未確認</span>
              </div>
            )}
          </div>

          <div className="space-y-5 md:col-span-9">
            <div>
              <p className="text-xs text-[#9a7b3e]">{person.role}</p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#142238]">
                {person.name}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <h3 className="font-mono text-xs tracking-wider text-[#687385] border-b border-[#d5d9e2] pb-1.5">
                  公式に確認されている情報
                </h3>
                <ul className="space-y-2 text-sm leading-relaxed text-[#263245]">
                  {person.officialFacts.map((f, i) => (
                    <li key={i}>・ {f}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="font-mono text-xs tracking-wider text-[#9a7b3e] border-b border-[#d5d9e2] pb-1.5">
                  後年の研究・照合で判明した事項
                </h3>
                <ul className="space-y-2 text-sm leading-relaxed text-[#4b5565]">
                  {person.laterFindings.map((f, i) => (
                    <li key={i}>・ {f}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap gap-5 pt-1 text-xs">
              {person.id === 'albert' && (
                <a
                  href="#/documents/alber-note"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/documents/alber-note');
                  }}
                  className="text-[#233859] underline underline-offset-4"
                >
                  アルベールの研究メモを読む
                </a>
              )}
              {person.id === 'clara' && (
                <a
                  href="#/documents/clara"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/documents/clara');
                  }}
                  className="text-[#233859] underline underline-offset-4"
                >
                  クララの日記（A-0003）を読む
                </a>
              )}
              {person.id === 'helene' && (
                <a
                  href="#/documents/helene-letter"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/documents/helene-letter');
                  }}
                  className="text-[#233859] underline underline-offset-4"
                >
                  エレーヌの断片・書簡を読む
                </a>
              )}
              {person.id === 'marta' && (
                <a
                  href="#/documents/marta"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/documents/marta');
                  }}
                  className="text-[#233859] underline underline-offset-4"
                >
                  マルタの書簡（A-0004）を読む
                </a>
              )}
              {person.id === 'edward' && (
                <a
                  href="#/documents/edward-report"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/documents/edward-report');
                  }}
                  className="text-[#233859] underline underline-offset-4"
                >
                  エドワードの追記・記録を読む
                </a>
              )}
            </div>
          </div>
        </section>
      ))}
    </div>
  </div>
);

export const PreservationPage: React.FC<NavProps> = ({ onNavigate }) => (
  <article className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16 space-y-10">
    <div>
      <p className="font-mono text-xs tracking-widest text-[#9a7b3e]">PRESERVATION POLICY</p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-[#142238] md:text-4xl">
        資料保存規定
      </h1>
      <div className="mt-6 h-px w-full bg-[#d5d9e2]" />
    </div>

    <section className="space-y-3">
      <h2 className="font-display text-xl font-semibold text-[#142238]">第1条 原本性の尊重</h2>
      <p className="text-sm leading-[1.9] text-[#263245]">{PRESERVATION_CORE_QUOTE}</p>
    </section>

    <section className="space-y-3 border-t border-[#d5d9e2] pt-8">
      <h2 className="font-display text-xl font-semibold text-[#142238]">第2条 複製および修復</h2>
      <p className="text-sm leading-[1.9] text-[#263245]">
        経年劣化が著しい日記・書簡類は、保存状態を損なわない範囲でデジタル翻刻を作成し、拡大可能な図版と併記して公開する。
      </p>
    </section>

    <section className="space-y-3 border-t border-[#d5d9e2] pt-8">
      <h2 className="font-display text-xl font-semibold text-[#142238]">第3条 閲覧制限と記録の削除</h2>
      <p className="text-sm leading-[1.9] text-[#263245]">
        所在が未確定の資料（欠番資料）および関係者の精神的保護・プライバシーに関わる資料については、原則として公開目録から除外し、制限閲覧区分にて管理する。ただし、過去の台帳から記録を物理的に削除した痕跡がある場合、その事実自体は消去しない。
      </p>
    </section>

    {/* KEY RULE FOR STAGE 3 COMPOSITE CIPHER */}
    <section className="border border-[#9a7b3e]/50 bg-white p-6 space-y-3">
      <h2 className="font-display text-lg font-semibold text-[#142238]">
        第4条 書簡類の参照記号と文字照合規則
      </h2>
      <p className="text-sm leading-[1.9] text-[#263245]">
        書簡原簿（A-0004等）の照合・真正性検証にあたっては、各書簡に付された管理番号（例：M-094）の<strong>末尾の桁</strong>を参照位置（先頭から何文字目か）として扱い、原簿上の英字分類タグ（FOLIOタグ）から該当文字を抽出する。
      </p>
      <p className="text-xs leading-relaxed text-[#4b5565]">
        ※ 配列の基準については、各関連報告書（A-0005 追記欄等）に記された時系列指示に従うこと。原簿の登録順が必ずしも実際の執筆順と一致しない場合がある。
      </p>
    </section>

    <section className="space-y-3 border-t border-[#d5d9e2] pt-8">
      <h2 className="font-display text-xl font-semibold text-[#142238]">第5条 幸福認識研究計画（HPP-1899）関連語彙</h2>
      <p className="text-sm leading-[1.9] text-[#263245]">
        制限資料の認証語には、研究計画の英語正式名称における中核概念（英単語1語）がそのまま設定されている場合がある。これは研究当時の分類習慣に基づく便宜的な識別子であり、実際のセキュリティ機構とは異なる。
      </p>
      <a
        href="#/documents/marta"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/documents/marta');
        }}
        className="inline-block text-sm text-[#233859] underline underline-offset-4"
      >
        書簡資料（A-0004）を照合する
      </a>
    </section>
  </article>
);

export const NewsPage: React.FC<NavProps & { state: ArchiveStateV3 }> = ({
  onNavigate,
  state,
}) => {
  const effects = getActiveEffects(state);
  const items = effects.E05_newsAnomaly
    ? [ANOMALOUS_NEWS_ITEM, ...INITIAL_NEWS_ITEMS]
    : INITIAL_NEWS_ITEMS;

  return (
    <div className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16">
      <p className="font-mono text-xs tracking-widest text-[#9a7b3e]">NEWS &amp; LOG</p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-[#142238] md:text-4xl">
        更新履歴
      </h1>
      <div className="mt-8 divide-y divide-[#d5d9e2] border-y border-[#b4bcc9] bg-white">
        {items.map((item) => (
          <article key={item.id} className="px-6 py-6 space-y-2">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <time
                className={
                  item.id === 'n-e05' ? 'text-[#7f2929] font-medium' : 'text-[#687385]'
                }
              >
                {item.date}
              </time>
              <span aria-hidden="true" className="text-[#b4bcc9]">·</span>
              <span className="text-[#687385]">{item.ref}</span>
            </div>
            <h2
              className={`font-display text-xl font-semibold ${
                item.id === 'n-e05' ? 'text-[#7f2929]' : 'text-[#142238]'
              }`}
            >
              {item.title}
            </h2>
            <p className="text-sm leading-[1.85] text-[#263245]">{item.body}</p>
          </article>
        ))}
      </div>
      <div className="mt-6">
        <a
          href="#/archive/inventory"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/archive/inventory');
          }}
          className="text-sm text-[#233859] underline underline-offset-4"
        >
          所蔵台帳・欠番照合ページを確認する
        </a>
      </div>
    </div>
  );
};

export const NotFoundPage: React.FC<NavProps & { state: ArchiveStateV3 }> = ({
  onNavigate,
  state,
}) => {
  const effects = getActiveEffects(state);
  return (
    <div className="mx-auto max-w-2xl px-5 py-20 text-center md:py-28">
      <p className="font-mono text-xs tracking-widest text-[#687385]">404 · NOT FOUND</p>
      <h1 className="mt-4 font-display text-2xl font-semibold text-[#142238] md:text-3xl">
        お探しの資料は見つかりませんでした。
      </h1>
      <div className="mx-auto mt-8 max-w-md space-y-4 text-sm leading-[1.9] text-[#4b5565]">
        <p>資料の所在を確認できない場合、当団体では原則として新たな記録を作成しません。</p>
        <p className="font-medium text-[#142238]">
          ただし、存在しないことと、存在しなかったことは同じではありません。
        </p>
      </div>

      {/* E04: Anomalous trace inside 404 once progression hits Stage 2 or hidden access */}
      {effects.E04_404Anomaly && (
        <div className="mx-auto mt-10 max-w-md border border-[#7f2929]/40 bg-white p-5 text-left text-xs leading-relaxed">
          <p className="font-mono text-[#7f2929]">照合検出：E04 / 削除済み参照</p>
          <p className="mt-2 text-[#263245]">
            このURLの背後に、通常目録へ記載されていない照会記録が1件確認されています。
          </p>
          <div className="mt-3 flex gap-4">
            <a
              href="#/archive/inventory"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/archive/inventory');
              }}
              className="text-[#233859] underline underline-offset-4"
            >
              所蔵台帳（欠番照合）へ
            </a>
            {effects.E06_accessLogR001 && (
              <a
                href="#/access-log"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/access-log');
                }}
                className="font-mono text-[#7f2929] underline underline-offset-4"
              >
                ACCESS LOG
              </a>
            )}
          </div>
        </div>
      )}

      <div className="mt-10 flex justify-center gap-6 text-xs">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="rounded-sm bg-[#142238] px-5 py-2.5 font-medium text-white"
        >
          トップへ戻る
        </a>
        <a
          href="#/archive"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/archive');
          }}
          className="py-2.5 text-[#233859] underline underline-offset-4"
        >
          収蔵資料一覧
        </a>
      </div>
    </div>
  );
};
