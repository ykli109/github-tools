"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRepoCommand = void 0;
const commander_1 = require("commander");
const child_process_1 = require("child_process");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const node_fetch_1 = __importDefault(require("node-fetch"));
const readlineSync = __importStar(require("readline-sync"));
function getConfigValue(optionValue, envVar, promptMessage, isPassword = false, nonInteractive = false) {
    // 优先使用命令行参数
    if (optionValue) {
        return optionValue;
    }
    // 其次使用环境变量
    const envValue = process.env[envVar];
    if (envValue) {
        return envValue;
    }
    // 如果是非交互模式，输出错误信息并退出
    if (nonInteractive) {
        // 在非交互模式下，返回 null 表示缺少参数，让调用方统一处理
        return null;
    }
    // 最后使用交互式输入
    if (isPassword) {
        return readlineSync.question(promptMessage, { hideEchoBack: true });
    }
    else {
        return readlineSync.question(promptMessage);
    }
}
function getOptionalConfigValue(optionValue, envVar, promptMessage, nonInteractive = false) {
    // 优先使用命令行参数
    if (optionValue) {
        return optionValue;
    }
    // 如果是非交互模式，返回 undefined
    if (nonInteractive) {
        return undefined;
    }
    // 直接询问用户输入可选参数（不再询问是否要设置）
    return readlineSync.question(promptMessage + ' (optional, press Enter to skip): ');
}
function initializeRepository(repoData, options) {
    const repoName = options.name || repoData.name;
    const repoDir = path.join(process.cwd(), repoName);
    try {
        console.log('\nInitializing local repository...');
        // 创建仓库目录
        if (!fs.existsSync(repoDir)) {
            fs.mkdirSync(repoDir, { recursive: true });
        }
        // 切换到仓库目录
        process.chdir(repoDir);
        // 创建 README.md
        console.log('Creating README.md...');
        fs.writeFileSync('README.md', `# ${repoName}\n\n${options.description || 'A new GitHub repository'}\n`);
        // 初始化 git 仓库
        console.log('Initializing git repository...');
        (0, child_process_1.execSync)('git init', { stdio: 'inherit' });
        // 配置 git 用户信息（必须在git init之后）
        if (options.gitUserName && options.gitEmail) {
            console.log('Configuring git user...');
            (0, child_process_1.execSync)(`git config user.name "${options.gitUserName}"`, { stdio: 'inherit' });
            (0, child_process_1.execSync)(`git config user.email "${options.gitEmail}"`, { stdio: 'inherit' });
        }
        // 添加文件到暂存区
        console.log('Adding files to git...');
        (0, child_process_1.execSync)('git add README.md', { stdio: 'inherit' });
        // 创建初始提交
        console.log('Creating initial commit...');
        (0, child_process_1.execSync)('git commit -m "first commit"', { stdio: 'inherit' });
        // 设置主分支
        console.log('Setting main branch...');
        (0, child_process_1.execSync)('git branch -M main', { stdio: 'inherit' });
        // 添加远程仓库
        if (options.githubToken && options.githubUser) {
            console.log('Adding remote origin...');
            const remoteUrl = `https://${options.githubUser}:${options.githubToken}@github.com/${options.githubUser}/${repoName}.git`;
            (0, child_process_1.execSync)(`git remote add origin ${remoteUrl}`, { stdio: 'inherit' });
            // 推送到远程仓库
            console.log('Pushing to remote repository...');
            (0, child_process_1.execSync)('git push -u origin main', { stdio: 'inherit' });
        }
        console.log('\n✅ Repository initialized successfully!');
        console.log(`📁 Local directory: ${repoDir}`);
        console.log(`🌐 Remote repository: ${repoData.html_url}`);
    }
    catch (error) {
        console.error('Error initializing repository:', error.message);
        process.exit(1);
    }
}
async function createRepository(options) {
    console.log('\n🚀 GitHub Repository Creator');
    console.log('================================\n');
    const nonInteractive = options.yes || false;
    // 在非交互模式下，先收集所有缺少的参数
    const missingParams = [];
    // 获取必需参数
    const githubToken = getConfigValue(options.githubToken, 'GITHUB_TOKEN', 'Enter your GitHub token: ', true, nonInteractive);
    const githubUser = getConfigValue(options.githubUser, 'GITHUB_USERNAME', 'Enter your GitHub username: ', false, nonInteractive);
    const repoName = getConfigValue(options.name, '', 'Enter repository name: ', false, nonInteractive);
    const gitEmail = getConfigValue(options.gitEmail, 'GIT_EMAIL', 'Enter git user email: ', false, nonInteractive);
    const gitUserName = getConfigValue(options.gitUserName, 'GIT_USERNAME', 'Enter git user name: ', false, nonInteractive);
    // 在非交互模式下，检查是否有缺少的参数
    if (nonInteractive) {
        if (!githubToken) {
            missingParams.push({ name: 'GitHub token', envVar: 'GITHUB_TOKEN' });
        }
        if (!githubUser) {
            missingParams.push({ name: 'GitHub username', envVar: 'GITHUB_USERNAME' });
        }
        if (!repoName) {
            missingParams.push({ name: 'repository name' });
        }
        if (!gitEmail) {
            missingParams.push({ name: 'git user email', envVar: 'GIT_EMAIL' });
        }
        if (!gitUserName) {
            missingParams.push({ name: 'git user name', envVar: 'GIT_USERNAME' });
        }
        // 如果有缺少的参数，一次性显示所有错误
        if (missingParams.length > 0) {
            console.error(`❌ Error: Missing ${missingParams.length} required parameter${missingParams.length > 1 ? 's' : ''}:`);
            missingParams.forEach(param => {
                const optionName = param.name === 'GitHub token' ? 'github-token' :
                    param.name === 'GitHub username' ? 'github-user' :
                        param.name === 'repository name' ? 'name' :
                            param.name === 'git user email' ? 'git-email' :
                                param.name === 'git user name' ? 'git-user-name' :
                                    param.name.toLowerCase().replace(' ', '-');
                console.error(`   - ${param.name}${param.envVar ? ` (use --${optionName} option or ${param.envVar} environment variable)` : ` (use --${optionName} option)`}`);
            });
            process.exit(1);
        }
    }
    // 确保所有必需参数都不为 null（在交互模式下不会为 null）
    if (!githubToken || !githubUser || !repoName || !gitEmail || !gitUserName) {
        console.error('❌ Error: Failed to get required parameters');
        process.exit(1);
    }
    // 获取可选参数
    const description = getOptionalConfigValue(options.description, '', 'Enter repository description:', nonInteractive);
    // 更新 options 对象
    const finalOptions = {
        ...options,
        githubToken,
        githubUser,
        name: repoName,
        description,
        gitEmail,
        gitUserName
    };
    try {
        console.log(`\nCreating repository: ${repoName}...`);
        const response = await (0, node_fetch_1.default)('https://api.github.com/user/repos', {
            method: 'POST',
            headers: {
                'Accept': 'application/vnd.github+json',
                'Authorization': `Bearer ${githubToken}`,
                'X-GitHub-Api-Version': '2022-11-28',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: repoName,
                description: description || `Repository ${repoName}`,
            }),
        });
        const responseBody = await response.text();
        const httpCode = response.status;
        if (httpCode === 201) {
            console.log('Repository created successfully!');
            try {
                const data = JSON.parse(responseBody);
                console.log(`Repository URL: ${data.html_url}`);
                // 初始化本地仓库
                await initializeRepository(data, finalOptions);
            }
            catch (parseError) {
                console.log('Repository created but could not parse response for URL');
            }
        }
        else {
            console.log(`Failed to create repository. HTTP Code: ${httpCode}`);
            console.log(`Error details: ${responseBody}`);
            process.exit(1);
        }
    }
    catch (error) {
        console.error('Error creating repository:', error.message);
        process.exit(1);
    }
}
exports.createRepoCommand = new commander_1.Command('createRepo')
    .description('Create a new GitHub repository')
    .option('--github-token <token>', 'GitHub personal access token')
    .option('--github-user <username>', 'GitHub username')
    .option('--name <name>', 'Repository name')
    .option('--description <description>', 'Repository description')
    .option('--git-email <email>', 'Git user email')
    .option('--git-user-name <name>', 'Git user name')
    .option('-y, --yes', 'Non-interactive mode, skip prompts and use only provided options and environment variables')
    .action(async (options) => {
    await createRepository(options);
});
//# sourceMappingURL=createRepo.js.map