import yaml from 'js-yaml'
import type { DirectoryNode, DirectoryStructure } from './types.js'

/**
 * DirectoryNodeの配列をYAML文字列に変換する
 *
 * @param nodes ディレクトリノードの配列
 * @returns YAML文字列
 */
export function convertToYaml(nodes: DirectoryNode[]): string {
  const structure: DirectoryStructure = {
    structure: nodes,
  }

  return yaml.dump(structure, {
    indent: 2,
    lineWidth: -1, // 行の折り返しを無効化
    noRefs: true, // 参照を使用しない
    sortKeys: false, // キーをソートしない
  })
}

/**
 * YAML文字列をDirectoryNodeの配列に変換する
 *
 * @param yamlContent YAML文字列
 * @returns ディレクトリノードの配列
 */
export function convertFromYaml(yamlContent: string): DirectoryNode[] {
  const parsed = yaml.load(yamlContent) as DirectoryStructure

  if (!parsed || typeof parsed !== 'object' || !('structure' in parsed)) {
    throw new Error('Invalid YAML format: missing "structure" key')
  }

  if (!Array.isArray(parsed.structure)) {
    throw new Error('Invalid YAML format: "structure" must be an array')
  }

  return parsed.structure
}
