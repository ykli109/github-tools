#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import inquirer from 'inquirer';
import ora from 'ora';
import * as path from 'path';
import { GitHubService } from './github-service';
import { GitService } from './git-service';
import { CreateRepoOptions } from './types';

const program = new Command();

program
  .name('github-repo-creator')
  .description('CLI tool for creating GitHub repositories with local initialization')
  .version('1.0.0');

program
  .command('create')
  .description('Create a new GitHub repository')
  .option('-n, --name <name>', 'Repository name')
  .option('-d, --description <description>', 'Repository description')
  .option('-p, --private', 'Create private repository')
  .option('--token <token>', 'GitHub personal access token')
  .option('--username <username>', 'GitHub username')
  .option('--git-name <name>', 'Git user name')
  .option('--git-email <email>', 'Git user email')
  .option('--local-path <path>', 'Local path for repository')
  .action(async (options) => {
    try {
      const config = await getConfiguration(options);
      await createRepository(config);
    } catch (error) {
      console.error(chalk.red('Error:'), error instanceof Error ? error.message : String(error));
      process.exit(1);
    }
  });

program
  .command('interactive')
  .alias('i')
  .description('Interactive mode for creating repository')
  .action(async () => {
    try {
      const config = await interactiveConfiguration();
      await createRepository(config);
    } catch (error) {
      console.error(chalk.red('Error:'), error instanceof Error ? error.message : String(error));
      process.exit(1);
    }
  });

async function getConfiguration(options: any): Promise<CreateRepoOptions> {
  const questions = [];

  console.log('options', options);
  if (!options.name) {
    questions.push({
      type: 'input',
      name: 'name',
      message: 'Repository name:',
      validate: (input: string) => input.trim() !== '' || 'Repository name is required'
    });
  }

  if (!options.description) {
    questions.push({
      type: 'input',
      name: 'description',
      message: 'Repository description:',
      default: ''
    });
  }

  if (!options.token && !process.env.GITHUB_TOKEN) {
    questions.push({
      type: 'password',
      name: 'token',
      message: 'GitHub personal access token:',
      validate: (input: string) => input.trim() !== '' || 'GitHub token is required'
    });
  }

  if (!options.username && !process.env.GITHUB_USER_NAME) {
    questions.push({
      type: 'input',
      name: 'username',
      message: 'GitHub username:',
      validate: (input: string) => input.trim() !== '' || 'GitHub username is required'
    });
  }

  if (!options.gitName && !process.env.GIT_NAME) {
    questions.push({
      type: 'input',
      name: 'gitName',
      message: 'Git user name:',
      validate: (input: string) => input.trim() !== '' || 'Git user name is required'
    });
  }

  if (!options.gitEmail && !process.env.GIT_EMAIL) {
    questions.push({
      type: 'input',
      name: 'gitEmail',
      message: 'Git user email:',
      validate: (input: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(input) || 'Please enter a valid email address';
      }
    });
  }

  if (!options.localPath) {
    questions.push({
      type: 'input',
      name: 'localPath',
      message: 'Local path for repository:',
      default: (answers: any) => path.join(process.cwd(), answers.name || options.name)
    });
  }

  const answers = await inquirer.prompt(questions);

  return {
    github: {
      token: options.token || process.env.GITHUB_TOKEN || answers.token,
      username: options.username || process.env.GITHUB_USER_NAME || answers.username
    },
    git: {
      userName: options.gitName || process.env.GIT_NAME || answers.gitName,
      userEmail: options.gitEmail || process.env.GIT_EMAIL || answers.gitEmail
    },
    repo: {
      name: options.name || answers.name,
      description: options.description || answers.description,
      private: options.private || false
    },
    localPath: options.localPath || answers.localPath
  };
}

async function interactiveConfiguration(): Promise<CreateRepoOptions> {
  console.log(chalk.blue('\n🚀 GitHub Repository Creator\n'));

  // 检查环境变量并显示提示
  const envVars = {
    token: process.env.GITHUB_TOKEN,
    username: process.env.GITHUB_USER_NAME,
    gitName: process.env.GIT_NAME,
    gitEmail: process.env.GIT_EMAIL
  };

  const hasEnvVars = Object.values(envVars).some(val => val);
  if (hasEnvVars) {
    console.log(chalk.green('📋 检测到环境变量配置:'));
    if (envVars.token) console.log(chalk.gray('  ✓ GITHUB_TOKEN'));
    if (envVars.username) console.log(chalk.gray(`  ✓ GITHUB_USER_NAME: ${envVars.username}`));
    if (envVars.gitName) console.log(chalk.gray(`  ✓ GIT_NAME: ${envVars.gitName}`));
    if (envVars.gitEmail) console.log(chalk.gray(`  ✓ GIT_EMAIL: ${envVars.gitEmail}`));
    console.log();
  }

  const questions = [];

  questions.push({
    type: 'input',
    name: 'name',
    message: 'Repository name:',
    validate: (input: string) => input.trim() !== '' || 'Repository name is required'
  });

  questions.push({
    type: 'input',
    name: 'description',
    message: 'Repository description:',
    default: ''
  });

  questions.push({
    type: 'confirm',
    name: 'private',
    message: 'Create private repository?',
    default: false
  });

  if (!envVars.token) {
    questions.push({
      type: 'password',
      name: 'token',
      message: 'GitHub personal access token:',
      validate: (input: string) => input.trim() !== '' || 'GitHub token is required'
    });
  }

  if (!envVars.username) {
    questions.push({
      type: 'input',
      name: 'username',
      message: 'GitHub username:',
      validate: (input: string) => input.trim() !== '' || 'GitHub username is required'
    });
  }

  if (!envVars.gitName) {
    questions.push({
      type: 'input',
      name: 'gitName',
      message: 'Git user name:',
      validate: (input: string) => input.trim() !== '' || 'Git user name is required'
    });
  }

  if (!envVars.gitEmail) {
    questions.push({
      type: 'input',
      name: 'gitEmail',
      message: 'Git user email:',
      validate: (input: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(input) || 'Please enter a valid email address';
      }
    });
  }

  questions.push({
    type: 'input',
    name: 'localPath',
    message: 'Local path for repository:',
    default: (answers: any) => path.join(process.cwd(), answers.name)
  });

  const answers = await inquirer.prompt(questions);

  return {
    github: {
      token: envVars.token || answers.token,
      username: envVars.username || answers.username
    },
    git: {
      userName: envVars.gitName || answers.gitName,
      userEmail: envVars.gitEmail || answers.gitEmail
    },
    repo: {
      name: answers.name,
      description: answers.description,
      private: answers.private
    },
    localPath: answers.localPath
  };
}

async function createRepository(config: CreateRepoOptions): Promise<void> {
  const spinner = ora('Creating repository...').start();

  try {
    // 检查 Git 是否安装
    const gitService = new GitService(config.git);
    if (!gitService.checkGitInstalled()) {
      throw new Error('Git is not installed or not available in PATH');
    }

    // 创建 GitHub 服务
    const githubService = new GitHubService(config.github);

    // 检查仓库是否已存在
    spinner.text = 'Checking if repository exists...';
    const exists = await githubService.checkRepositoryExists(config.repo.name);
    if (exists) {
      throw new Error(`Repository '${config.repo.name}' already exists`);
    }

    // 创建 GitHub 仓库
    spinner.text = 'Creating GitHub repository...';
    const repoData = await githubService.createRepository(config.repo);
    
    spinner.succeed(chalk.green('GitHub repository created successfully!'));
    console.log(chalk.cyan(`Repository URL: ${repoData.html_url}`));

    // 初始化本地仓库
    const localSpinner = ora('Initializing local repository...').start();
    await gitService.initializeRepository(
      repoData,
      config.localPath || path.join(process.cwd(), config.repo.name),
      config.github.token,
      config.github.username
    );
    localSpinner.succeed(chalk.green('Local repository initialized and pushed!'));

  } catch (error) {
    spinner.fail(chalk.red('Failed to create repository'));
    throw error;
  }
}

// 如果直接运行该文件，则解析命令行参数
if (typeof require !== 'undefined' && require.main === module) {
  program.parse();
}

export { createRepository, GitHubService, GitService };