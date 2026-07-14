/**
 * <Modal /> — modal centrado con overlay.
 * <Drawer /> — panel lateral que entra desde la derecha.
 *
 * Ambos con animacion, cierre por overlay/X, y tamano configurable.
 * El overlay usa portal manual con position fixed.
 */

import { Icon } from './Icon'

type ModalProps = {
  open: boolean
  onClose: () => void
  title?: string
  eyebrow?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  footer?: React.ReactNode
  children: React.ReactNode
}

const modalWidths = { sm: 400, md: 520, lg: 680, xl: 880 }

export function Modal({ open, onClose, title, eyebrow, size = 'md', footer, children }: ModalProps) {
  if (!open) return null

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(29, 26, 68, 0.55)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 24, animation: 'vg-fade-in 0.2s ease-out',
    }} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={{
        background: '#fff', borderRadius: 16,
        width: '100%', maxWidth: modalWidths[size],
        maxHeight: '92vh',
        display: 'flex', flexDirection: 'column', overflow: 'hidden',
        animation: 'vg-fade-slide 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
      }}>
        {(title || eyebrow) && (
          <div style={{
            padding: '16px 20px', borderBottom: '1px solid var(--vg-border)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <div>
              {eyebrow && (
                <div style={{
                  fontSize: 10, fontWeight: 700, color: 'var(--vg-text-subtle)',
                  textTransform: 'uppercase', letterSpacing: 0.6,
                }}>{eyebrow}</div>
              )}
              {title && (
                <h2 style={{ margin: '2px 0 0', fontSize: 16, fontWeight: 600, color: 'var(--vg-primary)' }}>
                  {title}
                </h2>
              )}
            </div>
            <button onClick={onClose} title="Cerrar" style={{
              width: 30, height: 30, borderRadius: '50%',
              background: 'var(--vg-surface)', border: 'none',
              color: 'var(--vg-text-muted)', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon name="close" size={13} />
            </button>
          </div>
        )}

        <div style={{ flex: 1, overflowY: 'auto', padding: '18px 20px' }}>
          {children}
        </div>

        {footer && (
          <div style={{
            padding: '12px 20px', borderTop: '1px solid var(--vg-border)',
            background: 'var(--vg-surface)',
            display: 'flex', gap: 8, justifyContent: 'flex-end',
          }}>{footer}</div>
        )}
      </div>
    </div>
  )
}

/* ============================================================
   Drawer lateral — con cabecera gradient opcional
   ============================================================ */

type DrawerProps = {
  open: boolean
  onClose: () => void
  title?: string
  eyebrow?: string
  size?: 'sm' | 'md' | 'lg'
  /** Si defines este color, la cabecera usa gradient de ese color a sky. */
  gradientFrom?: string
  /** Imagen de portada opcional en la cabecera. */
  coverUrl?: string
  footer?: React.ReactNode
  children: React.ReactNode
}

const drawerWidths = { sm: 420, md: 520, lg: 640 }

export function Drawer({
  open, onClose, title, eyebrow, size = 'md',
  gradientFrom, coverUrl, footer, children,
}: DrawerProps) {
  if (!open) return null

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(29, 26, 68, 0.55)',
      display: 'flex', justifyContent: 'flex-end',
      animation: 'vg-fade-in 0.2s ease-out',
    }} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <aside style={{
        width: '100%', maxWidth: drawerWidths[size],
        background: '#fff',
        display: 'flex', flexDirection: 'column', overflow: 'hidden',
        animation: 'vg-slide-in 0.28s cubic-bezier(0.4, 0, 0.2, 1)',
      }}>
        {/* Cabecera con imagen o gradient */}
        {coverUrl ? (
          <div style={{ position: 'relative', height: 180, flexShrink: 0 }}>
            <img src={coverUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(180deg, rgba(29,26,68,0.15) 0%, rgba(29,26,68,0.78) 100%)',
            }} />
            <button onClick={onClose} style={{
              position: 'absolute', top: 14, right: 14, width: 32, height: 32, borderRadius: '50%',
              background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)',
              border: 'none', color: '#fff', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}><Icon name="close" size={14} /></button>
            <div style={{ position: 'absolute', bottom: 16, left: 20, right: 20, color: '#fff' }}>
              {eyebrow && (
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6, opacity: 0.85 }}>
                  {eyebrow}
                </div>
              )}
              {title && (
                <h2 style={{ margin: '3px 0 0', fontSize: 18, fontWeight: 600, lineHeight: 1.3 }}>
                  {title}
                </h2>
              )}
            </div>
          </div>
        ) : (title || eyebrow) && (
          <div style={{
            padding: '16px 20px', borderBottom: '1px solid var(--vg-border)',
            background: gradientFrom
              ? `linear-gradient(135deg, ${gradientFrom}22 0%, rgba(255,255,255,0) 60%), #fff`
              : '#fff',
            display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
          }}>
            <div>
              {eyebrow && (
                <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--vg-text-subtle)', textTransform: 'uppercase', letterSpacing: 0.6 }}>
                  {eyebrow}
                </div>
              )}
              {title && (
                <h2 style={{ margin: '3px 0 0', fontSize: 17, fontWeight: 600, color: 'var(--vg-primary)' }}>
                  {title}
                </h2>
              )}
            </div>
            <button onClick={onClose} title="Cerrar" style={{
              width: 30, height: 30, borderRadius: '50%',
              background: 'var(--vg-surface)', border: 'none',
              color: 'var(--vg-text-muted)', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}><Icon name="close" size={13} /></button>
          </div>
        )}

        <div style={{ flex: 1, overflowY: 'auto', padding: '18px 22px' }}>
          {children}
        </div>

        {footer && (
          <div style={{
            padding: '12px 22px', borderTop: '1px solid var(--vg-border)',
            background: 'var(--vg-surface)',
            display: 'flex', gap: 8, justifyContent: 'flex-end',
          }}>{footer}</div>
        )}
      </aside>
    </div>
  )
}
