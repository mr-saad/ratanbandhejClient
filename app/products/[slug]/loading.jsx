import ScrollToTop from "@/components/ScrollToTop"
import Container from "@/components/ui/Container";
export default function Loading() {
  return (
    <Container isTop className="mx-auto md:max-w-4xl">
      <ScrollToTop />
      <div className="grid gap-5 md:grid-cols-2">
        <div className="aspect-square max-w-full animate-pulse rounded-md bg-stone-200 dark:bg-white/20"></div>
        <div>
          {Array(4)
            .fill(1)
            .map((item, index) => (
              <div
                key={index}
                className="mb-4 h-4 animate-pulse rounded-md bg-stone-200 dark:bg-white/20"
              ></div>
            ))}
          <div className="mt-4 h-10 animate-pulse rounded-md bg-stone-200 dark:bg-white/20"></div>
          <table className="w-full border-separate border-spacing-y-4">
            <tbody>
              {Array(4)
                .fill(1)
                .map((item, index) => (
                  <tr key={index}>
                    <td className="h-4 animate-pulse rounded-md bg-stone-200 dark:bg-white/20"></td>
                    <td className="w-4"></td>
                    <td className="h-4 animate-pulse rounded-md bg-stone-200 dark:bg-white/20"></td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </Container>
  )
}
