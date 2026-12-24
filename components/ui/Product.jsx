import Image from "next/image"
import Link from "next/link"
import cn from "@/lib/utils/cn"

export default function Product({
  slug,
  image,
  title,
  description,
  index,
  variant,
  className,
}) {
  return variant === "list" ? (
    <Link
      title={title}
      className={cn(
        "group border-black/5 dark:border-white/10 border-b pb-4 last:pb-0 last:border-none flex gap-2 md:gap-4 transition-all outline-none",
        className,
      )}
      prefetch
      href={`/products/${slug}`}
    >
      <div className="overflow-clip rounded-md shrink-0 w-30 md:w-3xs">
        {image && (
          <Image
            quality={60}
            priority={index === 0}
            fetchPriority={index === 0 ? "high" : "low"}
            sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 33vw"
            alt={slug}
            placeholder="blur"
            blurDataURL={image.lqip}
            style={{
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              maxHeight: "100%",
              maxWidth: "auto"
            }}
            src={`${image.url}?w=480&auto=format`}
            width={300}
            height={300}
            className="aspect-square scale-105 object-cover object-top transition duration-300 ease-in-out will-change-transform group-focus-within:scale-100 group-hover:scale-100"
          />
        )}
      </div>
      <div>
        <h2 className="highlight line-clamp-3 pb-0.5 leading-none text-pretty capitalize md:text-xl">
          {title}
        </h2>
        <p className="line-clamp-2 pb-0.5 text-sm md:text-base leading-none mt-2">{description}</p>
      </div>
    </Link>
  ) : (
    <div className={cn("group relative overflow-hidden rounded-md", className)}>
      <Link title={title} prefetch href={`/products/${slug}`}>
        {image && (
          <Image
            quality={60}
            priority={index === 0}
            fetchPriority={index === 0 ? "high" : "low"}
            sizes="(max-width:640px) 50vw,(max-width:1024px) 33vw, 25vw"
            alt={slug}
            placeholder="blur"
            blurDataURL={image.lqip}
            style={{
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
            }}
            src={`${image.url}?w=480&auto=format`}
            width={400}
            height={400}
            className="aspect-square scale-105 object-cover object-top transition duration-300 ease-in-out will-change-transform group-focus-within:scale-100 group-hover:scale-100"
          />
        )}
        <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-[#111]/80 to-transparent p-2 opacity-0 transition-all group-focus-within:opacity-100 group-hover:opacity-100 md:p-5">
          <h2 className="text-sm text-white capitalize md:text-base leading-none pb-[.09rem] line-clamp-3">
            {title}
          </h2>
        </div>
      </Link>
    </div>
  )
}
