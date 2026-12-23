import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import {
  ARCHIVE_IMAGES,
  CLARA_DIARY_ENTRIES,
  MARTA_LETTERS,
  MEDICAL_REPORT,
} from '../data/archiveData';
import {
  ArchiveRoute,
  checkClaraContradiction,
  checkMartaCipherAnswer,
} from '../lib/archiveLogic';
import { LightboxImage } from './ArchiveShell';
import { FloorPlanComparison } from './FloorPlanComparison';

interface DocHeaderProps {
  accession: string;
  title: string;
  subtitle?: string;
  onNavigate: (route: ArchiveRoute) => void;
}

const DocHeader: React.FC<DocHeaderProps> = ({
  accession,
  title,
  subtitle,
  onNavigate,
}) => (
  <header className="border-b border-[#bdb3a3] pb-6">
    <a
      href="#/archive"
      onClick={(e) => {
        e.preventDefault();
        onNavigate('/archive');
      }}
      className="inline-flex items-center gap-1.5 text-xs text-[#57534e] hover:text-[#1c1917]"
    >
      <ArrowLeft className="h-3.5 w-3.5" />
      <span>収蔵資料一覧へ戻る</span>
    </a>
    <p className="mt-5 font-mono text-xs tracking-widest text-[#78716c]">
      資料番号 {accession}
    </p>
    <h1 className="mt-2 font-display text-3xl font-semibold text-[#1c1917] md:text-4xl">
      {title}
    </h1>
    {subtitle && <p className="mt-2 text-sm text-[#57534e]">{subtitle}</p>}
  </header>
);

export const BuildingRecordPage: React.FC<{ onNavigate: (route: ArchiveRoute) => void }> = ({
  onNavigate,
}) => (
  <article className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16">
    <DocHeader
      accession="A-0001"
      title="邸宅建築記録"
      subtitle="1889年〜1892年 建築仕様および石材調達台帳"
      onNavigate={onNavigate}
    />
    <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
      <div className="space-y-5 text-sm leading-[1.9] text-[#292524] md:col-span-7">
        <p>
          1889年春に着工されたアルベール邸は、地元産石灰岩と鉄骨補強梁を組み合わせたネオゴシック様式の石造邸宅である。南面には尖頭アーチを配した窓枠を設け、北翼は通風と遮光を重視した厚壁構造を採用したとされる。
        </p>
        <p>
          竣工時の検収書には、主要6区画（応接室・食堂・書庫・主寝室・使用人区画・地下保管区画）の床面積が記載されている。ただし、北翼の石材搬入量は設計図面から算出される必要量を約14%上回っていた。
        </p>
        <p className="text-xs text-[#78716c]">
          注記：詳細な寸法比較は資料 A-0006（邸宅見取り図）を参照のこと。
        </p>
      </div>
      <div className="md:col-span-5">
        <LightboxImage
          src={ARCHIVE_IMAGES.mansion}
          alt="アルベール邸 竣工時記録写真"
          caption="A-0001 添付図版 — 南側外観"
          aspectClass="aspect-[4/3]"
        />
      </div>
    </div>
  </article>
);

export const OwnerRecordPage: React.FC<{ onNavigate: (route: ArchiveRoute) => void }> = ({
  onNavigate,
}) => (
  <article className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16">
    <DocHeader
      accession="A-0002"
      title="所有者経歴書"
      subtitle="アルベール・ヴァレリー ならびに関係者記録（1890年代）"
      onNavigate={onNavigate}
    />
    <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
      <div className="md:col-span-4">
        <LightboxImage
          src={ARCHIVE_IMAGES.albert}
          alt="アルベール・ヴァレリー 肖像写真"
          caption="アルベール・ヴァレリー（公式記録：1868年3月14日生）"
          aspectClass="aspect-[3/4]"
        />
      </div>
      <div className="space-y-6 text-sm leading-[1.9] text-[#292524] md:col-span-8">
        <dl className="divide-y divide-[#d8d1c5] border-y border-[#d8d1c5]">
          {[
            ['氏名', 'アルベール・ヴァレリー（Albert Valéry）'],
            ['公式生年月日', '1868年3月14日（※別資料では異なる記載が存在）'],
            ['職業', '資産家・私設研究計画責任者'],
            ['関係人物', 'クララ・ヴァレリー（1894年婚姻）／エレーヌ・ヴァレリー（1902年婚姻）／エドワード・グレイ（医師）／マルタ（使用人）'],
          ].map(([k, v]) => (
            <div key={k} className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-6">
              <dt className="text-xs text-[#78716c] sm:w-28 shrink-0">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <p>
          落ち着いた物腰と理性的な判断で知られ、私財を投じて個人の認識と幸福感に関する観察記録を継続していたとされる。一方で、家族や周囲の人生へ静かに介入することを正当化する記述も書簡の端に散見される。
        </p>
        <blockquote className="border-y border-[#d8d1c5] py-5 font-display text-base italic text-[#1c1917]">
          「人間は事実によって幸福になるのではない。事実をどのように受け止めるかによって幸福になる。」
        </blockquote>
      </div>
    </div>
  </article>
);

interface ClaraDiaryPageProps {
  onNavigate: (route: ArchiveRoute) => void;
  solved: boolean;
  onSolved: () => void;
}

export const ClaraDiaryPage: React.FC<ClaraDiaryPageProps> = ({
  onNavigate,
  solved,
  onSolved,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(
    solved ? '1898-02-04' : null
  );
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleEntrySelect = (entryId: string) => {
    setSelectedId(entryId);
    if (checkClaraContradiction(entryId)) {
      setFeedback(
        '矛盾を確認：公式記録ではクララは「1897年10月」に病死とされていますが、この日記には「1898年2月」の日付が記されています。ただし、これだけでは死亡記録が虚偽だったとは確定できません。記載年代、作成時期、記録者のいずれかに問題がある可能性があります。'
      );
      onSolved();
    } else {
      setFeedback(
        'この日付（1897年10月中旬）は公式記録（1897年10月病死）の範囲内です。後続の記録に矛盾がないか確認してください。'
      );
    }
  };

  return (
    <article className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
      <DocHeader
        accession="A-0003"
        title="クララ・ヴァレリーの日記"
        subtitle="1894–1898（推定） · 保存状態：経年劣化あり"
        onNavigate={onNavigate}
      />

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-4">
          <LightboxImage
            src={ARCHIVE_IMAGES.clara}
            alt="クララ・ヴァレリー 肖像（1894年）"
            caption="クララ・ヴァレリー（研究番号：C-01 / 1894年婚姻）"
            aspectClass="aspect-[3/4]"
          />
          <LightboxImage
            src={ARCHIVE_IMAGES.claraDiary}
            alt="保存処理中の革装日記（参考イメージ）"
            caption="参考図版：装丁状態の記録（本文は下の翻刻テキストを参照）"
            aspectClass="aspect-[4/3]"
            imageClassName="object-cover sepia-[0.25] contrast-[0.95]"
          />
          <div className="border border-[#d8d1c5] bg-[#ece7de]/60 p-4 text-xs leading-relaxed text-[#57534e]">
            <p className="font-semibold text-[#1c1917]">保存担当者の解説</p>
            <p className="mt-1.5">
              アルベール・ヴァレリーの最初の妻とされるクララの個人日記です。一部のページについては、記載年代の判別が困難となっています。
            </p>
            <p className="mt-2 font-mono text-[#7f2f23]">
              公式年表の記載：1897年10月 病死
            </p>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-8">
          <p className="text-xs text-[#78716c]">
            公式記録（1897年10月死去）と矛盾する記述をクリックして記録照合を行ってください。
          </p>

          <div className="space-y-4">
            {CLARA_DIARY_ENTRIES.map((entry) => {
              const isSelected = selectedId === entry.id;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => handleEntrySelect(entry.id)}
                  className={`block w-full border p-5 text-left transition-colors ${
                    isSelected && entry.isContradiction
                      ? 'border-[#7f2f23] bg-[#f4e9e6]'
                      : isSelected
                        ? 'border-[#6b4f35] bg-[#ece7de]'
                        : 'border-[#d8d1c5] bg-[#fbf9f5] hover:border-[#6b4f35]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#d8d1c5] pb-2">
                    <time className="font-mono text-sm font-medium tabular-nums text-[#1c1917]">
                      {entry.date}
                    </time>
                    <span className="text-xs text-[#78716c]">
                      {isSelected && entry.isContradiction ? '矛盾を照合済み' : '照合する'}
                    </span>
                  </div>
                  <div className="mt-3 space-y-2.5 text-sm leading-[1.9] text-[#292524]">
                    {entry.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {(feedback || solved) && (
            <div
              className={`border p-5 text-sm leading-[1.85] ${
                solved
                  ? 'border-[#1f3448]/40 bg-[#ece7de] text-[#1c1917]'
                  : 'border-[#d8d1c5] bg-[#fbf9f5] text-[#57534e]'
              }`}
            >
              {feedback ??
                '照合済み：公式死亡日（1897年10月）と1898年2月の日記記録に矛盾が認められます。'}
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

interface MartaLettersPageProps {
  onNavigate: (route: ArchiveRoute) => void;
  solved: boolean;
  onSolved: () => void;
}

export const MartaLettersPage: React.FC<MartaLettersPageProps> = ({
  onNavigate,
  solved,
  onSolved,
}) => {
  const [inspectMarks, setInspectMarks] = useState(solved);
  const [cipherInput, setCipherInput] = useState(solved ? '記憶は誰のもの' : '');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkMartaCipherAnswer(cipherInput)) {
      setFeedback(
        '照合完了：4通の書簡に付された微細な印から「記憶は誰のもの」という文が復元されました。'
      );
      setInspectMarks(true);
      onSolved();
    } else {
      setFeedback(
        '一致しませんでした。「微細な印を確認」を切り替えて、4通の書簡に記された全7文字を順番に読んでみてください。'
      );
    }
  };

  const renderMarkedParagraph = (
    text: string,
    marks: { charIndex: number; expectedChar: string }[]
  ) => {
    if (marks.length === 0) return text;
    const markSet = new Set(marks.map((m) => m.charIndex));
    return [...text].map((ch, idx) => {
      if (markSet.has(idx)) {
        return (
          <mark
            key={idx}
            className={
              inspectMarks
                ? 'cipher-mark-revealed rounded-[1px]'
                : 'cipher-mark-subtle bg-transparent'
            }
          >
            {ch}
          </mark>
        );
      }
      return <React.Fragment key={idx}>{ch}</React.Fragment>;
    });
  };

  return (
    <article className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
      <DocHeader
        accession="A-0004"
        title="マルタの書簡"
        subtitle="1897–1904 · 使用人による4通の書簡"
        onNavigate={onNavigate}
      />

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-4">
          <LightboxImage
            src={ARCHIVE_IMAGES.martaLetter}
            alt="保存処理中の19世紀末書簡（参考イメージ）"
            caption="参考図版：書簡の紙質・折跡状態（本文は右記の翻刻を参照）"
            aspectClass="aspect-[4/3]"
            imageClassName="object-cover sepia-[0.2] contrast-[0.95]"
          />
          <div className="border border-[#d8d1c5] bg-[#ece7de]/60 p-4 text-xs leading-relaxed text-[#57534e]">
            <p className="font-semibold text-[#1c1917]">保存担当者の解説</p>
            <p className="mt-1.5">
              アルベール邸で勤務していた使用人マルタによる手紙です。一部の記載について宛先が不明となっています。なお、原本の特定の文字には極細のインクによる傍点が確認されています。
            </p>
          </div>

          <button
            type="button"
            onClick={() => setInspectMarks((prev) => !prev)}
            className="flex w-full items-center justify-center gap-2 rounded-sm border border-[#6b4f35] bg-[#fbf9f5] px-4 py-2.5 text-xs font-medium text-[#4f3722] transition-colors hover:bg-[#ece7de]"
          >
            {inspectMarks ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            <span>{inspectMarks ? '傍点の強調を解除' : '原資料の微細な印を確認'}</span>
          </button>

          <form
            onSubmit={handleSubmit}
            className="space-y-3 border border-[#d8d1c5] bg-[#fbf9f5] p-4"
          >
            <label
              htmlFor="marta-cipher-input"
              className="block font-display text-sm font-semibold text-[#1c1917]"
            >
              浮かび上がる一文を入力
            </label>
            <input
              id="marta-cipher-input"
              type="text"
              value={cipherInput}
              onChange={(e) => setCipherInput(e.target.value)}
              placeholder="全7文字の文"
              className="w-full rounded-sm border border-[#bdb3a3] bg-white px-3 py-2 text-sm text-[#1c1917]"
            />
            <button
              type="submit"
              className="w-full rounded-sm bg-[#1c1917] px-4 py-2 text-xs font-medium text-[#fbf9f5] hover:bg-[#332e2a]"
            >
              照合する
            </button>
            <button
              type="button"
              onClick={() => setShowHint((prev) => !prev)}
              className="text-xs text-[#57534e] underline underline-offset-4"
            >
              {showHint ? 'ヒントを閉じる' : 'ヒントを表示'}
            </button>
            {showHint && (
              <p className="text-xs leading-relaxed text-[#78716c]">
                書簡1から2文字、書簡2から2文字、書簡3から2文字、書簡4から1文字を順に並べると、7文字の問いかけになります。
              </p>
            )}
            {(feedback || solved) && (
              <p
                className={`text-xs leading-relaxed ${
                  solved ? 'text-[#1f3448]' : 'text-[#7f2f23]'
                }`}
              >
                {feedback ?? '照合済み：「記憶は誰のもの」'}
              </p>
            )}
          </form>
        </div>

        <div className="space-y-6 lg:col-span-8">
          {MARTA_LETTERS.map((letter) => (
            <section
              key={letter.id}
              className="border border-[#d8d1c5] bg-[#fbf9f5] p-6"
            >
              <div className="flex items-baseline justify-between border-b border-[#d8d1c5] pb-2.5">
                <h2 className="font-display text-lg font-semibold text-[#1c1917]">
                  {letter.label}
                </h2>
                <time className="font-mono text-xs tabular-nums text-[#78716c]">
                  {letter.date}
                </time>
              </div>
              <div className="mt-4 space-y-3 text-sm leading-[1.95] text-[#292524]">
                {letter.paragraphs.map((p, pIdx) => {
                  const pMarks = letter.marks.filter((m) => m.paragraphIndex === pIdx);
                  return <p key={pIdx}>{renderMarkedParagraph(p, pMarks)}</p>;
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
};

export const MedicalReportPage: React.FC<{ onNavigate: (route: ArchiveRoute) => void }> = ({
  onNavigate,
}) => (
  <article className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16">
    <DocHeader
      accession={MEDICAL_REPORT.accession}
      title="研究協力者報告書"
      subtitle={`研究番号：${MEDICAL_REPORT.projectCode} · 作成日：${MEDICAL_REPORT.date}`}
      onNavigate={onNavigate}
    />

    <div className="mt-8 border border-[#bdb3a3] bg-[#fbf9f5] p-6 md:p-10 space-y-8">
      <dl className="grid grid-cols-1 gap-4 border-b border-[#d8d1c5] pb-6 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-xs text-[#78716c]">研究番号</dt>
          <dd className="mt-1 font-mono tabular-nums">{MEDICAL_REPORT.projectCode}</dd>
        </div>
        <div>
          <dt className="text-xs text-[#78716c]">作成者</dt>
          <dd className="mt-1">{MEDICAL_REPORT.author}（医師）</dd>
        </div>
        <div>
          <dt className="text-xs text-[#78716c]">作成日</dt>
          <dd className="mt-1 font-mono tabular-nums">{MEDICAL_REPORT.date}</dd>
        </div>
      </dl>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-semibold text-[#1c1917]">研究目的</h2>
        <p className="text-sm leading-[1.9] text-[#292524]">{MEDICAL_REPORT.purpose}</p>
        <p className="text-xs text-[#57534e]">観察対象：{MEDICAL_REPORT.targets}</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold text-[#1c1917]">研究経過</h2>
        {MEDICAL_REPORT.progress.map((line, idx) => (
          <p key={idx} className="text-sm leading-[1.9] text-[#292524]">
            {line}
          </p>
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold text-[#1c1917]">所見</h2>
        {MEDICAL_REPORT.findings.map((line, idx) => (
          <p key={idx} className="text-sm leading-[1.9] text-[#292524]">
            {line}
          </p>
        ))}
      </section>

      <section className="border-t border-[#d8d1c5] pt-6 space-y-2">
        <h2 className="font-display text-base font-semibold text-[#7f2f23]">追記</h2>
        {MEDICAL_REPORT.postscript.map((line, idx) => (
          <p key={idx} className="text-sm leading-[1.9] text-[#292524]">
            {line}
          </p>
        ))}
      </section>

      <div className="border-t border-[#d8d1c5] pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#57534e]">
        <span>研究計画の正式名称：幸福認識研究計画（Happiness Perception Project）</span>
        <a
          href="#/research"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/research');
          }}
          className="text-[#1f3448] underline underline-offset-4"
        >
          非公開研究記録の認証画面へ
        </a>
      </div>
    </div>
  </article>
);

interface FloorPlanPageProps {
  onNavigate: (route: ArchiveRoute) => void;
  solved: boolean;
  onSolved: () => void;
}

export const FloorPlanPage: React.FC<FloorPlanPageProps> = ({
  onNavigate,
  solved,
  onSolved,
}) => (
  <article className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
    <DocHeader
      accession="A-0006"
      title="アルベール邸建築図面"
      subtitle="1892年公式建築図面（図面A）および修繕時実測記録（図面B）"
      onNavigate={onNavigate}
    />
    <p className="mt-6 max-w-prose text-sm leading-[1.85] text-[#57534e]">
      1892年に作成された邸宅の建築図面です。現在確認されている図面には複数の改訂版が存在します。図面Aには主要6区画が記載されていますが、修繕時の寸法記録（図面B）と比較し、未記載の空間を確認してください。
    </p>
    <div className="mt-8">
      <FloorPlanComparison solved={solved} onSolved={onSolved} />
    </div>
  </article>
);
