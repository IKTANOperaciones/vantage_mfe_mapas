/**
 * Primitivas del UI Kit Vantage:
 *
 *   <Card />         card blanca con hover elevation opcional
 *   <PageHeader />   eyebrow + h1 + descripción + slot de acciones
 *   <EmptyState />   estado vacio con icono y CTA opcional
 *   <Divider />      separador con gradient opcional
 *   <Field />        wrapper de label uppercase + input
 *   <Input />        input básico con estilos Vantage
 *   <Textarea />     textarea con resize
 *   <Select />       select con look consistente
 *   <Search />       input con icono de lupa
 *   <Avatar />       circulo con foto o iniciales
 */

import { Icon, type IconName } from './Icon'

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '9px 12px', borderRadius: 8,
  border: '1px solid var(--vg-border)', background: '#fff',
  fontSize: 12.5, color: 'var(--vg-text)', outline: 'none',
  boxSizing: 'border-box', transition: 'border-color 0.15s, box-shadow 0.15s',
  fontFamily: 'inherit',
}

const focusStyle = (e: React.FocusEvent<HTMLElement>) => {
  e.currentTarget.style.borderColor = 'var(--vg-accent)'
  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(56, 189, 248, 0.12)'
}
const blurStyle = (e: React.FocusEvent<HTMLElement>) => {
  e.currentTarget.style.borderColor = 'var(--vg-border)'
  e.currentTarget.style.boxShadow = 'none'
}

/* ============================================================
   Card
   ============================================================ */

type CardProps = {
  children: React.ReactNode
  padding?: number | string
  radius?: number
  hover?: boolean
  onClick?: () => void
  style?: React.CSSProperties
}

export function Card({ children, padding = 16, radius = 14, hover, onClick, style }: CardProps) {
  return (
    <div className={hover ? 'vg-card-hover' : ''}
         onClick={onClick}
         style={{
           background: '#fff', borderRadius: radius,
           padding, cursor: onClick ? 'pointer' : 'default',
           ...style,
         }}>
      {children}
    </div>
  )
}

/* ============================================================
   PageHeader
   ============================================================ */

type PageHeaderProps = {
  eyebrow?: string
  title: string
  description?: React.ReactNode
  actions?: React.ReactNode
}

export function PageHeader({ eyebrow, title, description, actions }: PageHeaderProps) {
  return (
    <div style={{ marginBottom: 18 }}>
      {eyebrow && (
        <div style={{
          fontSize: 10.5, color: 'var(--vg-text-subtle)', fontWeight: 600,
          textTransform: 'uppercase', letterSpacing: 0.6,
        }}>{eyebrow}</div>
      )}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
        gap: 16, marginTop: eyebrow ? 4 : 0,
      }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 600, color: 'var(--vg-primary)' }}>
            {title}
          </h1>
          {description && (
            <p style={{ margin: '4px 0 0', fontSize: 12.5, color: 'var(--vg-text-muted)' }}>
              {description}
            </p>
          )}
        </div>
        {actions && <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>{actions}</div>}
      </div>
    </div>
  )
}

/* ============================================================
   EmptyState
   ============================================================ */

type EmptyStateProps = {
  icon?: IconName
  title: string
  description?: string
  action?: React.ReactNode
}

export function EmptyState({ icon = 'folder', title, description, action }: EmptyStateProps) {
  return (
    <div style={{
      background: 'var(--vg-surface-card)', borderRadius: 16,
      padding: '52px 24px', textAlign: 'center',
    }}>
      <div style={{
        margin: '0 auto 12px', width: 48, height: 48, borderRadius: 14,
        background: 'linear-gradient(135deg, var(--vg-surface) 0%, #fff 100%)',
        color: 'var(--vg-primary)', border: '1px solid var(--vg-border)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon name={icon} size={22} strokeWidth={1.6} />
      </div>
      <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: 'var(--vg-primary)' }}>
        {title}
      </p>
      {description && (
        <p style={{ margin: '4px 0 12px', fontSize: 12, color: 'var(--vg-text-muted)' }}>
          {description}
        </p>
      )}
      {action}
    </div>
  )
}

/* ============================================================
   Divider
   ============================================================ */

type DividerProps = { gradient?: boolean; vertical?: boolean; length?: string | number }

export function Divider({ gradient, vertical, length = '100%' }: DividerProps) {
  if (vertical) {
    return (
      <span style={{
        width: 1, height: length,
        background: gradient ? 'var(--vg-gradient-line)' : 'var(--vg-border)',
      }} />
    )
  }
  return (
    <span style={{
      width: length, height: gradient ? 2 : 1,
      background: gradient ? 'var(--vg-gradient-line)' : 'var(--vg-border)',
      display: 'block', borderRadius: gradient ? 2 : 0,
    }} />
  )
}

/* ============================================================
   Field wrapper
   ============================================================ */

type FieldProps = { label: string; hint?: string; error?: string; children: React.ReactNode }

export function Field({ label, hint, error, children }: FieldProps) {
  return (
    <label style={{ display: 'block' }}>
      <div style={{
        fontSize: 10, fontWeight: 700, color: 'var(--vg-text-subtle)',
        textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 5,
      }}>{label}</div>
      {children}
      {hint && !error && (
        <div style={{ marginTop: 4, fontSize: 10.5, color: 'var(--vg-text-subtle)' }}>{hint}</div>
      )}
      {error && (
        <div style={{ marginTop: 4, fontSize: 10.5, color: '#dc2626', fontWeight: 600 }}>{error}</div>
      )}
    </label>
  )
}

/* ============================================================
   Input / Textarea / Select
   ============================================================ */

type InputProps = React.InputHTMLAttributes<HTMLInputElement>

export function Input(props: InputProps) {
  return (
    <input {...props}
           style={{ ...inputStyle, ...props.style }}
           onFocus={(e) => { focusStyle(e); props.onFocus?.(e) }}
           onBlur={(e) => { blurStyle(e); props.onBlur?.(e) }} />
  )
}

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>

export function Textarea(props: TextareaProps) {
  return (
    <textarea {...props}
              style={{ ...inputStyle, resize: 'vertical', minHeight: 72, ...props.style }}
              onFocus={(e) => { focusStyle(e); props.onFocus?.(e) }}
              onBlur={(e) => { blurStyle(e); props.onBlur?.(e) }} />
  )
}

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement>

export function Select(props: SelectProps) {
  return (
    <select {...props}
            style={{
              ...inputStyle, cursor: 'pointer',
              paddingRight: 28, appearance: 'none',
              backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'/></svg>")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 10px center',
              ...props.style,
            }}
            onFocus={(e) => { focusStyle(e); props.onFocus?.(e) }}
            onBlur={(e) => { blurStyle(e); props.onBlur?.(e) }} />
  )
}

/* ============================================================
   Search input
   ============================================================ */

type SearchProps = {
  value: string
  onChange: (v: string) => void
  placeholder?: string
  width?: string | number
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void
}

export function Search({ value, onChange, placeholder = 'Buscar…', width = 260, onKeyDown }: SearchProps) {
  return (
    <div style={{ position: 'relative', width }}>
      <input value={value} onChange={(e) => onChange(e.target.value)}
             onKeyDown={onKeyDown}
             placeholder={placeholder}
             style={{
               ...inputStyle, padding: '9px 12px 9px 34px',
               borderRadius: 10, background: 'var(--vg-surface-card)',
               boxShadow: '0 1px 2px rgba(29, 26, 68, 0.04)',
             }}
             onFocus={focusStyle} onBlur={blurStyle} />
      <div style={{
        position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)',
        color: 'var(--vg-text-subtle)', pointerEvents: 'none',
      }}>
        <Icon name="search" size={13} />
      </div>
    </div>
  )
}

/* ============================================================
   Avatar
   ============================================================ */

type AvatarProps = {
  name?: string
  initials?: string
  photoUrl?: string
  color?: string
  size?: number
  ring?: boolean
}

export function Avatar({ name, initials, photoUrl, color = '#3b3486', size = 36, ring }: AvatarProps) {
  const displayInitials = initials
    ?? (name ? name.split(/\s+/).slice(0, 2).map((s) => s[0]?.toUpperCase()).join('') : '?')

  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: color, color: '#fff',
      overflow: 'hidden', position: 'relative', flexShrink: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: ring
        ? `0 0 0 2px #fff, 0 0 0 3px ${color}44`
        : undefined,
    }}>
      {photoUrl && (
        <img src={photoUrl} alt={name ?? ''}
             style={{ width: '100%', height: '100%', objectFit: 'cover' }}
             onError={(e) => { (e.target as HTMLImageElement).style.opacity = '0' }} />
      )}
      <span style={{
        position: 'absolute',
        fontSize: size * 0.36, fontWeight: 700, letterSpacing: 0.3,
        pointerEvents: 'none',
      }}>{displayInitials}</span>
    </div>
  )
}
