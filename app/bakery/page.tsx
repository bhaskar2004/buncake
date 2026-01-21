"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import ProductModal from "@/components/product-modal"
import AnimatedParticles from "@/components/animated-particles"
import ConfettiAnimation from "@/components/confetti-animation"
import type { Product } from "@/types/product"

interface Particle {
  id: number
  delay: number
  duration: number
  left: number
  top: number
  size: number
}

const bakeryProducts: Product[] = [
  {
    id: 1,
    name: "Chocolate Cake",
    category: "Cakes",
    description: "Rich and moist chocolate cake with a smooth frosting. Perfect for chocolate lovers.",
    icon: "fa-cake-candles",
    image: "/decadent-chocolate-cake.png",
  },
  {
    id: 2,
    name: "Strawberry Cheesecake",
    category: "Cakes",
    description: "Creamy cheesecake with fresh strawberry topping. A delightful dessert.",
    icon: "fa-cake-candles",
    image: "/strawberry-cheesecake.png",
  },
  {
    id: 3,
    name: "Vanilla Cupcakes",
    category: "Cakes",
    description: "Classic sweet cupcakes with vanilla frosting and colorful sprinkles.",
    icon: "fa-cubes",
    image: "/vanilla-cupcakes.png",
  },
  {
    id: 4,
    name: "Red Velvet Cake",
    category: "Cakes",
    description: "Elegant red velvet with cream cheese frosting. A timeless classic.",
    icon: "fa-cake-candles",
    image: "/red-velvet-cake.png",
  },
  {
    id: 5,
    name: "Croissant",
    category: "Pastries",
    description: "Buttery layers of French croissant. Light and flaky pastry.",
    icon: "fa-pie",
    image: "/golden-croissant.png",
  },
  {
    id: 6,
    name: "Danish Pastry",
    category: "Pastries",
    description: "Sweet Danish pastry with jam and custard filling. A perfect breakfast treat.",
    icon: "fa-pie",
    image: "/danish-pastry.png",
  },
  {
    id: 7,
    name: "Apple Pie",
    category: "Pastries",
    description: "Warm apple pie with cinnamon spices. A comforting classic.",
    icon: "fa-pie",
    image: "/classic-apple-pie.png",
  },
  {
    id: 8,
    name: "Chocolate Eclairs",
    category: "Pastries",
    description: "Creamy chocolate eclairs with rich chocolate ganache topping.",
    icon: "fa-pie",
    image: "/chocolate-eclairs.jpg",
  },
  {
    id: 9,
    name: "Chocolate Chip Cookies",
    category: "Cookies",
    description: "Classic treat with chocolate chips. Chewy and delicious.",
    icon: "fa-cookie",
    image: "/chocolate-chip-cookies.png",
  },
  {
    id: 10,
    name: "Macaron",
    category: "Cookies",
    description: "Colorful French macarons in various flavors. Delicate and elegant.",
    icon: "fa-cookie",
    image: "/macaron-cookies.jpg",
  },
  {
    id: 11,
    name: "Sugar Cookies",
    category: "Cookies",
    description: "Decorated sugar cookies with beautiful icing designs.",
    icon: "fa-cookie",
    image: "/sugar-cookies.png",
  },
  {
    id: 12,
    name: "Almond Biscotti",
    category: "Cookies",
    description: "Crispy Italian biscotti with almond flavor. Perfect with coffee.",
    icon: "fa-cookie",
    image: "/almond-biscotti.jpg",
  },
  {
    id: 13,
    name: "Dinner Buns",
    category: "Buns",
    description: "Soft and fluffy dinner buns. Great with soups or curries.",
    icon: "fa-bread-slice",
    image: "/dinner-buns.jpg",
  },
  {
    id: 14,
    name: "Cinnamon Rolls",
    category: "Buns",
    description: "Sweet rolls with cinnamon sugar swirls. Aromatic and indulgent.",
    icon: "fa-bread-slice",
    image: "/warm-cinnamon-rolls.png",
  },
  {
    id: 15,
    name: "Chocolate Buns",
    category: "Buns",
    description: "Soft buns filled with melted chocolate. A delight for chocolate lovers.",
    icon: "fa-bread-slice",
    image: "/chocolate-buns.jpg",
  },
  {
    id: 16,
    name: "Hot Cross Buns",
    category: "Buns",
    description: "Traditional spiced buns with dried fruit. A festive favorite.",
    icon: "fa-bread-slice",
    image: "/hot-cross-buns.jpg",
  },
]

export default function BakeryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [particles, setParticles] = useState<Particle[]>([])
  const [isMounted, setIsMounted] = useState(false)

  const categories = ["All", "Cakes", "Pastries", "Cookies", "Buns"]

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

  const filteredProducts =
    selectedCategory === "All" ? bakeryProducts : bakeryProducts.filter((p) => p.category === selectedCategory)

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product)
    setIsModalOpen(true)
  }

  const handleOrderClick = (product: Product) => {
    const message = `Hi BUNCAKE! I'm interested in ordering ${product.name}. Please let me know the price and availability.`
    const whatsappUrl = `https://wa.me/91808201664?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")

    // Trigger confetti animation
    setShowConfetti(true)
  }

  return (
    <main>
      <section className="py-12 sm:py-16 bg-background border-b border-border animate-fade-in-down relative overflow-hidden">
        {isMounted && <AnimatedParticles particles={particles} />}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">Our Bakery</h1>
          <p className="text-foreground/60 text-sm sm:text-base">Fresh baked items delivered with love</p>
        </div>
      </section>

      <section className="py-6 sm:py-8 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 sm:gap-3 animate-fade-in">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 sm:px-5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-smooth ${selectedCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground/60 hover:text-foreground"
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="bg-muted rounded-xl p-3 sm:p-4 hover:shadow-sm transition-smooth animate-scale-in group cursor-pointer"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => handleProductClick(product)}
              >
                <div className="mb-3 w-full h-32 sm:h-40 bg-background rounded-lg overflow-hidden relative flex items-center justify-center mb-4">
                  <Image
                    src={product.image || "/placeholder.svg?height=200&width=200"}
                    alt={product.name}
                    width={200}
                    height={200}
                    className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                  />
                </div>

                <div className="text-2xl sm:text-3xl text-primary mb-2 group-hover:scale-110 transition-smooth">
                  <i className={`fas ${product.icon}`}></i>
                </div>

                <h3 className="text-sm sm:text-base font-semibold text-foreground mb-1">{product.name}</h3>
                <p className="text-xs text-primary font-medium mb-2">{product.category}</p>
                <p className="text-xs text-foreground/60 mb-3 line-clamp-2">{product.description}</p>

                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleOrderClick(product)
                  }}
                  className="w-full bg-primary text-primary-foreground py-2 rounded-lg text-xs sm:text-sm font-medium hover:opacity-90 transition-smooth active:scale-95"
                >
                  Order
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-muted/50 animate-fade-in-up">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3 sm:mb-4">Custom Orders Available</h2>
          <p className="text-foreground/60 mb-6 sm:mb-8 text-sm sm:text-base">
            We can create custom cakes and pastries for your special occasions
          </p>
          <a
            href="https://wa.me/91808201664?text=Hi%20BUNCAKE!%20I'd%20like%20to%20place%20a%20custom%20order."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 sm:px-8 py-3 rounded-lg font-medium hover:opacity-90 transition-smooth"
          >
            <i className="fas fa-phone"></i>
            <span className="text-sm sm:text-base">Contact for Custom Orders</span>
          </a>
        </div>
      </section>

      {isModalOpen && selectedProduct && (
        <ProductModal
          product={selectedProduct}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onOrder={handleOrderClick}
        />
      )}

      <ConfettiAnimation show={showConfetti} onComplete={() => setShowConfetti(false)} />
    </main>
  )
}
