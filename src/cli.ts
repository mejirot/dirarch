#!/usr/bin/env node
import { Command } from 'commander'
import { convertCommand } from './commands/convert.js'
import { showCommand } from './commands/show.js'
import { exportCommand } from './commands/export.js'
import { validateCommand } from './commands/validate.js'
import { createCommand } from './commands/create.js'
import type { OutputFormat } from './core/types.js'

const program = new Command()

program
  .name('dirarch')
  .description('ディレクトリ構造設計ツール - 簡易記法とYAMLの相互変換')
  .version('0.1.0')

program
  .command('convert')
  .description('簡易記法ファイルをYAMLに変換')
  .argument('<input>', '入力ファイル（簡易記法）')
  .option('-o, --output <output>', '出力ファイル（YAML）', 'structure.yaml')
  .action((input: string, options: { output: string }) => {
    convertCommand(input, options.output)
  })

program
  .command('show')
  .description('YAMLファイルの内容をTree形式で表示')
  .argument('<yaml>', 'YAMLファイルパス')
  .action((yaml: string) => {
    showCommand(yaml)
  })

program
  .command('export')
  .description('YAMLファイルを指定された形式で出力')
  .argument('<yaml>', 'YAMLファイルパス')
  .option('-f, --format <format>', '出力形式 (tree, paths, markdown, aws-cli, terraform)', 'tree')
  .action((yaml: string, options: { format: string }) => {
    const format = options.format as OutputFormat
    exportCommand(yaml, format)
  })

program
  .command('validate')
  .description('YAMLファイルの構造を検証')
  .argument('<yaml>', 'YAMLファイルパス')
  .option('--s3', 'S3の命名規則で検証', false)
  .action((yaml: string, options: { s3: boolean }) => {
    validateCommand(yaml, options.s3)
  })

program
  .command('create')
  .description('YAMLファイルからディレクトリ構造を実際に作成')
  .argument('<yaml>', 'YAMLファイルパス')
  .option('-o, --output <dir>', '作成先ディレクトリ', '.')
  .option('--dry-run', 'ドライラン（実際には作成しない）', false)
  .action((yaml: string, options: { output: string; dryRun: boolean }) => {
    createCommand(yaml, options.output, options.dryRun)
  })

program.parse()
