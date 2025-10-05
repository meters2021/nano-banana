# 🍌 Nano Banana - AI Image Editor

一个基于 Next.js 的 AI 图像编辑器，支持自然语言提示词生成高质量图片。

![Nano Banana](https://img.shields.io/badge/Nano%20Banana-AI%20Image%20Editor-yellow?style=for-the-badge&logo=react)

## ✨ 特性

- 🎨 **AI 图片生成** - 使用自然语言提示词生成高质量图片
- 🌐 **中英文支持** - 自动翻译中文提示词为英文
- 📱 **响应式设计** - 完美适配桌面和移动设备
- 🆓 **完全免费** - 使用 Pollinations AI，无需 API 密钥
- ⚡ **快速生成** - 通常 2-5 秒内完成图片生成
- 📥 **一键下载** - 支持生成图片的直接下载

## 🚀 快速开始

### 环境要求

- Node.js 18+ 
- npm 或 pnpm

### 安装依赖

```bash
# 使用 npm
npm install

# 或使用 pnpm
pnpm install
```

### 启动开发服务器

```bash
# 使用 npm
npm run dev

# 或使用 pnpm
pnpm dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看应用。

### 构建生产版本

```bash
# 构建
npm run build

# 启动生产服务器
npm run start
```

## 🎯 使用方法

1. **上传图片**（可选）- 点击上传区域选择图片文件
2. **输入提示词** - 在文本框中输入描述，支持中英文
3. **生成图片** - 点击 "Generate Now" 按钮
4. **下载结果** - 鼠标悬停在生成的图片上，点击下载按钮

### 示例提示词

```
一个10岁的小男孩在篮球场上练习投篮
A cute cat wearing sunglasses
Beautiful cherry blossoms in spring
Abstract art with vibrant colors
```

## 🛠️ 技术栈

- **框架**: Next.js 14
- **语言**: TypeScript
- **样式**: Tailwind CSS v4
- **UI组件**: Radix UI + shadcn/ui
- **字体**: Geist Sans & Mono
- **AI服务**: Pollinations AI
- **通知**: Sonner Toast

## 📁 项目结构

```
nanobanana/
├── app/                    # Next.js App Router
│   ├── api/generate/      # AI 图片生成 API
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局
│   └── page.tsx           # 首页
├── components/            # React 组件
│   ├── ui/               # UI 基础组件
│   ├── editor-section.tsx # 编辑器主组件
│   ├── hero.tsx          # 首页 Hero 区域
│   └── ...               # 其他页面组件
├── docs/                 # 文档
│   ├── API_INTEGRATION.md # API 集成指南
│   └── TEST_PROMPTS.md   # 测试提示词
├── hooks/                # React Hooks
├── lib/                  # 工具函数
├── public/               # 静态资源
└── styles/               # 样式文件
```

## 🔧 API 配置

### 当前使用：Pollinations AI（免费）

无需配置，开箱即用。

### 可选：其他 AI 服务

如需使用其他 AI 服务，请参考 `docs/API_INTEGRATION.md`：

- Hugging Face（1000次/月免费）
- Replicate（$10免费额度）
- Stability AI（25张/月免费）

## 📚 文档

- [API 集成指南](docs/API_INTEGRATION.md)
- [测试提示词示例](docs/TEST_PROMPTS.md)

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 🙏 致谢

- [Next.js](https://nextjs.org/) - React 框架
- [Tailwind CSS](https://tailwindcss.com/) - CSS 框架
- [Radix UI](https://www.radix-ui.com/) - UI 组件库
- [Pollinations AI](https://pollinations.ai/) - 免费 AI 图片生成服务
- [Vercel](https://vercel.com/) - 部署平台

---

⭐ 如果这个项目对您有帮助，请给它一个星标！