import type { DirectoryNode } from './types.js'

/**
 * 簡易記法の1行を表す型
 */
interface ParsedLine {
  /** インデントレベル（スペース2つで1レベル） */
  level: number
  /** パス名 */
  path: string
  /** 説明（# の後） */
  description?: string
  /** 元の行番号（エラー表示用） */
  lineNumber: number
}

/**
 * 簡易記法をパースする
 *
 * フォーマット:
 * ```
 * data/  # データ保存用ルート
 *   raw/  # 加工前の生データ
 *     2024/  # 2024年度データ
 * ```
 *
 * @param content 簡易記法の文字列
 * @returns パースされたディレクトリノードの配列
 */
export function parseSimpleNotation(content: string): DirectoryNode[] {
  const lines = content.split('\n')
  const parsedLines: ParsedLine[] = []

  // 各行をパース
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const lineNumber = i + 1

    // 空行とコメント行をスキップ
    if (!line.trim() || line.trim().startsWith('#')) {
      continue
    }

    const parsedLine = parseLine(line, lineNumber)
    if (parsedLine) {
      parsedLines.push(parsedLine)
    }
  }

  // ツリー構造を構築
  return buildTree(parsedLines)
}

/**
 * 1行をパースする
 */
function parseLine(line: string, lineNumber: number): ParsedLine | null {
  // インデントレベルを計算
  const indent = line.match(/^(\s*)/)?.[1] ?? ''
  const level = Math.floor(indent.length / 2)

  // パスと説明を分離
  const content = line.trim()
  const parts = content.split('#')

  if (parts.length === 0 || !parts[0].trim()) {
    return null
  }

  const path = parts[0].trim().replace(/\/$/, '') // 末尾の / を削除
  const description = parts.length > 1 ? parts.slice(1).join('#').trim() : undefined

  return {
    level,
    path,
    description,
    lineNumber,
  }
}

/**
 * パースされた行からツリー構造を構築する
 */
function buildTree(lines: ParsedLine[]): DirectoryNode[] {
  if (lines.length === 0) {
    return []
  }

  const root: DirectoryNode[] = []
  const stack: { node: DirectoryNode; level: number }[] = []

  for (const line of lines) {
    const node: DirectoryNode = {
      path: line.path,
      description: line.description,
    }

    // レベル0（ルート）
    if (line.level === 0) {
      root.push(node)
      stack.length = 0
      stack.push({ node, level: 0 })
      continue
    }

    // スタックから適切な親を見つける
    while (stack.length > 0 && stack[stack.length - 1].level >= line.level) {
      stack.pop()
    }

    if (stack.length === 0) {
      // 親が見つからない場合はルートに追加
      root.push(node)
      stack.push({ node, level: line.level })
    } else {
      // 親ノードに子として追加
      const parent = stack[stack.length - 1].node
      if (!parent.children) {
        parent.children = []
      }
      parent.children.push(node)
      stack.push({ node, level: line.level })
    }
  }

  return root
}
