"use client"
import { ChevronLeft, ChevronRight } from "lucide-react"

export default function SwiperControls({
  swiperRef,
  total,
  activeIndex,
  loop = false,
  className = "",
  ariaLabel = "Slide pagination",
  itemLabel = "slide",
}) {
  if (total <= 1) return null

  const isFirst = !loop && activeIndex === 0
  const isLast = !loop && activeIndex === total - 1

  const handleGoTo = (index) => {
    if (loop) {
      swiperRef.current?.slideToLoop(index)
    } else {
      swiperRef.current?.slideTo(index)
    }
  }

  return (
    <div className={`flex ml-auto items-center gap-2 ${className}`}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        style={{ width: `${total * 14 + 26}px` }}
        className="flex h-7 shrink-0 items-center justify-between rounded-full bg-black/35 px-3 backdrop-blur-md"
      >
        {Array.from({ length: total }, (_, index) => {
          const isActive = index === activeIndex
          return (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Go to ${itemLabel} ${index + 1}`}
              onClick={() => handleGoTo(index)}
              className="flex shrink-0 cursor-pointer items-center justify-center py-1 focus-visible:outline-none"
            >
              <span
                className={`block h-1.5 shrink-0 rounded-full transition-all duration-300 ease-out ${
                  isActive
                    ? "w-4 bg-white shadow-sm"
                    : "w-1.5 bg-white/50 hover:bg-white/80"
                }`}
              />
            </button>
          )
        })}
      </div>

      <div className="flex h-7 items-center gap-0.5 rounded-full bg-black/35 px-1 backdrop-blur-md">
        <button
          type="button"
          aria-label={`Previous ${itemLabel}`}
          disabled={isFirst}
          onClick={() => swiperRef.current?.slidePrev()}
          className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-white transition-all duration-200 hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:outline-none active:scale-90 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"
        >
          <ChevronLeft strokeWidth={2.25} />
        </button>
        <button
          type="button"
          aria-label={`Next ${itemLabel}`}
          disabled={isLast}
          onClick={() => swiperRef.current?.slideNext()}
          className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-white transition-all duration-200 hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:outline-none active:scale-90 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"
        >
          <ChevronRight strokeWidth={2.25} />
        </button>
      </div>
    </div>
  )
}
