"use client"

import { Header } from "@/components/header"
import { HeroBanner } from "@/components/hero-banner"
import { ContentRow } from "@/components/content-row"

const mockMovies = [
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
  {
    id: "5",
    title: "The Matrix",
    image: "/sci-fi-action-cyberpunk.jpg",
    rating: 88,
    year: 2023,
  },
  {
    id: "6",
    title: "Inception",
    image: "/sci-fi-thriller-mind-bending.jpg",
    rating: 91,
    year: 2023,
  },
]

export default function Home() {
  return (
    <>
      <Header />

      <main className="bg-background">
        {/* Hero Banner */}
        <HeroBanner
          title="Stranger Things"
          description="When a young boy disappears, his friends, family and local police unravel a mystery involving secret government experiments and terrifying supernatural forces."
          image="/stranger-things-sci-fi-series-dark-atmosphere.jpg"
        />

        {/* Content Sections */}
        <div className="relative z-10 -mt-32 px-4 md:px-16 pb-16 space-y-12">
          <ContentRow title="Trending Now" movies={mockMovies} />
          <ContentRow title="Watch Again" movies={mockMovies.slice().reverse()} />
          <ContentRow title="New Releases" movies={mockMovies} />
          <ContentRow title="Top Picks For You" movies={mockMovies.slice()} />
        </div>
      </main>
    </>
  )
}
