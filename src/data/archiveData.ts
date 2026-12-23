/**
 * Authoritative content repository for Ver.3.0:
 * アルベール邸資料保存室 / Albert Estate Archive (AEA)
 * 28+ interconnected archival records, 8 puzzle stages, exact composite cipher (EAST),
 * 3-tier hints, and choice-specific ending passages.
 */

export const ARCHIVE_IMAGES = {
  mansion: '/src/assets/images/mansion_exterior_1798021375785.jpg',
  albert: '/src/assets/images/alber_portrait_1798021377864.jpg',
  clara: '/src/assets/images/clara_portrait_1798021378106.jpg',
  helene: '/src/assets/images/helene_portrait_1798021379612.jpg',
  claraDiary: '/src/assets/images/clara_diary_photo_1798021379539.jpg',
  martaLetter: '/src/assets/images/marta_letter_photo_1798021379981.jpg',
} as const;

export const PRESERVATION_CORE_QUOTE =
  '保存資料の原本性を尊重し、原則として記録の修正・削除は行わない。資料に不明点や矛盾がある場合には、原資料の記載を優先し、別途注釈を付す。';

export interface TimelineEvent {
  year: string;
  event: string;
  note?: string;
}

export const OFFICIAL_TIMELINE: TimelineEvent[] = [
  { year: '1868年3月', event: 'アルベール・ヴァレリー誕生（公式記録）' },
  { year: '1889年', event: 'アルベール邸 建築開始' },
  { year: '1892年', event: 'アルベール邸 完成（公式平面図 図面A作成）' },
  { year: '1894年6月', event: 'クララ・ヴァレリーと婚姻' },
  { year: '1897年10月', event: 'クララ病死と公式記録', note: '※日記原本との照合を継続中' },
  { year: '1899年', event: '幸福認識研究計画（HPP-1899）開始' },
  { year: '1901年', event: '北翼を中心に修繕工事実施（図面B作成）' },
  { year: '1902年5月', event: 'エレーヌ・ヴァレリーと婚姻' },
  { year: '1903年', event: 'エレーヌに関する観察記録（医師報告書 A-0005）' },
  { year: '1904年', event: 'エレーヌ所在不明と記録' },
  { year: '1905年', event: 'アルベール死亡と公式記録', note: '※別資料に異なる記載あり' },
];

export interface PersonProfile {
  id: string;
  name: string;
  latin: string;
  role: string;
  portrait?: string;
  initials: string;
  officialFacts: string[];
  laterFindings: string[];
}

export const PEOPLE_PROFILES: PersonProfile[] = [
  {
    id: 'albert',
    name: 'アルベール・ヴァレリー',
    latin: 'Albert Valéry',
    role: '邸宅所有者・研究計画責任者',
    portrait: ARCHIVE_IMAGES.albert,
    initials: 'AV',
    officialFacts: [
      '1868年3月14日生まれと公式記録に記載。1889年に邸宅建築を着工。',
      '理性的で落ち着いた資産家として地域の記録に残る。',
      '1905年死去と記録されている。',
    ],
    laterFindings: [
      'HPP-1899（幸福認識研究計画）の責任者として、対象者の環境・情報接触を管理していた。',
      '「人間は事実によって幸福になるのではない。事実をどのように受け止めるかによって幸福になる。」と記している。',
      '対象者本人に選択権を与えないまま幸福を維持しようとした形跡が残る。',
    ],
  },
  {
    id: 'clara',
    name: 'クララ・ヴァレリー',
    latin: 'Clara Valéry',
    role: '最初の妻（研究対象番号：C-01）',
    portrait: ARCHIVE_IMAGES.clara,
    initials: 'CV',
    officialFacts: [
      '1894年6月にアルベールと婚姻。',
      '公的死亡記録では1897年10月に病死と記載。',
    ],
    laterFindings: [
      '個人日記（A-0003）に1898年2月の記述が存在し、公式記録と矛盾する。',
      'ただし、作成時期・記録移動・後年加筆の可能性が否定できず、生存を断定する資料は現存しない。',
    ],
  },
  {
    id: 'helene',
    name: 'エレーヌ・ヴァレリー',
    latin: 'Hélène Valéry',
    role: '二度目の妻（研究対象番号：E-04）',
    portrait: ARCHIVE_IMAGES.helene,
    initials: 'HV',
    officialFacts: [
      '1902年5月にアルベールと婚姻。',
      '1904年に所在不明と記録。死亡は確認されていない。',
    ],
    laterFindings: [
      'HPP-1899の最終段階に関わった対象者であり、計画の存在に気づいた可能性が高い。',
      '残存する最後の手紙には「以前の生活に戻りたい」という願いと、相反する筆致の追記が存在する。',
    ],
  },
  {
    id: 'marta',
    name: 'マルタ',
    latin: 'Marta',
    role: 'アルベール邸 元使用人',
    initials: 'M',
    officialFacts: [
      '1890年代から1904年頃まで邸宅に長期勤務していた使用人。',
      '4通の書簡（A-0004）が第二保管室より確認されている。',
    ],
    laterFindings: [
      '書簡内では主や妻たちの氏名を避け、曖昧な表現で出来事と説明の食い違いを記している。',
      '書簡の登録番号順と実際の消印・執筆日付順が入れ替わっている。',
    ],
  },
  {
    id: 'edward',
    name: 'エドワード・グレイ',
    latin: 'Edward Gray',
    role: '医師・研究協力者',
    initials: 'EG',
    officialFacts: [
      '邸宅の主治医であり、1899年より研究協力者として報告書（A-0005）を提出。',
    ],
    laterFindings: [
      '研究後半になって手法への疑問を書き残しているが、自らの関与や保身については完全には認めていない。',
      '対象者E-04の対応をめぐり、アルベールと意見が対立していた。',
    ],
  },
];

export interface ArchiveCatalogEntry {
  id: string;
  title: string;
  period: string;
  status: '公開' | '非公開' | '所在確認中';
  author: string;
  condition: string;
  location: string;
  route: string | null;
  summary: string;
}

export const ARCHIVE_CATALOG: ArchiveCatalogEntry[] = [
  {
    id: 'A-0001',
    title: '邸宅建築記録',
    period: '1889',
    status: '公開',
    author: '建築設計事務所・施工台帳',
    condition: '良好',
    location: '第一保管室',
    route: '/archive/architecture',
    summary: 'ネオゴシック様式の設計仕様書、石材搬入記録、および建築図面群への索引。',
  },
  {
    id: 'A-0002',
    title: '所有者経歴書',
    period: '1890年代',
    status: '公開',
    author: 'ヴァレリー家管理記録',
    condition: '一部欠損',
    location: '第一保管室',
    route: '/people',
    summary: 'アルベール・ヴァレリーならびに関係者5名の公式経歴・研究照合記録。',
  },
  {
    id: 'A-0003',
    title: 'クララの日記',
    period: '1894–1898',
    status: '公開',
    author: 'クララ・ヴァレリー（推定）',
    condition: '経年劣化あり',
    location: '第二保管室',
    route: '/documents/clara',
    summary: '最初の妻とされる人物の日記。公式死亡時期以降の日付が確認される。',
  },
  {
    id: 'A-0004',
    title: 'マルタの書簡',
    period: '1897–1904',
    status: '公開',
    author: 'マルタ（元使用人）',
    condition: '良好（一部封筒欠）',
    location: '第二保管室',
    route: '/documents/marta',
    summary: '使用人マルタによる4通の書簡。原簿の登録順と実際の日付順が一致しない。',
  },
  {
    id: 'A-0005',
    title: '医師の研究報告',
    period: '1899–1904',
    status: '公開',
    author: 'エドワード・グレイ',
    condition: '良好',
    location: '第三保管室',
    route: '/documents/medical-report',
    summary: '研究番号HPP-1899に関する1903年8月14日付の観察報告書および追記。',
  },
  {
    id: 'A-0006',
    title: '邸宅見取り図',
    period: '1892',
    status: '公開',
    author: '建築設計事務所 / 修繕記録係',
    condition: '図面A・B・C現存',
    location: '第一保管室',
    route: '/documents/plan-a',
    summary: '1892年公式平面図（A）、1901年修繕図面（B）、家具・設備配置図（C）。',
  },
  {
    id: 'A-0007',
    title: '未登録の鍵',
    period: '年代不明',
    status: '非公開',
    author: '不明',
    condition: '所在確認中',
    location: '記録なし',
    route: null,
    summary: '現在、公開目録には詳細が登録されていません。',
  },
];

export interface NewsItem {
  id: string;
  date: string;
  title: string;
  body: string;
  ref: string;
}

export const INITIAL_NEWS_ITEMS: NewsItem[] = [
  {
    id: 'n-1220',
    date: '2026/12/20',
    title: '第七保管室に関する資料整理',
    body: '旧台帳の番号照合を実施しました。A-0001〜A-0006 に続く欠番資料については「所蔵台帳・欠番照合」にて確認中です。',
    ref: '台帳管理 / inventory',
  },
  {
    id: 'n-1219',
    date: '2026/12/19',
    title: '収蔵資料分類情報更新',
    body: 'A-0003（クララの日記）および A-0004（マルタの書簡）の翻刻データと照合メモを更新しました。',
    ref: 'A-0003 / A-0004',
  },
  {
    id: 'n-1218',
    date: '2026/12/18',
    title: '旧保管記録のデジタル化',
    body: '1892年公式図面（図面A）に加え、1901年修繕記録図面（図面B）および設備配置図（図面C）の公開準備を完了しました。',
    ref: 'A-0006 / 図面A・B・C',
  },
];

export const ANOMALOUS_NEWS_ITEM: NewsItem = {
  id: 'n-e05',
  date: '日時不明',
  title: '照合記録の自動追記（外部閲覧者 R-001）',
  body: '保管区画「07」の照合履歴が更新されました。当保存室は当該区画に関する公開更新を実施していません。',
  ref: 'HPP-1899 / R-001',
};

export interface DiaryEntry {
  id: string;
  dateIso: string;
  dateLabel: string;
  paragraphs: string[];
  revisitAddition?: string;
}

export const CLARA_DIARY_ENTRIES: DiaryEntry[] = [
  {
    id: 'clara-1',
    dateIso: '1897-10-11',
    dateLabel: '1897年10月11日',
    paragraphs: [
      '今日は少し体調が悪かった。アルベールは医師を呼ぶと言っていたが、私はもう少し休めばよくなると思っている。',
      '彼は最近、私の過去の出来事について何度も尋ねる。以前のことを話そうとすると、どうしても思い出せないことがある。',
    ],
  },
  {
    id: 'clara-2',
    dateIso: '1897-10-13',
    dateLabel: '1897年10月13日',
    paragraphs: [
      '庭の窓から、見覚えのある景色が見えた。石造りの花壇と、細く伸びた柳の木。',
      '私は以前にもこの庭に来たことがあるはずだと説明したが、アルベールは初めて訪れた場所だと言う。なぜ彼は、私が忘れていることを知っているのだろう。',
    ],
  },
  {
    id: 'clara-3',
    dateIso: '1898-02-04',
    dateLabel: '1898年2月4日',
    paragraphs: [
      '今日は庭に出た。彼は、私が以前にも同じ話をしたと言う。',
      '彼と歩いていると、自分の記憶よりも彼の言葉のほうが確かなもののように思えてしまう。同じ会話が、もう何度も繰り返されている気がする。',
    ],
    revisitAddition: '私は、これを初めて書いているはずだ。',
  },
  {
    id: 'clara-4',
    dateIso: '1898-02-06',
    dateLabel: '1898年2月6日',
    paragraphs: [
      '誰かが私を訪ねてきた。玄関で交わした挨拶と、低い声だけは記憶に残っているのに、名前だけがどうしても浮かばない。',
      'アルベールに尋ねたが、その人は存在しないと言われた。私の思い違いなのか、それとも誰かが記録を消したのか。',
    ],
  },
];

export const CLARA_SUPPLEMENT_RECORD = {
  code: 'A-0003-B',
  title: '日記添付・別紙照合メモ',
  body: [
    '公式死亡記録（1897年10月）との矛盾は確認されたが、本別紙だけでは「クララが1898年まで生存していた」と断定することはできない。',
    '筆跡の揺れ・綴じ直しの痕跡・紙質の年代差から、以下の複数の可能性が残されている：',
    '① 日記の作成時期そのものが誤記された可能性／② 別の人物による記録が後年移動・合本された可能性／③ 研究記録の一部が日記形式へ書き換えられた可能性／④ 後年の加筆。',
    '※ なお、第二保管室の書簡（A-0004）には、記録の整理番号と実際の出来事の順序が一致しない例が確認されている。',
  ],
};

/**
 * Ver.3.0 Stage 3 Composite Cipher:
 * Extracting character at index (receiptCode last digit - 1) from each letter's
 * archival folio tag, sorted in TRUE CHRONOLOGICAL ORDER (1897 → 1898 → 1902 → 1904),
 * yields strictly: E - A - S - T = "EAST".
 *
 * Notice the trap: sorting by misnumbered filingOrder (1 → 2 → 3 → 4) yields "ATES" (invalid!).
 */
export interface MartaLetterV3 {
  id: string;
  label: string;
  dateIso: string;
  dateLabel: string;
  filingOrderLabel: string; // Intentionally scrambled registry order
  receiptCode: string; // Last digit gives 1-based extraction position (see /preservation)
  folioTag: string; // Archival English filing word
  extractIndex1Based: number; // Must equal last digit of receiptCode
  expectedChar: string;
  paragraphs: string[];
}

export const MARTA_CIPHER_ANSWER = 'EAST';

export const MARTA_LETTERS_V3: MartaLetterV3[] = [
  {
    id: 'marta-1',
    label: '書簡 1',
    dateIso: '1897-11-03',
    dateLabel: '1897年11月3日',
    filingOrderLabel: '原簿登録順 3',
    receiptCode: 'M-094',
    folioTag: 'SILENT',
    extractIndex1Based: 4, // S(1) I(2) L(3) E(4) N(5) T(6) -> E
    expectedChar: 'E',
    paragraphs: [
      '親愛なる友人へ。',
      'あの方は、以前より静かになられました。奥様について尋ねると、いつも同じ答えが返ってきます。「もう心配する必要はない」と。',
      'しかし、あの方が本当にいなくなったのか、それとも誰も語らないだけなのか、私には分からないのです。',
    ],
  },
  {
    id: 'marta-2',
    label: '書簡 2',
    dateIso: '1898-01-17',
    dateLabel: '1898年1月17日',
    filingOrderLabel: '原簿登録順 1',
    receiptCode: 'M-013',
    folioTag: 'ERASURE',
    extractIndex1Based: 3, // E(1) R(2) A(3) S(4) U(5) R(6) E(7) -> A
    expectedChar: 'A',
    paragraphs: [
      '最近、屋敷の中で整理されるものが増えました。写真、手紙、古い記録。それらが少しずつなくなっています。',
      '私は何度も確認しました。確かに、以前はそこにあったのです。主の説明と、屋敷で実際に起きたことが静かに食い違っています。',
    ],
  },
  {
    id: 'marta-3',
    label: '書簡 3',
    dateIso: '1902-06-02',
    dateLabel: '1902年6月2日',
    filingOrderLabel: '原簿登録順 4',
    receiptCode: 'M-103',
    folioTag: 'ABSENT',
    extractIndex1Based: 3, // A(1) B(2) S(3) E(4) N(5) T(6) -> S
    expectedChar: 'S',
    paragraphs: [
      '新しい奥様は、とても穏やかな方です。しかし、東側の壁の向こうにある扉について尋ねられたとき、私は何も答えられませんでした。',
      'あの方からは、決して話してはならないと言われています。',
    ],
  },
  {
    id: 'marta-4',
    label: '書簡 4',
    dateIso: '1904-09-18',
    dateLabel: '1904年9月18日',
    filingOrderLabel: '原簿登録順 2',
    receiptCode: 'M-023',
    folioTag: 'RETAIN',
    extractIndex1Based: 3, // R(1) E(2) T(3) A(4) I(5) N(6) -> T
    expectedChar: 'T',
    paragraphs: [
      'もう、誰を信じればよいのか分かりません。あの方は、すべて正しいことだと言います。医師は、それが間違いだと言います。',
      'けれど、どちらも同じものを見ているようには思えません。あの扉の内側に何が残っているのか、知っている人はもういないのでしょう。',
    ],
  },
];

export const MEDICAL_REPORT_V3 = {
  accession: 'A-0005',
  projectCode: 'HPP-1899',
  author: 'エドワード・グレイ',
  date: '1903年8月14日',
  purpose: '人間が認識する幸福と、過去の経験・記憶・自己認識・対人関係・生活環境との関係について観察する。',
  observations: [
    '対象者の一部において、過去の出来事に対する認識の揺らぎが確認された。ただし、本人の自発的な忘却であるか、周囲による情報選択・証言統制・環境管理の影響であるかについては判断できない。',
    '記憶・自己認識の変化は、対人関係の再構成と同期して生じる傾向がある。',
  ],
  ethicalQuestion:
    '研究責任者は、対象者の幸福感を優先するべきだと考えている。私はその判断に疑問を持つ。本人が事実を知らず幸福を感じている場合、それを維持することが本当に本人の利益なのか。',
  e04Note:
    '対象者 E-04 は、他の対象者（C-01〜C-03）とは異なる反応を示している。彼女は繰り返し提示された説明を受け入れながらも、微細な違和感を手元に記録し続けている。',
  cipherHintNote:
    '注記：使用人マルタの書簡（A-0004）については、原簿登録順が実際の出来事と入れ替わっている。照合を行う際は「登録順」ではなく、必ず「作成日付順（1897→1898→1902→1904）」に配列すること。',
};

export const ALBERT_NOTE_CONTENT = {
  accession: 'A-0002-N',
  date: '1903年11月（推定）',
  author: 'アルベール・ヴァレリー',
  quote: '人間は事実によって幸福になるのではない。事実をどのように受け止めるかによって幸福になる。',
  memo: '知らないことによって守られる幸福も存在する。私はその可能性を否定しない。',
  body: [
    '私が彼女たちから取り上げたものは、苦痛を生む記録だけだ。事実をすべて開示することが誠実だという考えは、結果として誰を救うのか。',
    '私は対象者を苦しめるためにこの計画を始めたのではない。穏やかな日常を維持することこそが目的だった。',
    '——ただし、私が彼女たちに「選ぶ権利」を与えなかったことだけは、記録に残しておく。',
  ],
};

export const EDWARD_REPORT_CONTENT = {
  accession: 'A-0005-E',
  date: '1904年春（推定）',
  author: 'エドワード・グレイ',
  addendum: '知らないことを本人が望んでいるかどうかは、誰が判断するのだろうか。',
  regretParagraphs: [
    '私はアルベールの手法を批判してきた。情報の隠蔽も、生活環境の管理も、医学的倫理から逸脱していたと言える。',
    'しかし、私自身もまた、1899年の計画発足時から協力者として報告書を提出し続けてきた。私は研究への加担責任から逃れようとし、最後まで彼女に直接すべてを告げることはなかった。',
    '彼女の幸福を守ることが正しかったのか、すべてを知らせることが正しかったのか。私には答えを出せなかった。',
  ],
  e09Warning:
    'ここまで読んだあなたへ。——もしあなたが研究記録の先にある部屋へ進もうとしているなら、一度立ち止まってほしい。これ以上、彼女の記憶の扉を開けないでほしい。……もっとも、最後まで手を止めなかった私には、あなたを止める資格などないのだが。',
};

export const RESEARCH_SUBJECTS_V3 = [
  { code: 'C-01', name: 'クララ', period: '1894–1898?', status: '観察終了', detail: '公式死亡記録と日記日付に矛盾。' },
  { code: 'C-02', name: '記録欠損', period: '1899–1900', status: '記録不完全', detail: '照合用の原簿が失われている。' },
  { code: 'C-03', name: '非公開', period: '1900–1902', status: '観察終了', detail: '詳細記録は閲覧制限対象。' },
  { code: 'E-04', name: 'エレーヌ', period: '1902–1904', status: '未完了', detail: '最終段階の観察対象。他対象者と異なる反応を確認。' },
];

export interface PuzzleMeta {
  id: 's1' | 's2' | 's3' | 's4' | 's5' | 's6' | 's7' | 's8';
  number: number;
  title: string;
  pageRoute: string;
  hints: [string, string, string];
}

export const PUZZLE_LIST: PuzzleMeta[] = [
  {
    id: 's1',
    number: 1,
    title: '第1段階：存在しない資料',
    pageRoute: '/archive/inventory',
    hints: [
      'トップのお知らせ・更新履歴（2026/12/20）と収蔵資料一覧の番号を見比べてください。',
      'A-0001〜A-0006 までが公開されていますが、欠番扱いとなっている7番目の番号に注目してください。',
      '所蔵台帳の照会欄に「A-0007」と入力してください。',
    ],
  },
  {
    id: 's2',
    number: 2,
    title: '第2段階：死者の日記',
    pageRoute: '/documents/clara',
    hints: [
      '「邸宅の歴史」にある公式年表と、「クララの日記（A-0003）」の日付を比べてください。',
      'クララは公式記録上1897年10月に病死していますが、日記には翌年の記述が2件残っています。',
      'そのうち最初の矛盾日「1898-02-04」を照合欄に入力してください。',
    ],
  },
  {
    id: 's3',
    number: 3,
    title: '第3段階：四通の書簡',
    pageRoute: '/documents/marta',
    hints: [
      'マルタの書簡（A-0004）だけでなく、「資料保存規定」と「医師の研究報告（A-0005）」を確認してください。',
      '医師の報告には「登録順ではなく日付順（1897→1898→1902→1904）」で並べるよう注記があります。保存規定に従い、管理番号の末尾の桁を各英字タグの文字位置として抽出します。',
      'SILENTの4文字目(E)、ERASUREの3文字目(A)、ABSENTの3文字目(S)、RETAINの3文字目(T) を繋げると「EAST」になります。',
    ],
  },
  {
    id: 's4',
    number: 4,
    title: '第4段階：存在しない部屋',
    pageRoute: '/documents/plan-c',
    hints: [
      '図面A（公式平面図）、図面B（修繕図面）、図面C（家具・設備配置図）の3枚を照合してください。',
      '図面Bには2つの余白候補（北西Wと北東E）がありますが、図面Cを見ると北西Wは配管・煙突ダクトと判明します。第3段階の答え「EAST」も方角の手掛かりです。',
      '図面Cの北東区画（書庫の東側）に隠れた区画番号は「07」です。',
    ],
  },
  {
    id: 's5',
    number: 5,
    title: '第5段階：研究対象者',
    pageRoute: '/research/subjects',
    hints: [
      'HPP-1899の「対象者一覧」と「観察記録」、「医師の研究報告（A-0005）」を照合してください。',
      '唯一「未完了」の状態で最終段階に関わった対象者番号を探してください。',
      '解答は「E-04」です。',
    ],
  },
  {
    id: 's6',
    number: 6,
    title: '第6段階：幸福の定義',
    pageRoute: '/research/restricted',
    hints: [
      '「アルベールの研究メモ」と「エドワードの追記」、研究計画「HPP-1899」の英語名称を確認してください。',
      '「幸福認識研究計画（Happiness Perception Project）」の中心概念を英単語で表してください。',
      '認証パスワードは「HAPPINESS」です（大文字小文字は区別しません）。',
    ],
  },
  {
    id: 's7',
    number: 7,
    title: '第7段階：第七保管室（総合照合）',
    pageRoute: '/research/restricted',
    hints: [
      'これまでに得た「欠番資料番号」「方角」「未記載区画番号」「最終段階対象者番号」の4つを組み合わせます。',
      '第1段階・第3段階・第4段階・第5段階の答えを順番に思い出してください。',
      'それぞれ「A-0007」「EAST」「07」「E-04」を入力すると第七保管室へ移動します。',
    ],
  },
  {
    id: 's8',
    number: 8,
    title: '第8段階：最後の選択',
    pageRoute: '/visitor',
    hints: [
      'エレーヌの手紙と手書きの追記、エドワードの記録を読み終えたうえで、最終の問いに向き合ってください。',
      'この問いに正解・不正解はありません。',
      '4つの選択肢のうち、今のあなたの気持ちに近いものを選んでください。',
    ],
  },
];

export const FINAL_CHOICES_V3 = [
  {
    id: 'right',
    label: '真実を知る権利があると思ったから',
    beforeClosing:
      'あなたは「知る権利」という正しい名前を、この扉の鍵にしました。しかし、誰かが守ろうとした沈黙よりも、あなたの権利は優先されるべきだったのでしょうか。',
    afterClosing: 'あなたが求めた「正しさ」の向こう側で、誰かの日常だけが静かに失われました。',
  },
  {
    id: 'curiosity',
    label: '単純に知りたかったから',
    beforeClosing:
      '好奇心は、もっとも率直で、もっとも止めにくい衝動です。研究を始めたアルベールもまた、最初はただ「観察したかった」だけなのかもしれません。',
    afterClosing: '「知りたかった」という理由が、記録を開くのに十分な免罪符になるのかどうかは、ここには記されていません。',
  },
  {
    id: 'save',
    label: 'エレーヌを救いたかったから',
    beforeClosing:
      '「救いたかった」という善意を、あなたは疑わなかったかもしれません。けれど、救うことを決めたのも、彼女に尋ねなかったのも、やはりあなたでした。',
    afterClosing: '幸福を守ろうとしたアルベールと、真実で救おうとしたあなた。二つの善意は、同じ場所で交差しています。',
  },
  {
    id: 'ending',
    label: '物語の結末を知りたかったから',
    beforeClosing:
      'あなたはこれを、終わりのある物語として読み進めました。けれども、記録を残された側にとって、それは今も閉じられない生活の続きだったのかもしれません。',
    afterClosing: '結末を見届けたあとも、あなたの閲覧番号 R-001 だけは、ここに記録されたままです。',
  },
] as const;

export const ARCHIVE_PHOTOGRAPHS = [
  {
    id: 'p1',
    title: 'アルベール邸 正面外観',
    code: 'PH-1892-01',
    src: ARCHIVE_IMAGES.mansion,
    caption: '1892年竣工直後に撮影された北東角・正面ファサードの銀塩写真。',
    e02Note: '※再照合注記：2階の尖頭窓の数と、図面A（1892年）の開口部配置に1箇所の不一致を確認中。',
  },
  {
    id: 'p2',
    title: 'アルベール・ヴァレリー 肖像',
    code: 'PH-1894-02',
    src: ARCHIVE_IMAGES.albert,
    caption: '1890年代中頃に撮影されたスタジオ肖像写真。',
    e02Note: '※再照合注記：裏面の日付インクのみ後年の筆記具で上書きされている。',
  },
  {
    id: 'p3',
    title: 'クララ・ヴァレリー 肖像',
    code: 'PH-1894-03',
    src: ARCHIVE_IMAGES.clara,
    caption: '婚姻前後に撮影されたと推定される肖像写真。',
    e02Note: '※再照合注記：撮影台帳の備考欄が1行分だけ物理的に切除されている。',
  },
  {
    id: 'p4',
    title: 'エレーヌ・ヴァレリー 肖像',
    code: 'PH-1902-04',
    src: ARCHIVE_IMAGES.helene,
    caption: '1902年撮影の肖像写真（パリ写真館印あり）。',
    e02Note: '※再照合注記：他の写真と異なり、保存フォルダが「E-04」として単独管理されていた。',
  },
];

export const HELENE_COMPARISON = {
  earlierExcerpt: {
    source: '資料断片 E-04-M（1903年秋・手帳控えと推定）',
    text: '「中庭のバラの配置が、昨日の記憶と少しだけ違う気がする。彼に尋ねると、私が疲れているだけだと穏やかに笑う。確かに、ここで過ごす日々は静かで幸福なはずなのに、書庫の奥の鍵束を見るたび、何か大切な言葉を思い出せなくなる。」',
    styleNote:
      '筆跡は整っているが、後半にかけてインクの濃淡と筆圧に揺らぎがある。最終書簡の文体との異同は照合継続中。',
  },
};

