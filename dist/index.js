#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const createRepo_1 = require("./commands/createRepo");
const program = new commander_1.Command();
program
    .name('util-github')
    .description('AI-powered GitHub utilities toolkit')
    .version('1.0.0');
// 添加 createRepo 命令
program.addCommand(createRepo_1.createRepoCommand);
// 解析命令行参数
program.parse(process.argv);
// 如果没有提供任何命令，显示帮助信息
if (!process.argv.slice(2).length) {
    program.outputHelp();
}
//# sourceMappingURL=index.js.map