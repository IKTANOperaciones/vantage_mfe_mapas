/**
 * Componentes de data display:
 *
 *   <KpiCard />        KPI con acento lateral + count-up + icono
 *   <Badge />          chip pequeno
 *   <StatusPill />     dot + label coloreado
 *   <Chip />           chip toggle con contador
 *   <ProgressBar />    barra con shimmer opcional
 *   <RadialProgress /> ring circular con porcentaje
 *   <AnimatedNumber /> contador con easing
 *   <Tabs />           toggle segmentado
 */

import { useEffect, useRef, useState } from 'react'
import { Icon, type IconName } from './Icon'

/* ============================================================
   AnimatedNumber — cuenta desde 0 hasta value con easing
   ============================================================ */

type AnimatedNumberProps = {
  value: number
  duration?: number
  suffix?: string
  prefix?: string
  decimals?: number
  format?: 'plain' | 'compact' | 'currency'
}

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))

export function AnimatedNumber({
  value, duration = 900, suffix, prefix, decimals = 0, format = 'plain',
}: AnimatedNumberProps) {
  const [display, setDisplay] = useState(0)
  const startRef = useRef<number | null>(null)
  const fromRef = useRef(0)

  useEffect(() => {
    fromRef.current = display
    startRef.current = null
    let raf = 0
    const step = (ts: number) => {
      if (startRef.current == null) startRef.current = ts
      const t = Math.min(1, (ts - startRef.current) / duration)
      const eased = easeOutExpo(t)
      setDisplay(fromRef.current + (value - fromRef.current) * eased)
      if (t < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration])

  const formatted = (() => {
    if (format === 'currency') return '$' + Math.round(display).toLocaleString()
    if (format === 'compact') {
      const v = Math.round(display)
      if (v >= 1_000_000) return (v / 1_000_000).toFixed(1) + 'M'
      if (v >= 1_000)     return (v / 1_000).toFixed(1) + 'k'
      return v.toString()
    }
    return display.toFixed(decimals)
  })()

  return <span className="vg-numeric">{prefix}{formatted}{suffix}</span>
}

/* ============================================================
   KpiCard — el KPI estándar de Vantage
   ============================================================ */

type Tone = 'primary' | 'ok' | 'warn' | 'danger' | 'accent'

const toneColors: Record<Tone, string> = {
  primary: 'var(--vg-primary)',
  ok:      '#047857',
  warn:    '#b45309',
  danger:  '#dc2626',
  accent:  '#0369a1',
}

type KpiCardProps = {
  label: string
  value: number | string
  tone?: Tone
  icon?: IconName
  animated?: boolean
  suffix?: string
  prefix?: string
  format?: 'plain' | 'compact' | 'currency'
  decimals?: number
  pulse?: boolean
}

export function KpiCard({
  label, value, tone = 'primary', icon, animated = true,
  suffix, prefix, format = 'plain', decimals = 0, pulse,
}: KpiCardProps) {
  const color = toneColors[tone]
  const numericValue = typeof value === 'number' ? value : undefined

  return (
    <div className="vg-card-hover" style={{
      background: '#fff', borderRadius: 14,
      padding: '14px 16px',
      position: 'relative', overflow: 'hidden',
    }}>
      <span className={pulse ? 'vg-pulse' : ''} style={{
        position: 'absolute', left: 0, top: 0, bottom: 0, width: 3,
        background: `linear-gradient(180deg, ${color} 0%, ${color}88 100%)`,
      }} />
      <span style={{
        position: 'absolute', right: -18, top: -18,
        width: 68, height: 68, borderRadius: '50%',
        background: `radial-gradient(circle, ${color}18 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, position: 'relative' }}>
        <div style={{ fontSize: 10.5, color: 'var(--vg-text-subtle)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>
          {label}
        </div>
        {icon && (
          <span style={{
            color, width: 24, height: 24, borderRadius: 7,
            background: `${color}18`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon name={icon} size={13} strokeWidth={1.8} />
          </span>
        )}
      </div>
      <div style={{ fontSize: 24, fontWeight: 600, color, position: 'relative' }}>
        {numericValue !== undefined && animated
          ? <AnimatedNumber value={numericValue} suffix={suffix} prefix={prefix} format={format} decimals={decimals} />
          : <>{prefix}{value}{suffix}</>}
      </div>
    </div>
  )
}

/* ============================================================
   Badge — chip pequeno para categorias, tipos, etc.
   ============================================================ */

type BadgeProps = {
  children: React.ReactNode
  color?: string
  variant?: 'solid' | 'soft' | 'outline'
  size?: 'sm' | 'md'
}

export function Badge({ children, color = 'var(--vg-primary)', variant = 'soft', size = 'md' }: BadgeProps) {
  const styles = {
    sm: { fs: 9,   p: '2px 6px', gap: 3 },
    md: { fs: 10,  p: '3px 8px', gap: 4 },
  }[size]

  const variants: Record<string, React.CSSProperties> = {
    solid:   { background: color, color: '#fff' },
    soft:    { background: `${color}18`, color },
    outline: { background: 'transparent', color, border: `1px solid ${color}44` },
  }

  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: styles.gap,
      padding: styles.p, borderRadius: 999,
      fontSize: styles.fs, fontWeight: 700,
      textTransform: 'uppercase', letterSpacing: 0.4,
      ...variants[variant],
    }}>{children}</span>
  )
}

/* ============================================================
   StatusPill — dot coloreado + label
   ============================================================ */

type StatusPillProps = {
  status: 'ok' | 'warn' | 'danger' | 'info' | 'neutral'
  label: string
}

export function StatusPill({ status, label }: StatusPillProps) {
  const palette = {
    ok:      { bg: 'rgba(16, 185, 129, 0.12)', fg: '#047857' },
    warn:    { bg: 'rgba(245, 158, 11, 0.14)', fg: '#b45309' },
    danger:  { bg: 'rgba(220, 38, 38, 0.12)',  fg: '#b91c1c' },
    info:    { bg: 'rgba(56, 189, 248, 0.14)', fg: '#0369a1' },
    neutral: { bg: 'var(--vg-surface)',         fg: 'var(--vg-text-muted)' },
  }[status]

  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '2px 8px', borderRadius: 999,
      background: palette.bg, color: palette.fg,
      fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.4,
    }}>
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: palette.fg }} />
      {label}
    </span>
  )
}

/* ============================================================
   Chip — chip toggle con contador (para filtros de categoria)
   ============================================================ */

type ChipProps = {
  label: string
  active: boolean
  onClick: () => void
  count?: number
  color?: string
  icon?: IconName
}

export function Chip({ label, active, onClick, count, color = 'var(--vg-primary)', icon }: ChipProps) {
  return (
    <button onClick={onClick} style={{
      padding: '7px 12px', borderRadius: 8, border: 'none',
      background: active ? color : 'transparent',
      color: active ? '#fff' : 'var(--vg-text-muted)',
      cursor: 'pointer', fontSize: 11.5, fontWeight: active ? 600 : 500,
      display: 'inline-flex', alignItems: 'center', gap: 6,
      transition: 'all 0.12s',
    }}>
      {icon && <Icon name={icon} size={12} />}
      {label}
      {count !== undefined && (
        <span style={{
          fontSize: 10, fontWeight: 700,
          background: active ? 'rgba(255,255,255,0.22)' : 'var(--vg-surface)',
          color: active ? '#fff' : color,
          padding: '1px 6px', borderRadius: 999, minWidth: 16, textAlign: 'center',
        }}>{count}</span>
      )}
    </button>
  )
}

/* ============================================================
   ProgressBar — barra con shimmer opcional cuando esta activa
   ============================================================ */

type ProgressBarProps = {
  value: number
  color?: string
  height?: number
  shimmer?: boolean
  label?: string
}

export function ProgressBar({ value, color = 'var(--vg-primary)', height = 6, shimmer, label }: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, value))
  return (
    <div>
      {label && (
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, marginBottom: 4 }}>
          <span style={{ color: 'var(--vg-text-muted)', fontWeight: 600 }}>{label}</span>
          <span style={{ color, fontWeight: 700 }}>{pct.toFixed(0)}%</span>
        </div>
      )}
      <div style={{ height, background: 'var(--vg-surface)', borderRadius: 999, overflow: 'hidden' }}>
        <div className={shimmer ? 'vg-shimmer' : ''} style={{
          height: '100%', width: `${pct}%`,
          background: `linear-gradient(90deg, ${color} 0%, ${color}cc 100%)`,
          borderRadius: 999,
          transition: 'width 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        }} />
      </div>
    </div>
  )
}

/* ============================================================
   RadialProgress — donut ring con porcentaje
   ============================================================ */

type RadialProgressProps = {
  value: number
  color?: string
  size?: number
  stroke?: number
  showValue?: boolean
}

export function RadialProgress({
  value, color = 'var(--vg-primary)', size = 90, stroke = 8, showValue = true,
}: RadialProgressProps) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const dash = (Math.max(0, Math.min(100, value)) / 100) * c
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--vg-surface)" strokeWidth={stroke} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
              strokeLinecap="round" strokeDasharray={`${dash} ${c - dash}`}
              transform={`rotate(-90 ${size/2} ${size/2})`}
              style={{ transition: 'stroke-dasharray 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }} />
      {showValue && (
        <text x={size/2} y={size/2 + size * 0.055} textAnchor="middle"
              fontSize={size * 0.24} fontWeight="700" fill={color}>
          {value.toFixed(0)}%
        </text>
      )}
    </svg>
  )
}

/* ============================================================
   Tabs — toggle segmentado
   ============================================================ */

type TabsProps<T extends string> = {
  value: T
  options: { value: T; label: string; icon?: IconName; count?: number }[]
  onChange: (v: T) => void
  fullWidth?: boolean
}

export function Tabs<T extends string>({ value, options, onChange, fullWidth }: TabsProps<T>) {
  return (
    <div style={{
      display: 'inline-flex', background: '#fff', padding: 4, borderRadius: 10,
      width: fullWidth ? '100%' : 'auto',
    }}>
      {options.map((opt) => {
        const active = opt.value === value
        return (
          <button key={opt.value} onClick={() => onChange(opt.value)}
                  style={{
                    flex: fullWidth ? 1 : undefined,
                    padding: '6px 12px', borderRadius: 7, border: 'none',
                    background: active ? 'var(--vg-surface)' : 'transparent',
                    color: active ? 'var(--vg-primary)' : 'var(--vg-text-muted)',
                    cursor: 'pointer', fontSize: 11.5, fontWeight: active ? 600 : 500,
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 5,
                    transition: 'all 0.12s',
                  }}>
            {opt.icon && <Icon name={opt.icon} size={12} />}
            {opt.label}
            {opt.count !== undefined && (
              <span style={{
                fontSize: 9.5, fontWeight: 700,
                background: active ? 'var(--vg-primary)' : 'var(--vg-surface)',
                color: active ? '#fff' : 'var(--vg-primary)',
                padding: '1px 5px', borderRadius: 999,
              }}>{opt.count}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}
