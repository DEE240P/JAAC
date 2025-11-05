"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { useState } from "react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement form submission
    console.log("Form submitted:", formData)
    alert("TODO: Connect form to email service")
  }

  return (
    <div className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h1 className="text-4xl font-serif font-bold tracking-tight text-foreground sm:text-6xl">
            Get in <span className="text-gold">Touch</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Questions? We&apos;re here to help. Reach out anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <Card className="bg-card border-gold/30">
              <CardContent className="p-6 flex items-start gap-4">
                <MapPin className="h-8 w-8 text-gold flex-shrink-0" />
                <div>
                  <h3 className="font-serif font-bold text-foreground mb-2">Location</h3>
                  <p className="text-muted-foreground">
                    1126 W Lincoln Ave
                    <br />
                    Milwaukee, WI 53215
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-gold/30">
              <CardContent className="p-6 flex items-start gap-4">
                <Phone className="h-8 w-8 text-gold flex-shrink-0" />
                <div>
                  <h3 className="font-serif font-bold text-foreground mb-2">Phone</h3>
                  <p className="text-muted-foreground">TODO: (414) XXX-XXXX</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-gold/30">
              <CardContent className="p-6 flex items-start gap-4">
                <Mail className="h-8 w-8 text-gold flex-shrink-0" />
                <div>
                  <h3 className="font-serif font-bold text-foreground mb-2">Email</h3>
                  <p className="text-muted-foreground">TODO: info@jaacsbarbershop.com</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-gold/30">
              <CardContent className="p-6 flex items-start gap-4">
                <Clock className="h-8 w-8 text-gold flex-shrink-0" />
                <div>
                  <h3 className="font-serif font-bold text-foreground mb-2">Hours</h3>
                  <p className="text-muted-foreground">
                    Monday - Saturday: 9:00 AM - 7:00 PM
                    <br />
                    Sunday: 10:00 AM - 3:00 PM
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Map */}
            <div className="border-2 border-gold/30 rounded-lg overflow-hidden h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2907.8!2d-87.9256!3d42.9922!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDLCsDU5JzMxLjkiTiA4N8KwNTUnMzIuMiJX!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="JAACS Barbershop Location"
              />
            </div>
          </div>

          {/* Contact Form */}
          <Card className="bg-card border-gold/30">
            <CardContent className="p-8">
              <h2 className="text-2xl font-serif font-bold text-foreground mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                    Name
                  </label>
                  <Input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-input border-gold/30 text-foreground"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-input border-gold/30 text-foreground"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-2">
                    Phone
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-input border-gold/30 text-foreground"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="bg-input border-gold/30 text-foreground"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-gold text-navy-dark hover:bg-gold-light gold-glow-hover rounded-2xl"
                >
                  Send Message
                </Button>

                <p className="text-xs text-center text-muted-foreground">TODO: Connect form to email service</p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
