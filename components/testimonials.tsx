import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Digital Artist",
    avatar: "/professional-woman-portrait.png",
    content:
      "Nano Banana has completely transformed my workflow. The natural language editing is incredibly intuitive, and the results are consistently stunning. Best AI image editor I've used!",
    rating: 5,
  },
  {
    name: "Marcus Rodriguez",
    role: "Content Creator",
    avatar: "/professional-man-portrait.png",
    content:
      "The character consistency feature is a game-changer for my social media content. I can create entire campaigns with consistent AI influencers. Absolutely revolutionary!",
    rating: 5,
  },
  {
    name: "Emily Watson",
    role: "Marketing Director",
    avatar: "/professional-woman-glasses-portrait.png",
    content:
      "We've cut our image editing time by 80% since switching to Nano Banana. The multi-image support and scene preservation are exactly what our team needed.",
    rating: 5,
  },
  {
    name: "David Kim",
    role: "Photographer",
    avatar: "/professional-photographer-portrait.png",
    content:
      "As a professional photographer, I was skeptical about AI editing. Nano Banana proved me wrong - it enhances my work without losing the artistic vision. Incredible tool!",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wide">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">Loved by Creators Worldwide</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">
            Join thousands of satisfied users transforming their creative workflow
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 bg-card hover:shadow-lg transition-shadow">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground mb-6 leading-relaxed">{testimonial.content}</p>
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
