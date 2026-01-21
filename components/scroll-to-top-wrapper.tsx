"use client"

import type React from "react"
import { useScrollToTop } from "@/hooks/use-scroll-to-top"

export default function ScrollToTopWrapper({ children }: { children: React.ReactNode }) {
  useScrollToTop()
  return <>{children}</>
}
