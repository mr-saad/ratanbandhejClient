import Button from "@/components/ui/Button"
import Container from "@/components/ui/Container";
import ProductGrid from "@/components/ui/ProductGrid"
import { ArrowUp, Gem, Leaf, Users } from "lucide-react"
import Image from "next/image"

export const metadata = {
  title: "About",
  keywords: ["About", "aboutus", "ratan", "bandhej", "bandhani"],
  alternates: {
    canonical: "/about",
  },
}

const About = () => {
  return (
    <>
      <Container isTop className="max-sm:px-0">
        {/* 1. Hero Section - Centered & Minimal */}
        <section className="max-sm:px-5 mb-5 flex flex-col justify-between gap-2 md:flex-row md:items-center">
          <div className="shrink-0">
            {/* <span className="text-sm font-medium tracking-widest uppercase">
              Est. 2019 • Bhuj, Gujarat
            </span>*/}
            <h1 className="leading-tighter font-serif text-4xl">
              Weaving stories, <br />
              <span className="highlight italic">one knot at a time.</span>
            </h1>
          </div>
          <p className="max-w-xl self-end text-right md:text-xl">
            We are a collective of artisans dedicated to preserving the ancient
            art of Bandhani. Every piece tells a story of patience, precision
            and the vibrant culture of Kachchh.
          </p>
        </section>

        {/* 2. Visual Grid - Using CSS Grid instead of absolute positioning */}
        <section className="mb-24">
          <div className="grid grid-cols-1 max-sm:gap-0 gap-5 md:grid-cols-12">
            {/* Large Main Image */}
            <div className="overflow-hidden max-sm:rounded-none max-h-140 rounded-md bg-stone-200 md:col-span-8">
              <Image
                priority
                loading="eager"
                style={{ maxWidth: "100%", maxHeight: "auto", aspectRatio: "auto" }}
                width={500}
                height={500}
                src="https://cdn.shopify.com/s/files/1/2447/5025/files/DSC08563w_1024x1024.jpg"
                alt="Fabric detail"
                className="object-cover transition-transform duration-700 scale-105 hover:scale-100"
              />
            </div>
            {/* Two stacked smaller images */}
            <div className="grid grid-rows-2 max-sm:gap-0 gap-5 md:col-span-4">
              <div className="overflow-hidden max-sm:rounded-none rounded-md bg-stone-200">
                <Image
                  loading="lazy"
                  width={200}
                  height={200}
                  style={{ maxWidth: "100%", maxHeight: "none" }}
                  src="https://made-in.org/media/pages/craft-techniques/bandhani-and-kalamkari/82a4bf4c47-1644429701/02-bandhani23-640x.jpg"
                  alt="Artisan working"
                  className="w-full h-full object-cover transition-transform duration-700 scale-105 hover:scale-100"
                />
              </div>
              <div className="bg-primary flex flex-col items-start justify-center max-sm:rounded-none rounded-md p-8 text-white dark:bg-white/10">
                <h3 className="mb-2 font-serif text-3xl">100%</h3>
                <p>Handcrafted by master artisans.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. The Process / Values - Clean 3-Column Layout */}
        <section className="max-sm:px-5 mx-auto mb-16 max-w-7xl">
          <ProductGrid
            className={"grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-3"}
          >
            <div className="flex flex-col items-start gap-3">
              <div className="flex gap-2 items-center">
                <Users size={20} />
                <h3 className="font-serif text-xl highlight">Community First</h3>
              </div>
              <p>
                We work directly with families in rural Kachchh, ensuring fair
                wages and sustaining the livelihood of our artisan partners.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3">
              <div className="flex gap-2 items-center">
                <Leaf size={20} />
                <h3 className="font-serif text-xl highlight">Sustainable Dyes</h3>
              </div>
              <p>
                Our colors are derived from nature indigo, turmeric and madder
                root keeping our fabrics safe for your skin and the earth.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3">
              <div className="flex gap-2 items-center">
                <Gem size={20} />
                <h3 className="font-serif text-xl highlight">Heirloom Quality</h3>
              </div>
              <p>
                Bandhani is not fast fashion. It is art intended to be passed
                down through generations, aging gracefully with every wear.
              </p>
            </div>
          </ProductGrid>
        </section>
      </Container>
      {/* 4. CTA Strip */}
      <section className="bg-primary/10 px-5 py-20 text-center dark:bg-white/10">
        <h2 className="mb-6 font-serif text-3xl">Experience the tradition.</h2>
        <Button href={"/products"}>
          View Latest Collection <ArrowUp className="ml-2 rotate-45" size={18} />
        </Button>
      </section>
    </>
  )
}

export default About
