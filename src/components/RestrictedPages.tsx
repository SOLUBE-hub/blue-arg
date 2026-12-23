import React, { useState } from 'react';
import { ArrowRight, KeyRound, Lock } from 'lucide-react';
import {
  ARCHIVE_IMAGES,
  FINAL_CHOICES,
  HELENE_COMPARISON,
  HELENE_INTERPRETATIONS,
  RESEARCH_SUBJECTS,
} from '../data/archiveData';
import {
  ArchiveProgress,
  ArchiveRoute,
  checkResearchPassword,
} from '../lib/archiveLogic';
import { LightboxImage } from './ArchiveShell';

export const HiddenRoom07LookupPage: React.FC<{
  onNavigate: (route: ArchiveRoute) => void;
}> = ({ onNavigate }) => (
  <article className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16">
    <p className="font-mono text-xs tracking-widest text-[#7f2f23]">
      INTERNAL RECORD · /archive/room07
    </p>
    <h1 className="mt-3 font-display text-3xl font-semibold text-[#1c1917] md:text-4xl">
      第七保管室 — 未登録資料照会
    </h1>
    <p className="mt-2 font-mono text-xs text-[#78716c]">
      資料番号：A-0007 · 区分：通常目録外
    </p>
    <div className="mt-6 h-px w-full bg-[#bdb3a3]" />

    <div className="mt-8 space-y-6 text-sm leading-[1.9] text-[#292524]">
      <p>
        本ページは通常のナビゲーションに表示されない保管整理記録です。第七保管室には、公式建築図面（A-0006）に記載されない区画から回収された鍵（資料番号 A-0007）および関連研究の認証メモが収められています。
      </p>

      <div className="border border-[#bdb3a3] bg-[#fbf9f5] p-6 space-y-4">
        <div className="flex items-center gap-2 text-[#1c1917]">
          <KeyRound className="h-4 w-4 text-[#6b4f35]" />
          <h2 className="font-display text-lg font-semibold">添付された整理メモ</h2>
        </div>
        <p className="text-sm leading-[1.85] text-[#292524]">
          「研究計画 HPP-1899 の非公開記録は、英語名称の中心概念を大文字で入力することで照会できる。なお、クララの日記（A-0003）、マルタの書簡（A-0004）、見取り図（A-0006）を併せて読まれたし。」
        </p>
        <p className="font-mono text-xs text-[#57534e]">
          計画名：Happiness Perception Project（幸福認識研究計画）
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-4">
        <a
          href="#/research"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/research');
          }}
          className="inline-flex items-center gap-2 rounded-sm bg-[#1c1917] px-5 py-3 text-sm font-medium text-[#fbf9f5] hover:bg-[#332e2a]"
        >
          <span>研究記録の認証画面へ進む</span>
          <ArrowRight className="h-4 w-4" />
        </a>
        <a
          href="#/documents/plan"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/documents/plan');
          }}
          className="text-sm text-[#1f3448] underline underline-offset-4"
        >
          資料 A-0006（見取り図）を確認する
        </a>
      </div>
    </div>
  </article>
);

interface ResearchGatePageProps {
  unlocked: boolean;
  onUnlock: () => void;
  onNavigate: (route: ArchiveRoute) => void;
}

export const ResearchGatePage: React.FC<ResearchGatePageProps> = ({
  unlocked,
  onUnlock,
  onNavigate,
}) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [hintLevel, setHintLevel] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setError('認証語を入力してください。');
      return;
    }
    if (checkResearchPassword(password)) {
      setError(null);
      onUnlock();
    } else {
      setError('認証に失敗しました。入力された文字列は研究記録の鍵と一致しません。');
    }
  };

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-lg px-5 py-20 md:py-28">
        <div className="border border-[#bdb3a3] bg-[#fbf9f5] p-8 md:p-10">
          <div className="flex items-center gap-2 font-mono text-xs text-[#78716c]">
            <Lock className="h-3.5 w-3.5" />
            <span>RESTRICTED ARCHIVE · HPP-1899</span>
          </div>
          <h1 className="mt-4 font-display text-2xl font-semibold text-[#1c1917]">
            研究資料閲覧
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#57534e]">
            本資料は研究関係者向けの非公開資料です。閲覧には認証が必要です。
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="research-password"
                className="block font-mono text-xs tracking-wider text-[#57534e]"
              >
                PASSWORD
              </label>
              <input
                id="research-password"
                type="password"
                autoComplete="off"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="認証語を入力"
                className="mt-2 w-full rounded-sm border border-[#bdb3a3] bg-white px-3.5 py-2.5 font-mono text-sm tracking-wider text-[#1c1917]"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs leading-relaxed text-[#7f2f23]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-sm bg-[#1c1917] px-4 py-3 text-sm font-medium text-[#fbf9f5] transition-colors hover:bg-[#332e2a]"
            >
              認証
            </button>
          </form>

          <div className="mt-6 border-t border-[#d8d1c5] pt-4 space-y-2">
            <button
              type="button"
              onClick={() => setHintLevel((prev) => Math.min(2, prev + 1))}
              className="text-xs text-[#57534e] underline underline-offset-4"
            >
              {hintLevel === 0
                ? 'ヒントを表示'
                : hintLevel === 1
                  ? 'さらにヒントを表示'
                  : 'ヒント表示中'}
            </button>
            {hintLevel >= 1 && (
              <p className="text-xs leading-relaxed text-[#78716c]">
                ヒント1：研究報告書（A-0005）に記載された計画「幸福認識研究計画」の英語名称を確認してください。
              </p>
            )}
            {hintLevel >= 2 && (
              <p className="font-mono text-xs text-[#6b4f35]">
                ヒント2：「幸福」を意味する9文字の英単語（H________）。
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16">
      <p className="font-mono text-xs tracking-widest text-[#1f3448]">
        認証済み · HPP-1899
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-[#1c1917] md:text-4xl">
        幸福認識研究計画
      </h1>
      <p className="mt-1 font-[var(--font-latin)] text-lg italic text-[#57534e]">
        Happiness Perception Project
      </p>
      <div className="mt-6 h-px w-full bg-[#bdb3a3]" />

      <dl className="mt-8 grid grid-cols-1 gap-4 border-b border-[#d8d1c5] pb-6 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-xs text-[#78716c]">研究番号</dt>
          <dd className="mt-1 font-mono tabular-nums">HPP-1899</dd>
        </div>
        <div>
          <dt className="text-xs text-[#78716c]">研究責任者</dt>
          <dd className="mt-1">アルベール・ヴァレリー</dd>
        </div>
        <div>
          <dt className="text-xs text-[#78716c]">研究協力者</dt>
          <dd className="mt-1">エドワード・グレイ</dd>
        </div>
      </dl>

      <section className="mt-8 space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#1c1917]">研究概要</h2>
        <p className="text-sm leading-[1.9] text-[#292524]">
          本研究では、人間が経験した事実と、本人が認識している事実の間に生じる差異を観察する。研究対象者の生活環境、対人関係、記憶に関する記録を収集し、幸福感との関連を調査する。
        </p>
        <p className="text-xs leading-relaxed text-[#57534e]">
          ※本記録において超常的・科学的な記憶改変技術は確認されていない。心理的な誘導、情報の隠蔽、生活環境の管理、記録の操作が複合的に用いられていたことが示唆される。
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-xl font-semibold text-[#1c1917]">被験者一覧</h2>
        <div className="mt-4 overflow-x-auto border-y border-[#bdb3a3]">
          <table className="w-full min-w-[420px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#bdb3a3] bg-[#ece7de]/70 text-xs text-[#57534e]">
                <th className="py-2.5 pl-4 pr-4 font-normal">番号</th>
                <th className="py-2.5 pr-4 font-normal">状態</th>
                <th className="py-2.5 pr-4 font-normal">備考</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#d8d1c5]">
              {RESEARCH_SUBJECTS.map((s) => (
                <tr key={s.code}>
                  <td className="py-3 pl-4 pr-4 font-mono text-xs tabular-nums">{s.code}</td>
                  <td className="py-3 pr-4">{s.status}</td>
                  <td className="py-3 pr-4 text-[#57534e]">{s.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="border border-[#d8d1c5] bg-[#fbf9f5] p-6 space-y-3">
          <h3 className="font-display text-base font-semibold text-[#1c1917]">
            研究責任者のメモ
          </h3>
          <p className="text-sm leading-[1.9] text-[#292524]">
            幸福とは、必ずしも事実のすべてを知ることで得られるものではない。知らないことによって守られる幸福も存在する。私はその可能性を否定しない。
          </p>
        </div>

        <div className="border border-[#d8d1c5] bg-[#ece7de]/60 p-6 space-y-3">
          <h3 className="font-display text-base font-semibold text-[#1c1917]">
            医師の追記
          </h3>
          <p className="text-sm leading-[1.9] text-[#292524]">
            しかし、知らないことを本人が望んでいるかどうかは、誰が判断するのだろうか。
          </p>
        </div>
      </section>

      <div className="mt-12 border-t border-[#bdb3a3] pt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-sm text-[#57534e]">
          対象者 E-04 に関する最終保管資料が「第七の扉」に残されています。
        </p>
        <a
          href="#/room-07"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/room-07');
          }}
          className="inline-flex items-center gap-2 rounded-sm bg-[#181715] px-5 py-3 text-sm font-medium text-[#e8e3da] hover:bg-[#2a2723] whitespace-nowrap"
        >
          <span>第七の扉を開く</span>
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
};

interface SeventhDoorPageProps {
  progress: ArchiveProgress;
  onSelectInterpretation: (interpretationId: string) => void;
  onNavigate: (route: ArchiveRoute) => void;
}

export const SeventhDoorPage: React.FC<SeventhDoorPageProps> = ({
  progress,
  onSelectInterpretation,
  onNavigate,
}) => {
  const hasSelected = Boolean(progress.heleneInterpretation);

  return (
    <article className="mx-auto max-w-4xl px-5 py-14 md:px-8 md:py-20">
      <p className="font-mono text-xs tracking-widest text-[#a69f93]">
        THE SEVENTH ROOM · E-04
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-[#e8e3da] md:text-5xl">
        第七の扉
      </h1>
      <p className="mt-4 max-w-prose text-sm leading-[1.9] text-[#a69f93]">
        ここに保存されていた資料は、他の研究資料とは異なる形式で保管されていました。資料の作成者、作成日時、保存経緯については、現在も確認されていません。
      </p>
      <div className="mt-8 h-px w-full bg-[#3a352f]" />

      {/* Helene Portrait & Final Letter */}
      <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <LightboxImage
            src={ARCHIVE_IMAGES.helene}
            alt="エレーヌ・ヴァレリー 肖像（1902年）"
            caption="エレーヌ・ヴァレリー（研究番号：E-04）"
            aspectClass="aspect-[3/4]"
            captionClassName="text-[#a69f93]"
            borderClassName="border-[#3a352f] bg-[#22201d] hover:border-[#6e6457]"
          />
        </div>

        <section className="md:col-span-8 space-y-6 border border-[#3a352f] bg-[#22201d] p-7 md:p-9">
          <h2 className="font-display text-xl font-semibold text-[#e8e3da]">
            エレーヌの手紙
          </h2>
          <div className="space-y-4 text-[15px] leading-[2] text-[#e8e3da]/95">
            <p>アルベールへ。</p>
            <p>あなたの言うことは理解しました。</p>
            <p>
              私が知らなかったこと。<br />
              私が忘れていたこと。<br />
              私が信じていたこと。
            </p>
            <p>
              それらがすべて、あなたによって用意されたものだったとしても。
            </p>
            <p>
              私は、以前の生活に戻りたい。<br />
              どうか、もう何も教えないでください。
            </p>
            <p>
              私は幸福だったのです。<br />
              それだけでは、いけないのでしょうか。
            </p>
          </div>

          <div className="border-t border-[#3a352f] pt-5">
            <p className="text-xs text-[#a69f93]">手書きの追記</p>
            <p className="mt-2 font-display text-lg italic text-[#d6c9b4]">
              {HELENE_COMPARISON.postscript}
            </p>
          </div>
        </section>
      </div>

      {/* Edward's Note */}
      <section className="mt-10 border border-[#3a352f] bg-[#1e1c19] p-7 space-y-3">
        <h2 className="font-display text-lg font-semibold text-[#e8e3da]">
          エドワードの記録
        </h2>
        <p className="text-sm leading-[1.95] text-[#d6d0c6]">
          私は彼の研究を批判していた。しかし、私自身も研究に参加していた。彼女の幸福を守ることが正しいのか。彼女にすべてを知らせることが正しいのか。私は最後まで答えを出せなかった。
        </p>
      </section>

      {/* Puzzle 6: Comparative Open Reflection */}
      <section className="mt-12 border-t border-[#3a352f] pt-10 space-y-6">
        <div>
          <p className="font-mono text-xs text-[#a69f93]">比較照合 · 最後の手紙</p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-[#e8e3da]">
            この手紙は、本人の意思で書かれたものなのか
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#a69f93]">
            過去の断片記録と表現を比較してください。本問いに唯一の正解はありません。
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="border border-[#3a352f] bg-[#22201d] p-5 space-y-3">
            <p className="font-mono text-xs text-[#a69f93]">
              {HELENE_COMPARISON.earlierExcerpt.source}
            </p>
            <p className="text-sm leading-[1.9] text-[#e8e3da]">
              {HELENE_COMPARISON.earlierExcerpt.text}
            </p>
            <p className="text-xs leading-relaxed text-[#a69f93]">
              文体所見：{HELENE_COMPARISON.earlierExcerpt.styleNote}
            </p>
          </div>

          <div className="border border-[#3a352f] bg-[#22201d] p-5 space-y-3">
            <p className="font-mono text-xs text-[#a69f93]">
              {HELENE_COMPARISON.finalExcerpt.source}
            </p>
            <p className="text-sm leading-[1.9] text-[#e8e3da]">
              {HELENE_COMPARISON.finalExcerpt.text}
            </p>
            <p className="text-xs leading-relaxed text-[#a69f93]">
              文体所見：{HELENE_COMPARISON.finalExcerpt.styleNote}
            </p>
          </div>
        </div>

        <fieldset className="space-y-3 pt-2">
          <legend className="text-sm font-medium text-[#e8e3da]">
            現時点でのあなたの見解を選択してください
          </legend>
          <div className="space-y-3">
            {HELENE_INTERPRETATIONS.map((opt) => {
              const active = progress.heleneInterpretation === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSelectInterpretation(opt.id)}
                  className={`block w-full border p-4 text-left transition-colors ${
                    active
                      ? 'border-[#d6c9b4] bg-[#2c2823] text-[#e8e3da]'
                      : 'border-[#3a352f] bg-[#1e1c19] text-[#d6d0c6] hover:border-[#6e6457]'
                  }`}
                >
                  <div className="font-medium text-sm">{opt.label}</div>
                  <div className="mt-1 text-xs text-[#a69f93]">{opt.note}</div>
                </button>
              );
            })}
          </div>
        </fieldset>

        {hasSelected && (
          <div className="pt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-t border-[#3a352f]">
            <p className="text-xs text-[#a69f93]">
              見解を記録しました。すべての保管区画の閲覧が完了しています。
            </p>
            <a
              href="#/visitor"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/visitor');
              }}
              className="inline-flex items-center gap-2 rounded-sm bg-[#e8e3da] px-5 py-3 text-sm font-medium text-[#181715] hover:bg-white whitespace-nowrap"
            >
              <span>閲覧者記録へ進む</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        )}
      </section>
    </article>
  );
};

interface VisitorEndingPageProps {
  progress: ArchiveProgress;
  onChooseFinal: (choiceId: string) => void;
  onResetProgress: () => void;
  onNavigate: (route: ArchiveRoute) => void;
}

export const VisitorEndingPage: React.FC<VisitorEndingPageProps> = ({
  progress,
  onChooseFinal,
  onResetProgress,
  onNavigate,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <article className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
      <p className="font-mono text-xs tracking-widest text-[#a69f93]">VIEWER RECORD</p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-[#e8e3da] md:text-4xl">
        閲覧者記録
      </h1>

      <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-[#3a352f] py-5 text-sm sm:grid-cols-4">
        <div>
          <dt className="text-xs text-[#a69f93]">閲覧番号</dt>
          <dd className="mt-1 font-mono tabular-nums text-[#e8e3da]">R-001</dd>
        </div>
        <div>
          <dt className="text-xs text-[#a69f93]">閲覧資料</dt>
          <dd className="mt-1 text-[#e8e3da]">全7区分</dd>
        </div>
        <div>
          <dt className="text-xs text-[#a69f93]">閲覧状況</dt>
          <dd className="mt-1 text-[#e8e3da]">完了</dd>
        </div>
        <div>
          <dt className="text-xs text-[#a69f93]">記録状態</dt>
          <dd className="mt-1 text-[#d6c9b4]">
            {progress.finalChoice ? '保存済み' : '回答待ち'}
          </dd>
        </div>
      </dl>

      <div className="mt-10 space-y-4 text-base leading-[2] text-[#d6d0c6]">
        <p>あなたは、すべての資料を読みました。</p>
        <p>
          彼女が何を望んでいたのか。<br />
          誰が彼女の人生に介入したのか。<br />
          なぜ彼女の記録が残されていたのか。
        </p>
        <p>あなたは、その答えを探しました。</p>
        <p className="text-[#e8e3da]">
          しかし、あなたが知ったことは、彼女が知らないままでいたかったかもしれないことです。
        </p>
      </div>

      {/* Final Question */}
      <section className="mt-12 border border-[#3a352f] bg-[#22201d] p-7 space-y-5">
        <h2 className="font-display text-xl font-semibold text-[#e8e3da]">
          あなたは、なぜ扉を開けたのですか。
        </h2>
        <div className="space-y-3">
          {FINAL_CHOICES.map((choice) => {
            const active = progress.finalChoice === choice.id;
            return (
              <button
                key={choice.id}
                type="button"
                onClick={() => onChooseFinal(choice.id)}
                className={`block w-full border px-5 py-3.5 text-left text-sm transition-colors ${
                  active
                    ? 'border-[#e8e3da] bg-[#302b25] text-[#e8e3da]'
                    : 'border-[#3a352f] bg-[#181715] text-[#d6d0c6] hover:border-[#6e6457]'
                }`}
              >
                {choice.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Common Ending */}
      {progress.finalChoice && (
        <section className="mt-14 space-y-8 border-t border-[#3a352f] pt-12">
          <div className="space-y-4 text-base leading-[2] text-[#d6d0c6]">
            <p>ありがとうございます。</p>
            <p>あなたの回答を記録しました。</p>
            <p>
              エレーヌは、真実を知ることを望みませんでした。<br />
              あなたは、真実を知ることを望みました。
            </p>
            <p>
              彼女の意思を尊重しなかったアルベール。<br />
              彼女の意思を疑ったエドワード。<br />
              そして、彼女の意思を知りながら、最後まで記録を読み進めたあなた。
            </p>
            <p className="pt-2 text-[#e8e3da]">
              さて。本当に、誰が彼女を苦しめたのでしょうか。
            </p>
          </div>

          <div className="border-y border-[#5a5248] py-8 text-center">
            <p className="font-display text-2xl tracking-wider text-[#e8e3da]">
              第七の扉は、内側から施錠されました。
            </p>
          </div>

          <div className="space-y-2 text-center text-sm text-[#a69f93]">
            <p>真実を知ることは正義なのか。</p>
            <p>知らないままでいることは罪なのか。</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-6 text-xs">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="text-[#d6c9b4] underline underline-offset-4 hover:text-white"
            >
              公開アーカイブのトップへ戻る
            </a>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="text-[#a69f93] underline underline-offset-4 hover:text-[#e8e3da]"
              >
                記録を初期化して最初から閲覧する
              </button>
            ) : (
              <span className="inline-flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                    onNavigate('/');
                  }}
                  className="rounded-sm bg-[#7f2f23] px-3 py-1.5 text-white"
                >
                  消去して最初へ
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="underline text-[#a69f93]"
                >
                  やめる
                </button>
              </span>
            )}
          </div>
        </section>
      )}
    </article>
  );
};
