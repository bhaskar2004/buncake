"use client"
import type { Product } from "@/types/product"

interface ProductModalProps {
  product: Product | null
  isOpen: boolean
  onClose: () => void
  onOrder: (product: Product) => void
}

export default function ProductModal({ product, isOpen, onClose, onOrder }: ProductModalProps) {
  if (!isOpen || !product) return null

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm animate-fade-in" onClick={onClose}></div>

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className="bg-background rounded-2xl max-w-md w-full pointer-events-auto animate-scale-in border border-border shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="relative h-48 bg-muted rounded-t-2xl overflow-hidden flex items-center justify-center">
            <div className="text-6xl text-primary">
              <i className={`fas ${product.icon}`}></i>
            </div>
            <button
              onClick={onClose}
              className="absolute top-3 right-3 bg-background/80 hover:bg-background p-2 rounded-full transition-smooth"
            >
              <i className="fas fa-times text-foreground"></i>
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="mb-4">
              <h2 className="text-2xl font-bold text-foreground mb-1">{product.name}</h2>
              <p className="text-primary text-sm font-semibold">{product.category}</p>
            </div>

            <p className="text-foreground/70 text-sm mb-6 leading-relaxed">{product.description}</p>

            {/* Product Info */}
            <div className="space-y-3 mb-6 pb-6 border-b border-border">
              <div className="flex justify-between items-center">
                <span className="text-foreground/60 text-sm">Fresh Baked Daily</span>
                <i className="fas fa-check text-primary"></i>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-foreground/60 text-sm">Made with Quality Ingredients</span>
                <i className="fas fa-check text-primary"></i>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-foreground/60 text-sm">Available for Custom Orders</span>
                <i className="fas fa-check text-primary"></i>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => {
                  onOrder(product)
                  onClose()
                }}
                className="flex-1 bg-primary text-primary-foreground py-2.5 rounded-lg font-medium hover:opacity-90 transition-smooth active:scale-95"
              >
                <i className="fas fa-shopping-bag mr-2"></i>
                Order Now
              </button>
              <button
                onClick={onClose}
                className="flex-1 border border-border text-foreground py-2.5 rounded-lg font-medium hover:bg-muted transition-smooth"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
