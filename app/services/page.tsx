import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { services } from "@/data/services"

export const metadata = {
  title: "Services & Pricing | JAACS Barbershop",
  description:
    "Professional barbershop services including haircuts, fades, tapers, beard trims, and more. View our full service menu and pricing.",
}

export default function ServicesPage() {
  return (
    <div className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h1 className="text-4xl font-serif font-bold tracking-tight text-foreground sm:text-6xl">
            Our <span className="text-navy">Services</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Premium cuts and grooming services for the modern gentleman.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.id} className="bg-card card-elevated group">
              <CardHeader>
                <CardTitle className="text-2xl font-serif text-foreground group-hover:text-navy transition-colors">
                  {service.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
                <div className="flex items-baseline justify-between pt-4 border-t border-gray-200">
                  <span className="text-3xl font-bold text-navy">${service.price}</span>
                  <span className="text-sm text-muted-foreground">{service.duration} min</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button asChild size="lg" className="bg-navy text-white hover:bg-navy-medium transition-colors rounded-lg">
            <Link href="/booking">Book Your Service</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
