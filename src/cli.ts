#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { createRepoCommand } from './commands/create-repo';
import { agentCheckCommand } from './commands/agent-check';

const program = new Command();

program
  .name('ai-utils-github')
  .description('AI Utils GitHub - A comprehensive CLI tool for GitHub operations')
  .version('1.0.0');

// Register commands
createRepoCommand(program);
agentCheckCommand(program);

// Help command
program
  .command('help')
  .description('Show help information')
  .action(() => {
    console.log(chalk.blue('\n🚀 AI Utils GitHub - Available Commands:\n'));
    console.log(chalk.cyan('Repository Operations:'));
    console.log('  create-repo              Create a new GitHub repository');
    console.log('  create-repo-interactive  Interactive mode for creating repository');
    console.log('');
    console.log(chalk.cyan('Development Tools:'));
    console.log('  agent-check             Run agent check (build project)');
    console.log('');
    console.log(chalk.cyan('Usage Examples:'));
    console.log('  ai-utils-github create-repo --name "my-project" --description "My awesome project"');
    console.log('  ai-utils-github create-repo-interactive');
    console.log('  ai-utils-github agent-check');
    console.log('');
    console.log(chalk.gray('For more information, use: ai-utils-github <command> --help'));
  });

// Parse command line arguments
program.parse();

export { program };