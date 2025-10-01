import type { DirectoryNode } from '../core/types.js'

/**
 * ディレクトリツリーをTree形式で表示する
 *
 * @param nodes ディレクトリノードの配列
 * @returns Tree形式の文字列
 */
export function renderTree(nodes: DirectoryNode[]): string {
  const lines: string[] = []

  function renderNode(node: DirectoryNode, prefix: string, isLast: boolean): void {
    // 現在のノードを描画
    const connector = isLast ? '└── ' : '├── '
    const description = node.description ? ` - ${node.description}` : ''
    lines.push(`${prefix}${connector}${node.path}/${description}`)

    // 子ノードを描画
    if (node.children && node.children.length > 0) {
      const childPrefix = prefix + (isLast ? '    ' : '│   ')
      node.children.forEach((child, index) => {
        const childIsLast = index === node.children!.length - 1
        renderNode(child, childPrefix, childIsLast)
      })
    }
  }

  // ルートノードを描画
  nodes.forEach((node) => {
    const description = node.description ? ` - ${node.description}` : ''
    lines.push(`${node.path}/${description}`)

    if (node.children && node.children.length > 0) {
      node.children.forEach((child, childIndex) => {
        const childIsLast = childIndex === node.children!.length - 1
        renderNode(child, '', childIsLast)
      })
    }
  })

  return lines.join('\n')
}
