"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Scissors, Clock, MapPin, Star, TrendingUp, Shield, Heart, Users, GraduationCap, Gift } from "lucide-react"
import { AnimateOnScroll } from "@/components/animate-on-scroll"
import { VideoEmbed } from "@/components/video-embed"

export default function HomePage() {
  return (
    <div className="flex flex-col overflow-hidden">
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-navy/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-navy/3 rounded-full blur-2xl" />
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Content */}
            <div className="space-y-8">
              <AnimateOnScroll direction="down" delay={0}>
                <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 bg-gradient-to-r from-navy/10 to-transparent border-l-4 border-gold rounded-r-lg backdrop-blur-sm">
                  <div className="w-2 h-2 bg-gold rounded-full animate-pulse" />
                  <span className="text-navy text-sm font-bold tracking-[0.2em] uppercase">MILWAUKEE SOUTH SIDE</span>
                </div>
              </AnimateOnScroll>
              
              <AnimateOnScroll direction="fade" delay={100}>
                <div className="space-y-4">
                  <h1 className="text-7xl lg:text-8xl xl:text-9xl font-serif font-bold leading-[0.9]">
                    <span className="block text-foreground transition-all duration-700 hover:translate-x-2">Sharp</span>
                    <span className="block text-navy relative transition-all duration-700 hover:translate-x-2">
                      Cuts
                      <span className="absolute -right-4 top-0 text-gold text-6xl lg:text-7xl animate-pulse">.</span>
                    </span>
                    <span className="block text-foreground transition-all duration-700 hover:translate-x-2">Fresh</span>
                    <span className="block text-navy relative transition-all duration-700 hover:translate-x-2">
                      Style
                      <span className="absolute -right-4 top-0 text-gold text-6xl lg:text-7xl animate-pulse">.</span>
                    </span>
                  </h1>
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll direction="fade" delay={200}>
                <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-lg">
                  Where <span className="font-semibold text-navy transition-colors hover:text-gold">tradition</span> meets <span className="font-semibold text-navy transition-colors hover:text-gold">precision</span> on Lincoln Ave.
                </p>
              </AnimateOnScroll>

              <AnimateOnScroll direction="up" delay={300}>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button
                    asChild
                    size="lg"
                    className="bg-navy text-white hover:bg-navy-medium transition-all text-lg px-10 py-7 rounded-lg shadow-lg hover:shadow-xl hover:scale-105 group"
                  >
                    <Link href="/booking" className="flex items-center gap-2">
                      Book Appointment
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="border-2 border-navy text-navy hover:bg-navy hover:text-white text-lg px-10 py-7 rounded-lg transition-all hover:scale-105"
                  >
                    <Link href="/services">View Services</Link>
                  </Button>
                </div>
              </AnimateOnScroll>
            </div>

            {/* Right side - Creative Image Display */}
            <AnimateOnScroll direction="left" delay={400} className="relative w-full lg:w-auto">
              <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:mx-0">
                {/* Main exterior image with unique clip path */}
                <div
                  className="absolute inset-0 bg-cover bg-center rounded-2xl shadow-2xl transition-transform duration-700 hover:scale-105"
                  style={{
                    backgroundImage: "url('/jaacs-barbershop-exterior.jpg'), url('/modern-barbershop-interior-with-leather-chairs-and.jpg')",
                    clipPath: "polygon(0% 0%, 100% 0%, 85% 100%, 0% 100%)",
                  }}
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-navy/20 via-transparent to-transparent rounded-2xl transition-opacity duration-500 hover:opacity-0" />
                
                {/* Floating badge */}
                <AnimateOnScroll direction="up" delay={800}>
                  <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border-2 border-gold/20 transition-all duration-300 hover:scale-110 hover:border-gold/40">
                    <div className="text-4xl font-serif font-bold text-navy mb-1">10+</div>
                    <div className="text-sm text-muted-foreground uppercase tracking-wider">Years</div>
                  </div>
                </AnimateOnScroll>

                {/* Address badge */}
                <AnimateOnScroll direction="down" delay={600}>
                  <div className="absolute -top-6 -right-6 bg-navy text-white p-4 rounded-lg shadow-xl border-2 border-gold/30 transition-all duration-300 hover:scale-105 hover:border-gold/50">
                    <div className="text-xs font-semibold uppercase tracking-wider mb-1">Visit Us</div>
                    <div className="text-sm font-bold">1126 W Lincoln Ave</div>
                    <div className="text-xs text-white/80">Milwaukee, WI</div>
                  </div>
                </AnimateOnScroll>

                {/* Decorative elements */}
                <div className="absolute -top-6 -right-6 w-24 h-24 border-4 border-gold rotate-45 opacity-20 transition-all duration-500 hover:rotate-90 hover:opacity-40 hidden lg:block" />
                <div className="absolute bottom-1/4 -right-12 w-16 h-16 border-2 border-navy/30 rotate-12 transition-all duration-500 hover:rotate-45 hover:border-navy/50 hidden lg:block" />
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      <section className="relative py-24 bg-navy overflow-hidden">
        {/* Diagonal background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(201, 169, 97, 0.1) 10px, rgba(201, 169, 97, 0.1) 20px)",
          }} />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {[
              { number: "10+", label: "Years Experience" },
              { number: "5K+", label: "Happy Clients" },
              { number: "4.9", label: "Star Rating" },
              { number: "6", label: "Expert Barbers" },
            ].map((stat, idx) => (
              <AnimateOnScroll key={idx} direction="up" delay={idx * 100}>
                <div className="text-center group">
                  <div className="text-5xl lg:text-6xl font-serif font-bold text-gold mb-3 group-hover:scale-105 transition-transform duration-300">
                    {stat.number}
                  </div>
                  <div className="text-sm text-white/80 uppercase tracking-wider font-medium">
                    {stat.label}
                  </div>
                  <div className="mt-4 h-1 w-12 bg-gold/50 mx-auto group-hover:w-20 transition-all duration-500" />
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-background to-gray-50 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-navy/5" style={{ clipPath: "polygon(30% 0, 100% 0, 100% 100%, 0 100%)" }} />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Large feature card with unique design */}
            <AnimateOnScroll direction="right" delay={0} className="lg:col-span-7">
              <Card className="h-full bg-card overflow-hidden group card-elevated relative">
                {/* Decorative corner accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-gold/20 to-transparent opacity-50 transition-opacity duration-300 group-hover:opacity-100" />
                <CardContent className="p-8 lg:p-12 h-full flex flex-col justify-between relative z-10">
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 rounded-2xl bg-navy/10 flex items-center justify-center group-hover:bg-navy/20 transition-all duration-300 group-hover:scale-110">
                        <Scissors className="h-8 w-8 text-navy group-hover:rotate-12 transition-transform duration-300" />
                      </div>
                      <div className="h-12 w-1 bg-gradient-to-b from-gold to-transparent transition-all duration-300 group-hover:h-16" />
                    </div>
                    <h2 className="text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4 leading-tight transition-colors duration-300 group-hover:text-navy">
                      Master
                      <br />
                      <span className="text-navy transition-colors duration-300 group-hover:text-gold">Craftsmanship</span>
                    </h2>
                    <p className="text-lg text-muted-foreground leading-relaxed max-w-xl transition-colors duration-300 group-hover:text-foreground">
                      Every cut is a work of art. Our barbers bring decades of combined experience, specializing in
                      fades, tapers, line-ups, and custom designs that make you stand out.
                    </p>
                  </div>
                  <div className="mt-8 flex items-center gap-4 pt-6 border-t border-gray-200 transition-all duration-300 group-hover:border-gold/30">
                    <div className="flex -space-x-3">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="w-12 h-12 rounded-full bg-gradient-to-br from-navy/20 to-navy/10 border-2 border-white shadow-md transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg" style={{ transitionDelay: `${i * 50}ms` }} />
                      ))}
                    </div>
                    <span className="text-sm font-medium text-navy transition-colors duration-300 group-hover:text-gold">Expert team ready for you</span>
                  </div>
                </CardContent>
              </Card>
            </AnimateOnScroll>

            {/* Stacked smaller cards with unique styling */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              <AnimateOnScroll direction="left" delay={200}>
                <Card className="bg-card card-elevated group relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold via-navy to-transparent transition-all duration-300 group-hover:h-1.5" />
                  <CardContent className="p-6 pt-8">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-lg bg-navy/10 flex items-center justify-center group-hover:bg-navy/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                        <Clock className="h-6 w-6 text-navy transition-transform duration-300 group-hover:rotate-90" />
                      </div>
                      <div className="text-2xl font-serif font-bold text-navy/20 transition-all duration-300 group-hover:text-navy/40 group-hover:scale-110">9-7</div>
                    </div>
                    <h3 className="text-xl font-serif font-bold text-foreground mb-2 transition-colors duration-300 group-hover:text-navy">Flexible Hours</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed transition-colors duration-300 group-hover:text-foreground">
                      Mon–Sat 9am–7pm
                      <br />
                      Sun 10am–3pm
                    </p>
                  </CardContent>
                </Card>
              </AnimateOnScroll>

              <AnimateOnScroll direction="left" delay={400}>
                <Card className="bg-card card-elevated group relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold via-navy to-transparent transition-all duration-300 group-hover:h-1.5" />
                  <CardContent className="p-6 pt-8">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-lg bg-navy/10 flex items-center justify-center group-hover:bg-navy/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                        <MapPin className="h-6 w-6 text-navy transition-transform duration-300 group-hover:scale-125" />
                      </div>
                      <div className="text-2xl font-serif font-bold text-navy/20 transition-all duration-300 group-hover:text-navy/40 group-hover:scale-110">1126</div>
                    </div>
                    <h3 className="text-xl font-serif font-bold text-foreground mb-2 transition-colors duration-300 group-hover:text-navy">Prime Location</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed transition-colors duration-300 group-hover:text-foreground">
                      1126 W Lincoln Ave
                      <br />
                      Milwaukee, WI 53215
                    </p>
                  </CardContent>
                </Card>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-background via-navy/5 to-background relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-navy/10 to-transparent" />
          <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-navy/10 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <AnimateOnScroll direction="fade" delay={0}>
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/10 mb-6">
                <Heart className="h-8 w-8 text-gold" />
              </div>
              <h2 className="text-4xl lg:text-6xl font-serif font-bold text-foreground mb-4 transition-all duration-500">
                Giving Back to <span className="text-navy relative inline-block transition-all duration-500 hover:scale-105">
                  Our Community
                  <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent transition-all duration-500 hover:h-1.5" />
                </span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-3xl mx-auto transition-colors duration-300 hover:text-foreground">
                Making sure kids feel confident heading back to school
              </p>
            </div>
          </AnimateOnScroll>

          {/* Video and Feature Card Side-by-Side */}
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start mb-16">
            {/* Left Column: Video + Description */}
            <div className="space-y-8">
              <AnimateOnScroll direction="right" delay={50}>
                <VideoEmbed
                  src="https://assets.scrippsdigital.com/cms/video/player.html?video=https://content.uplynk.com/90faa9163352495c9701e9f8c5e5eec6.m3u8&mp4=https://cf.cdn.uplynk.com/ausw/slices/90f/44c3f81cadf84cf5a6f4e6d100388208/90faa9163352495c9701e9f8c5e5eec6/90faa9163352495c9701e9f8c5e5eec6_g.mp4&autoplay=false&purl=/news/local-news/barbershop-offers-free-haircuts-for-back-to-school-kids&ads.iu=/6088/ssp.tmj4/news/local-news/barbershop-offers-free-haircuts-for-back-to-school-kids&ads.proxy=1&poster=https://cf.cdn.uplynk.com/ausw/slices/90f/44c3f81cadf84cf5a6f4e6d100388208/90faa9163352495c9701e9f8c5e5eec6/poster_d38144dd22f04125bb584e11366f5e18.jpg&title=Local%20barbershop%20provides%20free%20haircuts%20for%20children%20before%20their%20first%20day%20of%20school&kw=Kevin%20Chester%20JAACS%20Barbershop%2Cfree%20haircuts%20back%20to%20school%20milwaukee%2CJAACS%20Barbershop%20West%20Lincoln%20Avenue%2Cbarbershop%20free%20haircuts&contplay=*recent&mute=0&tags=Homepage%20Showcase%2CLocal%20News&section=Local%20News&cust_params=temp%3D%26weather%3D&host=tmj4.com&s=tmj4&env=production&ex=1"
                  title="JAACS Barbershop - Free Back-to-School Haircuts"
                  articleUrl="https://www.tmj4.com/news/local-news/barbershop-offers-free-haircuts-for-back-to-school-kids"
                />
              </AnimateOnScroll>

              <AnimateOnScroll direction="right" delay={100}>
                <Card className="bg-card card-elevated border-2 border-gold/20 shadow-xl">
                  <CardContent className="p-8 lg:p-10">
                    <div className="inline-flex items-center gap-3 px-6 py-3.5 bg-gradient-to-r from-gold/15 to-gold/10 rounded-full mb-6 border border-gold/30 shadow-sm">
                      <GraduationCap className="h-6 w-6 text-gold" />
                      <span className="text-sm font-bold text-navy uppercase tracking-wider">Free Back-to-School Haircuts</span>
                    </div>
                    <p className="text-xl lg:text-2xl text-foreground leading-relaxed mb-6 font-medium">
                      For the last <span className="font-bold text-navy">five years</span>, we&apos;ve provided more than{" "}
                      <span className="font-bold text-gold">600 free haircuts</span> to children before their first day back at school.
                    </p>
                    <p className="text-base lg:text-lg text-muted-foreground leading-relaxed">
                      It&apos;s not just about the haircut—it&apos;s about making kids feel{" "}
                      <span className="font-semibold text-navy">successful and confident</span> while easing the financial burden for families.
                    </p>
                  </CardContent>
                </Card>
              </AnimateOnScroll>
            </div>

            {/* Right Column: Stats + CTA + Quote */}
            <div className="space-y-8">
              <AnimateOnScroll direction="left" delay={150}>
                <Card className="bg-card card-elevated border-2 border-gold/20 shadow-xl">
                  <CardContent className="p-10 lg:p-14">
                    <div className="grid grid-cols-3 gap-6 mb-10">
                      <div className="text-center group">
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-navy/15 to-navy/5 flex items-center justify-center mx-auto mb-4 group-hover:from-gold/20 group-hover:to-gold/10 transition-all duration-300 shadow-sm">
                          <Users className="h-10 w-10 text-navy group-hover:text-gold transition-colors" />
                        </div>
                        <div className="text-3xl lg:text-4xl font-serif font-bold text-gold mb-2">200</div>
                        <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Kids This Year</div>
                      </div>
                      <div className="text-center group">
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-navy/15 to-navy/5 flex items-center justify-center mx-auto mb-4 group-hover:from-gold/20 group-hover:to-gold/10 transition-all duration-300 shadow-sm">
                          <Scissors className="h-10 w-10 text-navy group-hover:text-gold transition-colors" />
                        </div>
                        <div className="text-3xl lg:text-4xl font-serif font-bold text-gold mb-2">7</div>
                        <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Barbers</div>
                      </div>
                      <div className="text-center group">
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-navy/15 to-navy/5 flex items-center justify-center mx-auto mb-4 group-hover:from-gold/20 group-hover:to-gold/10 transition-all duration-300 shadow-sm">
                          <Gift className="h-10 w-10 text-navy group-hover:text-gold transition-colors" />
                        </div>
                        <div className="text-3xl lg:text-4xl font-serif font-bold text-gold mb-2">600+</div>
                        <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Total</div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-navy/8 to-navy/3 rounded-xl p-8 border border-navy/10">
                      <div className="text-center">
                        <p className="text-lg lg:text-xl font-bold text-foreground mb-4">
                          Want to help? Donate school supplies!
                        </p>
                        <p className="text-base text-muted-foreground mb-4">
                          Call us at{" "}
                          <a href="tel:4149882559" className="text-navy font-bold hover:text-gold transition-colors text-lg">
                            (414) 988-2559
                          </a>{" "}
                          to learn how you can contribute.
                        </p>
                        <p className="text-sm text-muted-foreground">
                          A stylist will also be on hand to provide free braids.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimateOnScroll>

              <AnimateOnScroll direction="left" delay={200}>
                <Card className="bg-navy text-white border-2 border-gold/30 shadow-xl">
                  <CardContent className="p-8 lg:p-10">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                        <Heart className="h-6 w-6 text-gold" />
                      </div>
                      <div>
                        <p className="text-xl lg:text-2xl font-serif italic mb-4 leading-relaxed">
                          &quot;It&apos;s important just to give back to the community. You know? There are parents out here that need this.&quot;
                        </p>
                        <p className="text-gold font-semibold">— Kevin Chester, Owner</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-32 bg-gradient-to-b from-background via-navy/5 to-background overflow-hidden">
        {/* Unique geometric background */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 border-2 border-navy/10 rotate-45" />
          <div className="absolute bottom-20 right-10 w-40 h-40 border-2 border-gold/10 -rotate-12" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-navy/5 rounded-full" />
          <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-gold/5 rotate-45" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <AnimateOnScroll direction="fade" delay={0}>
            <div className="mb-8">
              <div className="inline-block px-6 py-2 bg-navy/10 rounded-full mb-6 transition-all duration-300 hover:bg-navy/20 hover:scale-105">
                <span className="text-sm font-semibold text-navy uppercase tracking-wider">Ready to Transform?</span>
              </div>
            </div>
          </AnimateOnScroll>
          
          <AnimateOnScroll direction="fade" delay={100}>
            <h2 className="text-6xl lg:text-7xl xl:text-8xl font-serif font-bold mb-6 leading-tight">
              <span className="block text-foreground transition-all duration-500 hover:translate-x-2">Ready to look</span>
              <span className="block text-navy relative inline-block transition-all duration-500 hover:scale-105">
                sharp
                <span className="absolute -bottom-2 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-gold to-transparent opacity-50 transition-all duration-500 hover:opacity-100 hover:h-2.5" />
              </span>
              <span className="block text-foreground transition-all duration-500 hover:-translate-x-2">?</span>
            </h2>
          </AnimateOnScroll>
          
          <AnimateOnScroll direction="fade" delay={200}>
            <p className="text-xl lg:text-2xl text-muted-foreground mb-12 text-pretty max-w-2xl mx-auto leading-relaxed transition-colors duration-300 hover:text-foreground">
              Book your appointment now and experience the <span className="font-semibold text-navy transition-colors duration-300 hover:text-gold">JAACS</span> difference.
            </p>
          </AnimateOnScroll>
          
          <AnimateOnScroll direction="up" delay={300}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                asChild
                size="lg"
                className="bg-navy text-white hover:bg-navy-medium transition-all text-xl px-12 py-7 rounded-lg shadow-xl hover:shadow-2xl hover:scale-105 group"
              >
                <Link href="/booking" className="flex items-center gap-2">
                  Book Now
                  <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-2 border-navy text-navy hover:bg-navy hover:text-white text-xl px-12 py-7 rounded-lg transition-all hover:scale-105"
              >
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </div>
  )
}
