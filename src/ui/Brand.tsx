/**
 * <VantageLogo />  — logo completo (icono + texto).
 * <VantageMark />  — solo el icono (favicon, splash, botones).
 * <PoweredByIktan /> — sello de "Desarrollado por IKTAN" con marca protagonica.
 * <VantageSplash /> — pantalla de carga completa con logo animado.
 *
 * Fix contraste: en fondo oscuro (onDark), los petalos indigo #3B3486
 * se sustituyen por #EEF0FA (lavanda claro de la paleta). Los petalos
 * sky #38BDF8 se mantienen. Asi el logo respira sobre el sidebar
 * indigo sin salirse de la paleta oficial.
 */

type MarkProps = {
  size?: number
  animated?: boolean
  onDark?: boolean
}

export function VantageMark({ size = 32, animated, onDark }: MarkProps) {
  // Sobre fondo claro: indigo + sky (paleta oficial)
  // Sobre fondo oscuro: lavanda claro + sky (mismo lenguaje, mejor contraste)
  const petalA = onDark ? '#EEF0FA' : '#3B3486'
  const petalB = onDark ? '#38BDF8' : '#38BDF8'
  const centerFill = onDark ? '#3B3486' : '#FFFFFF'

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" style={{ flexShrink: 0 }}>
      <g style={animated ? { transformOrigin: '60px 60px', animation: 'vg-mark-spin 12s linear infinite' } : undefined}>
        <path d="M60,60 L58,16 C70,26 74,42 66,58 Z" fill={petalA} transform="rotate(0 60 60)"/>
        <path d="M60,60 L58,16 C70,26 74,42 66,58 Z" fill={petalB} transform="rotate(60 60 60)"/>
        <path d="M60,60 L58,16 C70,26 74,42 66,58 Z" fill={petalA} transform="rotate(120 60 60)"/>
        <path d="M60,60 L58,16 C70,26 74,42 66,58 Z" fill={petalB} transform="rotate(180 60 60)"/>
        <path d="M60,60 L58,16 C70,26 74,42 66,58 Z" fill={petalA} transform="rotate(240 60 60)"/>
        <path d="M60,60 L58,16 C70,26 74,42 66,58 Z" fill={petalB} transform="rotate(300 60 60)"/>
      </g>
      <circle cx="60" cy="60" r="11" fill={centerFill}/>
      {animated && (
        <style>{`@keyframes vg-mark-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      )}
    </svg>
  )
}

type LogoProps = {
  variant?: 'full' | 'mark'
  size?: number
  onDark?: boolean
  animated?: boolean
}

export function VantageLogo({ variant = 'full', size = 32, onDark, animated }: LogoProps) {
  if (variant === 'mark') return <VantageMark size={size} onDark={onDark} animated={animated} />
  const textColor = onDark ? '#eef0fa' : '#12161C'
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: size * 0.32, lineHeight: 1 }}>
      <VantageMark size={size} onDark={onDark} animated={animated} />
      <span style={{
        fontFamily: 'Inter, -apple-system, "Segoe UI", sans-serif',
        fontWeight: 800, fontSize: size * 0.78, color: textColor,
        letterSpacing: size * 0.015,
      }}>VANTAGE</span>
    </span>
  )
}

/* ============================================================
   PoweredByIktan — sello con MARCA IKTAN protagonica
   ============================================================
   Ahora el logo IKTAN es el foco. El texto "Desarrollado por" queda
   como intro pequena arriba. 3 layouts:
     - inline: pill horizontal (compact)
     - stacked: layout vertical con logo grande (default)
     - hero: banda amplia con separador (para footer de login/splash)
*/

type PoweredByIktanProps = {
  layout?: 'inline' | 'stacked' | 'hero'
  onDark?: boolean
  logoUrl?: string
  /** Altura del logo IKTAN en pixeles. Default varia según layout. */
  logoHeight?: number
}

export function PoweredByIktan({
  layout = 'stacked', onDark,
  logoUrl = '/brand/iktan-logo.png',
  logoHeight,
}: PoweredByIktanProps) {
  const labelColor = onDark ? 'rgba(238, 240, 250, 0.55)' : 'var(--vg-text-subtle)'
  const dividerColor = onDark ? 'rgba(238, 240, 250, 0.14)' : 'rgba(29, 26, 68, 0.08)'

  // Logo mas grande, label mas chico — jerarquia invertida
  const defaultHeight = { inline: 22, stacked: 36, hero: 44 }[layout]
  const finalHeight = logoHeight ?? defaultHeight

  const logoImg = (
    <img src={logoUrl} alt="IKTAN"
         style={{
           height: finalHeight,
           width: 'auto', display: 'block',
           filter: onDark ? 'brightness(0) invert(1)' : undefined,
           opacity: onDark ? 0.98 : 1,
         }} />
  )

  if (layout === 'inline') {
    return (
      <span style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
      }}>
        <span style={{
          fontSize: 8, fontWeight: 600, color: labelColor,
          textTransform: 'uppercase', letterSpacing: 0.6,
        }}>Desarrollado por</span>
        <span style={{ width: 1, height: 14, background: dividerColor }} />
        {logoImg}
      </span>
    )
  }

  if (layout === 'hero') {
    return (
      <div style={{
        display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 8,
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          fontSize: 8, fontWeight: 700, color: labelColor,
          textTransform: 'uppercase', letterSpacing: 1.4,
        }}>
          <span style={{ width: 22, height: 1, background: dividerColor }} />
          Desarrollado por
          <span style={{ width: 22, height: 1, background: dividerColor }} />
        </div>
        {logoImg}
      </div>
    )
  }

  // stacked (default) — label pequenio arriba, logo grande abajo
  return (
    <div style={{
      display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 5,
    }}>
      <span style={{
        fontSize: 8, fontWeight: 700, color: labelColor,
        textTransform: 'uppercase', letterSpacing: 1.2,
      }}>Desarrollado por</span>
      {logoImg}
    </div>
  )
}

/* ============================================================
   VantageSplash — pantalla de carga completa
   ============================================================ */

export function VantageSplash({ message = 'Cargando' }: { message?: string }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 500,
      background: 'linear-gradient(135deg, #3b3486 0%, #29245c 55%, #38bdf8 130%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexDirection: 'column', gap: 20,
      animation: 'vg-fade-in 0.4s ease-out',
    }}>
      <div style={{ position: 'relative' }}>
        <div style={{
          position: 'absolute', inset: -20, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.18) 0%, transparent 65%)',
          animation: 'vg-mark-halo 2.4s ease-in-out infinite',
        }} />
        <VantageMark size={92} animated onDark />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
        <span style={{
          color: '#fff', fontSize: 22, fontWeight: 800, letterSpacing: 2,
        }}>VANTAGE</span>
        <span className="vg-pulse" style={{
          color: 'rgba(255,255,255,0.72)', fontSize: 12,
          textTransform: 'uppercase', letterSpacing: 1.2,
        }}>{message}</span>
      </div>
      <div style={{ position: 'absolute', bottom: 40 }}>
        <PoweredByIktan onDark layout="hero" logoHeight={30} />
      </div>
      <style>{`
        @keyframes vg-mark-halo {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50%      { transform: scale(1.35); opacity: 0.2; }
        }
      `}</style>
    </div>
  )
}
