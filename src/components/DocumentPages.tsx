import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  ALBERT_NOTE_CONTENT,
  ARCHIVE_IMAGES,
  CLARA_DIARY_ENTRIES,
  CLARA_SUPPLEMENT_RECORD,
  EDWARD_REPORT_CONTENT,
  HELENE_COMPARISON,
  MARTA_LETTERS_V3,
  MEDICAL_REPORT_V3,
  PUZZLE_LIST,
} from '../data/archiveData';
import {
  ArchiveRoute,
  ArchiveStateV3,
  checkStage2,
  checkStage3,
  getActiveEffects,
} from '../lib/archiveLogic';
import { DocMetaBlock, InlineHintPanel, LightboxImage } from './ArchiveShell';
import { ThreePlanViewer } from './FloorPlanComparison';

const BackLink: React.FC<{ onNavigate: (r: ArchiveRoute) => void; to?: ArchiveRoute; label?: string }> = ({
  onNavigate,
  to = '/archive',
  label = '収蔵資料一覧へ戻る',
}) => (
  <a
    href={`#${to}`}
    onClick={(e) => {
      e.preventDefault();
      onNavigate(to);
    }}
    className="inline-flex items-center gap-1.5 text-xs text-[#4b5565] hover:text-[#142238]"
  >
    <ArrowLeft className="h-3.5 w-3.5" />
    <span>{label}</span>
  </a>
);

export const ClaraDiaryPage: React.FC<{
  onNavigate: (r: ArchiveRoute) => void;
  state: ArchiveStateV3;
  onSolveStage2: () => void;
}> = ({ onNavigate, state, onSolveStage2 }) => {
  const [dateInput, setDateInput] = useState(state.stages.s2 ? '1898-02-04' : '');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [shiftActive, setShiftActive] = useState(false);
  const effects = getActiveEffects(state);

  // E01: Subtle non-blocking word shift on diary reading (respects reduced motion)
  useEffect(() => {
    if (!effects.E01_claraShift) return;
    const t = window.setTimeout(() => setShiftActive(true), 1200);
    return () => window.clearTimeout(t);
  }, [effects.E01_claraShift]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkStage2(dateInput)) {
      setFeedback(
        '照合一致：1898-02-04 は公式死亡記録（1897年10月）以降の記述です。ただし生存証明とは断定できません。別紙照合メモ（A-0003-B）が閲覧可能になりました。'
      );
      onSolveStage2();
    } else {
      setFeedback(
        '一致しません。公式死亡日（1897年10月）と矛盾する最初の日記日付を YYYY-MM-DD 形式で入力してください。'
      );
    }
  };

  return (
    <article className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
      <BackLink onNavigate={onNavigate} />
      <h1 className="mt-4 font-display text-3xl font-semibold text-[#142238] md:text-4xl">
        クララの日記
      </h1>
      <DocMetaBlock
        accession="A-0003"
        date="1894–1898（推定）"
        author="クララ・ヴァレリー（推定）"
        condition="経年劣化あり"
        visibility="公開"
        description="アルベール・ヴァレリーの最初の妻とされる人物の日記。公式記録では1897年10月病死とされている。"
      />

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-4">
          <LightboxImage
            src={ARCHIVE_IMAGES.clara}
            alt="クララ・ヴァレリー 肖像"
            caption="クララ・ヴァレリー（研究番号：C-01）"
            aspectClass="aspect-[3/4]"
          />
          <LightboxImage
            src={ARCHIVE_IMAGES.claraDiary}
            alt="保存処理中の革装日記"
            caption="参考図版：装丁状態の記録（翻刻本文は右欄）"
            aspectClass="aspect-[4/3]"
            imageClassName="object-cover sepia-[0.2] contrast-[0.95]"
          />
        </div>

        <div className="space-y-6 lg:col-span-8">
          {CLARA_DIARY_ENTRIES.map((entry) => (
            <section
              key={entry.id}
              className="border border-[#d5d9e2] bg-white p-6 space-y-3"
            >
              <div className="flex items-baseline justify-between border-b border-[#eceff4] pb-2">
                <time className="font-mono text-sm font-medium tabular-nums text-[#142238]">
                  {entry.dateLabel}
                </time>
                <span className="font-mono text-xs text-[#687385]">{entry.dateIso}</span>
              </div>
              <div className="space-y-2.5 text-sm leading-[1.95] text-[#263245]">
                {entry.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className={
                      entry.id === 'clara-2' && i === 1 && shiftActive
                        ? 'animate-faint-shift'
                        : ''
                    }
                  >
                    {p}
                  </p>
                ))}
                {/* E08: Additional sentence appears on revisit after clearing Stage 5 */}
                {effects.E08_claraRevisitLine && entry.revisitAddition && (
                  <p className="border-t border-[#eceff4] pt-2.5 font-medium text-[#7f2929]">
                    {entry.revisitAddition}
                  </p>
                )}
              </div>
            </section>
          ))}

          {/* Stage 2 Form */}
          <form
            onSubmit={handleSubmit}
            className="border border-[#b4bcc9] bg-white p-6 space-y-3"
          >
            <p className="font-mono text-xs text-[#9a7b3e]">第2段階：死者の日記</p>
            <label htmlFor="stage2-input" className="block text-sm font-medium text-[#142238]">
              公式年表の死亡時期（1897年10月）と矛盾する最初の記録日付を入力してください（YYYY-MM-DD）
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="stage2-input"
                type="text"
                value={dateInput}
                onChange={(e) => setDateInput(e.target.value)}
                placeholder="1898-00-00"
                className="flex-1 rounded-sm border border-[#b4bcc9] bg-[#f6f7f9] px-3 py-2 font-mono text-sm text-[#142238]"
              />
              <button
                type="submit"
                className="rounded-sm bg-[#142238] px-5 py-2 text-sm font-medium text-white hover:bg-[#233859] whitespace-nowrap"
              >
                矛盾を照合
              </button>
            </div>
            {feedback && (
              <p className={`text-xs leading-relaxed ${state.stages.s2 ? 'text-[#142238]' : 'text-[#7f2929]'}`}>
                {feedback}
              </p>
            )}
            <InlineHintPanel puzzle={PUZZLE_LIST[1]} />
          </form>

          {state.stages.s2 && (
            <section className="animate-reveal border border-[#142238] bg-white p-6 space-y-3">
              <p className="font-mono text-xs text-[#9a7b3e]">
                開放資料 · {CLARA_SUPPLEMENT_RECORD.code}
              </p>
              <h2 className="font-display text-lg font-semibold text-[#142238]">
                {CLARA_SUPPLEMENT_RECORD.title}
              </h2>
              {CLARA_SUPPLEMENT_RECORD.body.map((line, i) => (
                <p key={i} className="text-sm leading-[1.9] text-[#263245]">
                  {line}
                </p>
              ))}
              <a
                href="#/documents/marta"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/documents/marta');
                }}
                className="inline-block pt-2 text-sm text-[#233859] underline underline-offset-4"
              >
                次は A-0004（マルタの書簡）を確認する
              </a>
            </section>
          )}
        </div>
      </div>
    </article>
  );
};

export const MartaLettersPage: React.FC<{
  onNavigate: (r: ArchiveRoute) => void;
  state: ArchiveStateV3;
  onSolveStage3: () => void;
}> = ({ onNavigate, state, onSolveStage3 }) => {
  const [sortOrder, setSortOrder] = useState<'registry' | 'date'>('registry');
  const [cipherInput, setCipherInput] = useState(state.stages.s3 ? 'EAST' : '');
  const [feedback, setFeedback] = useState<string | null>(null);

  const displayedLetters =
    sortOrder === 'date'
      ? [...MARTA_LETTERS_V3].sort((a, b) => a.dateIso.localeCompare(b.dateIso))
      : [...MARTA_LETTERS_V3].sort((a, b) =>
          a.filingOrderLabel.localeCompare(b.filingOrderLabel)
        );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkStage3(cipherInput)) {
      setFeedback(
        '照合一致：日付順（1897→1898→1902→1904）に配列し、各管理番号の末尾の桁でFOLIOタグを抽出すると「EAST」が導かれます。次は建築図面（東側）を調査してください。'
      );
      onSolveStage3();
    } else if (cipherInput.trim().toUpperCase() === 'ATES') {
      setFeedback(
        '惜しいですが順序が誤っています。「原簿登録順」のまま並べています。医師の報告書（A-0005）追記欄を確認し、正しい順序へ並べ替えてください。'
      );
    } else {
      setFeedback(
        '一致しません。「資料保存規定」第4条の抽出規則と、「医師の研究報告」の配列注記を照合してください。'
      );
    }
  };

  return (
    <article className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
      <BackLink onNavigate={onNavigate} />
      <h1 className="mt-4 font-display text-3xl font-semibold text-[#142238] md:text-4xl">
        マルタの書簡
      </h1>
      <DocMetaBlock
        accession="A-0004"
        date="1897–1904"
        author="マルタ（元使用人）"
        condition="良好（一部封筒欠）"
        visibility="公開"
        description="アルベール邸に勤務していた使用人マルタによる4通の書簡。原簿の登録順と実際の日付順が入れ替わっている。"
      />

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-4">
          <LightboxImage
            src={ARCHIVE_IMAGES.martaLetter}
            alt="保存処理中の書簡群"
            caption="参考図版：紙質・折跡状態（翻刻本文と整理印は右欄）"
            aspectClass="aspect-[4/3]"
            imageClassName="object-cover sepia-[0.2] contrast-[0.95]"
          />

          <div className="border border-[#d5d9e2] bg-white p-4 space-y-2 text-xs leading-relaxed text-[#4b5565]">
            <p className="font-semibold text-[#142238]">関連資料への参照</p>
            <p>
              書簡の照合規則は
              <a
                href="#/preservation"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/preservation');
                }}
                className="mx-1 text-[#233859] underline underline-offset-4"
              >
                資料保存規定 第4条
              </a>
              および
              <a
                href="#/documents/medical-report"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/documents/medical-report');
                }}
                className="mx-1 text-[#233859] underline underline-offset-4"
              >
                医師の研究報告（A-0005）
              </a>
              に分散記録されています。
            </p>
          </div>

          {/* Sort toggle for real investigation */}
          <div className="inline-flex w-full rounded-sm bg-[#eceff4] p-1 text-xs">
            <button
              type="button"
              onClick={() => setSortOrder('registry')}
              className={`flex-1 rounded-sm py-2 font-medium ${
                sortOrder === 'registry' ? 'bg-white text-[#142238] shadow-xs' : 'text-[#4b5565]'
              }`}
            >
              原簿登録順
            </button>
            <button
              type="button"
              onClick={() => setSortOrder('date')}
              className={`flex-1 rounded-sm py-2 font-medium ${
                sortOrder === 'date' ? 'bg-white text-[#142238] shadow-xs' : 'text-[#4b5565]'
              }`}
            >
              日付順（時系列）
            </button>
          </div>

          {/* Stage 3 Form */}
          <form onSubmit={handleSubmit} className="border border-[#b4bcc9] bg-white p-5 space-y-3">
            <p className="font-mono text-xs text-[#9a7b3e]">第3段階：四通の書簡</p>
            <label htmlFor="stage3-input" className="block text-sm font-medium text-[#142238]">
              4通から抽出される4文字の英単語（調査方角）を入力してください
            </label>
            <input
              id="stage3-input"
              type="text"
              value={cipherInput}
              onChange={(e) => setCipherInput(e.target.value)}
              placeholder="英大文字4文字"
              className="w-full rounded-sm border border-[#b4bcc9] bg-[#f6f7f9] px-3 py-2 font-mono text-sm uppercase text-[#142238]"
            />
            <button
              type="submit"
              className="w-full rounded-sm bg-[#142238] px-4 py-2 text-sm font-medium text-white hover:bg-[#233859]"
            >
              複合暗号を照合
            </button>
            {feedback && (
              <p className={`text-xs leading-relaxed ${state.stages.s3 ? 'text-[#142238]' : 'text-[#7f2929]'}`}>
                {feedback}
              </p>
            )}
            <InlineHintPanel puzzle={PUZZLE_LIST[2]} />
          </form>

          {state.stages.s3 && (
            <a
              href="#/archive/architecture"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/archive/architecture');
              }}
              className="block text-center rounded-sm border border-[#142238] px-4 py-2.5 text-xs font-medium text-[#142238] hover:bg-[#eceff4]"
            >
              建築資料（東側区画）の調査へ進む
            </a>
          )}
        </div>

        <div className="space-y-5 lg:col-span-8">
          {displayedLetters.map((letter) => (
            <section
              key={letter.id}
              className="border border-[#d5d9e2] bg-white p-6 space-y-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#eceff4] pb-2.5">
                <div className="flex items-baseline gap-3">
                  <h2 className="font-display text-lg font-semibold text-[#142238]">
                    {letter.label}
                  </h2>
                  <span className="font-mono text-xs text-[#687385]">{letter.filingOrderLabel}</span>
                </div>
                <time className="font-mono text-xs tabular-nums text-[#4b5565]">
                  {letter.dateLabel}
                </time>
              </div>
              <div className="space-y-2.5 text-sm leading-[1.95] text-[#263245]">
                {letter.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#eceff4] pt-3 font-mono text-xs">
                <span className="text-[#4b5565]">管理番号：{letter.receiptCode}</span>
                <span className="text-[#9a7b3e]">FOLIO：{letter.folioTag}</span>
              </div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
};

export const MedicalReportPage: React.FC<{ onNavigate: (r: ArchiveRoute) => void }> = ({
  onNavigate,
}) => (
  <article className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16">
    <BackLink onNavigate={onNavigate} to="/archive/medical" label="医療・観察索引へ戻る" />
    <h1 className="mt-4 font-display text-3xl font-semibold text-[#142238] md:text-4xl">
      研究協力者報告書
    </h1>
    <DocMetaBlock
      accession={MEDICAL_REPORT_V3.accession}
      date={MEDICAL_REPORT_V3.date}
      author={MEDICAL_REPORT_V3.author}
      condition="良好"
      visibility="公開"
      description={`研究番号 ${MEDICAL_REPORT_V3.projectCode}（幸福認識研究計画）に関する医師の観察報告書。`}
    />

    <div className="mt-8 border border-[#d5d9e2] bg-white p-7 md:p-10 space-y-7 text-sm leading-[1.95] text-[#263245]">
      <section className="space-y-2">
        <h2 className="font-display text-lg font-semibold text-[#142238]">研究目的</h2>
        <p>{MEDICAL_REPORT_V3.purpose}</p>
      </section>
      <section className="space-y-2">
        <h2 className="font-display text-lg font-semibold text-[#142238]">観察記録</h2>
        {MEDICAL_REPORT_V3.observations.map((o, i) => (
          <p key={i}>{o}</p>
        ))}
      </section>
      <section className="space-y-2">
        <h2 className="font-display text-lg font-semibold text-[#142238]">所見・倫理的疑問</h2>
        <p className="font-medium text-[#142238]">{MEDICAL_REPORT_V3.ethicalQuestion}</p>
      </section>
      <section className="border-t border-[#eceff4] pt-5 space-y-2">
        <h2 className="font-display text-base font-semibold text-[#9a7b3e]">対象者 E-04 に関する追記</h2>
        <p>{MEDICAL_REPORT_V3.e04Note}</p>
      </section>
      <section className="border border-[#9a7b3e]/40 bg-[#f6f7f9] p-4 text-xs leading-relaxed text-[#142238]">
        {MEDICAL_REPORT_V3.cipherHintNote}
      </section>
      <div className="flex flex-wrap gap-6 pt-2 text-xs">
        <a
          href="#/documents/edward-report"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/documents/edward-report');
          }}
          className="text-[#233859] underline underline-offset-4"
        >
          エドワードの追記・後悔の記録を読む
        </a>
        <a
          href="#/research/subjects"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/research/subjects');
          }}
          className="text-[#233859] underline underline-offset-4"
        >
          対象者一覧（HPP-1899）を見る
        </a>
      </div>
    </div>
  </article>
);

export const PlanAPage: React.FC<{ onNavigate: (r: ArchiveRoute) => void }> = ({ onNavigate }) => (
  <article className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16 space-y-6">
    <BackLink onNavigate={onNavigate} to="/archive/architecture" label="建築資料索引へ戻る" />
    <h1 className="font-display text-3xl font-semibold text-[#142238] md:text-4xl">
      図面A：1892年 公式平面図
    </h1>
    <DocMetaBlock
      accession="A-0006-A"
      date="1892年"
      author="建築設計事務所"
      condition="良好"
      visibility="公開"
      description="竣工時に公式登録された6区画（01〜06）の平面図。北翼の両端は壁厚部として処理されている。"
    />
    <ThreePlanViewer initialMode="A" />
  </article>
);

export const PlanBPage: React.FC<{ onNavigate: (r: ArchiveRoute) => void }> = ({ onNavigate }) => (
  <article className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16 space-y-6">
    <BackLink onNavigate={onNavigate} to="/archive/architecture" label="建築資料索引へ戻る" />
    <h1 className="font-display text-3xl font-semibold text-[#142238] md:text-4xl">
      図面B：1901年 修繕記録付属図面
    </h1>
    <DocMetaBlock
      accession="A-0006-B"
      date="1901年"
      author="修繕記録係"
      condition="良好"
      visibility="公開"
      description="実測寸法に基づき作成された図面。候補W（3.4×3.0m）と候補E（4.2×3.8m）の2箇所に未記載の余白が確認される。"
    />
    <ThreePlanViewer initialMode="B" />
  </article>
);

export const PlanCPage: React.FC<{
  onNavigate: (r: ArchiveRoute) => void;
  state: ArchiveStateV3;
  onSolveStage4: () => void;
}> = ({ onNavigate, state, onSolveStage4 }) => (
  <article className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16 space-y-6">
    <BackLink onNavigate={onNavigate} to="/archive/architecture" label="建築資料索引へ戻る" />
    <h1 className="font-display text-3xl font-semibold text-[#142238] md:text-4xl">
      図面C：家具配置・保管設備配置図
    </h1>
    <DocMetaBlock
      accession="A-0006-C"
      date="1901–1903（推定）"
      author="管理記録不明"
      condition="良好"
      visibility="公開"
      description="候補Wが配管ダクト D-01 と判明する一方、書庫東側の候補Eに重厚な施錠扉と保管棚が記録されている。"
    />
    <ThreePlanViewer
      initialMode="C"
      solved={state.stages.s4}
      onSolved={onSolveStage4}
      showAnswerForm
    />
  </article>
);

export const AlberNotePage: React.FC<{ onNavigate: (r: ArchiveRoute) => void }> = ({ onNavigate }) => (
  <article className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16">
    <BackLink onNavigate={onNavigate} to="/archive/correspondence" label="書簡索引へ戻る" />
    <h1 className="mt-4 font-display text-3xl font-semibold text-[#142238] md:text-4xl">
      アルベールの研究メモ
    </h1>
    <DocMetaBlock
      accession={ALBERT_NOTE_CONTENT.accession}
      date={ALBERT_NOTE_CONTENT.date}
      author={ALBERT_NOTE_CONTENT.author}
      condition="一部欠損"
      visibility="公開"
      description="幸福認識研究計画（HPP-1899）における責任者の思想を記した断片。"
    />
    <div className="mt-8 border border-[#d5d9e2] bg-white p-8 space-y-6 text-sm leading-[1.95] text-[#263245]">
      <blockquote className="border-y border-[#d5d9e2] py-5 text-center font-display text-lg italic text-[#142238]">
        「{ALBERT_NOTE_CONTENT.quote}」
      </blockquote>
      <p className="font-medium text-[#142238]">メモ：「{ALBERT_NOTE_CONTENT.memo}」</p>
      {ALBERT_NOTE_CONTENT.body.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  </article>
);

export const EdwardReportPage: React.FC<{
  onNavigate: (r: ArchiveRoute) => void;
  state: ArchiveStateV3;
}> = ({ onNavigate, state }) => {
  const effects = getActiveEffects(state);
  return (
    <article className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16">
      <BackLink onNavigate={onNavigate} to="/archive/medical" label="医療・観察索引へ戻る" />
      <h1 className="mt-4 font-display text-3xl font-semibold text-[#142238] md:text-4xl">
        エドワードの追記・記録
      </h1>
      <DocMetaBlock
        accession={EDWARD_REPORT_CONTENT.accession}
        date={EDWARD_REPORT_CONTENT.date}
        author={EDWARD_REPORT_CONTENT.author}
        condition="良好"
        visibility="公開"
        description="研究協力者としての葛藤・保身・後悔を書き残した追加メモ。"
      />
      <div className="mt-8 border border-[#d5d9e2] bg-white p-8 space-y-6 text-sm leading-[1.95] text-[#263245]">
        <p className="font-medium text-[#142238]">追記：「{EDWARD_REPORT_CONTENT.addendum}」</p>
        {EDWARD_REPORT_CONTENT.regretParagraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}

        {/* E09: Warning addressed directly to the reader after Stage 6 */}
        {effects.E09_edwardWarning && (
          <div className="animate-reveal border border-[#7f2929]/50 bg-[#f6f7f9] p-5 text-[#7f2929]">
            <p className="font-mono text-xs mb-2">追記検出 · 閲覧者 R-001 宛</p>
            <p className="leading-[1.95]">{EDWARD_REPORT_CONTENT.e09Warning}</p>
          </div>
        )}
      </div>
    </article>
  );
};

export const HeleneLetterPage: React.FC<{ onNavigate: (r: ArchiveRoute) => void }> = ({
  onNavigate,
}) => (
  <article className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16">
    <BackLink onNavigate={onNavigate} to="/archive/correspondence" label="書簡索引へ戻る" />
    <h1 className="mt-4 font-display text-3xl font-semibold text-[#142238] md:text-4xl">
      エレーヌの断片記録・書簡
    </h1>
    <DocMetaBlock
      accession="E-04-L"
      date="1903–1904（推定）"
      author="エレーヌ・ヴァレリー（推定）"
      condition="一部判別困難"
      visibility="公開（比較抜粋）"
      description="研究対象者 E-04 の手元に残されていたメモ断片と、最終書簡の比較用記録。"
    />
    <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
      <div className="border border-[#d5d9e2] bg-white p-6 space-y-3">
        <p className="font-mono text-xs text-[#687385]">{HELENE_COMPARISON.earlierExcerpt.source}</p>
        <p className="text-sm leading-[1.9] text-[#263245]">
          {HELENE_COMPARISON.earlierExcerpt.text}
        </p>
        <p className="text-xs text-[#687385]">{HELENE_COMPARISON.earlierExcerpt.styleNote}</p>
      </div>
      <div className="border border-[#d5d9e2] bg-white p-6 space-y-3">
        <p className="font-mono text-xs text-[#9a7b3e]">照合注記</p>
        <p className="text-sm leading-[1.9] text-[#263245]">
          最終書簡の全文は「第七保管室（/room-07）」に保管されています。ただし、それが本人の自由意思で記されたのか、誘導や代筆を経たものなのかについては、現存資料だけでは断定できません。
        </p>
        <a
          href="#/research/restricted"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/research/restricted');
          }}
          className="inline-block text-xs text-[#233859] underline underline-offset-4"
        >
          研究制限区画（認証画面）へ進む
        </a>
      </div>
    </div>
  </article>
);
