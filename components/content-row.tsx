"use client"

import { useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { MovieCard } from "./movie-card"

interface ContentRowProps {
  title: string
  movies: Array<{
    id: string
    title: string
    image: string
    rating: number
    year: number
  }>
}

export function ContentRow({ title, movies }: ContentRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 400
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <div className="relative group mb-12">
      <h2 className="text-xl md:text-2xl font-bold mb-4 px-4 md:px-0">{title}</h2>

      {/* Scroll Buttons */}
      <button
        onClick={() => scroll("left")}
        className="absolute -left-16 top-12 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label="Scroll left"
      >
        <div className="bg-black/50 hover:bg-black/75 rounded-full p-2">
          <ChevronLeft size={24} />
        </div>
      </button>

      <button
        onClick={() => scroll("right")}
        className="absolute -right-16 top-12 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label="Scroll right"
      >
        <div className="bg-black/50 hover:bg-black/75 rounded-full p-2">
          <ChevronRight size={24} />
        </div>
      </button>

      {/* Content Scroll */}
      <div ref={scrollRef} className="flex gap-2 overflow-x-scroll scrollbar-hide">
        {movies.map((movie) => (
          <div key={movie.id} className="flex-shrink-0 w-[250px] md:w-[280px]">
            <MovieCard {...movie} />
          </div>
        ))}
      </div>
    </div>
  )
}
