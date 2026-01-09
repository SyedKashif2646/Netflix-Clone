"use client"
import { Play, Info } from "lucide-react"

interface HeroBannerProps {
  title: string
  description: string
  image: string
}

export function HeroBanner({ title, description, image }: HeroBannerProps) {
  return (
    <div
      className="relative h-[60vh] md:h-screen w-full pt-16 md:pt-0 flex items-end md:items-center overflow-hidden"
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 gradient-fade-up" />

      {/* Content */}
      <div className="relative z-10 px-4 md:px-16 pb-8 md:pb-16 max-w-2xl">
        <h1 className="text-4xl md:text-6xl font-black mb-4 text-pretty">{title}</h1>

        <p className="text-base md:text-lg text-muted-foreground mb-8 line-clamp-3">{description}</p>

        <div className="flex gap-4">
          <button className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded font-bold hover:bg-primary/90 transition-colors">
            <Play size={20} fill="currentColor" />
            Play
          </button>

          <button className="flex items-center gap-2 bg-secondary text-foreground px-8 py-3 rounded font-bold hover:bg-secondary/80 transition-colors">
            <Info size={20} />
            More Info
          </button>
        </div>
      </div>
    </div>
  )
}
