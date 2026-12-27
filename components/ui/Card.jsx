import cn from "@/lib/utils/cn"

export default function Card({ children, className }) {
  return (
    <div
      className={cn(
        "rounded-md  bg-white dark:bg-white/10",
        className,
      )}
    >
      {children}
    </div>
  )
}
