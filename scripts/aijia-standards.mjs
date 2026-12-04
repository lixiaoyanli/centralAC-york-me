#!/usr/bin/env node
/**
 * 爱家规范 CLI 本地入口：优先调用已安装的 Skill 副本。
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const candidates = [
  path.join(root, '.cursor', 'skills', 'aijia-frontend-standards', 'scripts', 'cli.mjs'),
  path.join(root, '.agents', 'skills', 'aijia-frontend-standards', 'scripts', 'cli.mjs'),
  path.join(root, '.kiro', 'skills', 'aijia-frontend-standards', 'scripts', 'cli.mjs'),
];
const cli = candidates.find((p) => fs.existsSync(p));
if (!cli) {
  console.error('[aijia] 未找到已安装的 Skill，请先运行 install。');
  process.exit(1);
}
const result = spawnSync(process.execPath, [cli, ...process.argv.slice(2)], {
  stdio: 'inherit',
  cwd: root,
});
process.exit(result.status ?? 1);
