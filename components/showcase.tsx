import { Card } from "@/components/ui/card"

const showcaseItems = [
  {
    image: "/majestic-mountain-range-at-golden-hour-with-dramat.jpg",
    title: "Ultra-Fast Mountain Generation",
    description: "Created in 0.8 seconds with Nano Banana's optimized neural engine",
    badge: "Lightning-Fast Results",
  },
  {
    image: "/serene-japanese-garden-with-cherry-blossoms-and-tr.jpg",
    title: "Instant Garden Creation",
    description: "Complex scene rendered in milliseconds using Nano Banana technology",
    badge: "Scene Preservation",
  },
  {
    image: "/tropical-beach-paradise-with-palm-trees-and-crysta.jpg",
    title: "Tropical Paradise Transform",
    description: "Natural language editing brings your vision to life instantly",
    badge: "Natural Language",
  },
  {
    image: "/aurora-borealis-northern-lights-over-snowy-landsca.jpg",
    title: "Aurora Borealis Magic",
    description: "Stunning atmospheric effects with character consistency maintained",
    badge: "Character Consistency",
  },
]

export function Showcase() {
  return (
    <section id="showcase" className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wide">Showcase</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">Lightning-Fast AI Creations</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">
            See what Nano Banana generates in milliseconds
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {showcaseItems.map((item, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-xl transition-shadow bg-card">
              <div className="relative overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary text-primary-foreground text-xs px-3 py-1 rounded-full font-medium">
                    {item.badge}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-xl mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
