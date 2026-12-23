# WebARG『第七の扉 — THE ROOM THAT SHOULD NOT EXIST』Ver.3.0
## 制作側内部資料：完全攻略・解答・計算表・GitHub Pages公開手順

※ 本ファイルは制作側参照用であり、プレイヤー向けUIには一切リンクされていません。

---

## 1. 全8段階 解答一覧

| 段階 | タイトル | 対象ページ | 正解 |
|---|---|---|---|
| 第1段階 | 存在しない資料 | `/archive/inventory` | `A-0007` |
| 第2段階 | 死者の日記 | `/documents/clara` | `1898-02-04` |
| 第3段階 | 四通の書簡 | `/documents/marta` | `EAST` |
| 第4段階 | 存在しない部屋 | `/documents/plan-c` | `07` |
| 第5段階 | 研究対象者 | `/research/subjects` | `E-04` |
| 第6段階 | 幸福の定義 | `/research/restricted` | `HAPPINESS` |
| 第7段階 | 第七保管室（総合照合） | `/research/restricted` | `A-0007` / `EAST` / `07` / `E-04` |
| 第8段階 | 最後の選択 | `/visitor` | 正解なし（4択・各選択肢で前後文章が変化） |

---

## 2. 第3段階 複合暗号（`EAST`）計算証明表

### 規則の分散配置
1. **`/preservation`（資料保存規定 第4条）**: 各書簡の管理番号（`M-094` 等）の **末尾の桁** を1始まりの文字位置として、原簿の `FOLIO` タグから1文字を抽出する。
2. **`/documents/medical-report`（A-0005 追記）**: 原簿登録順と実際の日付順が入れ替わっているため、必ず **作成日付順（1897→1898→1902→1904）** で配列する。

### 正解順（日付順）
| 日付 | 書簡 | 誤った登録順 | 管理番号 | 末尾の桁 | FOLIOタグ | 抽出文字 |
|---|---|---|---|---|---|---|
| 1897-11-03 | 書簡 1 | 原簿登録順 3 | `M-094` | `4` | `SILENT` | **`E`** (S-I-L-**E**-N-T) |
| 1898-01-17 | 書簡 2 | 原簿登録順 1 | `M-013` | `3` | `ERASURE` | **`A`** (E-R-**A**-S-U-R-E) |
| 1902-06-02 | 書簡 3 | 原簿登録順 4 | `M-103` | `3` | `ABSENT` | **`S`** (A-B-**S**-E-N-T) |
| 1904-09-18 | 書簡 4 | 原簿登録順 2 | `M-023` | `3` | `RETAIN` | **`T`** (R-E-**T**-A-I-N) |

→ 結合結果：**`EAST`**（誤った原簿登録順で並べると `ATES` となり不正解判定）

※ `src/lib/archiveLogic.test.ts` の単体テストにて両方の出力を厳密検証済み。

---

## 3. 正規攻略ルート

1. `/` → `/news` → `/archive` → `/archive/inventory` で欠番 **`A-0007`** を入力（第1段階クリア）
2. `/history` の年表と `/documents/clara` の日記を比較し **`1898-02-04`** を入力（第2段階クリア／別紙 `A-0003-B` 開放・E04 有効化）
3. `/documents/marta`・`/preservation`・`/documents/medical-report` を照合し、日付順で **`EAST`** を入力（第3段階クリア・E03 有効化）
4. `/documents/plan-a`・`/documents/plan-b`（候補W/E）・`/documents/plan-c`（W=配管ダクト D-01, E=施錠棚）を比較し **`07`** を入力（第4段階クリア・E05 有効化）
5. `/research/overview`・`/research/observations`・`/research/subjects` を照合し **`E-04`** を入力（第5段階クリア・E08 クララ日記再訪文追加）
6. `/documents/alber-note`・`/documents/edward-report` を読んだうえで `/research/restricted` に **`HAPPINESS`** を入力（第6段階クリア・E07/E09 有効化）
7. 同画面の総合照合で **`A-0007` / `EAST` / `07` / `E-04`** を入力 → `/room-07` へ移動（E10 ナビ消失・E11 スキップ可能な表示演出）
8. `/visitor` で4つの選択肢から回答 → E12 の個別文章とともに「第七の扉は、内側から施錠されました。」を表示

---

## 4. 必須演出（E01〜E12）一覧

- `E01`: `/documents/clara` 初回閲覧時の微細な文字の揺らぎ
- `E02`: 3資料以上閲覧後、`/archive/photographs` に再照合注記が出現
- `E03`: 第3段階クリア後、`/archive/architecture` に未登録区画リンクが出現
- `E04`: 第2段階クリアまたは隠しURLアクセス後、`/404` に照合検出ログが出現
- `E05`: 第4段階クリア後、`/news` およびトップお知らせに「日時不明」の更新が追記
- `E06`: 研究資料閲覧後、`/access-log`（`R-001 外部閲覧者`）が開放
- `E07`: 第6段階認証成功後、スキップ可能なログ記録通知を表示
- `E08`: 第5段階クリア後、`/documents/clara` の 1898-02-04 に「私は、これを初めて書いているはずだ。」を追加
- `E09`: 第6段階クリア後、`/documents/edward-report` に閲覧者 `R-001` 宛の警告文を追加
- `E10`: 第7段階クリア後、`/room-07` および `/visitor` で通常ナビゲーションを非表示化
- `E11`: `/room-07` 入室時、手紙の段階表示演出（即時「すべて表示」スキップ対応）
- `E12`: `/visitor` 回答後、選択した理由に応じた前後の文章を挿入

---

## 5. GitHub Pages 公開手順（サブパス対応）

本サイトはハッシュルーティング（`#/...`）を採用しているため、リポジトリ名付きサブパス（`https://<user>.github.io/<repo>/`）でもページ遷移や `localStorage` 保存が崩れずに動作します。

1. `npm run build` で `dist/` を生成
2. GitHub Actions（`actions/deploy-pages`）または `dist/` の中身を `gh-pages` ブランチへ配置
3. Repository Settings → Pages → Build and deployment から公開
4. ※ 認証語 `HAPPINESS` はクライアント側の物語演出であり、実際のセキュリティ保護ではありません。
