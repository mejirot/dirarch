import { readFileSync, writeFileSync } from 'fs'
import { parseSimpleNotation } from '../core/simple-parser.js'
import { convertToYaml } from '../core/converter.js'

/**
 * 簡易記法ファイルをYAMLに変換する
 *
 * @param inputPath 入力ファイルパス
 * @param outputPath 出力ファイルパス
 */
export function convertCommand(inputPath: string, outputPath: string): void {
  try {
    // 簡易記法ファイルを読み込み
    const content = readFileSync(inputPath, 'utf-8')

    // パースしてYAMLに変換
    const nodes = parseSimpleNotation(content)
    const yamlContent = convertToYaml(nodes)

    // YAMLファイルに書き込み
    writeFileSync(outputPath, yamlContent, 'utf-8')

    console.log(`✓ 変換完了: ${inputPath} → ${outputPath}`)
  } catch (error) {
    console.error('変換エラー:', error instanceof Error ? error.message : String(error))
    process.exit(1)
  }
}
