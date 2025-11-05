import { gallery } from "@/data/gallery"
import Image from "next/image"

export const metadata = {
  title: "Gallery | JAACS Barbershop",
  description: "View our portfolio of fresh cuts, fades, and styles. See the quality work from our expert barbers.",
}

export default function GalleryPage() {
  return (
    <div className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h1 className="text-4xl font-serif font-bold tracking-tight text-foreground sm:text-6xl">
            Our <span className="text-gold">Work</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Fresh cuts, clean fades, and satisfied customers.
          </p>
        </div>

        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 space-y-6">
          {gallery.map((item) => (
            <div
              key={item.id}
              className="break-inside-avoid group relative overflow-hidden rounded-lg border-2 border-gold/30 hover:border-gold transition-all duration-300"
            >
              <div className="relative aspect-square">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-lg font-serif font-bold text-foreground">{item.title}</h3>
                  <p className="text-sm text-gold">{item.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
