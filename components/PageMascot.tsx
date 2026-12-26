"use client"

import React, { useEffect, useRef, useState } from "react"

interface PageMascotProps {
  size?: number
  className?: string
}

const DIRECTIONS = [
  "up-left",
  "up",
  "up-right",
  "left",
  "center",
  "right",
  "down-left",
  "down",
  "down-right",
]

const REACTIONS = [
  "blink",
  "heart",
  "sparkle",
  "surprised",
  "wink",
  "bashful",
  "sleepy",
  "dizzy",
  "delighted",
]

const CLOCKWISE = [
  "right",
  "down-right",
  "down",
  "down-left",
  "left",
  "up-left",
  "up",
  "up-right",
]

const SECTOR = (Math.PI * 2) / CLOCKWISE.length
const HYSTERESIS = 0.12
const DEAD_ZONE = 60
const PAYOFFS = ["heart", "sparkle", "delighted"]
const BOOP_PAYOFF = 120
const BOOP_END = 560
const SQUASH_MS = 420
const DIZZY_AFTER = 4
const DIZZY_WINDOW = 1600
const DIZZY_END = 1100

const SQUASH: Keyframe[] = [
  { transform: "scale(1, 1)", easing: "ease-in" },
  { transform: "scale(1.10, 0.86)", offset: 0.18, easing: "ease-out" },
  { transform: "scale(0.95, 1.08)", offset: 0.45, easing: "ease-in-out" },
  { transform: "scale(1.03, 0.97)", offset: 0.72, easing: "ease-in-out" },
  { transform: "scale(1, 1)" },
]

function cell(index: number) {
  return { backgroundPosition: `${(index % 3) * 50}% ${Math.floor(index / 3) * 50}%` }
}

function wrap(angle: number) {
  return Math.atan2(Math.sin(angle), Math.cos(angle))
}

const layerStyle: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  backgroundSize: "300% 300%",
  backgroundRepeat: "no-repeat",
}

export default function PageMascot({
  size = 110,
  className = "",
}: PageMascotProps) {
  const [direction, setDirection] = useState("center")
  const [reaction, setReaction] = useState<string | null>(null)
  const [boopCount, setBoopCount] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  const buttonRef = useRef<HTMLButtonElement>(null)
  const squashRef = useRef<HTMLSpanElement>(null)
  const timersRef = useRef<number[]>([])
  const boopsRef = useRef({ count: 0, at: 0 })

  const directionsUrl = "/mascots/phong-directions.webp"
  const reactionsUrl = "/mascots/phong-reactions.webp"

  useEffect(() => {
    if (typeof window === "undefined") return
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return
    }

    let sector = -1
    let pointer: { x: number; y: number } | null = null

    const aim = () => {
      const button = buttonRef.current
      if (!button || !pointer) return

      const box = button.getBoundingClientRect()
      const dx = pointer.x - (box.left + box.width / 2)
      const dy = pointer.y - (box.top + box.height / 2)

      if (Math.hypot(dx, dy) < DEAD_ZONE) {
        sector = -1
        setDirection("center")
        return
      }

      const angle = Math.atan2(dy, dx)
      if (
        sector !== -1 &&
        Math.abs(wrap(angle - sector * SECTOR)) < SECTOR / 2 + HYSTERESIS
      ) {
        return
      }

      sector = (Math.round(angle / SECTOR) + CLOCKWISE.length) % CLOCKWISE.length
      setDirection(CLOCKWISE[sector])
    }

    const onPointerMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY }
      aim()
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true })
    window.addEventListener("scroll", aim, { passive: true })

    return () => {
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("scroll", aim)
    }
  }, [])

  useEffect(() => {
    return () => {
      timersRef.current.forEach(window.clearTimeout)
    }
  }, [])

  const handleBoop = () => {
    timersRef.current.forEach(window.clearTimeout)
    timersRef.current = []

    const later = (ms: number, next: string | null) => {
      const timer = window.setTimeout(() => setReaction(next), ms)
      timersRef.current.push(timer)
    }

    const now = Date.now()
    const boops = boopsRef.current
    boops.count = now - boops.at < DIZZY_WINDOW ? boops.count + 1 : 1
    boops.at = now
    setBoopCount((prev) => prev + 1)

    if (boops.count >= DIZZY_AFTER) {
      boops.count = 0
      setReaction("dizzy")
      later(DIZZY_END, null)
    } else {
      setReaction("blink")
      later(BOOP_PAYOFF, PAYOFFS[(boops.count - 1) % PAYOFFS.length])
      later(BOOP_END, null)
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return
    }

    squashRef.current?.animate(SQUASH, { duration: SQUASH_MS, easing: "linear" })
  }

  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      {/* Interactive Mascot Button */}
      <div className="relative group">
        {/* Floating Tooltip Status */}
        <div
          className={`absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap transition-all duration-200 pointer-events-none ${
            isHovered || reaction ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
          }`}
        >
          <span className="label-mono border border-[rgba(244,245,247,0.15)] bg-[#131519] px-2 py-0.5 text-[9px] text-[#AEB4BD] shadow-lg backdrop-blur-sm">
            {reaction === "dizzy"
              ? "dizzy! @-@"
              : reaction
              ? `reaction: ${reaction}`
              : boopCount > 0
              ? `boop x${boopCount}`
              : "click to poke"}
          </span>
        </div>

        <button
          ref={buttonRef}
          type="button"
          onClick={handleBoop}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          aria-label="Boop the Phong (AI) mascot"
          className="relative block flex-shrink-0 cursor-pointer p-0 border-0 bg-transparent appearance-none focus:outline-none focus-visible:ring-1 focus-visible:ring-white/30"
          style={{ width: size, height: size }}
        >
          <span
            ref={squashRef}
            style={{
              position: "relative",
              display: "block",
              width: "100%",
              height: "100%",
              transformOrigin: "50% 78%",
            }}
          >
            {/* Direction Layer (Cursor tracking) */}
            <span
              style={{
                ...layerStyle,
                backgroundImage: `url(${directionsUrl})`,
                ...cell(DIRECTIONS.indexOf(direction)),
                opacity: reaction ? 0 : 1,
              }}
            />

            {/* Reaction Layer (On click / boop) */}
            <span
              style={{
                ...layerStyle,
                backgroundImage: `url(${reactionsUrl})`,
                ...cell(REACTIONS.indexOf(reaction ?? "blink")),
                opacity: reaction ? 1 : 0,
              }}
            />
          </span>
        </button>

        {/* Metal Pedestal Base Reflection */}
        <div className="mx-auto mt-[-4px] h-[3px] w-[64px] rounded-full bg-gradient-to-r from-transparent via-[rgba(244,245,247,0.25)] to-transparent blur-[0.5px]" />
      </div>
    </div>
  )
}
