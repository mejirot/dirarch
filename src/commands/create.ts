import { mkdirSync, existsSync } from 'fs'
import { join, resolve } from 'path'
import { parseYamlFile } from '../core/yaml-parser.js'
import type { DirectoryNode } from '../core/types.js'

/**
 * YAMLファイルからディレクトリ構造を実際に作成する
 *
 * @param yamlPath YAMLファイルパス
 * @param outputDir 出力先ディレクトリ（デフォルト: カレントディレクトリ）
 * @param dryRun ドライラン（実際には作成しない）
 */
export function createCommand(
  yamlPath: string,
  outputDir: string = '.',
  dryRun: boolean = false
): void {
  try {
    const nodes = parseYamlFile(yamlPath)
    const baseDir = resolve(outputDir)

    console.log(`作成先: ${baseDir}`)
    if (dryRun) {
      console.log('ドライランモード: 実際にはディレクトリを作成しません\n')
    }

    let createdCount = 0

    function createDirectory(node: DirectoryNode, parentPath: string): void {
      const currentPath = join(parentPath, node.path)

      // ディレクトリの説明を表示
      const description = node.description ? ` - ${node.description}` : ''
      console.log(`  ${dryRun ? '[DRY RUN] ' : ''}${currentPath}${description}`)

      // 実際にディレクトリを作成
      if (!dryRun) {
        if (existsSync(currentPath)) {
          console.log(`    ⚠ すでに存在します`)
        } else {
          mkdirSync(currentPath, { recursive: true })
          createdCount++
        }
      } else {
        createdCount++
      }

      // 子ディレクトリを再帰的に作成
      if (node.children && node.children.length > 0) {
        node.children.forEach((child) => createDirectory(child, currentPath))
      }
    }

    nodes.forEach((node) => createDirectory(node, baseDir))

    console.log(
      `\n${dryRun ? '[DRY RUN] ' : ''}✓ 完了: ${createdCount}個のディレクトリ${dryRun ? 'を作成予定' : 'を作成しました'}`
    )
  } catch (error) {
    console.error('作成エラー:', error instanceof Error ? error.message : String(error))
    process.exit(1)
  }
}
