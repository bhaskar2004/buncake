"use client"

import type React from "react"
import { useState, useEffect } from "react"
import AnimatedParticles from "@/components/animated-particles"
import ConfettiAnimation from "@/components/confetti-animation"

interface Particle {
  id: number
  delay: number
  duration: number
  left: number
  top: number
  size: number
}

interface BookingFormData {
  name: string
  phone: string
  eventType: string
  eventDate: string
  timeSlot: string
  customTime?: string
  guests: string
  specialNotes: string
}

export default function EventHallPage() {
  const [formData, setFormData] = useState<BookingFormData>({
    name: "",
    phone: "",
    eventType: "Birthday Party",
    eventDate: "",
    timeSlot: "Morning",
    customTime: "",
    guests: "",
    specialNotes: "",
  })

  const [bookedSlots] = useState<{ date: string; slots: string[] }[]>([])
  const [showConfetti, setShowConfetti] = useState(false)
  const [particles, setParticles] = useState<Particle[]>([])
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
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

  const eventTypes = ["Birthday Party", "Family Function", "Small Celebration", "Other"]
  const timeSlots = ["Morning (9AM - 12PM)", "Evening (3PM - 9PM)", "Full Day (9AM - 10PM)", "Custom Time"]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.phone || !formData.eventDate || !formData.guests) {
      alert("Please fill in all required fields")
      return
    }

    const timeDisplay = formData.timeSlot === "Custom Time" ? formData.customTime : formData.timeSlot

    const message = `New Event Hall Booking\nName: ${formData.name}\nPhone: ${formData.phone}\nEvent Type: ${formData.eventType}\nDate: ${formData.eventDate}\nTime: ${timeDisplay}\nNumber of Guests: ${formData.guests}\nSpecial Notes: ${formData.specialNotes || "None"}`

    const whatsappUrl = `https://wa.me/91808201664?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")

    // Trigger confetti animation
    setShowConfetti(true)

    setFormData({
      name: "",
      phone: "",
      eventType: "Birthday Party",
      eventDate: "",
      timeSlot: "Morning",
      customTime: "",
      guests: "",
      specialNotes: "",
    })
  }

  const isSlotBooked = (date: string, slot: string) => {
    const bookedDate = bookedSlots.find((b) => b.date === date)
    if (!bookedDate) return false
    return bookedDate.slots.includes(slot)
  }

  const getBookedSlotsForDate = (date: string) => {
    const bookedDate = bookedSlots.find((b) => b.date === date)
    return bookedDate?.slots || []
  }

  return (
    <main>
      <section className="py-12 sm:py-16 bg-background border-b border-border relative overflow-hidden">
        {isMounted && <AnimatedParticles particles={particles} />}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2 animate-fade-in">Event Hall</h1>
          <p className="text-foreground/60 text-sm sm:text-base animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Perfect venue for your special celebrations
          </p>
        </div>
      </section>

      <section className="py-6 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg sm:text-xl font-bold text-center text-foreground mb-4 animate-fade-in">
            Events We Host
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
            {[
              { icon: "fa-cake-candles", title: "Birthday Parties", desc: "Celebrate in style" },
              { icon: "fa-users", title: "Family Functions", desc: "Gather together" },
              { icon: "fa-star", title: "Celebrations", desc: "Special moments" },
            ].map((event, index) => (
              <div
                key={index}
                className="bg-muted rounded-lg p-3 text-center hover:shadow-sm transition-smooth animate-fade-in-up hover-lift"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div className="text-2xl sm:text-3xl text-primary mb-1.5 transform transition-transform duration-300">
                  <i className={`fas ${event.icon}`}></i>
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-foreground mb-0.5">{event.title}</h3>
                <p className="text-foreground/60 text-xs">{event.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-muted/50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2 text-center animate-fade-in">
            Book Your Event
          </h2>
          <p
            className="text-center text-foreground/60 mb-8 sm:mb-12 text-sm sm:text-base animate-fade-in"
            style={{ animationDelay: "0.1s" }}
          >
            Fill in your details and we'll confirm your booking
          </p>

          <form
            onSubmit={handleSubmit}
            className="bg-background rounded-xl p-6 sm:p-8 border border-border animate-scale-in"
          >
            <div className="space-y-4 sm:space-y-6 mb-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="animate-fade-in-up" style={{ animationDelay: "0s" }}>
                  <label className="block text-xs sm:text-sm font-semibold text-foreground mb-2">
                    Full Name <span className="text-primary">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your name"
                    className="w-full px-3 sm:px-4 py-2 border border-border rounded-lg bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary text-sm transition-smooth"
                    required
                  />
                </div>

                <div className="animate-fade-in-up" style={{ animationDelay: "0.05s" }}>
                  <label className="block text-xs sm:text-sm font-semibold text-foreground mb-2">
                    Phone <span className="text-primary">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Your phone"
                    className="w-full px-3 sm:px-4 py-2 border border-border rounded-lg bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary text-sm transition-smooth"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                  <label className="block text-xs sm:text-sm font-semibold text-foreground mb-2">Event Type</label>
                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleInputChange}
                    className="w-full px-3 sm:px-4 py-2 border border-border rounded-lg bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary text-sm transition-smooth"
                  >
                    {eventTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
                  <label className="block text-xs sm:text-sm font-semibold text-foreground mb-2">
                    Event Date <span className="text-primary">*</span>
                  </label>
                  <input
                    type="date"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleInputChange}
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full px-3 sm:px-4 py-2 border border-border rounded-lg bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary text-sm transition-smooth"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                  <label className="block text-xs sm:text-sm font-semibold text-foreground mb-2">Time Slot</label>
                  <select
                    name="timeSlot"
                    value={formData.timeSlot}
                    onChange={handleInputChange}
                    className="w-full px-3 sm:px-4 py-2 border border-border rounded-lg bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary text-sm transition-smooth"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                {formData.timeSlot === "Custom Time" && (
                  <div className="animate-fade-in-up" style={{ animationDelay: "0.25s" }}>
                    <label className="block text-xs sm:text-sm font-semibold text-foreground mb-2">
                      Enter Custom Time <span className="text-primary">*</span>
                    </label>
                    <input
                      type="text"
                      name="customTime"
                      value={formData.customTime}
                      onChange={handleInputChange}
                      placeholder="e.g., 2PM - 5PM"
                      className="w-full px-3 sm:px-4 py-2 border border-border rounded-lg bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary text-sm transition-smooth"
                      required={formData.timeSlot === "Custom Time"}
                    />
                  </div>
                )}

                {formData.timeSlot !== "Custom Time" && (
                  <div className="animate-fade-in-up" style={{ animationDelay: "0.25s" }}>
                    <label className="block text-xs sm:text-sm font-semibold text-foreground mb-2">
                      Number of Guests <span className="text-primary">*</span>
                    </label>
                    <input
                      type="number"
                      name="guests"
                      value={formData.guests}
                      onChange={handleInputChange}
                      placeholder="Expected guests"
                      min="1"
                      max="200"
                      className="w-full px-3 sm:px-4 py-2 border border-border rounded-lg bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary text-sm transition-smooth"
                      required
                    />
                  </div>
                )}
              </div>

              {formData.timeSlot === "Custom Time" && (
                <div className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
                  <label className="block text-xs sm:text-sm font-semibold text-foreground mb-2">
                    Number of Guests <span className="text-primary">*</span>
                  </label>
                  <input
                    type="number"
                    name="guests"
                    value={formData.guests}
                    onChange={handleInputChange}
                    placeholder="Expected guests"
                    min="1"
                    max="200"
                    className="w-full px-3 sm:px-4 py-2 border border-border rounded-lg bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary text-sm transition-smooth"
                    required
                  />
                </div>
              )}

              <div className="animate-fade-in-up" style={{ animationDelay: "0.35s" }}>
                <label className="block text-xs sm:text-sm font-semibold text-foreground mb-2">Special Requests</label>
                <textarea
                  name="specialNotes"
                  value={formData.specialNotes}
                  onChange={handleInputChange}
                  placeholder="Any special requests..."
                  rows={3}
                  className="w-full px-3 sm:px-4 py-2 border border-border rounded-lg bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary text-sm resize-none transition-smooth"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground py-2.5 sm:py-3 rounded-lg font-medium hover:opacity-90 transition-smooth text-sm sm:text-base active:scale-95 animate-fade-in-up"
              style={{ animationDelay: "0.4s" }}
            >
              Send Booking Request
            </button>
          </form>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-foreground mb-8 sm:mb-12 animate-fade-in">
            Frequently Asked
          </h2>
          <div className="space-y-3 sm:space-y-4">
            {[
              {
                q: "What is the capacity?",
                a: "Our event hall can accommodate 50-200 guests depending on your seating arrangement.",
              },
              {
                q: "Do you provide catering?",
                a: "We have partnerships with excellent catering services and can recommend options.",
              },
              {
                q: "Can we decorate?",
                a: "Yes! You can bring your own decorations or we can assist with decoration suggestions.",
              },
              {
                q: "What are booking terms?",
                a: "Bookings are confirmed via WhatsApp. We require a confirmation deposit to reserve your date.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-muted rounded-lg p-4 sm:p-6 border border-border animate-fade-in-up hover-lift transition-smooth"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <h3 className="font-semibold text-foreground mb-4 text-sm sm:text-base flex items-center gap-2">
                  <i className="fas fa-calendar-check text-primary"></i>
                  {faq.q}
                </h3>
                <p className="text-foreground/60 text-xs sm:text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ConfettiAnimation show={showConfetti} onComplete={() => setShowConfetti(false)} />
    </main>
  )
}
