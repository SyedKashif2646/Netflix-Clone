"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { ContentRow } from "@/components/content-row"
import { X } from "lucide-react"

const GENRES = ["Action", "Comedy", "Drama", "Horror", "Romance", "Sci-Fi", "Thriller", "Animation"]

const mockMovies = [
  {
    id: "1",
    title: "Action Masterpiece",
    image: "/action-movie-explosion.jpg",
    rating: 92,
    year: 2023,
  },
  {
    id: "2",
    title: "Comedy Gold",
    image: "/comedy-movie-funny.jpg",
    rating: 85,
    year: 2023,
  },
  {
    id: "3",
    title: "Drama Perfection",
    image: "/drama-movie-emotional.jpg",
    rating: 93,
    year: 2023,
  },
  {
    id: "4",
    title: "Sci-Fi Wonder",
    image: "/sci-fi-movie-futuristic.jpg",
    rating: 89,
    year: 2023,
  },
  {
    id: "5",
    title: "Horror Experience",
    image: "/horror-movie-scary.jpg",
    rating: 87,
    year: 2023,
  },
  {
    id: "6",
    title: "Romance Story",
    image: "/romance-movie-love.jpg",
    rating: 86,
    year: 2023,
  },
]

export default function BrowsePage() {
  const [selectedGenres, setSelectedGenres] = useState<string[]>([])

  const toggleGenre = (genre: string) => {
    setSelectedGenres((prev) => (prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]))
  }

  return (
    <>
      <Header />

      <main className="bg-background min-h-screen pt-20">
        <div className="px-4 md:px-16 py-8">
          <h1 className="text-4xl font-bold mb-8">Browse Content</h1>

          {/* Genre Filter */}
          <div className="mb-12">
            <h2 className="text-xl font-bold mb-4">Genres</h2>
            <div className="flex flex-wrap gap-3">
              {GENRES.map((genre) => (
                <button
                  key={genre}
                  onClick={() => toggleGenre(genre)}
                  className={`px-4 py-2 rounded font-semibold transition-colors ${
                    selectedGenres.includes(genre)
                      ? "bg-accent text-accent-foreground"
                      : "bg-secondary hover:bg-secondary/80"
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>

            {/* Selected Genres */}
            {selectedGenres.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {selectedGenres.map((genre) => (
                  <div key={genre} className="flex items-center gap-2 bg-secondary px-3 py-1 rounded text-sm">
                    {genre}
                    <button onClick={() => toggleGenre(genre)} className="hover:text-accent">
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Results */}
          <div>
            {selectedGenres.length > 0 ? (
              <ContentRow title={`Results for ${selectedGenres.join(", ")}`} movies={mockMovies} />
            ) : (
              <>
                <ContentRow title="Popular" movies={mockMovies} />
                <ContentRow title="Trending" movies={mockMovies.slice().reverse()} />
              </>
            )}
          </div>
        </div>
      </main>
    </>
  )
}
