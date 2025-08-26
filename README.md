# AI Utils GitHub

一个综合性的GitHub操作CLI工具，支持多种GitHub相关功能。

## 功能特性

### 仓库管理
- 🚀 快速创建GitHub仓库
- 📁 自动初始化本地Git仓库
- 🔄 自动推送初始提交到远程仓库
- 💻 支持交互式和命令行参数两种模式
- 🔒 支持创建私有仓库
- ✅ 自动检查仓库是否已存在

### 开发工具
- 🔧 代理检查功能（构建项目）
- 📦 支持多种包管理器（npm, pnpm, yarn）
- ⚙️ 可自定义脚本执行

## 安装

### 全局安装
```bash
npm install -g ai-utils-github
# 或者
pnpm install -g ai-utils-github
```

### 使用npx（推荐）
```bash
npx ai-utils-github
```

## 使用方法

### 查看帮助
```bash
ai-utils-github help
# 或者
ai-utils-github --help
```

### 仓库操作

### 交互式模式（推荐）
```bash
ai-utils-github create-repo-interactive
# 或者简写
ai-utils-github i
```

### 命令行参数模式
```bash
ai-utils-github create-repo \
  --name "my-awesome-project" \
  --description "This is my awesome project" \
  --token "your_github_token" \
  --username "your_github_username" \
  --git-name "Your Name" \
  --git-email "your.email@example.com" \
  --local-path "./my-project" \
  --private
```

### 开发工具

#### 代理检查（构建项目）
```bash
# 使用默认设置（pnpm run build）
ai-utils-github agent-check

# 使用自定义脚本
ai-utils-github agent-check --script "test"

# 使用不同的包管理器
ai-utils-github agent-check --package-manager "npm"
ai-utils-github agent-check --package-manager "yarn"
```

### 参数说明

#### create-repo 命令参数

| 参数 | 简写 | 描述 | 必需 |
|------|------|------|------|
| `--name` | `-n` | 仓库名称 | ✅ |
| `--description` | `-d` | 仓库描述 | ❌ |
| `--private` | `-p` | 创建私有仓库 | ❌ |
| `--token` | | GitHub个人访问令牌 | ✅ |
| `--username` | | GitHub用户名 | ✅ |
| `--git-name` | | Git用户名 | ✅ |
| `--git-email` | | Git用户邮箱 | ✅ |
| `--local-path` | | 本地仓库路径 | ❌ |

#### agent-check 命令参数

| 参数 | 描述 | 默认值 |
|------|------|--------|
| `--script` | 要执行的npm脚本 | `build` |
| `--package-manager` | 包管理器 (npm, pnpm, yarn) | `pnpm` |

## 命令列表

### 仓库操作
- `create-repo` - 创建新的GitHub仓库
- `create-repo-interactive` (别名: `i`) - 交互式创建仓库

### 开发工具
- `agent-check` - 运行代理检查（构建项目）

### 其他
- `help` - 显示帮助信息

## 获取GitHub个人访问令牌

1. 访问 [GitHub Settings > Developer settings > Personal access tokens](https://github.com/settings/tokens)
2. 点击 "Generate new token (classic)"
3. 选择以下权限：
  - `repo` - 完整的仓库控制权限
  - `user` - 读取用户信息
4. 生成并复制令牌

## 环境变量配置

为了避免每次都输入相同的配置信息，你可以设置以下环境变量：

```bash
# GitHub配置
export GITHUB_TOKEN="your_github_personal_access_token"
export GITHUB_USER_NAME="your_github_username"

# Git配置
export GIT_NAME="Your Name"
export GIT_EMAIL="your.email@example.com"
```

### 环境变量优先级

配置的优先级顺序为：
1. 命令行参数（最高优先级）
2. 环境变量
3. 交互式输入（最低优先级）

### 设置环境变量的方法

**临时设置（当前会话）：**
```bash
export GITHUB_TOKEN="ghp_xxxxxxxxxxxx"
export GITHUB_USER_NAME="myusername"
export GIT_NAME="My Name"
export GIT_EMAIL="my.email@example.com"
```

**永久设置（添加到shell配置文件）：**
```bash
# 对于bash用户，添加到 ~/.bashrc 或 ~/.bash_profile
# 对于zsh用户，添加到 ~/.zshrc
echo 'export GITHUB_TOKEN="ghp_xxxxxxxxxxxx"' >> ~/.zshrc
echo 'export GITHUB_USER_NAME="myusername"' >> ~/.zshrc
echo 'export GIT_NAME="My Name"' >> ~/.zshrc
echo 'export GIT_EMAIL="my.email@example.com"' >> ~/.zshrc

# 重新加载配置
source ~/.zshrc
```

**使用.env文件（推荐用于项目）：**
```bash
# 创建.env文件
cat > .env << EOF
GITHUB_TOKEN=ghp_xxxxxxxxxxxx
GITHUB_USER_NAME=myusername
GIT_NAME=My Name
GIT_EMAIL=my.email@example.com
EOF

# 加载环境变量
source .env
```

## 开发

### 环境要求
- Node.js >= 16.0.0
- pnpm
- Git

### 本地开发
```bash
# 克隆仓库
git clone <repository-url>
cd github-repo-creator

# 安装依赖
pnpm install

# 开发模式运行
pnpm dev

# 构建
pnpm build

# 运行构建后的版本
pnpm start
```

### 项目结构
```
github-repo-creator/
├── bin/                 # CLI可执行文件
│   └── cli.js
├── src/                 # 源代码
│   ├── index.ts         # 主入口文件
│   ├── github-service.ts # GitHub API服务
│   ├── git-service.ts   # Git操作服务
│   └── types.ts         # 类型定义
├── dist/                # 编译输出（构建后生成）
├── log/                 # 日志文件
├── package.json
├── tsconfig.json
└── README.md
```

## 示例

### 创建一个公开仓库
```bash
npx github-repo-creator create \
  --name "hello-world" \
  --description "My first repository" \
  --token "ghp_xxxxxxxxxxxx" \
  --username "myusername" \
  --git-name "My Name" \
  --git-email "my.email@example.com"
```

### 创建一个私有仓库
```bash
npx github-repo-creator create \
  --name "secret-project" \
  --description "Top secret project" \
  --private \
  --token "ghp_xxxxxxxxxxxx" \
  --username "myusername" \
  --git-name "My Name" \
  --git-email "my.email@example.com" \
  --local-path "./projects/secret-project"
```

## 故障排除

### 常见问题

1. **Git未安装或不在PATH中**
  - 确保已安装Git并且可以在命令行中访问
  - 运行 `git --version` 检查Git是否正确安装

2. **GitHub令牌权限不足**
  - 确保令牌具有 `repo` 权限
  - 检查令牌是否已过期

3. **仓库已存在**
  - 工具会自动检查仓库是否存在
  - 如果仓库已存在，请使用不同的名称

4. **网络连接问题**
  - 确保可以访问GitHub API
  - 检查防火墙和代理设置

## 许可证

MIT License

## 贡献

欢迎提交Issue和Pull Request！
