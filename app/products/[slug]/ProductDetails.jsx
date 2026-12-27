import cn from "@/lib/utils/cn";
import CartBtn from "./CartBtn"

export default function ProductDetails({
  product: { _id, title, specs, description, colours, price, slug, images },
}) {
  const prod = {
    _id,
    title,
    colours,
    price,
    image: images ? images[0] : "",
    slug,
  }
  return (
    <div className="px-5 sm:px-0">
      <h1 className="highlight leading-none mb-3 text-lg text-pretty capitalize md:mt-0 md:text-xl">
        {title}
      </h1>
      <div className="flex items-center justify-between gap-2">
        <span>
          <strong className="highlight text-lg">₹{price}</strong> + Shipping
        </span>
        <CartBtn prod={prod} />
      </div>
      <p className="mt-3 whitespace-pre-wrap max-sm:text-sm">{description}</p>


      <table className="max-sm:text-sm mt-4 w-full border-t leading-tight border-black/10 dark:border-white/10 [&_td:first-of-type]:border-r [&_td:first-of-type]:border-black/10 dark:[&_td:first-of-type]:border-white/10">
        <tbody>
          {specs.split(";").map((item, index) => (
            <tr key={item} className="*:w-1/2">
              <td className={cn("highlight align-top pr-2 pb-3", index === 0 && "pt-3")}>
                {item.split(":=")[0]}
              </td>
              <td className={cn("pl-2 pb-3", index === 0 && "pt-3")}>{item.split(":=")[1]}</td>
            </tr>
          ))}
          {colours && (
            <tr className="capitalize *:w-1/2">
              <td className="highlight align-top pr-2 pb-3">Instock</td>
              <td className="pl-2 pb-3">
                {colours
                  .split(",")
                  .map(
                    (clr, index, arr) =>
                      `${clr.split("=")[0]}${index < arr.length - 1 ? ", " : ""}`,
                  )}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
