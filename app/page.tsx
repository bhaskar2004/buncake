"use client"

import Link from "next/link"
import AnimatedParticles from "@/components/animated-particles"
import { useEffect, useState } from "react"

interface Particle {
  id: number
  delay: number
  duration: number
  left: number
  top: number
  size: number
}

export default function Home() {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    // Generate random particles on mount
    const generatedParticles = Array.from({ length: 6 }).map((_, i) => ({
      id: i,
      delay: Math.random() * 0.5,
      duration: 2 + Math.random() * 1,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: 4 + Math.random() * 8,
    }))
    setParticles(generatedParticles)
  }, [])

  return (
    <main>
      <section className="min-h-[100svh] flex items-center justify-center bg-background px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <AnimatedParticles particles={particles} />

        <div className="max-w-3xl w-full text-center animate-fade-in relative z-10 py-8 sm:py-0">
          <div className="mb-4 sm:mb-6 md:mb-8 animate-bounce-subtle">
            <i className="fas fa-birthday-cake text-4xl sm:text-5xl md:text-6xl text-primary animate-float"></i>
          </div>

          <h2 className="text-base sm:text-lg md:text-xl font-semibold text-primary mb-2 tracking-wide animate-fade-in-up">
            BUNCAKE
          </h2>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-3 sm:mb-4 md:mb-6 leading-tight animate-fade-in-up px-2">
            Fresh Bakes & <br className="hidden sm:block" />
            <span className="text-primary relative inline-block">
              Beautiful Events
              <span className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary opacity-0 hover:opacity-20 transition-opacity duration-500 rounded-lg"></span>
            </span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-foreground/60 mb-6 sm:mb-8 md:mb-12 leading-relaxed animate-fade-in-up [animation-delay:100ms] px-4 max-w-2xl mx-auto">
            Handcrafted bakery items and the perfect venue for your special celebrations
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center animate-fade-in-up [animation-delay:200ms] px-4">
            <Link
              href="/bakery"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 sm:px-8 py-3 sm:py-3.5 rounded-lg font-medium hover:opacity-90 transition-smooth hover:shadow-lg hover:shadow-primary/20 interactive-glow text-sm sm:text-base active:scale-95 touch-manipulation"
            >
              <i className="fas fa-shopping-bag text-base sm:text-lg"></i>
              <span>Order Now</span>
            </Link>
            <Link
              href="/event-hall"
              className="inline-flex items-center justify-center gap-2 bg-muted text-foreground px-6 sm:px-8 py-3 sm:py-3.5 rounded-lg font-medium hover:bg-muted/80 transition-smooth hover:shadow-lg interactive-glow text-sm sm:text-base active:scale-95 touch-manipulation"
            >
              <i className="fas fa-calendar text-base sm:text-lg"></i>
              <span>Book Event</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-background border-t border-border relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 right-10 w-32 h-32 sm:w-40 sm:h-40 bg-primary rounded-full animate-float-slow"></div>
          <div
            className="absolute bottom-10 left-10 w-24 h-24 sm:w-32 sm:h-32 bg-accent rounded-full animate-float"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-8 sm:mb-12 md:mb-16 animate-fade-in-up">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2 sm:mb-3 px-4">Our Specialties</h2>
            <p className="text-sm sm:text-base text-foreground/60 px-4">Explore our freshly baked delights</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {[
              { icon: "fa-bread-slice", label: "Buns" },
              { icon: "fa-cake-candles", label: "Cakes" },
              { icon: "fa-stroopwafel", label: "Pastries" },
              { icon: "fa-cookie", label: "Cookies" },
            ].map((item, index) => (
              <Link
                key={item.label}
                href="/bakery"
                className={`bg-muted rounded-lg sm:rounded-xl p-4 sm:p-6 md:p-8 text-center hover:bg-muted/80 transition-smooth animate-fade-in-up group interactive-glow hover:shadow-lg stagger-${index + 1} active:scale-95 touch-manipulation min-h-[120px] sm:min-h-[140px] flex flex-col items-center justify-center`}
              >
                <div className="text-3xl sm:text-4xl md:text-5xl text-primary mb-2 sm:mb-3 group-hover:scale-110 transition-smooth group-hover:animate-pulse-glow">
                  <i className={`fas ${item.icon}`}></i>
                </div>
                <h3 className="font-semibold text-foreground text-xs sm:text-sm md:text-base">{item.label}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-muted/50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-3">
          <div className="absolute top-1/2 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-accent rounded-full blur-3xl animate-float-slow"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
            <div className="hidden lg:flex justify-center animate-fade-in-left">
              <div className="relative w-64 h-64 lg:w-80 lg:h-80 bg-primary/10 rounded-2xl flex items-center justify-center interactive-glow hover:shadow-xl">
                <i className="fas fa-party-horn text-5xl lg:text-6xl text-primary opacity-30 animate-float"></i>
              </div>
            </div>

            <div className="animate-fade-in-up">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4 md:mb-6">
                Perfect Venue for Your Celebrations
              </h2>
              <p className="text-foreground/60 mb-4 sm:mb-6 md:mb-8 leading-relaxed text-sm sm:text-base">
                Our beautifully designed event hall is the perfect venue for birthdays, family functions, and small
                celebrations. Flexible timing options and easy booking.
              </p>

              <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                {["50-200 guest capacity", "Flexible timing options", "Easy booking process"].map((item, i) => (
                  <li
                    key={item}
                    className={`flex items-start gap-2 sm:gap-3 text-sm sm:text-base animate-fade-in-up stagger-${i + 1}`}
                  >
                    <i className="fas fa-check text-primary mt-0.5 sm:mt-1 flex-shrink-0 animate-pulse-glow text-sm sm:text-base"></i>
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/event-hall"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 sm:px-8 py-3 sm:py-3.5 rounded-lg font-medium hover:opacity-90 transition-smooth hover:shadow-lg hover:shadow-primary/20 interactive-glow text-sm sm:text-base active:scale-95 touch-manipulation"
              >
                <span>Explore Events</span>
                <i className="fas fa-arrow-right text-sm sm:text-base"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-20 -right-20 w-48 h-48 sm:w-64 sm:h-64 bg-white rounded-full blur-3xl animate-float"></div>
          <div
            className="absolute -bottom-20 -left-20 w-64 h-64 sm:w-96 sm:h-96 bg-white rounded-full blur-3xl animate-float-slow"
            style={{ animationDelay: "1.5s" }}
          ></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 md:mb-6">Ready to Get Started?</h2>
          <p className="text-sm sm:text-base md:text-lg mb-6 sm:mb-8 md:mb-12 opacity-90 px-4">Connect with us for orders or bookings</p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
            <a
              href="https://wa.me/91808201664"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-primary-foreground text-primary px-6 sm:px-8 py-3 sm:py-3.5 rounded-lg font-medium hover:opacity-90 transition-smooth hover:shadow-lg interactive-glow text-sm sm:text-base active:scale-95 touch-manipulation"
            >
              <i className="fab fa-whatsapp text-base sm:text-lg"></i>
              <span>WhatsApp</span>
            </a>
            <a
              href="tel:+918082016640"
              className="inline-flex items-center justify-center gap-2 border-2 border-primary-foreground text-primary-foreground px-6 sm:px-8 py-3 sm:py-3.5 rounded-lg font-medium hover:bg-primary-foreground/10 transition-smooth interactive-glow text-sm sm:text-base active:scale-95 touch-manipulation"
            >
              <i className="fas fa-phone text-base sm:text-lg"></i>
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}