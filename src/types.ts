export interface GitHubConfig {
  token: string;
  username: string;
}

export interface GitConfig {
  userName: string;
  userEmail: string;
}

export interface RepoConfig {
  name: string;
  description: string;
  private?: boolean;
}

export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  clone_url: string;
  ssh_url: string;
  description: string;
  private: boolean;
}

export interface CreateRepoOptions {
  github: GitHubConfig;
  git: GitConfig;
  repo: RepoConfig;
  localPath?: string;
}