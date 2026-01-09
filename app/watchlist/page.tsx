"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { MovieCard } from "@/components/movie-card"
import { Grid2X2, List } from "lucide-react"

const mockWatchlist = [
  {
    id: "1",
    title: "Stranger Things",
    image: "/sci-fi-thriller-series-dark.jpg",
    rating: 92,
    year: 2023,
  },
  {
    id: "2",
    title: "The Crown",
    image: "/royal-drama-series-elegant.jpg",
    rating: 88,
    year: 2023,
  },
  {
    id: "3",
    title: "Oppenheimer",
    image: "/epic-movie-historical-drama.jpg",
    rating: 95,
    year: 2023,
  },
  {
    id: "4",
    title: "Breaking Bad",
    image: "/crime-thriller-series-intense.jpg",
    rating: 96,
    year: 2023,
  },
]

export default function WatchlistPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  return (
    <>
      <Header />

      <main className="bg-background min-h-screen pt-20">
        <div className="px-4 md:px-16 py-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold">My List</h1>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded ${viewMode === "grid" ? "bg-accent" : "bg-secondary"}`}
              >
                <Grid2X2 size={20} />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded ${viewMode === "list" ? "bg-accent" : "bg-secondary"}`}
              >
                <List size={20} />
              </button>
            </div>
          </div>

          {/* Content Grid */}
          <div
            className={
              viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4" : "space-y-4"
            }
          >
            {mockWatchlist.map((movie) => (
              <div key={movie.id}>
                {viewMode === "grid" ? (
                  <MovieCard {...movie} />
                ) : (
                  <div className="flex gap-4 bg-card rounded p-4 hover:bg-card/80 transition-colors">
                    <div
                      className="w-24 h-32 rounded flex-shrink-0"
                      style={{
                        backgroundImage: `url(${movie.image})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-bold text-lg">{movie.title}</h3>
                        <p className="text-sm text-muted-foreground">{movie.year}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-accent font-bold">{movie.rating}% Match</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  )
}
