import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { spawn } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';

export function agentCheckCommand(program: Command) {
  program
    .command('agent-check')
    .description('Run agent check (build project)')
    .option('--script <script>', 'Custom script to run', 'build')
    .option('--package-manager <pm>', 'Package manager to use (npm, pnpm, yarn)', 'pnpm')
    .action(async (options) => {
      try {
        await runAgentCheck(options);
      } catch (error) {
        console.error(chalk.red('Error:'), error instanceof Error ? error.message : String(error));
        process.exit(1);
      }
    });
}

async function runAgentCheck(options: { script: string; packageManager: string }): Promise<void> {
  console.log(chalk.blue('\n🔍 Running agent check...'));
  
  // Check if package.json exists
  const packageJsonPath = path.join(process.cwd(), 'package.json');
  if (!fs.existsSync(packageJsonPath)) {
    throw new Error('package.json not found in current directory');
  }

  // Read package.json to check if script exists
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  if (!packageJson.scripts || !packageJson.scripts[options.script]) {
    throw new Error(`Script "${options.script}" not found in package.json`);
  }

  const spinner = ora(`Running ${options.packageManager} run ${options.script}...`).start();
  
  return new Promise((resolve, reject) => {
    const child = spawn(options.packageManager, ['run', options.script], {
      stdio: 'inherit',
      shell: true
    });
    
    child.on('exit', (code) => {
      if (code === 0) {
        spinner.succeed(chalk.green('Agent check completed successfully!'));
        resolve();
      } else {
        spinner.fail(chalk.red('Agent check failed!'));
        reject(new Error(`Process exited with code ${code}`));
      }
    });

    child.on('error', (error) => {
      spinner.fail(chalk.red('Agent check failed!'));
      reject(error);
    });
  });
}