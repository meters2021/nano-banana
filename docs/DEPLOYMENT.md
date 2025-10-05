# 🚀 部署指南

## Vercel 部署（推荐）

### 1. 自动部署
1. 将代码推送到 GitHub
2. 访问 [Vercel](https://vercel.com)
3. 导入 GitHub 仓库
4. Vercel 会自动检测 Next.js 项目并部署

### 2. 手动部署
```bash
# 安装 Vercel CLI
npm install -g vercel

# 登录 Vercel
vercel login

# 部署
vercel

# 部署到生产环境
vercel --prod
```

## Netlify 部署

### 1. 构建设置
- Build command: `npm run build`
- Publish directory: `.next`

### 2. 环境变量
如使用其他 AI 服务，需要在 Netlify 设置中添加相应的 API 密钥。

## 自建服务器部署

### 1. 构建项目
```bash
npm run build
```

### 2. 启动生产服务器
```bash
npm start
```

### 3. 使用 PM2（推荐）
```bash
# 安装 PM2
npm install -g pm2

# 启动应用
pm2 start npm --name "nano-banana" -- start

# 保存 PM2 配置
pm2 save
pm2 startup
```

### 4. Nginx 配置
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Docker 部署

### 1. 创建 Dockerfile
```dockerfile
FROM node:18-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:18-alpine AS builder
WORKDIR /app
COPY . .
COPY --from=deps /app/node_modules ./node_modules
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/next.config.mjs ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000
CMD ["npm", "start"]
```

### 2. 构建和运行
```bash
# 构建镜像
docker build -t nano-banana .

# 运行容器
docker run -p 3000:3000 nano-banana
```

## 环境变量配置

### 生产环境变量
```bash
NODE_ENV=production

# 可选：AI 服务 API 密钥
HUGGINGFACE_API_KEY=your_key_here
REPLICATE_API_TOKEN=your_token_here
STABILITY_API_KEY=your_key_here
```

## 性能优化

### 1. 图片优化
- 启用 Next.js 图片优化
- 使用 WebP 格式
- 配置适当的缓存策略

### 2. 缓存策略
```javascript
// next.config.mjs
const nextConfig = {
  headers: async () => [
    {
      source: '/api/:path*',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=300, stale-while-revalidate=600',
        },
      ],
    },
  ],
}
```

### 3. CDN 配置
- 使用 Vercel Edge Network
- 配置静态资源 CDN
- 启用 Gzip 压缩

## 监控和日志

### 1. Vercel Analytics
项目已集成 Vercel Analytics，自动收集性能数据。

### 2. 错误监控
推荐集成：
- Sentry
- LogRocket
- Bugsnag

### 3. 性能监控
- Vercel Speed Insights
- Google PageSpeed Insights
- Lighthouse CI

## 故障排除

### 常见问题
1. **构建失败**: 检查 Node.js 版本和依赖
2. **API 超时**: 调整 Vercel 函数超时设置
3. **样式问题**: 确保 Tailwind CSS 配置正确
4. **图片加载失败**: 检查 CORS 设置

### 调试技巧
```bash
# 本地构建测试
npm run build
npm start

# 检查构建输出
npm run build -- --debug

# 分析包大小
npm install -g @next/bundle-analyzer
ANALYZE=true npm run build