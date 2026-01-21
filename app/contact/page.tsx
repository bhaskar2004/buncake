"use client"

export default function ContactPage() {
  return (
    <main>
      <section className="py-12 sm:py-16 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">Get In Touch</h1>
          <p className="text-foreground/60 text-sm sm:text-base">We'd love to hear from you</p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8">
            <div className="bg-muted rounded-xl p-6 sm:p-8">
              <div className="mb-4">
                <i className="fas fa-map-marker-alt text-3xl text-primary"></i>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Visit Us</h3>
              <p className="text-xs sm:text-sm text-foreground/60 leading-relaxed">
                Sangolli Rayanna Circle, BH Rd, near HP Petrol Bunk, Gauribidanur, Karnataka 561208
              </p>
            </div>

            <div className="bg-muted rounded-xl p-6 sm:p-8">
              <div className="mb-4">
                <i className="fas fa-phone text-3xl text-primary"></i>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Call Us</h3>
              <a
                href="tel:+918082016640"
                className="text-xs sm:text-sm text-primary hover:text-primary/80 transition-colors font-medium"
              >
                +91 80820 1664
              </a>
            </div>

            <div className="bg-muted rounded-xl p-6 sm:p-8">
              <div className="mb-4">
                <i className="fas fa-clock text-3xl text-primary"></i>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Hours</h3>
              <p className="text-xs sm:text-sm text-foreground/60">Mon-Fri: 7AM - 9PM</p>
              <p className="text-xs sm:text-sm text-foreground/60">Sat-Sun: 8AM - 10PM</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-muted/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6 sm:mb-8 text-center">Find Us</h2>
          <div className="rounded-xl overflow-hidden border border-border h-64 sm:h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d4837.047101879601!2d77.5164927!3d13.6141339!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb1bfdcceebedcf%3A0x5c0f02c67821c6f1!2sBuncake%20gauribidanur!5e1!3m2!1sen!2sin!4v1769011674693!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2 text-center">Quick Actions</h2>
          <p className="text-center text-foreground/60 mb-8 sm:mb-12 text-sm sm:text-base">
            Choose your preferred way to connect
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            <a
              href="https://wa.me/91808201664"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-muted rounded-xl p-6 sm:p-8 text-center hover:shadow-sm transition-smooth"
            >
              <div className="text-4xl text-primary mb-3 sm:mb-4">
                <i className="fab fa-whatsapp"></i>
              </div>
              <h3 className="font-semibold text-foreground text-sm sm:text-base">WhatsApp</h3>
            </a>

            <a
              href="tel:+918082016640"
              className="bg-muted rounded-xl p-6 sm:p-8 text-center hover:shadow-sm transition-smooth"
            >
              <div className="text-4xl text-primary mb-3 sm:mb-4">
                <i className="fas fa-phone"></i>
              </div>
              <h3 className="font-semibold text-foreground text-sm sm:text-base">Call Now</h3>
            </a>

            <a
              href="mailto:contact@buncake.com"
              className="bg-muted rounded-xl p-6 sm:p-8 text-center hover:shadow-sm transition-smooth"
            >
              <div className="text-4xl text-primary mb-3 sm:mb-4">
                <i className="fas fa-envelope"></i>
              </div>
              <h3 className="font-semibold text-foreground text-sm sm:text-base">Email</h3>
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
