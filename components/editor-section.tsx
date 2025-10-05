"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Upload, Sparkles, ImageIcon, Loader2, Download } from "lucide-react"
import { toast } from "sonner"

interface GeneratedImage {
  url: string
  id: string
}

export function EditorSection() {
  const [prompt, setPrompt] = useState("")
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([])
  const [processingTime, setProcessingTime] = useState<string>("")

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // 检查文件大小 (10MB)
      if (file.size > 10 * 1024 * 1024) {
        toast.error("文件大小不能超过 10MB")
        return
      }

      // 检查文件类型
      if (!file.type.startsWith('image/')) {
        toast.error("请上传图片文件")
        return
      }

      setUploadedFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setUploadedImage(reader.result as string)
      }
      reader.readAsDataURL(file)
      toast.success("图片上传成功！")
    }
  }

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error("请输入提示词")
      return
    }

    setIsGenerating(true)
    setGeneratedImages([])
    
    try {
      const formData = new FormData()
      formData.append('prompt', prompt)
      if (uploadedFile) {
        formData.append('image', uploadedFile)
      }

      const response = await fetch('/api/generate', {
        method: 'POST',
        body: formData
      })

      const data = await response.json()

      if (data.success) {
        const images = data.images.map((url: string, index: number) => ({
          url,
          id: `generated-${Date.now()}-${index}`
        }))
        setGeneratedImages(images)
        setProcessingTime(data.processingTime)
        
        const provider = data.provider || 'AI'
        toast.success(`${provider} 成功生成 ${images.length} 张图片！处理时间: ${data.processingTime}`)
      } else {
        throw new Error(data.error || '生成失败')
      }
    } catch (error) {
      console.error('Generation error:', error)
      toast.error("图片生成失败，请重试")
    } finally {
      setIsGenerating(false)
    }
  }

  const handleDownload = async (imageUrl: string, filename: string) => {
    try {
      const response = await fetch(imageUrl)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = filename
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
      toast.success("图片下载成功！")
    } catch (error) {
      toast.error("下载失败，请重试")
    }
  }

  return (
    <section id="editor" className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wide">Get Started</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">Try The AI Editor</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">
            Experience the power of nano-banana's natural language image editing. Transform any photo with simple text
            commands.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Prompt Engine */}
          <Card className="p-6 bg-card">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Prompt Engine</h3>
                <p className="text-sm text-muted-foreground">Transform your image with AI-powered editing</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  <div className="flex items-center justify-between">
                    <span>Image to Image</span>
                    <Button size="sm" variant="outline" className="h-7 text-xs bg-transparent">
                      <Upload className="w-3 h-3 mr-1" />
                      Upload
                    </Button>
                  </div>
                </label>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="image-upload" />
                <label
                  htmlFor="image-upload"
                  className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-accent/50 transition-colors"
                >
                  {uploadedImage ? (
                    <img
                      src={uploadedImage || "/placeholder.svg"}
                      alt="Uploaded"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <div className="text-center">
                      <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">Add Image</p>
                      <p className="text-xs text-muted-foreground">Max 10MB</p>
                    </div>
                  )}
                </label>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium">Batch Processing</label>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">NEW</span>
                </div>
                <p className="text-xs text-muted-foreground mb-2">
                  Enable batch mode to process multiple images at once
                </p>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Reference Image</label>
                <div className="text-xs text-muted-foreground mb-2">0/9</div>
                <div className="flex items-center justify-center w-full h-24 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-accent/50 transition-colors">
                  <div className="text-center">
                    <Upload className="w-6 h-6 mx-auto mb-1 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">Add Image</p>
                    <p className="text-xs text-muted-foreground">Max 10MB</p>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Main Prompt</label>
                <Textarea
                  placeholder="A futuristic city powered by nano-technology, glowing blue lighting, ultra detailed..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[100px] resize-none"
                />
              </div>

              <Button 
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    生成中...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate Now
                  </>
                )}
              </Button>
            </div>
          </Card>

          {/* Output Gallery */}
          <Card className="p-6 bg-card">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <ImageIcon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Output Gallery</h3>
                <p className="text-sm text-muted-foreground">Your edits will appear here instantly</p>
              </div>
            </div>

            <div className="h-[400px] border-2 border-dashed border-border rounded-lg bg-muted/30 overflow-hidden">
              {generatedImages.length > 0 ? (
                <div className="h-full p-4">
                  <div className="grid grid-cols-2 gap-4 h-full">
                    {generatedImages.map((image, index) => (
                      <div key={image.id} className="relative group rounded-lg overflow-hidden bg-background">
                        <img
                          src={image.url}
                          alt={`Generated ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => handleDownload(image.url, `nano-banana-${Date.now()}-${index + 1}.jpg`)}
                          >
                            <Download className="w-4 h-4 mr-2" />
                            下载
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                  {processingTime && (
                    <div className="mt-2 text-center">
                      <span className="text-xs text-muted-foreground">处理时间: {processingTime}</span>
                    </div>
                  )}
                </div>
              ) : isGenerating ? (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <Loader2 className="w-16 h-16 mx-auto mb-4 text-primary animate-spin" />
                    <h4 className="font-semibold mb-2">AI正在生成图片...</h4>
                    <p className="text-sm text-muted-foreground">请稍候，这通常需要几秒钟</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <ImageIcon className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                    <h4 className="font-semibold mb-2">Ready for instant generation</h4>
                    <p className="text-sm text-muted-foreground">Enter your prompt and unleash the power</p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <Button variant="outline" size="sm">
                <Upload className="w-4 h-4 mr-2" />
                Upload
              </Button>
              <Button variant="outline" size="sm" className="text-primary bg-transparent">
                Text to Image
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
