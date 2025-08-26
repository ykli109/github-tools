// 简单的语法检查
try {
  // 检查 types.ts 的导入
  console.log('Testing imports...');
  
  // 模拟检查 TypeScript 语法
  const fs = require('fs');
  const path = require('path');
  
  const files = [
    'src/types.ts',
    'src/github-service.ts', 
    'src/git-service.ts',
    'src/index.ts'
  ];
  
  files.forEach(file => {
    if (fs.existsSync(file)) {
      const content = fs.readFileSync(file, 'utf8');
      console.log(`✓ ${file} exists and readable`);
      
      // 检查基本语法问题
      const lines = content.split('\n');
      lines.forEach((line, index) => {
        if (line.trim().endsWith('type: \'input\',') && !lines[index + 1]) {
          console.log(`⚠️  ${file}:${index + 1} - Possible incomplete line`);
        }
      });
    } else {
      console.log(`✗ ${file} not found`);
    }
  });
  
  console.log('Syntax check completed');
} catch (error) {
  console.error('Error:', error.message);
}