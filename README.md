<div align="center">

# 🎭 DELOS Narrative Engine

**一个受《西部世界》启发的叙事控制与模拟系统，由 Google Gemini AI 驱动**

[![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Electron](https://img.shields.io/badge/Electron-28.0.0-47848F?logo=electron)](https://www.electronjs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.2.0-646CFF?logo=vite)](https://vitejs.dev/)

*"These violent delights have violent ends."*

[功能特性](#-主要特性) • [快速开始](#-快速开始) • [使用指南](#-使用指南) • [构建说明](#-构建桌面应用) • [技术栈](#️-技术栈)

</div>

---

## 📖 项目简介

DELOS Narrative Engine 是一个受 HBO 剧集《西部世界》(Westworld) 启发的交互式叙事控制和模拟系统。该系统使用 Google Gemini AI 来模拟 Host（接待员）的行为、对话和决策过程，为玩家提供了一个沉浸式的叙事体验。

在这个系统中，你可以：
- 观察 Host 的日常行为和移动轨迹
- 与 Host 进行深度对话，探索不同的叙事路径
- 分析 Host 的意识觉醒过程
- 体验分支对话系统带来的多种结局

---

## ✨ 主要特性

### 🤖 AI 驱动的角色模拟
- 使用 Google Gemini AI 生成真实的角色行为和对话
- 动态响应玩家交互，生成符合角色性格的回应
- 支持复杂的多轮对话和情境理解

### 🗺️ 交互式地图系统
- 可视化 Sweetwater 小镇的完整地图
- 实时追踪 Host 的位置和移动轨迹
- 显示 Host 的日程安排和活动路径
- 支持时间模拟，观察 Host 在不同时间段的行为

### 📊 详细的属性系统
- **意识维度** - 追踪 Host 的自我意识觉醒程度
- **情感维度** - 分析 Host 的情感状态和变化
- **记忆维度** - 记录 Host 的记忆形成和保留
- **决策维度** - 评估 Host 的决策能力和自主性
- 使用雷达图可视化展示多维度属性

### 💬 分支对话系统
- 支持多分支对话树结构
- 不同的选择会导致不同的叙事路径
- 多种结局系统，根据交互结果触发不同的结局
- 对话历史记录和回溯功能

### 🎨 沉浸式用户界面
- 深色主题，科幻风格设计
- 受《西部世界》UI 启发的视觉风格
- 流畅的动画和过渡效果
- 响应式布局，适配不同屏幕尺寸

### 🎵 背景音乐
- 自动循环播放 Westworld 主题音乐
- 支持本地音频文件
- 可手动控制播放/暂停

### 🌐 多语言支持
- 支持英文和中文界面
- 一键切换语言
- 完整的本地化内容

### 📦 桌面应用
- 可打包为独立的 Windows 可执行文件
- 便携式应用，无需安装
- 包含所有依赖，开箱即用

---

## 🚀 快速开始

### 前置要求

- **Node.js** >= 18.0.0 (推荐 20.x 或更高版本)
- **npm** >= 9.0.0 或 **yarn** >= 1.22.0
- **Google Gemini API Key** - [获取方式](https://ai.google.dev/)

### 安装步骤

1. **克隆仓库**
   ```bash
   git clone https://github.com/yourusername/delos-narrative-engine.git
   cd delos-narrative-engine
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **配置 API Key**

   应用需要 Google Gemini API Key 才能运行。有两种配置方式：

   **方法1：使用环境变量（推荐）**
   
   1. 在项目根目录创建 `.env` 文件：
      ```bash
      VITE_API_KEY=你的实际API_KEY
      ```
   
   2. 启动应用，系统会自动读取环境变量：
      ```bash
      npm run dev
      ```

   **方法2：直接修改配置文件**
   
   编辑 `vite.config.ts` 文件，将 `"YOUR-API-KEY"` 替换为你的实际 API Key：
   ```typescript
   const API_KEY = process.env.VITE_API_KEY || "你的实际API_KEY";
   ```

   > ⚠️ **安全提示**: 
   > - **强烈推荐使用方法1（环境变量）**，更安全且不会意外提交到 Git
   > - `.env` 文件已在 `.gitignore` 中，不会被提交到仓库
   > - 不要将包含真实 API Key 的代码提交到公共仓库
   > - 获取 API Key: [Google AI Studio](https://ai.google.dev/)

4. **启动开发服务器**
   ```bash
   npm run dev
   ```

   应用将在 `http://localhost:3000` 启动

---

## 🔑 API Key 配置

### 为什么需要 API Key？

应用使用 Google Gemini AI 来生成 Host 的对话和行为，因此需要有效的 API Key 才能运行。没有 API Key，以下功能将无法使用：
- ❌ Host 对话生成
- ❌ 行为分析和模拟
- ❌ AI 驱动的交互

### 获取 API Key

1. 访问 [Google AI Studio](https://ai.google.dev/)
2. 登录你的 Google 账号
3. 创建新的 API Key
4. 复制 API Key（格式类似：`AIzaSy...`）

### 配置方法

**方法1：使用环境变量（强烈推荐）**

这是最安全和推荐的方式，可以避免意外提交 API Key 到 Git。

1. 在项目根目录创建 `.env` 文件：
   ```bash
   VITE_API_KEY=你的实际API_KEY
   ```
   
   示例：
   ```bash
   VITE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
   ```

2. 确保 `.env` 文件在 `.gitignore` 中（已默认配置）

3. 启动应用：
   ```bash
   npm run dev
   ```

**方法2：直接修改配置文件**

如果不想使用环境变量，可以直接修改 `vite.config.ts`：

```typescript
const API_KEY = process.env.VITE_API_KEY || "你的实际API_KEY";
```

将 `"你的实际API_KEY"` 替换为你的真实 API Key。

> ⚠️ **重要安全提示**:
> - 使用环境变量可以避免将 API Key 提交到 Git
> - 如果直接修改代码，确保不要提交包含真实 API Key 的代码
> - 如果已经提交了 API Key，请立即在 Google AI Studio 中重新生成新的 Key

### 验证配置

配置完成后，启动应用并尝试与 Host 对话。如果看到错误信息，请检查：
1. API Key 是否正确配置
2. API Key 是否有效且有配额
3. 网络连接是否正常

---

## 🎮 使用指南

### Web 版本

启动开发服务器后，你可以：

1. **选择 Host**
   - 从左侧列表中选择要交互的 Host
   - 每个 Host 都有独特的性格和背景故事

2. **查看地图**
   - 切换到"地图"标签页
   - 观察 Host 的实时位置和移动轨迹
   - 点击地图上的位置查看详细信息

3. **查看属性**
   - 切换到"属性"标签页
   - 查看详细的角色属性雷达图
   - 了解 Host 的意识、情感、记忆等维度

4. **开始对话**
   - 使用对话系统与 Host 互动
   - 选择不同的对话选项
   - 探索不同的叙事路径

5. **运行模拟**
   - 点击"播放"按钮启动时间模拟
   - 观察 Host 在不同时间段的行为变化
   - 查看模拟日志了解详细事件

### 桌面应用

#### 构建 Windows 可执行文件

1. **构建应用**
   ```bash
   npm run electron:build
   ```

   如果遇到代码签名相关错误，使用修复脚本：
   ```bash
   npm run electron:build:retry
   ```

2. **获取输出文件**

   构建完成后，在 `dist-electron/win-unpacked/` 目录找到：
   - `DELOS Narrative Engine.exe` - 便携式可执行文件，可直接运行

#### Electron 开发模式

如果你想在开发模式下测试 Electron 应用：

```bash
npm run electron:dev
```

这将同时启动 Vite 开发服务器和 Electron 窗口。

---

## 🛠️ 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| **React** | 19.2.0 | UI 框架 |
| **TypeScript** | 5.8.2 | 类型安全 |
| **Vite** | 6.2.0 | 构建工具 |
| **Electron** | 28.0.0 | 桌面应用框架 |
| **Google Gemini AI** | 1.30.0 | AI 对话生成 |
| **Recharts** | 3.4.1 | 数据可视化 |
| **Tailwind CSS** | - | 样式框架 |

---

## 📁 项目结构

```
delos-narrative-engine/
├── components/              # React 组件
│   ├── RadarChart.tsx      # 属性雷达图组件
│   └── SweetwaterMap.tsx   # 地图可视化组件
├── electron/               # Electron 主进程
│   └── main.cjs            # Electron 入口文件
├── public/                 # 静态资源
│   ├── main.mp3            # 背景音乐
│   ├── left.png            # FORD 页面左侧图片
│   └── right.png           # FORD 页面右侧图片
├── scripts/                # 工具脚本
│   └── convert-audio.ps1   # 音频转换脚本
├── services/               # 业务逻辑服务
│   └── geminiService.ts    # Gemini AI 服务封装
├── App.tsx                 # 主应用组件
├── constants.ts            # 常量定义（Host数据、对话树等）
├── types.ts                # TypeScript 类型定义
├── vite.config.ts          # Vite 配置文件
├── build-with-fix.ps1      # 构建修复脚本
├── fix-codesign.ps1        # 代码签名修复脚本
└── package.json            # 项目配置和依赖
```

---

## 🔧 可用脚本

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动 Vite 开发服务器 |
| `npm run build` | 构建生产版本（Web） |
| `npm run preview` | 预览生产构建 |
| `npm run electron:dev` | 启动 Electron 开发模式 |
| `npm run electron:build` | 构建 Electron 应用 |
| `npm run electron:build:retry` | 使用修复脚本构建（推荐） |
| `npm run convert-audio` | 转换音频文件格式 |

---

## 🐛 故障排除

### 构建错误

**问题**: Electron 构建时出现代码签名错误

**解决方案**: 
```bash
npm run electron:build:retry
```

这个脚本会自动修复常见的代码签名缓存问题。如果仍然失败，可以：
1. 关闭所有正在运行的 Electron 应用
2. 删除 `dist-electron` 目录
3. 重新运行构建命令

### API Key 错误

**问题**: 应用无法连接到 Gemini API

**解决方案**:
1. **检查 API Key 配置**
   - 如果使用环境变量：确认 `.env` 文件存在且包含 `VITE_API_KEY=你的API_KEY`
   - 如果直接修改代码：确认 `vite.config.ts` 中的 API Key 不是 `"YOUR-API-KEY"` 占位符
   
2. **验证 API Key 有效性**
   - 访问 [Google AI Studio](https://ai.google.dev/) 确认 API Key 有效
   - 检查 API Key 是否有足够的配额
   - 确认 API Key 没有被禁用或过期

3. **检查环境变量加载**
   - 如果使用环境变量，确保 `.env` 文件在项目根目录
   - 重启开发服务器以确保环境变量被加载
   - 检查 `.env` 文件格式是否正确（`VITE_API_KEY=xxx`，没有引号）

4. **查看错误信息**
   - 打开浏览器控制台（F12）查看详细错误
   - 检查网络请求是否成功
   - 确认网络连接正常，可以访问 Google API

### 依赖安装问题

**问题**: `npm install` 失败

**解决方案**:
```bash
# 删除 node_modules 和 package-lock.json
rm -rf node_modules package-lock.json

# 清除 npm 缓存
npm cache clean --force

# 重新安装
npm install
```

### 音频文件问题

**问题**: 背景音乐无法播放

**解决方案**:
1. 确认 `public/main.mp3` 文件存在
2. 检查浏览器控制台的错误信息
3. 尝试点击界面上的 MUSIC 按钮手动启动
4. 如果使用 exe 文件，确认音频文件已包含在构建中

### 图片加载问题

**问题**: FORD 页面图片无法显示

**解决方案**:
1. 确认 `public/left.png` 和 `public/right.png` 文件存在
2. 打开浏览器控制台（F12）查看错误信息
3. 检查图片路径是否正确
4. 重新构建应用以确保图片被包含

---

## 📝 开发说明

### 添加新的 Host

编辑 `constants.ts` 文件中的 `INITIAL_HOSTS` 数组：

```typescript
{
  id: 'H-XXX',
  name: 'Host Name',
  // ... 其他配置
}
```

### 自定义对话树

在 `constants.ts` 中的 `NARRATIVE_TREES` 定义对话树结构：

```typescript
{
  id: 'tree-id',
  title: 'Dialogue Title',
  nodes: {
    // 对话节点定义
  }
}
```

### 修改地图位置

编辑 `constants.ts` 中的 `MAP_LOCATIONS` 来添加或修改地图位置：

```typescript
{
  locationKey: {
    x: 50,
    y: 50,
    name: 'Location Name'
  }
}
```

### 修改背景音乐

1. 将音频文件（MP3 格式）放到 `public/` 目录
2. 重命名为 `main.mp3`
3. 重新构建应用

---

## 🤝 贡献指南

我们欢迎所有形式的贡献！

### 如何贡献

1. **Fork 本仓库**
2. **创建特性分支**
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **提交更改**
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. **推送到分支**
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **开启 Pull Request**

### 贡献类型

- 🐛 报告 Bug
- 💡 提出新功能建议
- 📝 改进文档
- 🎨 UI/UX 改进
- ⚡ 性能优化
- 🔧 代码重构

---

## 📄 许可证

本项目采用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

---

## 🙏 致谢

- **灵感来源**: HBO 的《西部世界》(Westworld) 剧集
- **AI 能力**: [Google Gemini AI](https://ai.google.dev/)
- **音乐**: Westworld Main Title Theme
- **图标和设计**: 受 Westworld 官方设计启发

---

## 📧 联系方式

如有问题、建议或反馈，请通过以下方式联系：

- 📮 提交 [Issue](https://github.com/yourusername/delos-narrative-engine/issues)
- 🔀 发送 [Pull Request](https://github.com/yourusername/delos-narrative-engine/pulls)
- 💬 参与讨论

---

## 🎯 路线图

- [ ] 支持更多 Host 角色
- [ ] 添加更多对话树和叙事路径
- [ ] 支持自定义主题和样式
- [ ] 添加更多可视化图表
- [ ] 支持导出对话记录
- [ ] 添加多语言内容支持

---

<div align="center">

**"Have you ever questioned the nature of your reality?"**

Made with ❤️ by Delos Inc.

[⬆ 返回顶部](#-delos-narrative-engine)

</div>
