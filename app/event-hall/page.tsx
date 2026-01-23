"use client"

import type React from "react"
import { useState, useEffect } from "react"
import AnimatedParticles from "@/components/animated-particles"
import ConfettiAnimation from "@/components/confetti-animation"
import CustomTimePicker from "@/components/custom-time-picker"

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
  const [focusedField, setFocusedField] = useState<string>("")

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

      <section className="py-16 sm:py-20 bg-gradient-to-b from-background to-muted/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block mb-4 px-4 py-2 bg-primary/10 rounded-full">
              <span className="text-primary text-sm font-semibold flex items-center gap-2">
                <i className="fas fa-calendar-check"></i>
                Easy Booking Process
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3 animate-fade-in">
              Book Your Event
            </h2>
            <p className="text-foreground/60 text-base sm:text-lg animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Fill in your details and we'll confirm your booking instantly
            </p>
          </div>

          <div className="bg-gradient-to-br from-background via-background to-muted/20 rounded-3xl p-8 sm:p-10 border-2 border-primary/20 shadow-[0_20px_60px_-15px_rgba(91,79,196,0.3)] animate-scale-in relative overflow-hidden backdrop-blur-sm">
            <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-primary via-secondary to-accent shadow-lg"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none"></div>

            <div className="space-y-6 mb-8">
              {/* Personal Information Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-2 pb-3 border-b border-border/50">
                  <i className="fas fa-user text-xl text-primary"></i>
                  <h3 className="text-lg font-bold text-foreground">Personal Information</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="animate-fade-in-up group" style={{ animationDelay: "0s" }}>
                    <label className="block text-sm font-bold text-foreground mb-2 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                      Full Name <span className="text-primary">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField("name")}
                        onBlur={() => setFocusedField("")}
                        placeholder="Enter your full name"
                        className={`w-full px-4 py-3.5 border-2 rounded-xl bg-muted/30 focus:bg-background focus:outline-none text-sm transition-smooth ${focusedField === "name" ? "border-primary shadow-lg shadow-primary/20" : "border-border"
                          }`}
                      />
                    </div>
                  </div>

                  <div className="animate-fade-in-up group" style={{ animationDelay: "0.05s" }}>
                    <label className="block text-sm font-bold text-foreground mb-2 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                      Phone Number <span className="text-primary">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField("phone")}
                        onBlur={() => setFocusedField("")}
                        placeholder="Enter your phone number"
                        className={`w-full px-4 py-3.5 border-2 rounded-xl bg-muted/30 focus:bg-background focus:outline-none text-sm transition-smooth ${focusedField === "phone" ? "border-primary shadow-lg shadow-primary/20" : "border-border"
                          }`}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Event Details Section */}
              <div className="space-y-6 pt-4">
                <div className="flex items-center gap-2 pb-3 border-b border-border/50">
                  <i className="fas fa-calendar-star text-xl text-primary"></i>
                  <h3 className="text-lg font-bold text-foreground">Event Details</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                    <label className="block text-sm font-bold text-foreground mb-2 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                      Event Type
                    </label>
                    <div className="relative">
                      <select
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField("eventType")}
                        onBlur={() => setFocusedField("")}
                        className={`w-full px-4 py-3.5 border-2 rounded-xl bg-muted/30 focus:bg-background focus:outline-none text-sm transition-smooth appearance-none cursor-pointer ${focusedField === "eventType" ? "border-primary shadow-lg shadow-primary/20" : "border-border"
                          }`}
                      >
                        {eventTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-foreground/50">
                        ▼
                      </div>
                    </div>
                  </div>

                  <div className="animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
                    <label className="block text-sm font-bold text-foreground mb-2 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                      Event Date <span className="text-primary">*</span>
                    </label>
                    <input
                      type="date"
                      name="eventDate"
                      value={formData.eventDate}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField("eventDate")}
                      onBlur={() => setFocusedField("")}
                      min={new Date().toISOString().split("T")[0]}
                      className={`w-full px-4 py-3.5 border-2 rounded-xl bg-muted/30 focus:bg-background focus:outline-none text-sm transition-smooth ${focusedField === "eventDate" ? "border-primary shadow-lg shadow-primary/20" : "border-border"
                        }`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                    <label className="block text-sm font-bold text-foreground mb-2 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                      Time Slot
                    </label>
                    <div className="relative">
                      <select
                        name="timeSlot"
                        value={formData.timeSlot}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField("timeSlot")}
                        onBlur={() => setFocusedField("")}
                        className={`w-full px-4 py-3.5 border-2 rounded-xl bg-muted/30 focus:bg-background focus:outline-none text-sm transition-smooth appearance-none cursor-pointer ${focusedField === "timeSlot" ? "border-primary shadow-lg shadow-primary/20" : "border-border"
                          }`}
                      >
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-foreground/50">
                        ▼
                      </div>
                    </div>
                  </div>

                  {formData.timeSlot === "Custom Time" ? (
                    <div className="animate-fade-in-up" style={{ animationDelay: "0.25s" }}>
                      <label className="block text-sm font-bold text-foreground mb-2 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                        Custom Time <span className="text-primary">*</span>
                      </label>
                      <div className={`border-2 rounded-xl bg-muted/30 transition-smooth ${focusedField === "customTime" ? "border-primary shadow-lg shadow-primary/20" : "border-border"
                        }`}>
                        <CustomTimePicker
                          value={formData.customTime || ""}
                          onChange={(value) => {
                            setFormData((prev) => ({
                              ...prev,
                              customTime: value,
                            }))
                          }}
                          onFocus={() => setFocusedField("customTime")}
                          onBlur={() => setFocusedField("")}
                          focused={focusedField === "customTime"}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="animate-fade-in-up" style={{ animationDelay: "0.25s" }}>
                      <label className="block text-sm font-bold text-foreground mb-2 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                        Number of Guests <span className="text-primary">*</span>
                      </label>
                      <input
                        type="number"
                        name="guests"
                        value={formData.guests}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField("guests")}
                        onBlur={() => setFocusedField("")}
                        placeholder="Expected number of guests"
                        min="1"
                        max="200"
                        className={`w-full px-4 py-3.5 border-2 rounded-xl bg-muted/30 focus:bg-background focus:outline-none text-sm transition-smooth ${focusedField === "guests" ? "border-primary shadow-lg shadow-primary/20" : "border-border"
                          }`}
                      />
                    </div>
                  )}
                </div>

                {formData.timeSlot === "Custom Time" && (
                  <div className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
                    <label className="block text-sm font-bold text-foreground mb-2 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                      Number of Guests <span className="text-primary">*</span>
                    </label>
                    <input
                      type="number"
                      name="guests"
                      value={formData.guests}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField("guests")}
                      onBlur={() => setFocusedField("")}
                      placeholder="Expected number of guests"
                      min="1"
                      max="200"
                      className={`w-full px-4 py-3.5 border-2 rounded-xl bg-muted/30 focus:bg-background focus:outline-none text-sm transition-smooth ${focusedField === "guests" ? "border-primary shadow-lg shadow-primary/20" : "border-border"
                        }`}
                    />
                  </div>
                )}

                <div className="animate-fade-in-up" style={{ animationDelay: "0.35s" }}>
                  <label className="block text-sm font-bold text-foreground mb-2 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    Special Requests
                  </label>
                  <textarea
                    name="specialNotes"
                    value={formData.specialNotes}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField("specialNotes")}
                    onBlur={() => setFocusedField("")}
                    placeholder="Tell us about any special requirements or requests..."
                    rows={4}
                    className={`w-full px-4 py-3.5 border-2 rounded-xl bg-muted/30 focus:bg-background focus:outline-none text-sm resize-none transition-smooth ${focusedField === "specialNotes" ? "border-primary shadow-lg shadow-primary/20" : "border-border"
                      }`}
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                handleSubmit(e);
              }}
              className="w-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-4 rounded-xl font-bold hover:shadow-2xl hover:shadow-primary/30 transition-smooth text-base active:scale-98 animate-fade-in-up flex items-center justify-center gap-3 group"
              style={{ animationDelay: "0.4s" }}
            >
              <span>Send Booking Request</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>

            <p className="text-center text-foreground/50 text-xs mt-4 flex items-center justify-center gap-1.5">
              <i className="fas fa-lock"></i>
              Your information is secure and will only be used for booking confirmation
            </p>
          </div>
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
