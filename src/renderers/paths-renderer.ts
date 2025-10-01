import type { DirectoryNode } from '../core/types.js'

/**
 * ディレクトリツリーをパスリスト形式で出力する
 *
 * @param nodes ディレクトリノードの配列
 * @param separator パス区切り文字（デフォルト: '/'）
 * @returns パスリストの文字列
 */
export function renderPaths(nodes: DirectoryNode[], separator: string = '/'): string {
  const paths: string[] = []

  function collectPaths(node: DirectoryNode, parentPath: string): void {
    const currentPath = parentPath ? `${parentPath}${separator}${node.path}` : node.path

    paths.push(currentPath)

    if (node.children && node.children.length > 0) {
      node.children.forEach((child) => collectPaths(child, currentPath))
    }
  }

  nodes.forEach((node) => collectPaths(node, ''))

  return paths.join('\n')
}
