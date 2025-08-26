// 测试环境变量功能
const { spawn } = require('child_process');
const path = require('path');

console.log('🧪 测试环境变量功能...');

// 设置测试环境变量
const testEnv = {
  ...process.env,
  GITHUB_TOKEN: 'test_token_123',
  GITHUB_USER_NAME: 'testuser',
  GIT_NAME: 'Test User',
  GIT_EMAIL: 'test@example.com'
};

console.log('📋 设置测试环境变量:');
console.log('  GITHUB_TOKEN:', testEnv.GITHUB_TOKEN);
console.log('  GITHUB_USER_NAME:', testEnv.GITHUB_USER_NAME);
console.log('  GIT_NAME:', testEnv.GIT_NAME);
console.log('  GIT_EMAIL:', testEnv.GIT_EMAIL);

console.log('\n🚀 测试CLI帮助信息...');

// 测试CLI帮助命令
const child = spawn('node', ['bin/cli.js', '--help'], {
  env: testEnv,
  stdio: 'pipe'
});

let output = '';
child.stdout.on('data', (data) => {
  output += data.toString();
});

child.stderr.on('data', (data) => {
  console.error('❌ 错误输出:', data.toString());
});

child.on('close', (code) => {
  if (code === 0) {
    console.log('✅ CLI帮助命令执行成功');
    
    // 检查输出是否包含预期内容
    if (output.includes('github-repo-creator') && output.includes('create') && output.includes('interactive')) {
      console.log('✅ CLI命令结构正确');
    } else {
      console.log('❌ CLI命令结构可能有问题');
    }
    
    console.log('\n📝 CLI输出预览:');
    console.log(output.split('\n').slice(0, 10).join('\n') + '...');
    
  } else {
    console.log('❌ CLI帮助命令执行失败，退出码:', code);
  }
  
  console.log('\n🎉 环境变量功能测试完成!');
  console.log('📋 提示: 要完整测试环境变量功能，请设置真实的环境变量并运行交互式模式');
});