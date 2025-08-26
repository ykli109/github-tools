// 简单的导入测试，验证模块结构
const fs = require('fs');
const path = require('path');

console.log('Testing project structure...');

// 检查必要文件是否存在
const requiredFiles = [
  'src/index.ts',
  'src/types.ts', 
  'src/github-service.ts',
  'src/git-service.ts',
  'bin/cli.js',
  'package.json',
  'tsconfig.json'
];

let allFilesExist = true;
requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file} exists`);
  } else {
    console.log(`❌ ${file} missing`);
    allFilesExist = false;
  }
});

if (allFilesExist) {
  console.log('\n✅ All required files exist!');
} else {
  console.log('\n❌ Some files are missing!');
  process.exit(1);
}

// 检查package.json结构
try {
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  
  console.log('\nChecking package.json structure...');
  
  if (pkg.bin && pkg.bin['create-github-repo'] && pkg.bin['github-repo-creator']) {
    console.log('✅ Binary commands configured');
  } else {
    console.log('❌ Binary commands not properly configured');
  }
  
  if (pkg.dependencies && pkg.dependencies.commander && pkg.dependencies.chalk) {
    console.log('✅ Core dependencies present');
  } else {
    console.log('❌ Core dependencies missing');
  }
  
  if (pkg.devDependencies && pkg.devDependencies.typescript && pkg.devDependencies.tsx) {
    console.log('✅ Development dependencies present');
  } else {
    console.log('❌ Development dependencies missing');
  }
  
} catch (error) {
  console.log('❌ Error reading package.json:', error.message);
}

console.log('\n🎉 Project structure validation complete!');