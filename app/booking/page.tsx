import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Clock, ExternalLink } from "lucide-react"

export const metadata = {
  title: "Book Appointment | JAACS Barbershop",
  description: "Book your appointment online through Booksy. Quick and easy scheduling for all our services.",
}

export default function BookingPage() {
  return (
    <div className="py-24 bg-background">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-bold tracking-tight text-foreground sm:text-6xl">
            Book Your <span className="text-gold">Appointment</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">Schedule your visit in just a few clicks.</p>
        </div>

        <Card className="bg-card border-gold/30 gold-glow mb-12">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-serif text-foreground">Book on Booksy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-center text-muted-foreground leading-relaxed">
              We use Booksy for easy online booking. Click the button below to view available times and book your
              appointment.
            </p>

            <div className="flex justify-center">
              <Button
                asChild
                size="lg"
                className="bg-gold text-navy-dark hover:bg-gold-light gold-glow-hover rounded-2xl text-lg px-8 py-6"
              >
                <a
                  href="https://booksy.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  Book on Booksy
                  <ExternalLink className="h-5 w-5" />
                </a>
              </Button>
            </div>

            <div className="pt-6 border-t border-gold/20">
              <p className="text-sm text-center text-muted-foreground">TODO: Replace with actual Booksy booking link</p>
            </div>
          </CardContent>
        </Card>

        {/* Optional: Booksy Embed Section */}
        <Card className="bg-card border-gold/30">
          <CardHeader>
            <CardTitle className="text-2xl font-serif text-foreground text-center">Or Book Directly Below</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-secondary rounded-lg flex items-center justify-center">
              <p className="text-muted-foreground text-center px-6">
                TODO: Add Booksy embed iframe here
                <br />
                <span className="text-sm">(Feature flag: enable when ready)</span>
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-card border-gold/30">
            <CardContent className="p-6 flex items-start gap-4">
              <Calendar className="h-8 w-8 text-gold flex-shrink-0" />
              <div>
                <h3 className="font-serif font-bold text-foreground mb-2">Walk-ins Welcome</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Can&apos;t book online? Stop by during business hours. We&apos;ll get you in as soon as possible.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-gold/30">
            <CardContent className="p-6 flex items-start gap-4">
              <Clock className="h-8 w-8 text-gold flex-shrink-0" />
              <div>
                <h3 className="font-serif font-bold text-foreground mb-2">Our Hours</h3>
                <p className="text-sm text-muted-foreground">
                  Mon - Sat: 9:00 AM - 7:00 PM
                  <br />
                  Sunday: 10:00 AM - 3:00 PM
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
