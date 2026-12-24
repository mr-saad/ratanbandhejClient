"use client"
import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay } from "swiper/modules"
import "swiper/css"
import Link from "next/link"
import { ArrowUp } from "lucide-react"
import SwiperControls from "@/components/SwiperControls"

export default function CarouselSwiper({ newArrivals }) {
  const [mounted, setMounted] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const swiperRef = useRef(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const total = newArrivals.length

  return (
    <>
      <div className="mb-3 mt-6 flex flex-wrap items-center justify-between gap-2">
        <h1 className="heading leading-none arrivals mb-0! text-4xl!">New Arrivals</h1>
        <SwiperControls
          swiperRef={swiperRef}
          total={total}
          activeIndex={activeIndex}
          loop
          ariaLabel="Carousel pagination"
          itemLabel="slide"
        />
      </div>
      {mounted ? (
        <div>
          <Swiper
            spaceBetween={50}
            breakpoints={{
              1024: { slidesPerView: 2 },
            }}
            modules={[Autoplay]}
            autoplay={{ delay: 4500 }}
            loop={true}
            onSwiper={(swiper) => {
              swiperRef.current = swiper
            }}
            onSlideChange={(swiper) => {
              setActiveIndex(swiper.realIndex)
            }}
            className="cursor-grab active:cursor-grabbing"
          >
            {newArrivals.map((prod, index) => (
              <SwiperSlide
                key={prod._id}
                className="grid! items-center gap-5 select-none md:grid-cols-2"
              >
                <Link href={"/products/" + prod.slug}>
                  <h2 className="transition text-black dark:text-white hover:text-primary focus-visible:text-primary flex text-xl capitalize leading-none ">
                    <span className="line-clamp-2 pb-0.5">{prod.title}</span> <ArrowUp className="rotate-45 shrink-0 text-primary" />
                  </h2>
                  <p className="mt-1.5 line-clamp-2 pb-0.5 leading-none">{prod.description}</p>
                  {/*<Button prefetch={true} href={"/products/" + prod.slug}>
                    View More
                  </Button>*/}
                </Link>
                {prod.image && (
                  <div className="md:justify-self-end">
                    <Image
                      className="aspect-square w-full rounded-md object-cover object-top"
                      src={`${prod.image.url}?w=400&auto=format`}
                      style={{
                        backgroundSize: "cover",
                        backgroundRepeat: "no-repeat",
                      }}
                      loading={index === 0 ? "eager" : "lazy"}
                      priority={index === 0}
                      sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 33vw"
                      alt={prod.title}
                      placeholder="blur"
                      blurDataURL={prod.image.lqip}
                      width={400}
                      height={400}
                    />
                  </div>
                )}
              </SwiperSlide>
            ))}
          </Swiper>


        </div>
      ) : (
        <div className="grid animate-pulse gap-12.5 lg:grid-cols-2">
          {[0, 1].map((i) => (
            <div
              key={i}
              className={`grid items-center gap-5 md:grid-cols-2 ${i === 1 ? "hidden lg:grid" : ""}`}
            >
              <div className="space-y-3">
                <div className="h-6 w-48 rounded bg-current opacity-10" />
                <div className="h-4 w-full rounded bg-current opacity-10" />
                <div className="h-4 w-3/4 rounded bg-current opacity-10" />
                <div className="h-9 w-28 rounded bg-current opacity-10" />
              </div>
              <div className="w-full md:justify-self-end">
                <div className="aspect-square w-full rounded-md bg-current opacity-10" />
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}
