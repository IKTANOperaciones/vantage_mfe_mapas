/**
 * <AnimatedNumber /> — cuenta desde 0 hasta el valor final con easing.
 * Sin dependencias — usa requestAnimationFrame.
 *
 * Uso:
 *   <AnimatedNumber value={342} />
 *   <AnimatedNumber value={0.96} suffix="%" decimals={0} multiply={100} />
 *   <AnimatedNumber value={480000} format="currency" />
 *
 * Se re-anima cuando cambia `value`.
 */

import { useEffect, useRef, useState } from 'react'

type Props = {
  value: number
  duration?: number
  suffix?: string
  prefix?: string
  decimals?: number
  format?: 'plain' | 'compact' | 'currency'
  multiply?: number
}

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))

export function AnimatedNumber({
  value, duration = 900, suffix, prefix,
  decimals = 0, format = 'plain', multiply = 1,
}: Props) {
  const [display, setDisplay] = useState(0)
  const startRef = useRef<number | null>(null)
  const fromRef  = useRef<number>(0)

  useEffect(() => {
    fromRef.current = display
    startRef.current = null
    const target = value * multiply
    let raf = 0

    const step = (ts: number) => {
      if (startRef.current == null) startRef.current = ts
      const t = Math.min(1, (ts - startRef.current) / duration)
      const eased = easeOutExpo(t)
      const cur = fromRef.current + (target - fromRef.current) * eased
      setDisplay(cur)
      if (t < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, multiply, duration])

  const formatted = (() => {
    if (format === 'currency') {
      return '$' + Math.round(display).toLocaleString()
    }
    if (format === 'compact') {
      const v = Math.round(display)
      if (v >= 1_000_000) return (v / 1_000_000).toFixed(1) + 'M'
      if (v >= 1_000)     return (v / 1_000).toFixed(1)     + 'k'
      return v.toString()
    }
    return display.toFixed(decimals)
  })()

  return (
    <span className="vg-numeric">
      {prefix}{formatted}{suffix}
    </span>
  )
}
