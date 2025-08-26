#!/usr/bin/env node

import { Command } from 'commander';
import { createRepoCommand } from './commands/createRepo';

const program = new Command();

program
  .name('util-github')
  .description('AI-powered GitHub utilities toolkit')
  .version('1.0.0');

// 添加 createRepo 命令
program.addCommand(createRepoCommand);

// 解析命令行参数
program.parse(process.argv);

// 如果没有提供任何命令，显示帮助信息
if (!process.argv.slice(2).length) {
  program.outputHelp();
}