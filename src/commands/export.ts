import { parseYamlFile } from '../core/yaml-parser.js'
import { renderTree } from '../renderers/tree-renderer.js'
import { renderPaths } from '../renderers/paths-renderer.js'
import type { OutputFormat } from '../core/types.js'

/**
 * YAMLファイルを指定された形式で出力する
 *
 * @param yamlPath YAMLファイルパス
 * @param format 出力形式
 */
export function exportCommand(yamlPath: string, format: OutputFormat): void {
  try {
    const nodes = parseYamlFile(yamlPath)

    let output: string

    switch (format) {
      case 'tree':
        output = renderTree(nodes)
        break
      case 'paths':
        output = renderPaths(nodes)
        break
      case 'markdown':
        // TODO: Phase 2で実装
        console.error('Markdown形式は未実装です')
        process.exit(1)
      case 'aws-cli':
        // TODO: Phase 2で実装
        console.error('AWS CLI形式は未実装です')
        process.exit(1)
      case 'terraform':
        // TODO: Phase 3で実装
        console.error('Terraform形式は未実装です')
        process.exit(1)
      default:
        console.error(`未対応の出力形式: ${format}`)
        process.exit(1)
    }

    console.log(output)
  } catch (error) {
    console.error('出力エラー:', error instanceof Error ? error.message : String(error))
    process.exit(1)
  }
}
