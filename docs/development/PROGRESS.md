# DeepSeek 配置与客户端中文化

- 状态：开发与本地构建交付已完成，真实 DeepSeek 请求待人工验收。
- 已完成：DeepSeek 接入现有 API Key 界面与 Pi 原生 auth.json；支持设置、替换、删除、持久化及模型刷新，保留环境变量回退。未改 SDK 核心、模型适配、会话和压缩逻辑。
- 已完成：会话、侧边栏、输入框、菜单、工作台、扩展、定时任务、错误提示、Token 面板及原生菜单等中英文文案。模型请求、系统提示词、工具定义与原始日志保持原样。
- 主要模块：packages/pi-sdk-driver/src/runtime-supervisor.ts；apps/desktop/src/features；apps/desktop/contracts/i18n；apps/desktop/electron。
- 关键决策：复用已有纯翻译核心，放到 contracts/i18n 供宿主与渲染层共享，src/i18n 保留转发入口；未增加依赖或密钥存储。
- 验证通过：原生驱动 207 项；扩展 UI 9 项；扩展示例与发布辅助检查；全仓类型与架构检查；本次修改文件 ESLint、Prettier 与 diff 检查。
- 验证通过：Electron 提供方与语言定向测试 8 项；补充中文新建会话与无模型提示测试 2 项；最终打包产物设置与 ZIP 解压启动测试 2 项。
- 桌面单元基线：424 项通过、1 项跳过、2 项 Git 测试失败。第一项发现本机 git-ai 写入额外 Git 元数据；另一项覆盖状态断言为 partial，相关 Git 实现未改动，未放宽断言。
- 全仓 pnpm check：仍受未修改的 AGENTS.md、PERSONAL_RULES.md、.workbuddy/memory/2026-11-30.md 格式拦截，保留原样。本次修改文件格式检查通过。
- 构建：desktop build 和 macOS arm64 DMG/ZIP 打包通过；使用 Node 24、本地同版本 Electron 37.10.3、CommandLineTools 及 /tmp Swift 模块缓存。无 Apple 开发者证书，产物为 ad-hoc 签名、未公证。
- 产物：apps/desktop/release/pi-gui-1.0.1-arm64.dmg；apps/desktop/release/pi-gui-1.0.1-arm64.zip；apps/desktop/release/mac-arm64/pi-gui.app。
- 待人工验收：用有效 DeepSeek 密钥验证真实回复、推理强度和工具调用；本机原生认证无有效密钥，未宣称完成真实提供方对话验证。
- 下一步：用户安装本地产物并完成真实提供方验收。未提交、未推送、未发布。
