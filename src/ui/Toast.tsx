/**
 * <Toast /> + useToasts() — notificaciones flotantes.
 *
 * Uso:
 *   const { push, ToastContainer } = useToasts()
 *
 *   push({ tone: 'ok', title: 'Hallazgo creado' })
 *   push({ tone: 'warn', title: 'Cambios pendientes', description: 'Guarda antes de salir.' })
 *
 *   // en el root del componente:
 *   <ToastContainer />
 */

import { useCallback, useEffect, useState } from 'react'
import { Icon } from './Icon'

type Tone = 'ok' | 'warn' | 'danger' | 'info'

type ToastItem = {
  id: number
  tone: Tone
  title: string
  description?: string
  duration?: number
}

const tonePalette: Record<Tone, { bg: string; fg: string; icon: 'check' | 'alert' | 'info' | 'close' }> = {
  ok:     { bg: 'rgba(16, 185, 129, 0.10)', fg: '#047857', icon: 'check' },
  warn:   { bg: 'rgba(245, 158, 11, 0.14)', fg: '#b45309', icon: 'alert' },
  danger: { bg: 'rgba(220, 38, 38, 0.10)',  fg: '#b91c1c', icon: 'alert' },
  info:   { bg: 'rgba(56, 189, 248, 0.14)', fg: '#0369a1', icon: 'info' },
}

export function useToasts() {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const push = useCallback((t: Omit<ToastItem, 'id'>) => {
    const item: ToastItem = { id: Date.now() + Math.random(), duration: 3200, ...t }
    setToasts((prev) => [...prev, item])
  }, [])

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const ToastContainer = useCallback(() => (
    <div style={{
      position: 'fixed', bottom: 20, right: 20, zIndex: 200,
      display: 'flex', flexDirection: 'column-reverse', gap: 8,
      pointerEvents: 'none',
    }}>
      {toasts.map((t) => (
        <ToastCard key={t.id} toast={t} onDismiss={() => dismiss(t.id)} />
      ))}
    </div>
  ), [toasts, dismiss])

  return { push, dismiss, ToastContainer }
}

function ToastCard({ toast, onDismiss }: { toast: ToastItem; onDismiss: () => void }) {
  const palette = tonePalette[toast.tone]

  useEffect(() => {
    if (!toast.duration) return
    const t = setTimeout(onDismiss, toast.duration)
    return () => clearTimeout(t)
  }, [toast.duration, onDismiss])

  return (
    <div style={{
      background: '#fff', borderRadius: 12,
      minWidth: 280, maxWidth: 400,
      boxShadow: '0 12px 32px -12px rgba(29, 26, 68, 0.25), 0 0 0 1px rgba(29, 26, 68, 0.05)',
      padding: '12px 14px',
      display: 'grid', gridTemplateColumns: '28px 1fr auto', gap: 10, alignItems: 'flex-start',
      pointerEvents: 'auto',
      animation: 'vg-slide-in 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
      borderLeft: `3px solid ${palette.fg}`,
    }}>
      <div style={{
        width: 28, height: 28, borderRadius: 8,
        background: palette.bg, color: palette.fg,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon name={palette.icon} size={14} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--vg-primary)' }}>
          {toast.title}
        </div>
        {toast.description && (
          <div style={{ fontSize: 11.5, color: 'var(--vg-text-muted)', marginTop: 2, lineHeight: 1.4 }}>
            {toast.description}
          </div>
        )}
      </div>
      <button onClick={onDismiss} title="Cerrar" style={{
        width: 20, height: 20, borderRadius: 5,
        background: 'transparent', border: 'none',
        color: 'var(--vg-text-subtle)', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon name="close" size={11} />
      </button>
    </div>
  )
}
