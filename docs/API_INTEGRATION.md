# AI图片生成API集成指南

## 🆓 免费API选项

### 1. Pollinations AI (推荐 - 完全免费)
- **费用**: 完全免费
- **限制**: 无限制
- **质量**: 中等到高
- **集成**: 已集成，无需配置

### 2. Hugging Face Inference API
- **费用**: 免费1000次/月
- **注册**: https://huggingface.co/settings/tokens
- **配置**: 
  ```bash
  HUGGINGFACE_API_KEY=your_api_key
  ```

### 3. Replicate API
- **费用**: $10免费额度
- **注册**: https://replicate.com/account/api-tokens
- **配置**:
  ```bash
  REPLICATE_API_TOKEN=your_token
  ```

### 4. Stability AI
- **费用**: 25张图片/月免费
- **注册**: https://platform.stability.ai/account/keys
- **配置**:
  ```bash
  STABILITY_API_KEY=your_api_key
  ```

## 🔧 如何切换API

### 方法1: 修改 `app/api/generate/route.ts`
```typescript
const AI_APIS = {
  pollinations: {
    enabled: true,  // 设置为false禁用
    // ...
  },
  huggingface: {
    enabled: true,  // 设置为true启用
    // ...
  }
}
```

### 方法2: 环境变量配置
1. 复制 `.env.example` 为 `.env.local`
2. 添加对应的API密钥
3. 重启开发服务器

## 📊 API对比

| API | 免费额度 | 质量 | 速度 | 配置难度 |
|-----|---------|------|------|----------|
| Pollinations | 无限制 | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Hugging Face | 1000次/月 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ |
| Replicate | $10额度 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ |
| Stability AI | 25张/月 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |

## 🚀 推荐配置

**初学者**: 使用 Pollinations AI (已配置，开箱即用)
**进阶用户**: Hugging Face + Pollinations 双重备份
**商业项目**: Replicate 或 Stability AI