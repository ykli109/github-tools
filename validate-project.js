// 项目验证脚本
const fs = require('fs');
const path = require('path');

console.log('🔍 验证项目结构...');

let hasErrors = false;

// 检查文件结构
const requiredFiles = [
  'src/index.ts',
  'src/types.ts',
  'src/github-service.ts',
  'src/git-service.ts',
  'bin/cli.js',
  'package.json',
  'tsconfig.json'
];

console.log('\n📁 检查文件结构:');
requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} 缺失`);
    hasErrors = true;
  }
});

// 检查package.json
console.log('\n📦 检查package.json:');
try {
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  
  // 检查依赖
  const deps = ['commander', 'chalk', 'inquirer', 'ora', 'node-fetch'];
  const devDeps = ['typescript', 'tsx', '@types/node', '@types/inquirer', '@types/node-fetch'];
  
  deps.forEach(dep => {
    if (pkg.dependencies && pkg.dependencies[dep]) {
      console.log(`✅ 依赖: ${dep}`);
    } else {
      console.log(`❌ 缺少依赖: ${dep}`);
      hasErrors = true;
    }
  });
  
  devDeps.forEach(dep => {
    if (pkg.devDependencies && pkg.devDependencies[dep]) {
      console.log(`✅ 开发依赖: ${dep}`);
    } else {
      console.log(`❌ 缺少开发依赖: ${dep}`);
      hasErrors = true;
    }
  });
  
  // 检查脚本
  const scripts = ['build', 'dev', 'start'];
  scripts.forEach(script => {
    if (pkg.scripts && pkg.scripts[script]) {
      console.log(`✅ 脚本: ${script}`);
    } else {
      console.log(`❌ 缺少脚本: ${script}`);
      hasErrors = true;
    }
  });
  
  // 检查bin配置
  if (pkg.bin && pkg.bin['create-github-repo'] && pkg.bin['github-repo-creator']) {
    console.log('✅ CLI命令配置');
  } else {
    console.log('❌ CLI命令配置有问题');
    hasErrors = true;
  }
  
} catch (error) {
  console.log('❌ 无法读取package.json:', error.message);
  hasErrors = true;
}

// 检查TypeScript配置
console.log('\n⚙️ 检查TypeScript配置:');
try {
  const tsconfig = JSON.parse(fs.readFileSync('tsconfig.json', 'utf8'));
  
  if (tsconfig.compilerOptions && tsconfig.compilerOptions.outDir === './dist') {
    console.log('✅ 输出目录配置');
  } else {
    console.log('❌ 输出目录配置有问题');
    hasErrors = true;
  }
  
  if (tsconfig.include && tsconfig.include.includes('src/**/*')) {
    console.log('✅ 包含路径配置');
  } else {
    console.log('❌ 包含路径配置有问题');
    hasErrors = true;
  }
  
} catch (error) {
  console.log('❌ 无法读取tsconfig.json:', error.message);
  hasErrors = true;
}

// 检查CLI文件
console.log('\n💻 检查CLI文件:');
try {
  const cliContent = fs.readFileSync('bin/cli.js', 'utf8');
  
  if (cliContent.includes('#!/usr/bin/env node')) {
    console.log('✅ Shebang存在');
  } else {
    console.log('❌ 缺少Shebang');
    hasErrors = true;
  }
  
  const stats = fs.statSync('bin/cli.js');
  if (stats.mode & parseInt('111', 8)) {
    console.log('✅ 文件可执行');
  } else {
    console.log('❌ 文件不可执行');
    hasErrors = true;
  }
  
} catch (error) {
  console.log('❌ 无法检查CLI文件:', error.message);
  hasErrors = true;
}

// 检查环境变量功能
console.log('\n🌍 检查环境变量功能:');
try {
  const indexContent = fs.readFileSync('src/index.ts', 'utf8');
  
  const envVars = ['GITHUB_TOKEN', 'GITHUB_USER_NAME', 'GIT_NAME', 'GIT_EMAIL'];
  let envVarSupport = true;
  
  envVars.forEach(envVar => {
    if (indexContent.includes(`process.env.${envVar}`)) {
      console.log(`✅ 支持 ${envVar}`);
    } else {
      console.log(`❌ 不支持 ${envVar}`);
      envVarSupport = false;
      hasErrors = true;
    }
  });
  
  // 检查优先级逻辑
  if (indexContent.includes('options.token || process.env.GITHUB_TOKEN || answers.token')) {
    console.log('✅ 优先级逻辑正确');
  } else {
    console.log('❌ 优先级逻辑有问题');
    hasErrors = true;
  }
  
  // 检查交互式模式的环境变量提示
  if (indexContent.includes('检测到环境变量配置')) {
    console.log('✅ 交互式模式环境变量提示');
  } else {
    console.log('❌ 缺少交互式模式环境变量提示');
    hasErrors = true;
  }
  
} catch (error) {
  console.log('❌ 无法检查环境变量功能:', error.message);
  hasErrors = true;
}

// 结果
console.log('\n' + '='.repeat(50));
if (hasErrors) {
  console.log('❌ 发现了一些问题，请检查上面的输出。');
  process.exit(1);
} else {
  console.log('✅ 所有检查都通过了！项目结构正确。');
  console.log('\n🚀 下一步:');
  console.log('1. 运行 "pnpm install" 或 "npm install" 安装依赖');
  console.log('2. 运行 "npm run build" 编译TypeScript');
  console.log('3. 使用 "npm run dev" 或 "./bin/cli.js --help" 测试');
}