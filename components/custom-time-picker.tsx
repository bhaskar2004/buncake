"use client"

import React, { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'

interface CustomTimePickerProps {
    value: string
    onChange: (value: string) => void
    onFocus?: () => void
    onBlur?: () => void
    focused?: boolean
}

export default function CustomTimePicker({ value, onChange, onFocus, onBlur }: CustomTimePickerProps) {
    const [hour, setHour] = useState(6)
    const [minute, setMinute] = useState(30)
    const [isPM, setIsPM] = useState(false)
    const [selectingHour, setSelectingHour] = useState(true)
    const [dragging, setDragging] = useState(false)
    const [isOpen, setIsOpen] = useState(false)
    const [mounted, setMounted] = useState(false)
    const clockRef = useRef<HTMLDivElement>(null)

    // Ensure component is mounted before using portal
    useEffect(() => {
        setMounted(true)
    }, [])

    // Parse initial value
    useEffect(() => {
        if (value) {
            const [time, period] = value.split(' ')
            const [h, m] = time.split(':')
            setHour(parseInt(h) || 6)
            setMinute(parseInt(m) || 30)
            setIsPM(period === 'PM')
        }
    }, [value])

    // Update parent when time changes
    useEffect(() => {
        const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')} ${isPM ? 'PM' : 'AM'}`
        onChange(timeString)
    }, [hour, minute, isPM])

    const triggerHaptic = () => {
        if ('vibrate' in navigator) {
            navigator.vibrate(10)
        }
    }

    const handleClockClick = (e: React.MouseEvent) => {
        if (!clockRef.current) return

        const rect = clockRef.current.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        const x = e.clientX - centerX
        const y = e.clientY - centerY

        let angle = Math.atan2(y, x) * (180 / Math.PI)
        angle = (angle + 90 + 360) % 360

        if (selectingHour) {
            const newHour = Math.round(angle / 30) % 12
            const calculatedHour = newHour === 0 ? 12 : newHour
            if (calculatedHour !== hour) {
                triggerHaptic()
                setHour(calculatedHour)
            }
        } else {
            const newMinute = Math.round(angle / 6) % 60
            if (newMinute !== minute) {
                triggerHaptic()
                setMinute(newMinute)
            }
        }
    }

    const handleMouseDown = (e: React.MouseEvent) => {
        setDragging(true)
        handleClockClick(e)
    }

    const handleMouseMove = (e: MouseEvent) => {
        if (dragging) {
            handleClockClick(e as any)
        }
    }

    const handleMouseUp = () => {
        setDragging(false)
    }

    useEffect(() => {
        if (dragging) {
            window.addEventListener('mousemove', handleMouseMove as any)
            window.addEventListener('mouseup', handleMouseUp)
            return () => {
                window.removeEventListener('mousemove', handleMouseMove as any)
                window.removeEventListener('mouseup', handleMouseUp)
            }
        }
    }, [dragging])

    const getClockHandRotation = () => {
        if (selectingHour) {
            return ((hour % 12) * 30)
        } else {
            return (minute * 6)
        }
    }

    const hours = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
    const rotation = getClockHandRotation()
    const radians = (rotation - 90) * (Math.PI / 180)
    const handLength = 70
    const endX = Math.cos(radians) * handLength
    const endY = Math.sin(radians) * handLength

    const displayValue = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')} ${isPM ? 'PM' : 'AM'}`

    return (
        <div className="relative">
            {/* Input Display */}
            <button
                type="button"
                onClick={() => {
                    setIsOpen(!isOpen)
                    if (!isOpen && onFocus) onFocus()
                }}
                className="w-full px-4 py-3.5 text-left text-sm text-foreground bg-transparent flex items-center justify-between"
            >
                <span>{displayValue}</span>
                <i className="fas fa-clock text-primary"></i>
            </button>

            {/* Clock Picker Modal */}
            {isOpen && mounted && createPortal(
                <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => {
                    setIsOpen(false)
                    if (onBlur) onBlur()
                }}>
                    <div className="bg-background rounded-2xl p-6 w-full max-w-sm shadow-2xl border-2 border-border animate-scale-in" onClick={(e) => e.stopPropagation()}>
                        <h2 className="text-foreground text-lg font-semibold mb-6">Select time</h2>

                        {/* Time Display */}
                        <div className="flex items-center justify-center gap-1 mb-8">
                            <button
                                type="button"
                                onClick={() => setSelectingHour(true)}
                                className={`text-4xl font-light px-4 py-2 rounded-xl transition-all duration-200 ${selectingHour
                                    ? 'bg-primary text-primary-foreground'
                                    : 'text-foreground bg-transparent'
                                    }`}
                            >
                                {hour.toString().padStart(2, '0')}
                            </button>

                            <span className="text-3xl text-foreground font-light">:</span>

                            <button
                                type="button"
                                onClick={() => setSelectingHour(false)}
                                className={`text-4xl font-light px-4 py-2 rounded-xl transition-all duration-200 ${!selectingHour
                                    ? 'bg-muted text-foreground'
                                    : 'text-foreground bg-transparent'
                                    }`}
                            >
                                {minute.toString().padStart(2, '0')}
                            </button>

                            <div className="flex flex-col gap-1 ml-2">
                                <button
                                    type="button"
                                    onClick={() => setIsPM(false)}
                                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${!isPM
                                        ? 'bg-primary text-primary-foreground'
                                        : 'bg-muted text-foreground border border-border'
                                        }`}
                                >
                                    AM
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsPM(true)}
                                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${isPM
                                        ? 'bg-primary text-primary-foreground'
                                        : 'bg-muted text-foreground border border-border'
                                        }`}
                                >
                                    PM
                                </button>
                            </div>
                        </div>

                        {/* Clock Face */}
                        <div className="relative mx-auto w-60 h-60 mb-6">
                            <div
                                ref={clockRef}
                                className="absolute inset-0 rounded-full bg-muted cursor-pointer select-none"
                                onMouseDown={handleMouseDown}
                            >
                                {/* Clock Numbers */}
                                {hours.map((h, i) => {
                                    const angle = (i * 30 - 90) * (Math.PI / 180)
                                    const x = Math.cos(angle) * 90 + 120
                                    const y = Math.sin(angle) * 90 + 120

                                    return (
                                        <div
                                            key={h}
                                            className="absolute text-foreground text-sm font-medium pointer-events-none"
                                            style={{
                                                left: `${x}px`,
                                                top: `${y}px`,
                                                transform: 'translate(-50%, -50%)'
                                            }}
                                        >
                                            {h}
                                        </div>
                                    )
                                })}

                                {/* Center Dot */}
                                <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-primary rounded-full -translate-x-1/2 -translate-y-1/2 z-10" />

                                {/* Clock Hand Line */}
                                <svg
                                    className="absolute top-0 left-0 w-full h-full pointer-events-none"
                                    style={{ overflow: 'visible' }}
                                >
                                    <line
                                        x1="120"
                                        y1="120"
                                        x2={120 + endX}
                                        y2={120 + endY}
                                        stroke="hsl(var(--primary))"
                                        strokeWidth="2"
                                        className="transition-all duration-300 ease-out"
                                    />
                                </svg>

                                {/* End Circle */}
                                <div
                                    className="absolute transition-all duration-300 ease-out pointer-events-none bg-primary rounded-full flex items-center justify-center"
                                    style={{
                                        left: `${120 + endX}px`,
                                        top: `${120 + endY}px`,
                                        transform: 'translate(-50%, -50%)',
                                        width: '44px',
                                        height: '44px',
                                    }}
                                >
                                    <div className="text-primary-foreground text-lg font-medium">
                                        {selectingHour ? hour : minute}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => {
                                    setIsOpen(false)
                                    if (onBlur) onBlur()
                                }}
                                className="text-foreground text-sm font-medium px-4 py-2 hover:bg-muted rounded-lg transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setIsOpen(false)
                                    if (onBlur) onBlur()
                                }}
                                className="text-primary text-sm font-medium px-4 py-2 hover:bg-primary/10 rounded-lg transition-colors"
                            >
                                OK
                            </button>
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </div>
    )
}
