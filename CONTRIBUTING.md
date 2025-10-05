# 贡献指南

感谢您对 Nano Banana 项目的关注！我们欢迎各种形式的贡献。

## 🚀 快速开始

1. Fork 本仓库
2. 创建您的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交您的更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开一个 Pull Request

## 📋 开发环境设置

```bash
# 克隆仓库
git clone https://github.com/yourusername/nano-banana.git
cd nano-banana

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

## 🎯 贡献类型

### Bug 报告
- 使用 GitHub Issues
- 提供详细的重现步骤
- 包含错误截图或日志

### 功能请求
- 描述新功能的用途
- 解释为什么需要这个功能
- 提供使用场景示例

### 代码贡献
- 遵循现有的代码风格
- 添加适当的注释
- 确保 TypeScript 类型正确
- 测试您的更改

## 📝 代码规范

### TypeScript
- 使用严格的 TypeScript 配置
- 为所有函数和组件添加类型注解
- 避免使用 `any` 类型

### React 组件
- 使用函数组件和 Hooks
- 组件名使用 PascalCase
- 文件名使用 kebab-case

### 样式
- 使用 Tailwind CSS
- 遵循响应式设计原则
- 确保深色模式兼容

## 🔧 项目结构

```
app/                 # Next.js App Router
├── api/            # API 路由
├── globals.css     # 全局样式
├── layout.tsx      # 根布局
└── page.tsx        # 首页

components/         # React 组件
├── ui/            # 基础 UI 组件
└── *.tsx          # 页面组件

docs/              # 项目文档
hooks/             # 自定义 Hooks
lib/               # 工具函数
public/            # 静态资源
```

## 🧪 测试

```bash
# 运行 linter
npm run lint

# 构建项目
npm run build

# 启动生产服务器
npm run start
```

## 📚 有用的资源

- [Next.js 文档](https://nextjs.org/docs)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)
- [Radix UI 文档](https://www.radix-ui.com/)
- [TypeScript 文档](https://www.typescriptlang.org/docs/)

## 💬 获取帮助

如果您有任何问题，请：
- 查看现有的 Issues
- 创建新的 Issue
- 参与 Discussions

## 📄 许可证

通过贡献代码，您同意您的贡献将在 MIT 许可证下许可。