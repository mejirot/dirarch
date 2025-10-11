# dirarch

ディレクトリ構造設計ツール - S3などのディレクトリ構造を簡易記法で記述し、YAMLで管理

## 特徴

- 📝 **簡易記法**: インデントとコメントで直感的に記述
- 🔄 **YAML変換**: 構造化されたYAML形式に変換
- 🌳 **Tree表示**: 視覚的なツリー表示で確認
- 📋 **パスリスト出力**: 各種ツールで使いやすいパス一覧
- 📁 **ディレクトリ作成**: YAMLからディレクトリ構造を実際に作成
- ✅ **検証機能**: 重複や命名規則をチェック
- 🚀 **S3対応**: S3の命名規則に対応した検証

## インストール

```bash
npm install
npm run build
```

## 使い方

### 1. 簡易記法でディレクトリ構造を記述

`my-structure.txt` を作成:

```
data  # データ保存用ルート
  raw  # 加工前の生データ
    2024  # 2024年度データ
    2025  # 2025年度データ
  processed  # 加工済みデータ
    daily  # 日次処理結果
    monthly  # 月次集計結果
```

### 2. YAMLに変換

```bash
node dist/cli.js convert my-structure.txt -o structure.yaml
```

生成されるYAML:

```yaml
structure:
  - path: data
    description: データ保存用ルート
    children:
      - path: raw
        description: 加工前の生データ
        children:
          - path: "2024"
            description: 2024年度データ
          - path: "2025"
            description: 2025年度データ
      - path: processed
        description: 加工済みデータ
        children:
          - path: daily
            description: 日次処理結果
          - path: monthly
            description: 月次集計結果
```

### 3. Tree形式で表示

```bash
node dist/cli.js show structure.yaml
```

出力:

```
data/ - データ保存用ルート
├── raw/ - 加工前の生データ
│   ├── 2024/ - 2024年度データ
│   └── 2025/ - 2025年度データ
└── processed/ - 加工済みデータ
    ├── daily/ - 日次処理結果
    └── monthly/ - 月次集計結果
```

### 4. パスリスト出力

```bash
node dist/cli.js export structure.yaml --format paths
```

出力:

```
data
data/raw
data/raw/2024
data/raw/2025
data/processed
data/processed/daily
data/processed/monthly
```

### 5. ディレクトリ構造を実際に作成

```bash
# ドライラン（確認のみ）
node dist/cli.js create structure.yaml --dry-run -o ./output

# 実際に作成
node dist/cli.js create structure.yaml -o ./output
```

出力:

```
作成先: /path/to/output
  /path/to/output/data - データ保存用ルート
  /path/to/output/data/raw - 加工前の生データ
  /path/to/output/data/raw/2024 - 2024年度データ
  ...
✓ 完了: 22個のディレクトリを作成しました
```

### 6. 構造を検証

```bash
# 基本検証
node dist/cli.js validate structure.yaml

# S3命名規則で検証
node dist/cli.js validate structure.yaml --s3
```

## コマンド

### convert

簡易記法ファイルをYAMLに変換

```bash
node dist/cli.js convert <input> -o <output>
```

### show

YAMLファイルの内容をTree形式で表示

```bash
node dist/cli.js show <yaml>
```

### export

YAMLファイルを指定された形式で出力

```bash
node dist/cli.js export <yaml> --format <format>
```

利用可能な形式:
- `tree`: Tree形式（デフォルト）
- `paths`: パスリスト
- `markdown`: Markdown形式（未実装）
- `aws-cli`: AWS CLIコマンド（未実装）
- `terraform`: Terraform HCL（未実装）

### validate

YAMLファイルの構造を検証

```bash
node dist/cli.js validate <yaml> [--s3]
```

オプション:
- `--s3`: S3の命名規則で検証

### create

YAMLファイルからディレクトリ構造を実際に作成

```bash
node dist/cli.js create <yaml> [-o <dir>] [--dry-run]
```

オプション:
- `-o, --output <dir>`: 作成先ディレクトリ（デフォルト: カレントディレクトリ）
- `--dry-run`: ドライラン（実際には作成せず、作成予定のみ表示）

## 簡易記法のルール

- インデント: スペース2つで1レベル
- 説明: `#` の後に記述
- パス名: `/` は省略可能（自動的に付与される）
- 空行とコメント行（行頭が `#`）はスキップされる

例:

```
# これはコメント行
root  # ルートディレクトリ
  sub1  # サブディレクトリ1
    child  # 子ディレクトリ
  sub2  # サブディレクトリ2

# 空行も問題なし
another-root  # 別のルート
```

## プロジェクト構造

```
dirarch/
├── src/
│   ├── core/           # コア機能
│   ├── renderers/      # 出力レンダラー
│   ├── commands/       # CLIコマンド
│   ├── cli.ts          # CLIエントリポイント
│   └── index.ts        # ライブラリエクスポート
├── examples/           # サンプルファイル
├── docs/               # ドキュメント
└── dist/               # ビルド出力
```

## ライブラリとしての使用

```typescript
import {
  parseSimpleNotation,
  convertToYaml,
  parseYamlFile,
  renderTree,
  renderPaths,
  validateStructure,
} from 'dirarch'

// 簡易記法をパース
const nodes = parseSimpleNotation(content)

// YAMLに変換
const yaml = convertToYaml(nodes)

// YAMLから読み込み
const nodesFromYaml = parseYamlFile('structure.yaml')

// Tree表示
const tree = renderTree(nodes)

// パスリスト
const paths = renderPaths(nodes)

// 検証
const result = validateStructure(nodes)
```

## 開発

```bash
# 依存パッケージのインストール
npm install

# ビルド
npm run build

# 型チェック
npm run typecheck

# 開発モード（watch）
npm run dev
```

## 今後の予定

- Phase 2: Markdown出力、AWS CLI出力
- Phase 3: Terraform HCL出力、双方向変換、Webエディタ

## ライセンス

MIT
