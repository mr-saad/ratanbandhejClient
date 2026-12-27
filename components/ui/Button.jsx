import cn from "@/lib/utils/cn"
import { cva } from "class-variance-authority"
import Link from "next/link"

const btnVariants = cva(
  "inline-flex text-sm items-center cursor-pointer will-change-transform rounded-md px-3 py-1 font-semibold text-white focus-visible:bg-none focus-visible:outline-1 hover:bg-none capitalize outline-offset-2 transition-all active:scale-[.98] disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary:
          "hover:bg-primary-dark focus-visible:bg-primary-dark bg-primary border border-primary outline-primary-dark",
        secondary:
          "text-primary dark:text-white hover:outline-primary focus-visible:outline-primary-800 border-primary-700 border bg-transparent",
        ghost:
          "text-primary-700 border border-transparent hover:bg-primary/10 focus-visible:bg-primary/10 dark:hover:bg-white/10 dark:focus-visible:bg-white/10 focus-visible:ring-2 focus-visible:ring-primary",
        danger:
          "hover:bg-red-800 focus-visible:bg-red-800 outline-red-800 bg-red-700 text-white",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
)
export default function Button({
  className,
  variant,
  children,
  href,
  prefetch,
  ...props
}) {
  return href ? (
    <Link
      href={href}
      prefetch={prefetch}
      {...props}
      className={cn(btnVariants({ variant, className }))}
    >
      {children}
    </Link>
  ) : (
    <button {...props} className={cn(btnVariants({ className, variant }))}>
      {children}
    </button>
  )
}
