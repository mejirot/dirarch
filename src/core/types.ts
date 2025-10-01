/**
 * ディレクトリツリーのノードを表す型
 */
export interface DirectoryNode {
  /** パス名（ディレクトリ名またはファイル名） */
  path: string
  /** ノードの説明 */
  description?: string
  /** 子ノード */
  children?: DirectoryNode[]
}

/**
 * YAML構造の最上位型
 */
export interface DirectoryStructure {
  structure: DirectoryNode[]
}

/**
 * 検証エラー
 */
export interface ValidationError {
  /** エラーメッセージ */
  message: string
  /** エラーが発生したパス */
  path?: string
  /** エラーの種類 */
  type: 'duplicate' | 'invalid-name' | 'empty-path' | 'other'
}

/**
 * 検証結果
 */
export interface ValidationResult {
  /** 検証が成功したかどうか */
  valid: boolean
  /** エラーのリスト */
  errors: ValidationError[]
}

/**
 * 出力フォーマット
 */
export type OutputFormat = 'tree' | 'paths' | 'markdown' | 'aws-cli' | 'terraform'
