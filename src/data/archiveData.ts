/**
 * Authoritative content repository for アルベール邸資料保存室 (Albert Estate Archive).
 * All historical copy, accession catalog records, diary entries, letters, and cipher indices
 * are aligned with Version 2.0 specification.
 */

export const ARCHIVE_IMAGES = {
  mansion: '/src/assets/images/mansion_exterior_1798021375785.jpg',
  albert: '/src/assets/images/alber_portrait_1798021377864.jpg',
  clara: '/src/assets/images/clara_portrait_1798021378106.jpg',
  helene: '/src/assets/images/helene_portrait_1798021379612.jpg',
  claraDiary: '/src/assets/images/clara_diary_photo_1798021379539.jpg',
  martaLetter: '/src/assets/images/marta_letter_photo_1798021379981.jpg',
} as const;

export interface TimelineEvent {
  year: string;
  event: string;
  note?: string;
}

export const OFFICIAL_TIMELINE: TimelineEvent[] = [
  { year: '1868年3月', event: 'アルベール・ヴァレリー誕生（公式記録）' },
  { year: '1889年', event: 'アルベール邸 建築開始' },
  { year: '1892年', event: 'アルベール邸 完成' },
  { year: '1894年6月', event: 'クララ・ヴァレリーと婚姻' },
  { year: '1897年10月', event: 'クララ病死と記録', note: '※原資料との照合を継続中' },
  { year: '1899年', event: '研究計画（幸福認識研究計画）開始' },
  { year: '1902年5月', event: 'エレーヌ・ヴァレリーと婚姻' },
  { year: '1904年', event: 'エレーヌ所在不明と記録' },
  { year: '1905年', event: 'アルベール死亡（公式記録）', note: '※別資料に異なる記載あり' },
];

export interface ArchiveCatalogEntry {
  id: string;
  title: string;
  period: string;
  status: '公開' | '非公開';
  condition: string;
  location: string;
  route: string | null;
  summary: string;
}

export const ARCHIVE_CATALOG: ArchiveCatalogEntry[] = [
  {
    id: 'A-0001',
    title: '邸宅建築記録',
    period: '1889-1892',
    status: '公開',
    condition: '良好',
    location: '第一保管室',
    route: '/documents/building',
    summary: 'ネオゴシック様式の設計仕様書、石材調達明細、および竣工時の検収記録。',
  },
  {
    id: 'A-0002',
    title: '所有者経歴書',
    period: '1890年代',
    status: '公開',
    condition: '一部欠損',
    location: '第一保管室',
    route: '/documents/owner',
    summary: 'アルベール・ヴァレリーならびに関係者の公的記録および肖像資料。',
  },
  {
    id: 'A-0003',
    title: 'クララの日記',
    period: '1894-1898',
    status: '公開',
    condition: '経年劣化あり',
    location: '第二保管室',
    route: '/documents/clara',
    summary: '最初の妻とされるクララ・ヴァレリーの個人日記。一部年代の判別が困難。',
  },
  {
    id: 'A-0004',
    title: 'マルタの書簡',
    period: '1897-1904',
    status: '公開',
    condition: '良好（一部封筒欠）',
    location: '第二保管室',
    route: '/documents/marta',
    summary: '長年勤務した使用人マルタによる4通の書簡。宛先の多くが不明。',
  },
  {
    id: 'A-0005',
    title: '医師の研究報告',
    period: '1899-1904',
    status: '公開',
    condition: '良好',
    location: '第三保管室',
    route: '/documents/medical',
    summary: '研究協力者エドワード・グレイ医師による観察報告書（研究番号 HPP-1899）。',
  },
  {
    id: 'A-0006',
    title: '邸宅見取り図',
    period: '1892',
    status: '公開',
    condition: '改訂版2種現存',
    location: '第一保管室',
    route: '/documents/plan',
    summary: '1892年作成の公式建築図面（図面A）と、修繕時の寸法記録（図面B）。',
  },
  {
    id: 'A-0007',
    title: '未登録の鍵',
    period: '不明',
    status: '非公開',
    condition: '良好',
    location: '第七保管室',
    route: null,
    summary: '本資料についての詳細な記録は確認されていません。',
  },
];

export interface NewsItem {
  date: string;
  code: string;
  title: string;
  body: string;
  reference: string;
  hintNote?: string;
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    date: '2026年12月20日',
    code: 'N-2026-1220',
    title: '第七保管室に関する資料整理を実施しました',
    body: '収蔵資料の整理について：第七保管室（room07）に関係する旧資料の分類および番号照合を実施しました。未公開資料 A-0007 は現在も通常目録からは除外されています。',
    reference: '参照：A-0007 / 第七保管室',
    hintNote: '目録パス：/archive/room07',
  },
  {
    date: '2026年12月19日',
    code: 'N-2026-1219',
    title: 'デジタルアーカイブの閲覧情報を更新しました',
    body: '一部資料（A-0003〜A-0006）の翻刻データおよび注釈欄を整理しました。原資料の記載と公式年表が食い違う箇所については、保存方針に基づきそのまま保持しています。',
    reference: '参照：A-0003〜A-0006',
  },
  {
    date: '2026年12月18日',
    code: 'N-2026-1218',
    title: '旧保管記録の再確認を実施しました',
    body: '第七保管室の保管記録について再確認を実施しました。なお、通常ナビゲーションに表示されない管理用照会パスは「/archive/」配下の区画名（room07）と対応しています。',
    reference: '参照：旧保管記録 / room07',
  },
  {
    date: '2026年12月12日',
    code: 'N-2026-1212',
    title: '1892年 邸宅建築記録の一部を公開しました',
    body: 'A-0001 および A-0006（図面A・図面B）の比較資料を公開しました。修繕記録と公式図面では一部壁面の寸法記載に差異が見られます。',
    reference: '参照：A-0001 / A-0006',
  },
];

export interface DiaryEntry {
  id: string;
  date: string;
  isContradiction: boolean;
  paragraphs: string[];
}

export const CLARA_DIARY_ENTRIES: DiaryEntry[] = [
  {
    id: '1897-10-11',
    date: '1897年10月11日',
    isContradiction: false,
    paragraphs: [
      '今日は少し体調が悪かった。',
      'アルベールは医師を呼ぶと言っていたが、私はもう少し休めばよくなると思っている。',
      '彼は最近、私の過去についてよく質問する。以前のことを話そうとすると、どうしても思い出せないことがある。',
    ],
  },
  {
    id: '1897-10-13',
    date: '1897年10月13日',
    isContradiction: false,
    paragraphs: [
      '庭の窓から、見覚えのある景色が見えた。',
      '私は以前にもこの場所に来たことがあるはずだ。しかし、アルベールは初めて訪れた場所だと言う。',
      'なぜ彼は、私が忘れていることを知っているのだろう。',
    ],
  },
  {
    id: '1898-02-04',
    date: '1898年2月4日',
    isContradiction: true,
    paragraphs: [
      '今日は彼と庭を歩いた。',
      '彼は私がこの庭を気に入っていると言った。その通りだと思う。',
      'ただ、以前にも同じ会話をしたような気がする。',
    ],
  },
  {
    id: '1898-02-06',
    date: '1898年2月6日',
    isContradiction: true,
    paragraphs: [
      '誰かが私を訪ねてきた。',
      '名前を聞いたはずなのに、思い出せない。',
      'アルベールは、その人は存在しないと言った。',
    ],
  },
];

/**
 * Marta's 4 letters with exact single-character cipher markers.
 * Concatenating marked characters across letter order produces: 「記憶は誰のもの」
 */
export interface CipherMark {
  paragraphIndex: number;
  charIndex: number;
  expectedChar: string;
}

export interface MartaLetter {
  id: string;
  label: string;
  date: string;
  paragraphs: string[];
  marks: CipherMark[];
}

export const MARTA_CIPHER_SOLUTION = '記憶は誰のもの';

export const MARTA_LETTERS: MartaLetter[] = [
  {
    id: 'letter-1',
    label: '書簡 1',
    date: '1897年11月3日',
    paragraphs: [
      '親愛なる友人へ。',
      'あの方は、以前より静かになられました。奥様について尋ねると、いつも同じ答えが返ってきます。「もう心配する必要はない」と。',
      'しかし、私はまだ納得できません。古い記憶まで消えてしまうのか、あの方が本当にいなくなったのか、私には分からないのです。',
    ],
    // 「記」 (index 26) and 「憶」 (index 27) in paragraph index 2:
    // "しかし、私はまだ納得できません。古い記..." -> let's double-check exact indices in tests!
    marks: [
      { paragraphIndex: 2, charIndex: 18, expectedChar: '記' },
      { paragraphIndex: 2, charIndex: 19, expectedChar: '憶' },
    ],
  },
  {
    id: 'letter-2',
    label: '書簡 2',
    date: '1898年1月17日',
    paragraphs: [
      '最近、屋敷の中で整理されるものが増えました。',
      '写真、手紙、古い記録。それらが少しずつなくなっています。',
      '私は何度も確認しました。確かに、以前はそこにあったのです。残されたものは誰のために書き換えられたのでしょう。',
    ],
    // Paragraph 2: 35:は, 36:誰
    marks: [
      { paragraphIndex: 2, charIndex: 35, expectedChar: 'は' },
      { paragraphIndex: 2, charIndex: 36, expectedChar: '誰' },
    ],
  },
  {
    id: 'letter-3',
    label: '書簡 3',
    date: '1902年6月2日',
    paragraphs: [
      '新しい奥様は、とても穏やかな方です。',
      'しかし、あの部屋について尋ねられたとき、私は何も答えられませんでした。',
      'あの方からは、決して話してはならないと言われています。奥様のものだった品も、すべて奥の廊下へ運ばれました。',
    ],
    // Paragraph 2: 29:の, 30:も
    marks: [
      { paragraphIndex: 2, charIndex: 29, expectedChar: 'の' },
      { paragraphIndex: 2, charIndex: 30, expectedChar: 'も' },
    ],
  },
  {
    id: 'letter-4',
    label: '書簡 4',
    date: '1904年9月18日',
    paragraphs: [
      'もう、誰を信じればよいのか分かりません。',
      'あの方は、すべて正しいことだと言います。医師は、それが間違いだと言います。',
      'けれど、どちらも同じものを見ているようには思えません。あの扉の向こうに何が眠っているのか、知る者はいません。',
    ],
    // Paragraph 2: 30:の ("扉の")
    marks: [{ paragraphIndex: 2, charIndex: 30, expectedChar: 'の' }],
  },
];

export const MEDICAL_REPORT = {
  accession: 'A-0005',
  projectCode: 'HPP-1899',
  author: 'エドワード・グレイ',
  date: '1903年8月14日',
  purpose: '人間が認識する幸福と、過去の経験との関係について観察する。',
  targets: '記憶、自己認識、対人関係、生活環境。',
  progress: [
    '対象者の一部において、過去の出来事に対する認識の変化が確認された。',
    'ただし、これが本人の自発的な変化であるのか、周囲の環境による影響であるのかについては判断できない。',
  ],
  findings: [
    '研究責任者は、対象者の幸福感を優先するべきだと考えている。',
    '私は、その判断に疑問を持っている。',
    '本人が事実を知らないことによって幸福を感じている場合、その状態を維持することが本当に本人の利益になるのだろうか。',
  ],
  postscript: [
    '研究責任者は、対象者 E-04 について、特別な対応が必要であると述べた。',
    '彼女は、これまでの対象者とは異なる反応を示している。',
  ],
};

export interface SubjectRecord {
  code: string;
  status: string;
  note: string;
}

export const RESEARCH_SUBJECTS: SubjectRecord[] = [
  { code: 'C-01', status: '観察終了', note: 'クララ' },
  { code: 'C-02', status: '記録不完全', note: '詳細不明' },
  { code: 'C-03', status: '観察終了', note: '詳細非公開' },
  { code: 'E-04', status: '未完了', note: 'エレーヌ' },
];

export const HELENE_COMPARISON = {
  earlierExcerpt: {
    source: '整理メモ断片（1903年秋・推定）',
    text: '「この屋敷の廊下を歩くたび、私は自分が誰かの描いた台本の上を歩いているような気がする。私の記憶にない約束を、皆が自然なことのように語る。それが親切なのか、私を遠ざけるためなのか、まだ決められない。」',
    styleNote: '一人称で自身の違和感を丁寧に分析し、断定を避けながらも自分の判断を保とうとする文体。',
  },
  finalExcerpt: {
    source: '第七保管室 残存書簡（作成日不明）',
    text: '「それらがすべて、あなたによって用意されたものだったとしても。私は、以前の生活に戻りたい。どうか、もう何も教えないでください。私は幸福だったのです。それだけでは、いけないのでしょうか。」',
    styleNote: '他者による説明を受け入れた直後のような受容の語調。「用意されたもの」「幸福だった」という表現が、研究責任者のメモと語彙的に近接している。',
  },
  postscript: '彼は、最後まで私に選ばせてくれなかった。',
};

export const HELENE_INTERPRETATIONS = [
  {
    id: 'voluntary',
    label: '本人の意思で書かれた可能性がある',
    note: '真実を知ったうえで、穏やかな日常に戻ることを選んだという読み方。',
  },
  {
    id: 'coerced',
    label: '誘導や代筆の疑いが残る',
    note: '語彙の類似や追記の筆致から、第三者の介入や環境操作を疑う読み方。',
  },
  {
    id: 'undetermined',
    label: '現存資料だけでは確定できない',
    note: '作成日時や保存経緯が不明であるため、真正性を断定しないという立場。',
  },
] as const;

export const FINAL_CHOICES = [
  { id: 'right', label: '真実を知る権利があると思ったから' },
  { id: 'curiosity', label: '単純に知りたかったから' },
  { id: 'save', label: 'エレーヌを救いたかったから' },
  { id: 'ending', label: '物語の結末を知りたかったから' },
] as const;

export const ROOM_PLAN_INFO = [
  { id: '01', name: '応接室', dims: '8.4m × 6.2m', note: '公式図面・修繕記録ともに一致。' },
  { id: '02', name: '食堂', dims: '7.6m × 6.2m', note: '南側中庭に面する主要室。' },
  { id: '03', name: '書庫', dims: '5.8m × 5.4m', note: '北翼東側。東壁の寸法にのみ微小な余白あり。' },
  { id: '04', name: '主寝室', dims: '6.8m × 5.4m', note: '居住区の中核。改訂記録なし。' },
  { id: '05', name: '使用人区画', dims: '5.2m × 4.8m', note: '西翼。北側廊下と接続。' },
  { id: '06', name: '地下保管区画', dims: '6.2m × 4.8m', note: '修繕記録では北側境界に未記載の厚壁が存在。' },
];
