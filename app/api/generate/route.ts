import { NextRequest, NextResponse } from 'next/server'

// 免费AI图片生成API配置
const AI_APIS = {
  // Pollinations AI - 完全免费，无需API密钥
  pollinations: {
    enabled: true,
    baseUrl: 'https://image.pollinations.ai/prompt',
    free: true
  },
  // Hugging Face - 需要免费API密钥
  huggingface: {
    enabled: false, // 设置为true并添加API密钥来启用
    baseUrl: 'https://api-inference.huggingface.co/models/runwayml/stable-diffusion-v1-5',
    apiKey: process.env.HUGGINGFACE_API_KEY,
    free: true
  }
}

async function generateWithPollinations(prompt: string): Promise<string[]> {
  const images: string[] = []
  
  // 将中文提示词翻译为英文以提高生成质量
  const translatedPrompt = await translateToEnglish(prompt)
  
  // 生成2张不同的图片
  for (let i = 0; i < 2; i++) {
    // 添加随机种子确保每次生成不同图片
    const seed = Math.floor(Math.random() * 1000000)
    // 增强提示词，添加更多细节描述
    const enhancedPrompt = `${translatedPrompt}, photorealistic, high quality, detailed, 4k resolution, professional photography`
    
    // 使用更稳定的参数配置
    const params = new URLSearchParams({
      seed: seed.toString(),
      width: '768',
      height: '768',
      model: 'flux',
      enhance: 'true',
      nologo: 'true'
    })
    
    const imageUrl = `${AI_APIS.pollinations.baseUrl}/${encodeURIComponent(enhancedPrompt)}?${params.toString()}`
    images.push(imageUrl)
    
    console.log(`Generated image ${i + 1} with prompt: "${enhancedPrompt}"`)
  }
  
  return images
}

// 简单的中文到英文翻译函数
async function translateToEnglish(text: string): Promise<string> {
  // 检测是否包含中文字符
  const hasChinese = /[\u4e00-\u9fff]/.test(text)
  
  if (!hasChinese) {
    return text // 如果不是中文，直接返回
  }
  
  // 简单的中文关键词映射
  const translations: Record<string, string> = {
    '小男孩': 'young boy',
    '小女孩': 'young girl',
    '男孩': 'boy',
    '女孩': 'girl',
    '篮球场': 'basketball court',
    '练习': 'practicing',
    '投篮': 'shooting basketball',
    '打篮球': 'playing basketball',
    '足球': 'soccer',
    '公园': 'park',
    '学校': 'school',
    '老师': 'teacher',
    '学生': 'student',
    '猫': 'cat',
    '狗': 'dog',
    '花': 'flower',
    '树': 'tree',
    '房子': 'house',
    '汽车': 'car',
    '蓝天': 'blue sky',
    '白云': 'white clouds',
    '阳光': 'sunshine',
    '美丽': 'beautiful',
    '可爱': 'cute',
    '快乐': 'happy',
    '微笑': 'smiling',
    '跑步': 'running',
    '游泳': 'swimming',
    '读书': 'reading',
    '画画': 'drawing',
    '唱歌': 'singing',
    '跳舞': 'dancing'
  }
  
  let translatedText = text
  
  // 替换已知的中文词汇
  for (const [chinese, english] of Object.entries(translations)) {
    translatedText = translatedText.replace(new RegExp(chinese, 'g'), english)
  }
  
  // 如果还有中文字符，尝试使用免费翻译API
  if (/[\u4e00-\u9fff]/.test(translatedText)) {
    try {
      // 使用免费的翻译服务
      const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=zh|en`)
      const data = await response.json()
      
      if (data.responseStatus === 200 && data.responseData?.translatedText) {
        translatedText = data.responseData.translatedText
        console.log(`Translated "${text}" to "${translatedText}"`)
      }
    } catch (error) {
      console.log('Translation service unavailable, using original text')
    }
  }
  
  return translatedText
}

async function generateWithHuggingFace(prompt: string): Promise<string[]> {
  if (!AI_APIS.huggingface.apiKey) {
    throw new Error('Hugging Face API key not configured')
  }

  const response = await fetch(AI_APIS.huggingface.baseUrl, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${AI_APIS.huggingface.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      inputs: prompt,
      parameters: {
        num_inference_steps: 20,
        guidance_scale: 7.5,
        width: 512,
        height: 512
      }
    })
  })

  if (!response.ok) {
    throw new Error(`Hugging Face API error: ${response.statusText}`)
  }

  const blob = await response.blob()
  const imageUrl = URL.createObjectURL(blob)
  return [imageUrl]
}

export async function POST(request: NextRequest) {
  const startTime = Date.now()
  
  try {
    const formData = await request.formData()
    const prompt = formData.get('prompt') as string
    const image = formData.get('image') as File | null

    if (!prompt || prompt.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Prompt is required' },
        { status: 400 }
      )
    }

    let generatedImages: string[] = []

    // 优先使用 Pollinations AI (完全免费)
    if (AI_APIS.pollinations.enabled) {
      console.log('Using Pollinations AI for generation...')
      generatedImages = await generateWithPollinations(prompt)
    }
    // 备选：Hugging Face (需要API密钥)
    else if (AI_APIS.huggingface.enabled && AI_APIS.huggingface.apiKey) {
      console.log('Using Hugging Face for generation...')
      generatedImages = await generateWithHuggingFace(prompt)
    }
    // 降级到模拟模式
    else {
      console.log('Using simulation mode...')
      await new Promise(resolve => setTimeout(resolve, 2000))
      generatedImages = [
        'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=512&h=512&fit=crop',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=512&h=512&fit=crop'
      ]
    }

    const processingTime = `${((Date.now() - startTime) / 1000).toFixed(1)}s`

    return NextResponse.json({
      success: true,
      images: generatedImages,
      prompt,
      processingTime,
      provider: AI_APIS.pollinations.enabled ? 'Pollinations AI' : 'Simulation'
    })

  } catch (error) {
    console.error('Generation error:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to generate images',
        processingTime: `${((Date.now() - startTime) / 1000).toFixed(1)}s`
      },
      { status: 500 }
    )
  }
}