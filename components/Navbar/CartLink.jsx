"use client"
import cn from "@/lib/utils/cn"
import useRatanContext from "@/lib/hooks/useRatanContext"
import Button from "../ui/Button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet"
import { ShoppingCart,  XIcon, Trash2 } from "lucide-react"
import Image from "next/image"
import useCartBtn from "@/lib/hooks/useCartBtn"
import Link from "next/link"
import Empty from "../ui/Empty"

export default function CartLink() {
  const { cart } = useRatanContext()

  const { removeFromCartBtn } = useCartBtn()

  return (
    <Sheet>
      <SheetTrigger title="Cart">
        <div className="relative">
          <ShoppingCart size={20} className="cursor-pointer stroke-primary" />
          {cart?.length > 0 ? (
            <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-primary" />
          ) : null}
        </div>
      </SheetTrigger>
      <SheetContent
        showCloseButton={false}
        className={
          "grid grid-rows-[auto_1fr_auto] border-black/5 bg-primary-bg dark:border-white/10 dark:bg-black"
        }
      >
        <SheetHeader>
          <SheetTitle className={"highlight text-2xl font-bold"}>
            Cart
          </SheetTitle>
           <SheetClose
            render={
              <Button
                variant="secondary"
                className="border-none text-black dark:text-white px-0"
                size="icon-sm"
              />
            }
          >
            <XIcon />
            <span className="sr-only">Close</span>
          </SheetClose>
        </SheetHeader>
        <div
          className="grid content-start gap-4 overflow-auto"
          style={{ scrollbarWidth: "none" }}
        >
          {cart?.length > 0 ? (
            cart.map((item, index) => {
              return (
                <div
                  key={item.slug}
                  className={cn(
                    "flex gap-2 px-4 items-start justify-between border-black/5 dark:border-white/10",
                    // index !== cart.length - 1 && "border-b",
                  )}
                >
                  <SheetClose
                    nativeButton={false}
                    render={
                      <Link
                        href={"/products/" + item.slug}
                        className="flex items-start gap-2"
                      >
                        <Image
                          alt={item.title}
                          style={{
                            backgroundSize: "cover",
                            backgroundRepeat: "no-repeat",
                          }}
                          src={`${item.image.url}?w=100&auto=format`}
                          placeholder="blur"
                          blurDataURL={item.image?.lqip}
                          width={50}
                          height={50}
                          className="aspect-square max-w-full shrink-0 rounded-md object-cover"
                        />
                        <span className="highlight line-clamp-2">
                          {item.title}
                        </span>
                      </Link>
                    }
                  />
                  <Button
                    variant={"secondary"}
                    className={"border-none p-0 text-red-600"}
                    onClick={() => removeFromCartBtn(item)}
                  >
                    <Trash2 size={17} />
                  </Button>
                </div>
              )
            })
          ) : (
            <Empty
              className={"mt-10"}
              message={"Cart is currently empty."}
              content={
                <p>
                  Explore{" "}
                  <Link className="link underline" href={"/products"}>
                    Products
                  </Link>
                </p>
              }
            />
          )}
        </div>

        <SheetFooter>
          {/* <SheetClose
            render={
              <Button variant={"secondary"} className={"justify-center"}>
                Close
              </Button>
            }
          /> */}
          {cart?.length > 0 && (
            <SheetClose
              nativeButton={false}
              render={
                <Button href="/cart/checkout" className={"justify-center"}>
                  Checkout
                </Button>
              }
            />
          )}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
