import { readFileSync } from 'fs'
import { convertFromYaml } from './converter.js'
import type { DirectoryNode } from './types.js'

/**
 * YAMLファイルを読み込んでパースする
 *
 * @param filePath YAMLファイルのパス
 * @returns ディレクトリノードの配列
 */
export function parseYamlFile(filePath: string): DirectoryNode[] {
  const content = readFileSync(filePath, 'utf-8')
  return convertFromYaml(content)
}

/**
 * YAML文字列をパースする
 *
 * @param content YAML文字列
 * @returns ディレクトリノードの配列
 */
export function parseYamlContent(content: string): DirectoryNode[] {
  return convertFromYaml(content)
}
