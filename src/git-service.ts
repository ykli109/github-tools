import { execSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import { GitConfig, GitHubRepository } from './types';

export class GitService {
  private config: GitConfig;

  constructor(config: GitConfig) {
    this.config = config;
  }

  async initializeRepository(
    repoData: GitHubRepository,
    localPath: string,
    githubToken: string,
    githubUsername: string
  ): Promise<void> {
    const repoDir = path.resolve(localPath);
    
    try {
      console.log('\nInitializing local repository...');
      
      // 创建仓库目录
      if (!fs.existsSync(repoDir)) {
        fs.mkdirSync(repoDir, { recursive: true });
      }
      
      // 切换到仓库目录
      const originalCwd = process.cwd();
      process.chdir(repoDir);
      
      try {
        // 创建 README.md
        console.log('Creating README.md...');
        fs.writeFileSync('README.md', `# ${repoData.name}\n\n${repoData.description || ''}\n`);
        
        // 初始化 git 仓库
        console.log('Initializing git repository...');
        execSync('git init', { stdio: 'inherit' });
        
        // 配置 git 用户信息
        console.log('Configuring git user...');
        execSync(`git config user.name "${this.config.userName}"`, { stdio: 'inherit' });
        execSync(`git config user.email "${this.config.userEmail}"`, { stdio: 'inherit' });
        
        // 添加文件到暂存区
        console.log('Adding files to git...');
        execSync('git add README.md', { stdio: 'inherit' });
        
        // 创建初始提交
        console.log('Creating initial commit...');
        execSync('git commit -m "first commit"', { stdio: 'inherit' });
        
        // 设置主分支
        console.log('Setting main branch...');
        execSync('git branch -M main', { stdio: 'inherit' });
        
        // 添加远程仓库
        console.log('Adding remote origin...');
        const remoteUrl = `https://${githubUsername}:${githubToken}@github.com/${githubUsername}/${repoData.name}.git`;
        execSync(`git remote add origin ${remoteUrl}`, { stdio: 'inherit' });
        
        // 推送到远程仓库
        console.log('Pushing to remote repository...');
        execSync('git push -u origin main', { stdio: 'inherit' });
        
        console.log('\n✅ Repository initialized and pushed successfully!');
        console.log(`📁 Local directory: ${repoDir}`);
        console.log(`🌐 Remote repository: ${repoData.html_url}`);
        
      } finally {
        // 恢复原始工作目录
        process.chdir(originalCwd);
      }
      
    } catch (error) {
      throw new Error(`Error initializing repository: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  checkGitInstalled(): boolean {
    try {
      execSync('git --version', { stdio: 'pipe' });
      return true;
    } catch {
      return false;
    }
  }
}