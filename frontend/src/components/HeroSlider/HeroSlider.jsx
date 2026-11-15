import React, { useEffect, useState } from 'react'

// Load every Banner*.png from the assets folder automatically.
// To add a new slide, just drop Banner4.png, Banner5.png, ... into src/assets.
const bannerFiles = import.meta.glob('../../assets/Banner*.png', {
  eager: true,
  import: 'default',
})

// Shuffle the list so the slides show in a random order on each page load
const shuffle = (list) => [...list].sort(() => Math.random() - 0.5)

function HeroSlider() {
  const [banners] = useState(() => shuffle(Object.values(bannerFiles)))
  const [current, setCurrent] = useState(0)

  // Move to the next slide every 4 seconds
  useEffect(() => {
    if (banners.length < 2) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [banners.length, current])

  const next = () => setCurrent((current + 1) % banners.length)
  const prev = () => setCurrent((current - 1 + banners.length) % banners.length)

  if (banners.length === 0) return null

  return (
    <section className="w-full p-[20px]">
      <div className="relative h-[500px] overflow-hidden rounded-2xl shadow-lg">
        {/* Slides row */}
        <div
          className="flex h-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {banners.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={`Banner ${index + 1}`}
              className="h-full w-full shrink-0 object-cover"
            />
          ))}
        </div>

        {/* Previous / next arrows */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/70 text-xl text-slate-800 shadow hover:bg-white"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/70 text-xl text-slate-800 shadow hover:bg-white"
        >
          ›
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
          {banners.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setCurrent(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2.5 cursor-pointer rounded-full transition-all ${
                index === current ? 'w-6 bg-[#a0391d]' : 'w-2.5 bg-white/80'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default HeroSlider
