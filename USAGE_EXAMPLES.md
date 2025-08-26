# AI Utils GitHub - 使用示例

本文档提供了 AI Utils GitHub CLI 工具的详细使用示例。

## 基本命令格式

所有命令都遵循以下格式：
```bash
ai-utils-github <command> --option1 "value1" --option2 "value2"
```

## 1. 仓库操作命令

### 1.1 创建仓库（命令行模式）

```bash
# 基本用法
ai-utils-github create-repo --name "my-project" --description "My awesome project"

# 完整参数示例
ai-utils-github create-repo \
  --name "my-awesome-project" \
  --description "This is my awesome project" \
  --token "ghp_xxxxxxxxxxxxxxxxxxxx" \
  --username "myusername" \
  --git-name "My Name" \
  --git-email "my.email@example.com" \
  --local-path "./my-project" \
  --private

# 创建私有仓库
ai-utils-github create-repo \
  --name "private-project" \
  --description "My private project" \
  --private
```

### 1.2 创建仓库（交互式模式）

```bash
# 完整命令
ai-utils-github create-repo-interactive

# 简写形式
ai-utils-github i
```

## 2. 开发工具命令

### 2.1 代理检查（构建项目）

```bash
# 使用默认设置（pnpm run build）
ai-utils-github agent-check

# 使用自定义脚本
ai-utils-github agent-check --script "test"
ai-utils-github agent-check --script "lint"
ai-utils-github agent-check --script "dev"

# 使用不同的包管理器
ai-utils-github agent-check --package-manager "npm"
ai-utils-github agent-check --package-manager "yarn"
ai-utils-github agent-check --package-manager "pnpm"

# 组合使用
ai-utils-github agent-check --script "test" --package-manager "npm"
```

## 3. 帮助命令

```bash
# 查看所有可用命令
ai-utils-github help
ai-utils-github --help

# 查看特定命令的帮助
ai-utils-github create-repo --help
ai-utils-github agent-check --help
ai-utils-github create-repo-interactive --help
```

## 4. 环境变量配置

为了避免重复输入配置信息，可以设置以下环境变量：

```bash
# GitHub 配置
export GITHUB_TOKEN="ghp_xxxxxxxxxxxxxxxxxxxx"
export GITHUB_USER_NAME="myusername"

# Git 配置
export GIT_NAME="My Name"
export GIT_EMAIL="my.email@example.com"
```

设置环境变量后，创建仓库时就不需要重复输入这些信息：

```bash
# 只需要指定仓库名称和描述
ai-utils-github create-repo --name "my-project" --description "My project"
```

## 5. 实际使用场景

### 场景1：快速创建新项目
```bash
# 1. 创建GitHub仓库并初始化本地仓库
ai-utils-github create-repo --name "new-project" --description "My new project"

# 2. 进入项目目录
cd new-project

# 3. 运行构建检查
ai-utils-github agent-check
```

### 场景2：CI/CD 流水线中的构建检查
```bash
# 在CI脚本中使用
ai-utils-github agent-check --script "test" --package-manager "npm"
```

### 场景3：团队开发环境统一
```bash
# 团队成员使用相同的构建命令
ai-utils-github agent-check --script "build" --package-manager "pnpm"
```

## 6. 错误处理

### 常见错误及解决方案

1. **仓库已存在**
  ```
  Error: Repository 'my-project' already exists
  ```
  解决：使用不同的仓库名称或删除现有仓库

2. **GitHub令牌无效**
  ```
  Error: GitHub token is invalid
  ```
  解决：检查令牌是否正确，是否有足够的权限

3. **脚本不存在**
  ```
  Error: Script "build" not found in package.json
  ```
  解决：检查package.json中是否定义了相应的脚本

## 7. 高级用法

### 7.1 批量操作
```bash
# 创建多个相关项目
for project in "frontend" "backend" "docs"; do
  ai-utils-github create-repo --name "myapp-$project" --description "MyApp $project"
done
```

### 7.2 与其他工具集成
```bash
# 创建仓库后自动安装依赖
ai-utils-github create-repo --name "my-project" && cd my-project && npm install
```

## 8. 最佳实践

1. **使用环境变量**：设置常用的GitHub和Git配置
2. **使用交互式模式**：对于一次性操作，交互式模式更友好
3. **使用命令行模式**：对于脚本和自动化，命令行模式更适合
4. **定期检查构建**：使用agent-check命令确保项目构建正常
5. **版本控制**：将CLI工具版本固定在项目中，确保团队一致性