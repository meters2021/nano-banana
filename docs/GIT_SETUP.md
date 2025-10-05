# 📚 Git 和 GitHub 设置指南

## 🚀 快速上传到 GitHub

### 1. 初始化 Git 仓库（如果还没有）
```bash
git init
```

### 2. 添加所有文件
```bash
git add .
```

### 3. 创建首次提交
```bash
git commit -m "🎉 Initial commit: Nano Banana AI Image Editor

✨ Features:
- AI image generation with natural language prompts
- Chinese to English translation support
- Free Pollinations AI integration
- Responsive design with Tailwind CSS
- Download generated images
- Real-time generation status

🛠️ Tech Stack:
- Next.js 14 + TypeScript
- Tailwind CSS v4
- Radix UI + shadcn/ui
- Pollinations AI API
- Vercel deployment ready"
```

### 4. 在 GitHub 创建新仓库
1. 访问 [GitHub](https://github.com)
2. 点击 "New repository"
3. 仓库名称：`nano-banana`
4. 描述：`🍌 AI Image Editor with natural language prompts`
5. 选择 "Public"
6. **不要**初始化 README（我们已经有了）
7. 点击 "Create repository"

### 5. 连接到 GitHub 仓库
```bash
# 替换 yourusername 为您的 GitHub 用户名
git remote add origin https://github.com/yourusername/nano-banana.git
git branch -M main
git push -u origin main
```

## 📋 完整的项目文件清单

✅ **核心文件**
- `app/` - Next.js 应用目录
- `components/` - React 组件
- `docs/` - 项目文档
- `public/` - 静态资源

✅ **配置文件**
- `package.json` - 项目依赖和脚本
- `tsconfig.json` - TypeScript 配置
- `next.config.mjs` - Next.js 配置
- `postcss.config.mjs` - PostCSS 配置
- `components.json` - shadcn/ui 配置

✅ **部署文件**
- `vercel.json` - Vercel 部署配置
- `.github/workflows/deploy.yml` - GitHub Actions
- `Dockerfile` - Docker 部署（可选）

✅ **文档文件**
- `README.md` - 项目说明
- `CONTRIBUTING.md` - 贡献指南
- `LICENSE` - MIT 许可证
- `docs/API_INTEGRATION.md` - API 集成指南
- `docs/TEST_PROMPTS.md` - 测试提示词
- `docs/DEPLOYMENT.md` - 部署指南

✅ **环境文件**
- `.gitignore` - Git 忽略文件
- `.env.example` - 环境变量示例

## 🌟 推荐的 GitHub 仓库设置

### 仓库描述
```
🍌 AI Image Editor with natural language prompts - Built with Next.js, TypeScript, and Pollinations AI
```

### 标签（Topics）
```
ai, image-editor, nextjs, typescript, tailwindcss, pollinations, react, vercel
```

### 仓库设置
- ✅ Issues
- ✅ Projects  
- ✅ Wiki
- ✅ Discussions
- ✅ Actions

### 分支保护规则
1. 进入 Settings > Branches
2. 添加规则保护 `main` 分支
3. 启用：
   - Require pull request reviews
   - Require status checks to pass
   - Require branches to be up to date

## 🔄 后续开发工作流

### 功能开发
```bash
# 创建功能分支
git checkout -b feature/new-feature

# 开发完成后
git add .
git commit -m "✨ Add new feature"
git push origin feature/new-feature

# 在 GitHub 创建 Pull Request
```

### 发布版本
```bash
# 创建版本标签
git tag -a v1.0.0 -m "🎉 Release v1.0.0"
git push origin v1.0.0

# GitHub 会自动创建 Release
```

## 📊 项目统计

- **总文件数**: ~50+ 文件
- **代码行数**: ~2000+ 行
- **组件数**: 10+ React 组件
- **API 路由**: 1 个生成接口
- **文档页面**: 5 个完整文档

## 🎯 下一步建议

1. **立即上传**: 按照上述步骤上传到 GitHub
2. **部署到 Vercel**: 连接 GitHub 仓库自动部署
3. **添加 README 徽章**: 显示构建状态、版本等
4. **创建 Issues**: 规划后续功能开发
5. **邀请协作者**: 如果是团队项目

## 🔗 有用的链接

- [GitHub 官方文档](https://docs.github.com/)
- [Git 基础教程](https://git-scm.com/book)
- [Vercel 部署指南](https://vercel.com/docs)
- [Next.js 部署文档](https://nextjs.org/docs/deployment)