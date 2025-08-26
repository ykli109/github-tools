// 为Node.js环境导入fetch polyfill
import fetch from 'node-fetch';
import { GitHubConfig, GitHubRepository, RepoConfig } from './types';

export class GitHubService {
  private config: GitHubConfig;

  constructor(config: GitHubConfig) {
    this.config = config;
  }

  async createRepository(repoConfig: RepoConfig): Promise<GitHubRepository> {
    console.log(JSON.stringify({
      method: 'POST',
      headers: {
        'Accept': 'application/vnd.github+json',
        'Authorization': `Bearer ${this.config.token}`,
        'X-GitHub-Api-Version': '2022-11-28',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: repoConfig.name,
        description: repoConfig.description,
        private: repoConfig.private || false,
      }),
    }));
    const response = await fetch('https://api.github.com/user/repos', {
      method: 'POST',
      headers: {
        'Accept': 'application/vnd.github+json',
        'Authorization': `Bearer ${this.config.token}`,
        'X-GitHub-Api-Version': '2022-11-28',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: repoConfig.name,
        description: repoConfig.description,
        private: repoConfig.private || false,
      }),
    });

    const responseBody = await response.text();
    const httpCode = response.status;

    if (httpCode === 201) {
      try {
        const data = JSON.parse(responseBody) as GitHubRepository;
        return data;
      } catch (parseError) {
        throw new Error('Repository created but could not parse response');
      }
    } else {
      throw new Error(`Failed to create repository. HTTP Code: ${httpCode}. Error: ${responseBody}`);
    }
  }

  async checkRepositoryExists(repoName: string): Promise<boolean> {
    try {
      const response = await fetch(`https://api.github.com/repos/${this.config.username}/${repoName}`, {
        headers: {
          'Accept': 'application/vnd.github+json',
          'Authorization': `Bearer ${this.config.token}`,
          'X-GitHub-Api-Version': '2022-11-28',
        },
      });
      return response.status === 200;
    } catch {
      return false;
    }
  }
}