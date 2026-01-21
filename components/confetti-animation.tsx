"use client"

import { useEffect, useState } from "react"

interface ConfettiPiece {
    id: number
    x: number
    y: number
    rotation: number
    color: string
    size: number
    speedX: number
    speedY: number
    rotationSpeed: number
}

interface ConfettiAnimationProps {
    show: boolean
    onComplete?: () => void
}

const COLORS = ["#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A", "#98D8C8", "#F7DC6F", "#BB8FCE", "#85C1E2"]

export default function ConfettiAnimation({ show, onComplete }: ConfettiAnimationProps) {
    const [confetti, setConfetti] = useState<ConfettiPiece[]>([])
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        if (show) {
            setIsVisible(true)

            // Generate confetti pieces
            const pieces: ConfettiPiece[] = Array.from({ length: 50 }).map((_, i) => ({
                id: i,
                x: Math.random() * 100,
                y: -10,
                rotation: Math.random() * 360,
                color: COLORS[Math.floor(Math.random() * COLORS.length)],
                size: Math.random() * 10 + 5,
                speedX: (Math.random() - 0.5) * 2,
                speedY: Math.random() * 2 + 1,
                rotationSpeed: (Math.random() - 0.5) * 10,
            }))

            setConfetti(pieces)

            // Auto-hide after 3.5 seconds
            const timer = setTimeout(() => {
                setIsVisible(false)
                setTimeout(() => {
                    setConfetti([])
                    onComplete?.()
                }, 500) // Wait for fade-out
            }, 3500)

            return () => clearTimeout(timer)
        }
    }, [show, onComplete])

    if (!show && confetti.length === 0) return null

    return (
        <div
            className={`fixed inset-0 pointer-events-none z-50 transition-opacity duration-500 ${isVisible ? "opacity-100" : "opacity-0"
                }`}
        >
            {confetti.map((piece) => (
                <div
                    key={piece.id}
                    className="absolute animate-confetti-fall"
                    style={{
                        left: `${piece.x}%`,
                        top: `${piece.y}%`,
                        width: `${piece.size}px`,
                        height: `${piece.size}px`,
                        backgroundColor: piece.color,
                        transform: `rotate(${piece.rotation}deg)`,
                        animation: `confetti-fall ${3 + Math.random()}s linear forwards`,
                        "--fall-x": `${piece.speedX * 100}px`,
                        "--rotation": `${piece.rotationSpeed * 360}deg`,
                    } as React.CSSProperties}
                />
            ))}

            {/* Celebratory message */}
            <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-8 py-4 shadow-2xl animate-bounce-in">
                    <div className="text-4xl mb-2">🎉</div>
                    <h3 className="text-2xl font-bold text-primary mb-1">Success!</h3>
                    <p className="text-foreground/70 text-sm">Your request has been sent</p>
                </div>
            </div>
        </div>
    )
}
