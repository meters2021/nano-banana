import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "What makes Nano Banana different from other AI image editors?",
    answer:
      "Nano Banana uses advanced natural language processing to understand complex editing instructions. Our model excels at character consistency and scene preservation, outperforming competitors like Flux Kontext. We deliver professional results in a single attempt with lightning-fast processing.",
  },
  {
    question: "How does the image upload feature work?",
    answer:
      "Simply drag and drop your images or click the upload button. Nano Banana supports all common image formats (JPG, PNG, WebP) up to 10MB. You can upload multiple images for batch processing and use reference images to guide the AI editing process.",
  },
  {
    question: "Can I use Nano Banana for commercial projects?",
    answer:
      "Yes! All images generated with Nano Banana can be used for commercial purposes. Our Pro and Enterprise plans include full commercial licensing, unlimited generations, and priority support for business users.",
  },
  {
    question: "What is character consistency and why is it important?",
    answer:
      "Character consistency means maintaining the same facial features, expressions, and identity across multiple edits. This is crucial for creating AI influencers, brand mascots, or any project requiring the same character in different scenes. Nano Banana excels at this compared to other tools.",
  },
  {
    question: "How fast is the image generation process?",
    answer:
      "Nano Banana generates high-quality images in milliseconds. Our optimized neural engine processes most edits in under 1 second, making it one of the fastest AI image editors available. Complex multi-image edits may take slightly longer but still complete in seconds.",
  },
  {
    question: "Do you offer an API for developers?",
    answer:
      "Yes! We provide a comprehensive REST API for developers to integrate Nano Banana into their applications. The API includes endpoints for image upload, editing, batch processing, and more. Check our API documentation for detailed integration guides.",
  },
  {
    question: "What kind of prompts work best with Nano Banana?",
    answer:
      'Nano Banana understands natural language, so you can write prompts conversationally. Be specific about what you want to change while keeping instructions clear. For example: "Change the background to a sunset beach while keeping the person in focus" works better than just "beach background".',
  },
  {
    question: "Is there a free trial available?",
    answer:
      "Yes! New users get 10 free generations to test Nano Banana's capabilities. No credit card required. After your trial, you can choose from our flexible pricing plans based on your usage needs.",
  },
]

export function FAQ() {
  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wide">FAQ</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">
            Everything you need to know about Nano Banana
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="bg-card border border-border rounded-lg px-6">
              <AccordionTrigger className="text-left hover:no-underline py-4">
                <span className="font-semibold">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4 leading-relaxed">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
