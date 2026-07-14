/**
 * <Button /> — boton principal del UI Kit Vantage.
 *
 * Variantes:
 *   - primary:   gradient indigo → sky con shadow soft
 *   - secondary: fondo lavanda, texto indigo
 *   - ghost:     transparente con borde
 *   - danger:    rojo solido
 *   - subtle:    solo texto con hover suave
 *
 * Sizes: sm | md | lg
 * Iconos: leftIcon / rightIcon (nombre del icono del Icon set interno)
 */

import { Icon, type IconName } from './Icon'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'subtle'
type Size = 'sm' | 'md' | 'lg'

type Props = {
  children?: React.ReactNode
  variant?: Variant
  size?: Size
  leftIcon?: IconName
  rightIcon?: IconName
  disabled?: boolean
  loading?: boolean
  fullWidth?: boolean
  onClick?: (e: React.MouseEvent) => void
  type?: 'button' | 'submit' | 'reset'
  title?: string
}

export function Button({
  children, variant = 'secondary', size = 'md',
  leftIcon, rightIcon, disabled, loading, fullWidth,
  onClick, type = 'button', title,
}: Props) {
  const sizes = {
    sm: { p: '6px 10px',  fs: 11.5, gap: 5, iconSize: 12 },
    md: { p: '9px 16px',  fs: 12.5, gap: 6, iconSize: 14 },
    lg: { p: '11px 20px', fs: 13.5, gap: 7, iconSize: 15 },
  }[size]

  const styles: Record<Variant, React.CSSProperties> = {
    primary: {
      background: 'linear-gradient(135deg, #3b3486 0%, #38bdf8 100%)',
      color: '#fff', border: 'none',
      boxShadow: '0 4px 12px -4px rgba(59, 52, 134, 0.4)',
    },
    secondary: {
      background: 'var(--vg-surface)', color: 'var(--vg-primary)',
      border: '1px solid var(--vg-border)',
    },
    ghost: {
      background: 'transparent', color: 'var(--vg-primary)',
      border: '1px solid var(--vg-border)',
    },
    danger: {
      background: '#dc2626', color: '#fff', border: 'none',
      boxShadow: '0 4px 12px -4px rgba(220, 38, 38, 0.4)',
    },
    subtle: {
      background: 'transparent', color: 'var(--vg-text-muted)', border: 'none',
    },
  }

  const isDisabled = disabled || loading

  return (
    <button
      type={type}
      onClick={isDisabled ? undefined : onClick}
      disabled={isDisabled}
      title={title}
      style={{
        ...styles[variant],
        padding: sizes.p, borderRadius: 10,
        fontSize: sizes.fs, fontWeight: 600,
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        gap: sizes.gap, whiteSpace: 'nowrap',
        transition: 'transform 0.15s, box-shadow 0.15s, filter 0.15s',
        opacity: isDisabled ? 0.55 : 1,
        width: fullWidth ? '100%' : undefined,
      }}
      onMouseEnter={(e) => {
        if (isDisabled) return
        if (variant === 'primary' || variant === 'danger') {
          e.currentTarget.style.transform = 'translateY(-1px)'
          e.currentTarget.style.filter = 'brightness(1.06)'
        } else if (variant === 'secondary' || variant === 'ghost') {
          e.currentTarget.style.background = 'rgba(56, 189, 248, 0.12)'
          e.currentTarget.style.borderColor = 'var(--vg-accent)'
        } else if (variant === 'subtle') {
          e.currentTarget.style.color = 'var(--vg-primary)'
        }
      }}
      onMouseLeave={(e) => {
        if (isDisabled) return
        Object.assign(e.currentTarget.style, styles[variant])
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.filter = 'brightness(1)'
      }}
    >
      {loading ? (
        <span style={{
          width: sizes.iconSize, height: sizes.iconSize, borderRadius: '50%',
          border: `2px solid ${variant === 'primary' || variant === 'danger' ? 'rgba(255,255,255,0.4)' : 'rgba(59, 52, 134, 0.2)'}`,
          borderTopColor: variant === 'primary' || variant === 'danger' ? '#fff' : 'var(--vg-primary)',
          animation: 'vg-spin 0.8s linear infinite',
        }} />
      ) : (
        leftIcon && <Icon name={leftIcon} size={sizes.iconSize} />
      )}
      {children}
      {rightIcon && !loading && <Icon name={rightIcon} size={sizes.iconSize} />}
      <style>{`@keyframes vg-spin { to { transform: rotate(360deg); } }`}</style>
    </button>
  )
}
