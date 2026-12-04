# 爱家前端规范（Claude Code）

请同时阅读项目内 Skill：`.claude/skills/aijia-frontend-standards/SKILL.md`

# 爱家前端代码规范（AI 编写约束摘要）

本文件供 Cursor / Claude Code / Copilot / Kiro 等 Agent 在编写前端代码时遵守。完整条目见同目录 `checklists/`。

## 硬性 Error（必须遵守）

1. **E01** 禁止误删他人无关代码；**E16** merge 后必须自检冲突标记。
2. **E02** 禁止在 JS 中写死业务 `px`（应走设计 token / 适配方案）。
3. **E03** 函数参数显式声明；**E04/E05** 注释必须与代码一致且严谨。
4. **E06** `try/catch` 异步函数必须 `await`；**E11** 接口调用必须处理异常。
5. **E07** 列表 `key` 必须稳定唯一，禁止用可能重复的业务 id。
6. **E09** Vue 2.7 `ref` / `computed` 取值必须带 `.value`（script 中）。
7. **E10** Promise 不可长期 pending；**E12** 组件销毁时清理定时器/监听/副作用。
8. **E13** 单行 `if` 必须使用 `{}`；**E14** 禁止在条件判断中赋值（`=`）。
9. **E17** 同一作用域链禁止重复声明同名变量；**E15** 数据声明时机正确；**E18** 禁止明显逻辑错误（条件反了、错误默认值串联）。

## 组件封装（Vue）

1. 组件名多词 + PascalCase（如 `MyComponent.vue`）。
2. Prop：定义用 camelCase，模板用 kebab-case；注明 `type`；单向数据流。
3. 事件 camelCase 命名；优先 props/events，避免 `$parent` / 改 prop。
4. 全局状态优先 Vuex；祖孙用 `provide/inject`。
5. 文件头注释（描述/作者/时间）；方法注释（描述/参数/返回）。

## 命名

- 常量：`UPPER_SNAKE_CASE`（真正的常量）；普通 `const` 变量勿全大写。
- 全局：`g` + 名；私有：`_` 前缀。
- 函数：动词+名词驼峰；事件处理：`on` + 目标 + 事件。
- CSS class：kebab-case。

## 风格（不规范）

1. 同一文件勿混用 ESM `import` 与 CJS `require`。
2. 比较一律 `===` / `!==`。
3. 禁止用短路 / 三元运算符执行有副作用的方法。
4. 勿混用 `async/await` 与 `.then/.catch` 同一流程。
5. 缩进统一；单行勿过长；命名避免与官方示例同名异义。

## 优化（建议）

early return、降低 if 嵌套、简化 template、统一导出、删除死代码/调试代码、抽取重复逻辑、合理使用计算属性与局部缓存。

## 扫描能力

安装本 Skill Pack 后，可用提示词选择模式，或直接运行：

```bash
node ./scripts/aijia-standards.mjs scan --mode diff
node ./scripts/aijia-standards.mjs scan --mode full --root src
node ./scripts/aijia-standards.mjs fix --mode full --dry-run
node ./scripts/aijia-standards.mjs fix --mode full --apply
```
