"use client"

import { useState } from "react"
import { Play, Plus, Volume2, VolumeX } from "lucide-react"

interface MovieCardProps {
  id: string
  title: string
  image: string
  rating: number
  year: number
}

export function MovieCard({ id, title, image, rating, year }: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isMuted, setIsMuted] = useState(true)

  return (
    <div
      className="relative rounded overflow-hidden movie-card-hover cursor-pointer group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div className="relative w-full aspect-video bg-secondary overflow-hidden">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `url(${image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      </div>

      {/* Hover Details */}
      {isHovered && (
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent p-4 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="flex gap-2">
              <button className="bg-primary text-primary-foreground rounded-full p-2 hover:bg-primary/90 transition-colors">
                <Play size={20} fill="currentColor" />
              </button>
              <button className="bg-secondary text-foreground rounded-full p-2 hover:bg-secondary/80 transition-colors">
                <Plus size={20} />
              </button>
            </div>
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="bg-secondary text-foreground rounded-full p-2 hover:bg-secondary/80 transition-colors"
            >
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-accent font-bold">{rating}% Match</span>
              <span className="text-xs font-semibold border border-muted-foreground px-2 py-1 rounded">{year}</span>
            </div>
            <p className="text-sm text-foreground line-clamp-2">{title}</p>
          </div>
        </div>
      )}
    </div>
  )
}
