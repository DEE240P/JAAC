import { Card, CardContent } from "@/components/ui/card"
import { barbers } from "@/data/barbers"
import Image from "next/image"

export const metadata = {
  title: "Our Barbers | JAACS Barbershop",
  description: "Meet our experienced team of professional barbers. Expert cuts, fades, and grooming services.",
}

export default function BarbersPage() {
  return (
    <div className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h1 className="text-4xl font-serif font-bold tracking-tight text-foreground sm:text-6xl">
            Meet Our <span className="text-navy">Barbers</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Skilled professionals dedicated to making you look your best.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
          {barbers.map((barber) => (
            <Card key={barber.id} className="bg-card overflow-hidden group card-elevated">
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={barber.image || "/placeholder.svg"}
                  alt={barber.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-serif font-bold text-foreground mb-2 group-hover:text-navy transition-colors">
                  {barber.name}
                </h3>
                <p className="text-navy font-semibold mb-3">{barber.specialty}</p>
                <p className="text-muted-foreground leading-relaxed mb-4">{barber.bio}</p>
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-sm text-muted-foreground">
                    Experience: <span className="text-navy font-semibold">{barber.experience}</span>
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
