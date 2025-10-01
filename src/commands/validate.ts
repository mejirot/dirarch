import { parseYamlFile } from '../core/yaml-parser.js'
import { validateStructure, validateS3Structure } from '../core/validator.js'

/**
 * YAMLファイルの構造を検証する
 *
 * @param yamlPath YAMLファイルパス
 * @param s3Mode S3検証モード
 */
export function validateCommand(yamlPath: string, s3Mode: boolean = false): void {
  try {
    const nodes = parseYamlFile(yamlPath)
    const result = s3Mode ? validateS3Structure(nodes) : validateStructure(nodes)

    if (result.valid) {
      console.log('✓ 検証成功: 問題は見つかりませんでした')
    } else {
      console.error(`✗ 検証失敗: ${result.errors.length}件のエラーが見つかりました\n`)
      result.errors.forEach((error, index) => {
        console.error(`${index + 1}. [${error.type}] ${error.message}`)
        if (error.path) {
          console.error(`   パス: ${error.path}`)
        }
      })
      process.exit(1)
    }
  } catch (error) {
    console.error('検証エラー:', error instanceof Error ? error.message : String(error))
    process.exit(1)
  }
}
