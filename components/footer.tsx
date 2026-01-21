import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 mb-6">
          <div className="animate-fade-in-up">
            <h3 className="font-bold text-primary mb-2 text-sm sm:text-base">BUNCAKE</h3>
            <p className="text-xs text-foreground/60">Fresh • Delicious</p>
          </div>

          <div className="animate-fade-in-up [animation-delay:100ms]">
            <h4 className="font-semibold text-xs sm:text-sm text-foreground mb-2">Navigate</h4>
            <ul className="space-y-1">
              <li>
                <Link href="/" className="text-xs text-foreground/60 hover:text-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/bakery" className="text-xs text-foreground/60 hover:text-foreground transition-colors">
                  Bakery
                </Link>
              </li>
              <li>
                <Link href="/event-hall" className="text-xs text-foreground/60 hover:text-foreground transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-xs text-foreground/60 hover:text-foreground transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="animate-fade-in-up [animation-delay:200ms]">
            <h4 className="font-semibold text-xs sm:text-sm text-foreground mb-2">Hours</h4>
            <ul className="space-y-1 text-xs text-foreground/60">
              <li>Mon-Fri: 7AM - 9PM</li>
              <li>Sat-Sun: 8AM - 10PM</li>
            </ul>
          </div>

          <div className="animate-fade-in-up [animation-delay:300ms]">
            <h4 className="font-semibold text-xs sm:text-sm text-foreground mb-2">Contact</h4>
            <div className="space-y-1 text-xs text-foreground/60">
              <p>+91 80820 1664</p>
              <p>Sangolli Rayanna Circle, B.H Road</p>
            </div>
          </div>
        </div>

        <div className="border-t border-border/50 pt-4 text-center text-xs text-foreground/50">
          <p>&copy; 2026 BUNCAKE</p>
        </div>
      </div>
    </footer>
  )
}
