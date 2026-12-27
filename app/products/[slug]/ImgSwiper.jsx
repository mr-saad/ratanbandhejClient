"use client"
import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { Zoom } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/zoom"
import SwiperControls from "@/components/SwiperControls"

export default function ImgSwiper({ data, title }) {
  const [mounted, setMounted] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const swiperRef = useRef(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const total = data.length

  return (
    <>
      {mounted ? (
        <div className="group relative aspect-square min-w-0 max-w-full sm:rounded-md">
          <Swiper
            className="h-full w-full sm:rounded-md"
            zoom
            modules={[Zoom]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper
            }}
            onSlideChange={(swiper) => {
              setActiveIndex(swiper.activeIndex)
            }}
          >
            {data.map((img, index, arr) => (
              <SwiperSlide key={img.url} zoom>
                <Image
                  priority={index === 0}
                  fetchPriority={index === 0 ? "high" : "low"}
                  loading={index === 0 ? "eager" : "lazy"}
                  quality={100}
                  sizes="(max-width:768px) 100vw, 50vw"
                  alt={title}
                  style={{
                    maxWidth: "100%",
                    maxHeight: "auto",
                    backgroundSize: "cover",
                    backgroundRepeat: "no-repeat",
                  }}
                  src={`${img.url}?w=640&auto=format`}
                  placeholder="blur"
                  blurDataURL={img.lqip}
                  width={400}
                  height={400}
                  className={`aspect-square max-w-full cursor-grab object-cover object-top select-none active:cursor-grabbing ${index === 0 ? "sm:rounded-l-md" : ""} ${index === arr.length - 1 ? "sm:rounded-r-md" : ""}`}
                />
              </SwiperSlide>
            ))}
          </Swiper>

          <SwiperControls
            swiperRef={swiperRef}
            total={total}
            activeIndex={activeIndex}
            className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2"
            ariaLabel="Image pagination"
            itemLabel="image"
          />
        </div>
      ) : (
        <div
          className="aspect-square w-full animate-pulse bg-current opacity-10 sm:rounded-md"
          style={{
            backgroundImage: data[0]?.lqip
              ? `url(${data[0].lqip})`
              : undefined,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
          }}
        />
      )}
    </>
  )
}

