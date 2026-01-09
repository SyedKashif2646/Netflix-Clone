"use client"

import { useState, useEffect } from "react"

interface FeaturedCarouselProps {
  items: Array<{
    id: string
    image: string
  }>
}

export function FeaturedCarousel({ items }: FeaturedCarouselProps) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % items.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [items.length])

  return (
    <div className="relative w-full h-12 bg-secondary/50 rounded overflow-hidden">
      <div className="flex gap-1 p-2">
        {items.map((item, index) => (
          <button
            key={item.id}
            onClick={() => setCurrent(index)}
            className={`h-8 rounded transition-all ${
              index === current ? "bg-accent w-24" : "bg-muted w-12 hover:bg-muted/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
