import type { Plugin } from 'vite';
import { writeFileSync } from 'fs';
import { resolve } from 'path';

/**
 * 生成版本信息文件
 * @param targetPath 版本文件的目标路径
 * @description 创建包含时间戳、构建时间和版本号的JSON文件，用于记录应用的构建版本信息
 */
function generateVersionFile(targetPath: string) {
  // 创建版本信息对象
  const version = {
    timestamp: Date.now(), // 时间戳（毫秒）
    buildTime: new Date().toISOString(), // ISO格式的构建时间
    version: `v${Date.now()}`, // 基于时间戳的版本号
  };

  // 将版本信息写入JSON文件，使用2个空格缩进格式化输出
  writeFileSync(targetPath, JSON.stringify(version, null, 2));

  // 输出日志信息
  console.log(`🔖 版本文件已生成: ${targetPath}`);
}

export default function generateVersionPlugin(): Plugin[] {
  return [
    {
      name: 'generate-version-dev',
      apply: 'serve',
      // 使用 buildStart 替代 configureServer，保证dev server 启动之前 写入 version.json
      buildStart() {
        const path = resolve(__dirname, '../public/version.json');
        generateVersionFile(path);
      },
    },
    {
      name: 'generate-version-build',
      apply: 'build',
      generateBundle() {
        const path = resolve(__dirname, '../dist/version.json');
        generateVersionFile(path);
      },
    },
  ];
}
