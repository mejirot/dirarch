import { parseYamlFile } from '../core/yaml-parser.js'
import { renderTree } from '../renderers/tree-renderer.js'

/**
 * YAMLファイルの内容をTree形式で表示する
 *
 * @param yamlPath YAMLファイルパス
 */
export function showCommand(yamlPath: string): void {
  try {
    const nodes = parseYamlFile(yamlPath)
    const tree = renderTree(nodes)
    console.log(tree)
  } catch (error) {
    console.error('表示エラー:', error instanceof Error ? error.message : String(error))
    process.exit(1)
  }
}
