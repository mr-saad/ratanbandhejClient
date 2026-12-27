"use client"
import React, { useEffect, useState } from "react"
import {
  User,
  Package,
  LogOut,
  Trash2,
  ShoppingCart,
  LoaderCircle,
  SquareExclamationPoint,
  Check,
  RefreshCw,
  ArrowUp,
} from "lucide-react"
import useRatanContext from "@/lib/hooks/useRatanContext"
import Card from "@/components/ui/Card"
import Button from "@/components/ui/Button"
import Image from "next/image"
import Link from "next/link"
import ProductGrid from "@/components/ui/ProductGrid"
import signOut from "@/lib/actions/signOut"
import useCartBtn from "@/lib/hooks/useCartBtn"
import Empty from "@/components/ui/Empty"
import cn from "@/lib/utils/cn"
import { initialAuth } from "@/lib/context/Provider"
import { X } from "lucide-react"
import Container from "@/components/ui/Container";

export default function Profile() {
  const { auth, cart, setAuth, authLoading } = useRatanContext()
  const { removeFromCartBtn } = useCartBtn()

  const [logoutLoading, setLogoutLoading] = useState(false)
  const [activeTab, setActiveTab] = useState("profile")
  const [orders, setOrders] = useState([])
  const [ordersLoading, setOrdersLoading] = useState(true)

  useEffect(() => {
    const getOrders = async () => {
      try {
        const res = await (
          await fetch(`/api/getOrders?userId=${auth?._id}`, { method: "GET" })
        ).json()
        if (res) setOrders(res || [])
      } catch (error) {
        console.error(error)
        alert(error?.message || "Error while fetching orders")
      } finally {
        setOrdersLoading(false)
      }
    }
    !authLoading ? getOrders() : null
  }, [])

  const onSignOut = async () => {
    setLogoutLoading(true)
    const warn = confirm(
      "You'll be Signed Out. You have to Sign In again to place an order. Sure?",
    )
    if (warn) {
      setAuth(initialAuth)
      await signOut()
    }
    setLogoutLoading(false)
  }

  const handleRemoveFromCart = async (e, _id) => {
    e.preventDefault()
    removeFromCartBtn({ _id })
  }

  return (
    <Container isTop>
      <div className="flex items-start justify-between">
        <h1 className="heading mb-5">Profile</h1>
        <Button
          variant={"danger"}
          disabled={logoutLoading}
          onClick={onSignOut}
          className={"gap-1"}
        >
          <span>Sign Out</span>
          <ArrowUp className="rotate-45" size={18} />
        </Button>
      </div>

      <div className="flex flex-col gap-5 md:flex-row">
        <aside>
          <Card className={"overflow-clip"}>
            <nav className="flex overflow-x-auto *:grow md:flex-col">
              <NavButton
                active={activeTab === "profile"}
                onClick={() => setActiveTab("profile")}
                icon={User}
                label="General"
              />
              <NavButton
                active={activeTab === "orders"}
                onClick={() => setActiveTab("orders")}
                icon={Package}
                label="Orders"
              />
              <NavButton
                active={activeTab === "cart"}
                onClick={() => setActiveTab("cart")}
                icon={ShoppingCart}
                label="Cart"
              />
            </nav>
          </Card>
        </aside>

        {/* RIGHT CONTENT AREA */}
        <div className="grow">
          {/* TAB: PERSONAL INFO */}
          {activeTab === "profile" && (
            <>
              <div className="mb-8 flex flex-col gap-8 md:flex-row">
                {/* Form Fields */}
                <div className="grid flex-1 gap-5 md:grid-cols-2">
                  <InputField
                    disabled
                    label="Username"
                    value={auth.username}
                    readOnly
                    note="Username cannot be changed."
                  />
                  <InputField
                    disabled
                    label="Email Address"
                    value={auth.email}
                    type="email"
                  />
                </div>
              </div>
            </>
          )}

          {/* TAB: ORDERS */}
          {activeTab === "orders" && (
            <>
              <div>
                {authLoading || ordersLoading ? (
                  <p>Loading</p>
                ) : orders?.length > 0 ? (
                  orders.map((order) => (
                    <div
                      key={order?._id}
                      className="flex flex-col justify-between gap-5 border-b border-black/10 p-5 pl-0 transition-colors last:border-0 md:flex-row md:items-center dark:border-white/10"
                    >
                      <div className="flex items-start gap-3">
                        <div className="shrink-0 rounded-lg bg-white dark:bg-white/20">
                          <Image
                            placeholder="blur"
                            blurDataURL={order?.product?.image?.lqip}
                            style={{
                              backgroundSize: "cover",
                              backgroundRepeat: "no-repeat",
                            }}
                            src={`${order?.product?.image?.url}?w=70&auto=format`}
                            width={70}
                            height={70}
                            alt={order?.product?.title}
                            className="aspect-square object-cover rounded-md text-xs"
                          />
                        </div>
                        <div>
                          {/*<p className="text-sm">Order #{order?._id}</p>*/}
                          <p className="highlight line-clamp-2 leading-none max-sm:text-sm pb-0.5">{order?.product?.title}</p>
                          <p className="mt-1 text-sm">
                            Placed on{" "}
                            {new Date(order?._createdAt).toLocaleDateString(
                              "in",
                              { dateStyle: "medium" },
                            )}
                          </p>
                          <div className="mt-2 flex items-center gap-2">
                            <div
                              className={cn(
                                "text-sm flex gap-1 items-center",
                                order.status === "Cancelled" ||
                                  order.status === "Error"
                                  ? "text-red-700"
                                  : order.status === "Shipped"
                                    ? "text-green-600"
                                    : "text-orange-600",
                              )}
                            >
                              {order.status === "Cancelled" ?
                                <X size={16} />
                                : order.status === "Error"
                                  ? <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 15V4" /><path d="M12 20h.01" /></svg>
                                  : order.status === "Shipped"
                                    ? <Check size={16} />
                                    : <RefreshCw size={16} />}
                              {order?.status}
                            </div>
                            <p className="max-sm:text-sm">
                              ₹{order?.product?.price}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <Empty
                    className="mt-10"
                    message={"No Orders yet"}
                    content={
                      <p>
                        Explore{" "}
                        <Link href={"/products"} className="link underline">
                          Products
                        </Link>
                      </p>
                    }
                  />
                )}
              </div>
            </>
          )}

          {/* TAB: CART */}

          {activeTab === "cart" && (
            <>
              {cart.length > 0 ? (
                <div className="grid gap-4">
                  {cart.map((i) => {
                    return (
                      <CartItem
                        key={i._id}
                        {...i}
                        handleRemoveFromCart={handleRemoveFromCart}
                      />
                    )
                  })}
                </div>
              ) : (
                <Empty
                  className={"mt-10"}
                  message={"Cart is currently empty."}
                  content={
                    <p>
                      Explore{" "}
                      <Link className="underline" href="/products">
                        Products
                      </Link>
                    </p>
                  }
                />
              )}
            </>
          )}
        </div>
      </div>
    </Container>
  )
}

// --- Sub-Components ---

const CartItem = ({ _id, slug, title, image, price, handleRemoveFromCart }) => {
  const [cartOpLoading, setCartOpLoading] = useState(false)
  return (
    // <Card className={"overflow-clip"}>
      <Link href={"/products/" + slug} className={cn("group flex gap-3 pb-4 border-b last:border-b-0 border-black/10 dark:border-white/10")}>
        <div className="aspect-square shrink-0 w-17.5 overflow-clip bg-white dark:bg-white/20 rounded-md">
          <Image
            placeholder="blur"
            blurDataURL={image.lqip}
            width={70}
            height={70}
            style={{
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
            }}
            src={`${image.url}?w=480&auto=format`}
            alt={title}
            className="h-full w-full scale-105 text-xs object-cover transition-transform duration-300 will-change-transform group-hover:scale-100 group-focus-visible:scale-100"
          />

        </div>
        <div className="grow">
          <h4 className="highlight leading-none mb-1 line-clamp-2 pb-0.5 max-sm:text-sm">{title}</h4>
          <div className="flex gap-3 justify-between items-center">
            <p className="max-sm:text-sm">₹{price}</p>
             <Button
            disabled={cartOpLoading}
            variant={"ghost"}
            className="text-red-600"
            onClick={(e) => {
              setCartOpLoading(true)
              handleRemoveFromCart(e, _id)
              setCartOpLoading(false)
            }}
          >
            {cartOpLoading ? (
              <LoaderCircle className="animate-spin" />
            ) : (
              <Trash2 size={14} />
            )}
          </Button>
          </div>
        </div>
      </Link>
    // </Card>
  )
}

const NavButton = ({ active, onClick, icon: Icon, label }) => (
  <button
    onClick={onClick}
    className={`flex shrink-0 cursor-pointer items-center gap-2 px-4 py-2 text-sm font-medium transition-all duration-200 md:w-full ${active
      ? "bg-primary text-white"
      : " hover:bg-primary/10 focus-visible:bg-primary/10"
      }`}
  >
    <Icon size={18} className={active ? "text-white" : ""} />
    <span>{label}</span>
  </button>
)

const InputField = ({
  label,
  value,
  type = "text",
  placeholder,
  readOnly,
  note,
  disabled,
}) => (
  <div className="group">
    <label className="mb-2 block text-sm font-bold tracking-wider uppercase">
      {label}
    </label>
    <input
      disabled={disabled}
      type={type}
      defaultValue={value}
      placeholder={placeholder}
      readOnly={readOnly}
      className="input"
    />
    {note && <p className="mt-1 text-sm">{note}</p>}
  </div>
)
