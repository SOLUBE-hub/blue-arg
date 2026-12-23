import React, { useEffect, useState } from 'react';
import { ArrowRight, Lock } from 'lucide-react';
import {
  ARCHIVE_IMAGES,
  FINAL_CHOICES_V3,
  PRESERVATION_CORE_QUOTE,
  PUZZLE_LIST,
  RESEARCH_SUBJECTS_V3,
} from '../data/archiveData';
import {
  ArchiveRoute,
  ArchiveStateV3,
  checkStage5,
  checkStage6,
  checkStage7,
  getActiveEffects,
} from '../lib/archiveLogic';
import { InlineHintPanel, LightboxImage } from './ArchiveShell';

export const ResearchHubPage: React.FC<{
  onNavigate: (r: ArchiveRoute) => void;
  state: ArchiveStateV3;
}> = ({ onNavigate, state }) => {
  const effects = getActiveEffects(state);
  return (
    <div className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16 space-y-8">
      <div>
        <p className="font-mono text-xs tracking-widest text-[#9a7b3e]">HPP-1899 · RESEARCH ARCHIVE</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-[#142238] md:text-4xl">
          幸福認識研究計画 資料群
        </h1>
        <p className="mt-4 text-sm leading-[1.9] text-[#4b5565]">
          1899年にアルベール・ヴァレリーによって開始された研究計画（Happiness Perception Project）に関する保存資料索引です。
        </p>
      </div>
      <div className="divide-y divide-[#d5d9e2] border-y border-[#b4bcc9] bg-white">
        {[
          { code: 'overview', title: '計画概要・使用された手法', route: '/research/overview' as ArchiveRoute },
          { code: 'subjects', title: '対象者一覧（第5段階照合）', route: '/research/subjects' as ArchiveRoute },
          { code: 'observations', title: '観察記録・反応比較', route: '/research/observations' as ArchiveRoute },
          { code: 'restricted', title: '制限資料認証・第七保管室照合（第6・第7段階）', route: '/research/restricted' as ArchiveRoute },
        ].map((item) => (
          <a
            key={item.code}
            href={`#${item.route}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(item.route);
            }}
            className="flex items-center justify-between px-6 py-5 hover:bg-[#f6f7f9]"
          >
            <div>
              <span className="font-mono text-xs text-[#687385]">{item.code}</span>
              <h2 className="mt-1 font-display text-lg font-semibold text-[#142238]">{item.title}</h2>
            </div>
            <ArrowRight className="h-4 w-4 text-[#233859]" />
          </a>
        ))}
        {effects.E06_accessLogR001 && (
          <a
            href="#/access-log"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/access-log');
            }}
            className="flex items-center justify-between bg-[#f6f7f9] px-6 py-5 text-[#7f2929] hover:bg-[#eceff4]"
          >
            <div>
              <span className="font-mono text-xs">HPP-1899 / ACCESS LOG</span>
              <h2 className="mt-1 font-display text-lg font-semibold">
                外部閲覧記録（R-001）
              </h2>
            </div>
            <ArrowRight className="h-4 w-4" />
          </a>
        )}
      </div>
    </div>
  );
};

export const ResearchOverviewPage: React.FC<{ onNavigate: (r: ArchiveRoute) => void }> = ({
  onNavigate,
}) => (
  <article className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16 space-y-8">
    <div>
      <p className="font-mono text-xs tracking-widest text-[#9a7b3e]">HPP-1899 · OVERVIEW</p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-[#142238] md:text-4xl">
        幸福認識研究計画 概要
      </h1>
      <p className="mt-1 font-[var(--font-latin)] text-lg italic text-[#4b5565]">
        Happiness Perception Project
      </p>
    </div>

    <div className="border border-[#d5d9e2] bg-white p-8 space-y-6 text-sm leading-[1.95] text-[#263245]">
      <p>
        表向きは、人間の幸福感と過去の経験・記憶・自己認識・生活環境との関係を観察する研究とされていた。実際には、対象者の環境や情報への接触を管理し、過去の出来事に対する認識を誘導するものであった。
      </p>
      <section>
        <h2 className="font-display text-lg font-semibold text-[#142238] mb-3">
          確認された手法（超常技術は不使用）
        </h2>
        <ul className="space-y-2 text-[#4b5565]">
          <li>・ 情報の選択的な開示と、過去の記録の隠蔽</li>
          <li>・ 周囲の人物による証言の統制</li>
          <li>・ 日常生活環境の管理</li>
          <li>・ 写真や手紙などの資料の移動・削除</li>
          <li>・ 対象者の反応と行動の継続的な観察</li>
        </ul>
      </section>
      <a
        href="#/research/subjects"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/research/subjects');
        }}
        className="inline-block text-[#233859] underline underline-offset-4"
      >
        対象者一覧（C-01〜E-04）へ進む
      </a>
    </div>
  </article>
);

export const ResearchSubjectsPage: React.FC<{
  onNavigate: (r: ArchiveRoute) => void;
  state: ArchiveStateV3;
  onSolveStage5: () => void;
}> = ({ onNavigate, state, onSolveStage5 }) => {
  const [input, setInput] = useState(state.stages.s5 ? 'E-04' : '');
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkStage5(input)) {
      setFeedback(
        '照合一致：最終段階に関わった対象者は「E-04（エレーヌ）」です。制限資料へのアクセスおよび再訪時記録（クララの日記の追記）が更新されました。'
      );
      onSolveStage5();
    } else {
      setFeedback(
        '一致しません。医師の報告書（A-0005）と対象者一覧を照合し、「未完了」の状態で特異な反応を示した番号を入力してください。'
      );
    }
  };

  return (
    <article className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16 space-y-8">
      <div>
        <p className="font-mono text-xs tracking-widest text-[#9a7b3e]">HPP-1899 · SUBJECTS</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-[#142238] md:text-4xl">
          対象者一覧
        </h1>
      </div>

      <div className="overflow-x-auto border-y border-[#b4bcc9] bg-white">
        <table className="w-full min-w-[520px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#b4bcc9] bg-[#eceff4] text-xs text-[#4b5565]">
              <th className="py-3 pl-4 pr-4 font-normal">番号</th>
              <th className="py-3 pr-4 font-normal">対象</th>
              <th className="py-3 pr-4 font-normal">時期</th>
              <th className="py-3 pr-4 font-normal">状態</th>
              <th className="py-3 pr-4 font-normal">所見</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#d5d9e2]">
            {RESEARCH_SUBJECTS_V3.map((s) => (
              <tr key={s.code}>
                <td className="py-3.5 pl-4 pr-4 font-mono text-xs tabular-nums">{s.code}</td>
                <td className="py-3.5 pr-4 font-medium">{s.name}</td>
                <td className="py-3.5 pr-4 font-mono text-xs tabular-nums text-[#687385]">{s.period}</td>
                <td className="py-3.5 pr-4">{s.status}</td>
                <td className="py-3.5 pr-4 text-xs text-[#4b5565]">{s.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <form onSubmit={handleSubmit} className="border border-[#b4bcc9] bg-white p-6 space-y-3">
        <p className="font-mono text-xs text-[#9a7b3e]">第5段階：研究対象者</p>
        <label htmlFor="stage5-input" className="block text-sm font-medium text-[#142238]">
          研究の最終段階に関わった対象者番号を入力してください
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            id="stage5-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="例：X-00"
            className="flex-1 rounded-sm border border-[#b4bcc9] bg-[#f6f7f9] px-3 py-2 font-mono text-sm uppercase text-[#142238]"
          />
          <button
            type="submit"
            className="rounded-sm bg-[#142238] px-5 py-2 text-sm font-medium text-white hover:bg-[#233859] whitespace-nowrap"
          >
            番号を照合
          </button>
        </div>
        {feedback && (
          <p className={`text-xs leading-relaxed ${state.stages.s5 ? 'text-[#142238]' : 'text-[#7f2929]'}`}>
            {feedback}
          </p>
        )}
        <InlineHintPanel puzzle={PUZZLE_LIST[4]} />
      </form>

      {state.stages.s5 && (
        <div className="flex flex-wrap gap-6 text-sm">
          <a
            href="#/research/restricted"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/research/restricted');
            }}
            className="text-[#233859] underline underline-offset-4"
          >
            制限資料認証（第6段階）へ進む
          </a>
          <a
            href="#/documents/clara"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/documents/clara');
            }}
            className="text-[#7f2929] underline underline-offset-4"
          >
            クララの日記を再訪する（変化あり）
          </a>
        </div>
      )}
    </article>
  );
};

export const ResearchObservationsPage: React.FC<{ onNavigate: (r: ArchiveRoute) => void }> = ({
  onNavigate,
}) => (
  <article className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16 space-y-6">
    <p className="font-mono text-xs tracking-widest text-[#9a7b3e]">HPP-1899 · OBSERVATIONS</p>
    <h1 className="font-display text-3xl font-semibold text-[#142238] md:text-4xl">
      観察記録・反応比較
    </h1>
    <div className="border border-[#d5d9e2] bg-white p-8 space-y-5 text-sm leading-[1.95] text-[#263245]">
      <p>
        <strong>対象者 C-01（クララ）：</strong>
        繰り返しの会話と環境の調整により、過去の違和感に対する自己解釈が揺らいだ。1897年10月の公式記録以降、原簿上の追跡は途絶えている。
      </p>
      <p>
        <strong>対象者 E-04（エレーヌ）：</strong>
        他対象者とは異なり、違和感を単なる忘却として受け入れず、メモや日付の照合によって記録の整合性を検証しようとした形跡がある。計画の存在を知った可能性が高い。
      </p>
      <div className="pt-3 flex gap-6 text-xs">
        <a
          href="#/research/subjects"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/research/subjects');
          }}
          className="text-[#233859] underline underline-offset-4"
        >
          対象者一覧へ
        </a>
        <a
          href="#/access-log"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/access-log');
          }}
          className="text-[#233859] underline underline-offset-4"
        >
          閲覧記録を確認する
        </a>
      </div>
    </div>
  </article>
);

export const ResearchRestrictedPage: React.FC<{
  onNavigate: (r: ArchiveRoute) => void;
  state: ArchiveStateV3;
  onSolveStage6: () => void;
  onSolveStage7: () => void;
}> = ({ onNavigate, state, onSolveStage6, onSolveStage7 }) => {
  const [pw, setPw] = useState(state.authUnlocked ? 'HAPPINESS' : '');
  const [pwError, setPwError] = useState<string | null>(null);
  const [showE07Banner, setShowE07Banner] = useState(false);

  const [s7, setS7] = useState({
    docId: state.stages.s7 ? 'A-0007' : '',
    direction: state.stages.s7 ? 'EAST' : '',
    roomNo: state.stages.s7 ? '07' : '',
    subjectId: state.stages.s7 ? 'E-04' : '',
  });
  const [s7Feedback, setS7Feedback] = useState<string | null>(null);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkStage6(pw)) {
      setPwError(null);
      setShowE07Banner(true);
      onSolveStage6();
    } else {
      setPwError(
        '認証失敗。研究計画「幸福認識研究計画」の中核概念を英単語で入力してください。'
      );
    }
  };

  const handleStage7 = (e: React.FormEvent) => {
    e.preventDefault();
    const res = checkStage7(s7);
    if (res.valid) {
      setS7Feedback('全4項目の一致を確認しました。第七保管室の扉を開きます。');
      onSolveStage7();
      window.setTimeout(() => onNavigate('/room-07'), 450);
    } else {
      const wrong: string[] = [];
      if (!res.details.docId) wrong.push('欠番資料番号');
      if (!res.details.direction) wrong.push('方角');
      if (!res.details.roomNo) wrong.push('区画番号');
      if (!res.details.subjectId) wrong.push('対象者番号');
      setS7Feedback(`一致しない項目があります：${wrong.join('・')}。`);
    }
  };

  if (!state.authUnlocked) {
    return (
      <div className="mx-auto max-w-lg px-5 py-16 md:py-24">
        <div className="border border-[#b4bcc9] bg-white p-8 space-y-6">
          <div className="flex items-center gap-2 font-mono text-xs text-[#687385]">
            <Lock className="h-3.5 w-3.5" />
            <span>RESTRICTED · STAGE 6</span>
          </div>
          <div>
            <h1 className="font-display text-2xl font-semibold text-[#142238]">
              制限資料認証
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#4b5565]">
              ※ 本認証は静的サイト上の物語演出であり、実際のセキュリティ機構ではありません。アルベールの研究メモ・エドワードの追記・資料保存規定第5条を参照してください。
            </p>
          </div>
          <form onSubmit={handleAuth} className="space-y-4">
            <div>
              <label htmlFor="stage6-pw" className="block font-mono text-xs text-[#4b5565]">
                PASSWORD
              </label>
              <input
                id="stage6-pw"
                type="password"
                autoComplete="off"
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                placeholder="研究計画の中心概念（英単語）"
                className="mt-1.5 w-full rounded-sm border border-[#b4bcc9] bg-[#f6f7f9] px-3 py-2.5 font-mono text-sm text-[#142238]"
              />
            </div>
            {pwError && (
              <p role="alert" className="text-xs text-[#7f2929]">
                {pwError}
              </p>
            )}
            <button
              type="submit"
              className="w-full rounded-sm bg-[#142238] py-3 text-sm font-medium text-white hover:bg-[#233859]"
            >
              認証する
            </button>
          </form>
          <InlineHintPanel puzzle={PUZZLE_LIST[5]} />
        </div>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16 space-y-8">
      {/* E07: Subtle post-auth anomaly notice (skippable) */}
      {showE07Banner && (
        <div className="flex items-center justify-between gap-4 border border-[#7f2929]/50 bg-[#11161f] px-5 py-3.5 text-xs text-[#e8e6e0]">
          <span className="font-mono">
            認証確認：外部閲覧者 R-001 のアクセスを HPP-1899 ログへ記録しました。
          </span>
          <button
            type="button"
            onClick={() => setShowE07Banner(false)}
            className="underline text-[#c2a467] whitespace-nowrap"
          >
            スキップ
          </button>
        </div>
      )}

      <div>
        <p className="font-mono text-xs tracking-widest text-[#9a7b3e]">
          AUTHENTICATED · STAGE 7 SYNTHESIS
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-[#142238] md:text-4xl">
          第七保管室 総合照合
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#4b5565]">
          これまでの調査で得た4つの記録値を組み合わせることで、第七保管室（/room-07）を開きます。
        </p>
      </div>

      <form onSubmit={handleStage7} className="border border-[#142238] bg-white p-7 space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="s7-doc" className="block text-xs font-medium text-[#142238]">
              ① 欠番資料番号（第1段階）
            </label>
            <input
              id="s7-doc"
              type="text"
              value={s7.docId}
              onChange={(e) => setS7((p) => ({ ...p, docId: e.target.value }))}
              placeholder="A-0000"
              className="mt-1.5 w-full rounded-sm border border-[#b4bcc9] bg-[#f6f7f9] px-3 py-2 font-mono text-sm uppercase"
            />
          </div>
          <div>
            <label htmlFor="s7-dir" className="block text-xs font-medium text-[#142238]">
              ② 調査方角（第3段階）
            </label>
            <input
              id="s7-dir"
              type="text"
              value={s7.direction}
              onChange={(e) => setS7((p) => ({ ...p, direction: e.target.value }))}
              placeholder="英大文字4文字"
              className="mt-1.5 w-full rounded-sm border border-[#b4bcc9] bg-[#f6f7f9] px-3 py-2 font-mono text-sm uppercase"
            />
          </div>
          <div>
            <label htmlFor="s7-room" className="block text-xs font-medium text-[#142238]">
              ③ 未記載区画番号（第4段階）
            </label>
            <input
              id="s7-room"
              type="text"
              value={s7.roomNo}
              onChange={(e) => setS7((p) => ({ ...p, roomNo: e.target.value }))}
              placeholder="2桁数字"
              className="mt-1.5 w-full rounded-sm border border-[#b4bcc9] bg-[#f6f7f9] px-3 py-2 font-mono text-sm"
            />
          </div>
          <div>
            <label htmlFor="s7-sub" className="block text-xs font-medium text-[#142238]">
              ④ 最終段階対象者番号（第5段階）
            </label>
            <input
              id="s7-sub"
              type="text"
              value={s7.subjectId}
              onChange={(e) => setS7((p) => ({ ...p, subjectId: e.target.value }))}
              placeholder="X-00"
              className="mt-1.5 w-full rounded-sm border border-[#b4bcc9] bg-[#f6f7f9] px-3 py-2 font-mono text-sm uppercase"
            />
          </div>
        </div>

        {s7Feedback && (
          <p className={`text-xs ${state.stages.s7 ? 'text-[#142238]' : 'text-[#7f2929]'}`}>
            {s7Feedback}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            className="rounded-sm bg-[#142238] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#233859]"
          >
            第七保管室を開く
          </button>
          {state.stages.s7 && (
            <a
              href="#/room-07"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/room-07');
              }}
              className="text-sm text-[#233859] underline underline-offset-4"
            >
              そのまま /room-07 へ移動
            </a>
          )}
        </div>
        <InlineHintPanel puzzle={PUZZLE_LIST[6]} />
      </form>
    </article>
  );
};

export const AccessLogPage: React.FC<{
  onNavigate: (r: ArchiveRoute) => void;
  state: ArchiveStateV3;
}> = ({ onNavigate, state }) => (
  <article className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20 space-y-8">
    <div>
      <p className="font-mono text-xs tracking-widest text-[#c2a467]">
        HPP-1899 / ACCESS LOG
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-[#e8e6e0]">
        外部閲覧記録
      </h1>
    </div>

    <div className="border border-[#2e3746] bg-[#19202b] p-8 font-mono text-sm leading-loose text-[#e8e6e0] space-y-3">
      <p>
        {state.viewerId} 外部閲覧者
      </p>
      <p>閲覧対象：A-0003 / A-0004 / A-0005</p>
      <p>閲覧状況：継続中（閲覧済みページ {state.visitedPages.length} 件）</p>
      <p className="border-t border-[#2e3746] pt-4 text-[#c2a467]">
        備考：対象者本人への情報開示は行わないこと。
      </p>
    </div>

    <p className="text-xs leading-relaxed text-[#a3aab8]">
      ※ R-001 はブラウザ内（localStorage）でのみ生成・保持される架空の識別番号です。実際の個人情報の取得や外部サーバーへの送信は一切行いません。
    </p>

    <div className="flex gap-6 text-sm">
      <a
        href="#/documents/edward-report"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/documents/edward-report');
        }}
        className="text-[#c2a467] underline underline-offset-4"
      >
        エドワードの記録へ
      </a>
      <a
        href="#/research/restricted"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/research/restricted');
        }}
        className="text-[#e8e6e0] underline underline-offset-4"
      >
        制限資料照合へ戻る
      </a>
    </div>
  </article>
);

export const SeventhDoorPage: React.FC<{
  onNavigate: (r: ArchiveRoute) => void;
}> = ({ onNavigate }) => {
  const [revealStep, setRevealStep] = useState(0);

  // E11: Calm skippable line-by-line archival entrance
  useEffect(() => {
    if (revealStep >= 6) return;
    const t = window.setTimeout(() => setRevealStep((s) => s + 1), 360);
    return () => window.clearTimeout(t);
  }, [revealStep]);

  const showAll = () => setRevealStep(6);

  return (
    <article className="mx-auto max-w-4xl px-5 py-16 md:px-8 md:py-24 space-y-12">
      <div className="flex items-start justify-between gap-4 border-b border-[#2e3746] pb-6">
        <div>
          <p className="font-mono text-xs tracking-widest text-[#a3aab8]">
            THE ROOM THAT SHOULD NOT EXIST · 07
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-[#e8e6e0] md:text-5xl">
            第七の扉
          </h1>
        </div>
        {revealStep < 6 && (
          <button
            type="button"
            onClick={showAll}
            className="mt-2 rounded-sm border border-[#475266] px-3 py-1.5 text-xs text-[#e8e6e0] hover:bg-[#19202b] whitespace-nowrap"
          >
            すべて表示
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <LightboxImage
            src={ARCHIVE_IMAGES.helene}
            alt="エレーヌ・ヴァレリー 肖像（1902年）"
            caption="エレーヌ・ヴァレリー（研究番号：E-04）"
            aspectClass="aspect-[3/4]"
            captionClassName="text-[#a3aab8]"
            borderClassName="border-[#2e3746] bg-[#19202b] hover:border-[#c2a467]"
          />
        </div>

        <section className="md:col-span-8 border border-[#2e3746] bg-[#19202b] p-7 md:p-10 space-y-5 text-base leading-[2] text-[#e8e6e0]">
          <h2 className="font-display text-xl font-semibold">エレーヌの手紙</h2>
          <div className="space-y-4">
            <p className={revealStep >= 0 ? 'opacity-100 transition-opacity' : 'opacity-0'}>
              「アルベールへ。
              <br />
              あなたの言うことは理解しました。
            </p>
            <p className={revealStep >= 1 ? 'opacity-100 transition-opacity' : 'opacity-0'}>
              私が知らなかったこと。
              <br />
              私が忘れていたこと。
              <br />
              私が信じていたこと。
            </p>
            <p className={revealStep >= 2 ? 'opacity-100 transition-opacity' : 'opacity-0'}>
              それらがすべて、
              <br />
              あなたによって用意されたものだったとしても。
            </p>
            <p className={revealStep >= 3 ? 'opacity-100 transition-opacity' : 'opacity-0'}>
              私は、以前の生活に戻りたい。
              <br />
              どうか、もう何も教えないでください。
            </p>
            <p className={revealStep >= 4 ? 'opacity-100 transition-opacity' : 'opacity-0'}>
              私は幸福だったのです。
              <br />
              それだけでは、いけないのでしょうか。」
            </p>
          </div>
          <div
            className={`border-t border-[#2e3746] pt-5 ${
              revealStep >= 5 ? 'opacity-100 transition-opacity' : 'opacity-0'
            }`}
          >
            <p className="text-xs text-[#a3aab8]">手書きの追記</p>
            <p className="mt-2 font-display text-lg italic text-[#c2a467]">
              「彼は、最後まで私に選ばせてくれなかった。」
            </p>
          </div>
        </section>
      </div>

      {/* Edward's final confession + Reappearance of preservation policy quote */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="border border-[#2e3746] bg-[#19202b] p-6 space-y-3">
          <h2 className="font-display text-base font-semibold text-[#e8e6e0]">エドワードの記録</h2>
          <p className="text-sm leading-[1.95] text-[#cbd2dd]">
            彼は研究を批判していたが、自分も研究に参加していた。彼女の幸福を守るか、すべてを知らせるか、最後まで答えられなかった。
          </p>
        </div>
        <div className="border border-[#2e3746] bg-[#11161f] p-6 space-y-3">
          <p className="font-mono text-xs text-[#c2a467]">資料保存方針（再掲）</p>
          <p className="text-xs leading-[1.95] text-[#a3aab8]">
            「{PRESERVATION_CORE_QUOTE}」
          </p>
        </div>
      </section>

      <div className="border-t border-[#2e3746] pt-8 flex justify-end">
        <a
          href="#/visitor"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/visitor');
          }}
          className="inline-flex items-center gap-2 rounded-sm bg-[#e8e6e0] px-6 py-3 text-sm font-medium text-[#11161f] hover:bg-white"
        >
          <span>最後の選択へ進む</span>
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
};

export const VisitorEndingPage: React.FC<{
  state: ArchiveStateV3;
  onChooseFinal: (choiceId: string) => void;
  onResetState: () => void;
  onNavigate: (r: ArchiveRoute) => void;
}> = ({ state, onChooseFinal, onResetState, onNavigate }) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const selected = FINAL_CHOICES_V3.find((c) => c.id === state.finalChoice) ?? null;

  return (
    <article className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24 space-y-12">
      <div>
        <p className="font-mono text-xs tracking-widest text-[#a3aab8]">
          STAGE 8 · VIEWER RECORD
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-[#e8e6e0] md:text-4xl">
          閲覧者記録
        </h1>
      </div>

      <dl className="grid grid-cols-2 gap-4 border-y border-[#2e3746] py-5 text-sm sm:grid-cols-4">
        <div>
          <dt className="text-xs text-[#a3aab8]">閲覧番号</dt>
          <dd className="mt-1 font-mono tabular-nums text-[#e8e6e0]">{state.viewerId}</dd>
        </div>
        <div>
          <dt className="text-xs text-[#a3aab8]">閲覧区分</dt>
          <dd className="mt-1 text-[#e8e6e0]">全7区分</dd>
        </div>
        <div>
          <dt className="text-xs text-[#a3aab8]">閲覧状況</dt>
          <dd className="mt-1 text-[#e8e6e0]">完了</dd>
        </div>
        <div>
          <dt className="text-xs text-[#a3aab8]">記録状態</dt>
          <dd className="mt-1 text-[#c2a467]">
            {selected ? '保存済み' : '回答待ち'}
          </dd>
        </div>
      </dl>

      <section className="border border-[#2e3746] bg-[#19202b] p-7 space-y-5">
        <h2 className="font-display text-xl font-semibold text-[#e8e6e0]">
          あなたは、なぜ扉を開けたのですか。
        </h2>
        <div className="space-y-3">
          {FINAL_CHOICES_V3.map((choice) => {
            const active = state.finalChoice === choice.id;
            return (
              <button
                key={choice.id}
                type="button"
                onClick={() => onChooseFinal(choice.id)}
                className={`block w-full border px-5 py-3.5 text-left text-sm transition-colors ${
                  active
                    ? 'border-[#c2a467] bg-[#252e3d] text-[#e8e6e0]'
                    : 'border-[#2e3746] bg-[#11161f] text-[#cbd2dd] hover:border-[#475266]'
                }`}
              >
                {choice.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* E12: Tailored ending wrapping the canonical text */}
      {selected && (
        <section className="animate-reveal space-y-8 border-t border-[#2e3746] pt-10">
          <div className="space-y-4 text-base leading-[2] text-[#cbd2dd]">
            <p className="text-[#c2a467]">{selected.beforeClosing}</p>
            <p>
              エレーヌは、真実を知ることを望みませんでした。<br />
              あなたは、真実を知ることを望みました。
            </p>
            <p>
              彼女の意思を尊重しなかったアルベール。<br />
              彼女の意思を疑ったエドワード。<br />
              そして、彼女の意思を知りながら、最後まで記録を読み進めたあなた。
            </p>
            <p className="pt-2 text-[#e8e6e0]">
              さて。本当に、誰が彼女を苦しめたのでしょうか。
            </p>
          </div>

          <div className="border-y border-[#475266] py-8 text-center space-y-4">
            <p className="font-display text-2xl tracking-wider text-[#e8e6e0]">
              第七の扉は、内側から施錠されました。
            </p>
            <p className="text-sm text-[#a3aab8]">{selected.afterClosing}</p>
          </div>

          <div className="space-y-2 text-center text-sm text-[#a3aab8]">
            <p>真実を知ることは正義なのか。</p>
            <p>知らないままでいることは罪なのか。</p>
            <p>本人が望む幸福を、他人が守ることは許されるのか。</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="text-[#c2a467] underline underline-offset-4 hover:text-white"
            >
              公開アーカイブのトップへ戻る
            </a>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="text-[#a3aab8] underline underline-offset-4 hover:text-[#e8e6e0]"
              >
                進行記録を初期化して最初から閲覧する
              </button>
            ) : (
              <span className="inline-flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onResetState();
                    setConfirmReset(false);
                    onNavigate('/');
                  }}
                  className="rounded-sm bg-[#7f2929] px-3 py-1.5 text-white"
                >
                  消去して最初へ
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="underline text-[#a3aab8]"
                >
                  キャンセル
                </button>
              </span>
            )}
          </div>
        </section>
      )}
    </article>
  );
};
