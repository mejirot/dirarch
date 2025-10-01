import type { DirectoryNode, ValidationError, ValidationResult } from './types.js'

/**
 * ディレクトリ構造を検証する
 *
 * @param nodes ディレクトリノードの配列
 * @returns 検証結果
 */
export function validateStructure(nodes: DirectoryNode[]): ValidationResult {
  const errors: ValidationError[] = []
  const allPaths = new Set<string>()

  function validateNode(node: DirectoryNode, parentPath: string): void {
    const currentPath = parentPath ? `${parentPath}/${node.path}` : node.path

    // 空のパスチェック
    if (!node.path || node.path.trim() === '') {
      errors.push({
        message: 'パス名が空です',
        path: currentPath,
        type: 'empty-path',
      })
      return
    }

    // 無効な文字チェック（基本的な検証）
    if (/[<>:"|?*\x00-\x1f]/.test(node.path)) {
      errors.push({
        message: `無効な文字が含まれています: ${node.path}`,
        path: currentPath,
        type: 'invalid-name',
      })
    }

    // 重複チェック
    if (allPaths.has(currentPath)) {
      errors.push({
        message: `パスが重複しています: ${currentPath}`,
        path: currentPath,
        type: 'duplicate',
      })
    } else {
      allPaths.add(currentPath)
    }

    // 子ノードの検証
    if (node.children && node.children.length > 0) {
      node.children.forEach((child) => validateNode(child, currentPath))
    }
  }

  nodes.forEach((node) => validateNode(node, ''))

  return {
    valid: errors.length === 0,
    errors,
  }
}

/**
 * S3の命名規則に従って検証する
 *
 * @param nodes ディレクトリノードの配列
 * @returns 検証結果
 */
export function validateS3Structure(nodes: DirectoryNode[]): ValidationResult {
  const errors: ValidationError[] = []

  function validateNode(node: DirectoryNode, parentPath: string): void {
    const currentPath = parentPath ? `${parentPath}/${node.path}` : node.path

    // S3の命名規則チェック
    // - 3-63文字（バケット名の場合）
    // - 英数字、ハイフン、アンダースコア、ピリオドのみ
    // - 連続するピリオド不可
    if (/\.\./.test(node.path)) {
      errors.push({
        message: `連続するピリオドは使用できません: ${node.path}`,
        path: currentPath,
        type: 'invalid-name',
      })
    }

    // 先頭・末尾のハイフン、ピリオドチェック
    if (/^[.-]|[.-]$/.test(node.path)) {
      errors.push({
        message: `パス名の先頭または末尾にハイフンやピリオドは使用できません: ${node.path}`,
        path: currentPath,
        type: 'invalid-name',
      })
    }

    // 子ノードの検証
    if (node.children && node.children.length > 0) {
      node.children.forEach((child) => validateNode(child, currentPath))
    }
  }

  nodes.forEach((node) => validateNode(node, ''))

  // 基本検証も実行
  const basicValidation = validateStructure(nodes)
  errors.push(...basicValidation.errors)

  return {
    valid: errors.length === 0,
    errors,
  }
}
