/**
 * SectorImagery.tsx — biblioteca de ilustraciones tematicas del sector
 * hidrocarburos/gas natural para la plataforma Vantage.
 *
 * Reemplaza las imagenes random (picsum.photos, unsplash) por SVGs
 * inline en la paleta Vantage (indigo #3B3486 / sky #38BDF8 / lavender
 * #EEF0FA). Ventajas:
 *
 *   - 100% offline: no depende de CDNs externos
 *   - Siempre en paleta corporativa
 *   - Escalable sin perder nitidez
 *   - Deterministico por seed (misma clave = misma imagen)
 *   - Coherente con el tema del sector (tanques, dispensadores, tuberia,
 *     flare, extintores, moleculas CH4, sellos ASEA, etc.)
 *
 * Componentes exportados:
 *
 *   <SectorCover kind="ldar" height={200} />
 *   <SectorEvidence kind="fuga" />
 *   <SectorAvatar name="Carlos Ramirez" seed="c-ramirez" size={44} />
 *   <GiroIllustration giro="eds" />
 *
 * Todos aceptan `className` y `style` para composicion.
 */
import type { CSSProperties } from 'react'

/* ============================================================
   Tokens de paleta — deben coincidir con theme.css
   ============================================================ */
const INDIGO   = '#3B3486'
const INDIGO_D = '#2A2568'
const INDIGO_L = '#5A4FBF'
const SKY      = '#38BDF8'
const SKY_D    = '#0EA5E9'
const LAVENDER = '#EEF0FA'
const LAVENDER_D = '#DDE1F3'
const AMBER    = '#F59E0B'
const EMERALD  = '#10B981'
const ROSE     = '#F43F5E'

/* ============================================================
   Hash deterministico — para variantes reproducibles por seed
   ============================================================ */
function hashSeed(seed: string): number {
  let h = 0
  for (let i = 0; i < seed.length; i++) h = ((h << 5) - h + seed.charCodeAt(i)) | 0
  return Math.abs(h)
}

/* ============================================================
   SectorCover — banner tematico para encuestas / programas
   ============================================================ */
export type CoverKind =
  | 'ldar'       // detección de fugas
  | 'ppciem'     // protección contra incendios
  | 'sasisopa'   // seguridad, salud, medio ambiente
  | 'curr'       // certificado único de riesgos y responsabilidades
  | 'arsh'       // análisis de riesgos y estudios
  | 'era'        // estudio de riesgo ambiental
  | 'coa'        // cédula operación anual
  | 'simulacro'  // simulacros de emergencia
  | 'seguridad'  // seguridad general
  | 'ambiental'  // sustentabilidad
  | 'capacitacion' // formación
  | 'auditoria'  // auditoria interna
  | 'estacion'   // estación generica
  | 'tanques'    // almacenamiento
  | 'ductos'     // transporte

export interface SectorCoverProps {
  kind: CoverKind
  height?: number | string
  width?: number | string
  seed?: string
  className?: string
  style?: CSSProperties
}

export function SectorCover({ kind, height = 200, width = '100%', seed, className, style }: SectorCoverProps) {
  const h = seed ? hashSeed(seed) : 0
  const variant = h % 3
  return (
    <div className={className} style={{ width, height, borderRadius: 12, overflow: 'hidden', background: LAVENDER, position: 'relative', ...style }}>
      <svg viewBox="0 0 720 260" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }}>
        <CoverBackground kind={kind} variant={variant} />
        <CoverScene kind={kind} variant={variant} />
      </svg>
    </div>
  )
}

/* ---------- fondo con degradado + red isometrica sutil ---------- */
function CoverBackground({ kind, variant }: { kind: CoverKind; variant: number }) {
  const palette = coverPalette(kind, variant)
  const gradId = `bg-${kind}-${variant}`
  return (
    <>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette.from} />
          <stop offset="100%" stopColor={palette.to} />
        </linearGradient>
        <pattern id={`grid-${kind}`} x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0 L0 0 L0 24" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="720" height="260" fill={`url(#${gradId})`} />
      <rect width="720" height="260" fill={`url(#grid-${kind})`} />
      {/* halo radial */}
      <circle cx="580" cy="70" r="180" fill="rgba(238,240,250,0.12)" />
      <circle cx="120" cy="220" r="140" fill="rgba(56,189,248,0.08)" />
    </>
  )
}

function coverPalette(kind: CoverKind, variant: number): { from: string; to: string } {
  // Todos derivan de la paleta corporativa — solo cambia ratio/acento
  const options: Record<CoverKind, { from: string; to: string }[]> = {
    ldar:        [{ from: INDIGO_D, to: SKY_D },        { from: '#1E293B', to: INDIGO },     { from: INDIGO, to: '#0F172A' }],
    ppciem:      [{ from: '#7C2D12', to: AMBER },       { from: '#B45309', to: '#DC2626' },   { from: INDIGO_D, to: '#B45309' }],
    sasisopa:    [{ from: INDIGO,   to: EMERALD },      { from: INDIGO_D, to: '#047857' },    { from: '#065F46', to: INDIGO_L }],
    curr:        [{ from: INDIGO_D, to: INDIGO_L },     { from: INDIGO, to: SKY_D },          { from: '#312E81', to: SKY } ],
    arsh:        [{ from: INDIGO,   to: '#7C3AED' },    { from: '#4C1D95', to: INDIGO_L },    { from: INDIGO_D, to: '#6D28D9' }],
    era:         [{ from: '#065F46', to: EMERALD },     { from: '#064E3B', to: INDIGO_L },    { from: INDIGO, to: '#059669' }],
    coa:         [{ from: INDIGO_D, to: '#1D4ED8' },    { from: INDIGO, to: '#2563EB' },      { from: '#1E3A8A', to: SKY_D }],
    simulacro:   [{ from: '#991B1B', to: '#F97316' },   { from: '#7F1D1D', to: AMBER },       { from: INDIGO_D, to: ROSE }],
    seguridad:   [{ from: INDIGO_D, to: INDIGO },       { from: '#1E293B', to: INDIGO_L },    { from: INDIGO, to: '#4338CA' }],
    ambiental:   [{ from: '#064E3B', to: EMERALD },     { from: '#065F46', to: '#22C55E' },   { from: INDIGO, to: EMERALD }],
    capacitacion:[{ from: INDIGO,   to: SKY_D },        { from: INDIGO_L, to: SKY },          { from: INDIGO_D, to: SKY_D }],
    auditoria:   [{ from: '#312E81', to: INDIGO_L },    { from: INDIGO_D, to: '#7C3AED' },    { from: INDIGO, to: SKY_D }],
    estacion:    [{ from: INDIGO_D, to: SKY_D },        { from: INDIGO, to: SKY },            { from: '#1E293B', to: INDIGO_L }],
    tanques:     [{ from: '#0F172A', to: INDIGO },      { from: INDIGO_D, to: '#334155' },    { from: '#1E293B', to: INDIGO_L }],
    ductos:      [{ from: INDIGO_D, to: SKY_D },        { from: '#0C4A6E', to: SKY },         { from: INDIGO, to: '#0284C7' }],
  }
  return options[kind][variant] ?? options[kind][0]
}

/* ---------- escena principal por tipo ---------- */
function CoverScene({ kind, variant }: { kind: CoverKind; variant: number }) {
  switch (kind) {
    case 'ldar':        return <SceneLDAR />
    case 'ppciem':      return <ScenePPCIEM />
    case 'sasisopa':    return <SceneSASISOPA />
    case 'curr':        return <SceneCURR />
    case 'arsh':        return <SceneARSH />
    case 'era':         return <SceneERA />
    case 'coa':         return <SceneCOA />
    case 'simulacro':   return <SceneSimulacro />
    case 'seguridad':   return <SceneSeguridad />
    case 'ambiental':   return <SceneAmbiental />
    case 'capacitacion':return <SceneCapacitacion />
    case 'auditoria':   return <SceneAuditoria />
    case 'estacion':    return <SceneEstacion variant={variant} />
    case 'tanques':     return <SceneTanques />
    case 'ductos':      return <SceneDuctos />
  }
}

/* ============================================================
   Escenas — todas en viewBox 720x260
   ============================================================ */

// LDAR — detección de fugas: detector escaneando tuberia con nube CH4
function SceneLDAR() {
  return (
    <g>
      {/* horizonte */}
      <path d="M0 200 L720 200" stroke="rgba(238,240,250,0.15)" strokeWidth="1" />
      {/* tuberia principal */}
      <rect x="80" y="170" width="560" height="18" rx="3" fill="#94A3B8" opacity="0.9" />
      <rect x="80" y="170" width="560" height="6" fill="rgba(255,255,255,0.2)" />
      {/* bridas */}
      {[140, 280, 420, 560].map((x, i) => (
        <rect key={i} x={x} y="164" width="10" height="30" rx="2" fill="#64748B" />
      ))}
      {/* nubes CH4 escapando */}
      <g opacity="0.55">
        <circle cx="290" cy="150" r="18" fill={SKY} />
        <circle cx="308" cy="140" r="14" fill={SKY} />
        <circle cx="278" cy="138" r="12" fill={SKY} />
        <text x="284" y="154" fontSize="13" fontFamily="ui-sans-serif" fontWeight="700" fill="white">CH₄</text>
      </g>
      {/* detector portatil escaneando */}
      <g transform="translate(160,90)">
        <rect x="0" y="0" width="60" height="80" rx="6" fill="#0F172A" />
        <rect x="6" y="8" width="48" height="30" rx="2" fill={EMERALD} opacity="0.85" />
        <circle cx="30" cy="22" r="4" fill={LAVENDER} />
        <rect x="18" y="46" width="24" height="4" rx="1" fill={LAVENDER_D} />
        <rect x="14" y="56" width="32" height="4" rx="1" fill={LAVENDER_D} />
        {/* haz de detección */}
        <path d="M60 40 L200 100 L200 60 Z" fill={EMERALD} opacity="0.15" />
      </g>
      {/* etiqueta */}
      <text x="40" y="240" fontSize="14" fontFamily="ui-sans-serif" fontWeight="600" fill="rgba(238,240,250,0.7)" letterSpacing="2">LDAR · CH₄ DETECTION</text>
    </g>
  )
}

// PPCIEM — extintor + llama contenida
function ScenePPCIEM() {
  return (
    <g>
      {/* llama estilizada */}
      <g transform="translate(500,60)">
        <path d="M60 140 Q30 100 45 60 Q55 80 60 70 Q70 40 90 20 Q80 60 100 60 Q120 60 115 100 Q120 140 90 160 Q70 165 60 140 Z" fill={AMBER} />
        <path d="M70 130 Q55 100 65 75 Q75 85 78 78 Q88 65 95 55 Q90 80 100 80 Q112 82 108 105 Q112 135 88 148 Q75 148 70 130 Z" fill="#FBBF24" opacity="0.85" />
      </g>
      {/* extintor */}
      <g transform="translate(160,60)">
        <rect x="30" y="30" width="70" height="130" rx="8" fill="#991B1B" />
        <rect x="30" y="30" width="70" height="18" fill="#7F1D1D" />
        <rect x="55" y="10" width="20" height="24" rx="2" fill="#374151" />
        <rect x="50" y="4" width="30" height="10" rx="2" fill="#4B5563" />
        <path d="M55 20 Q30 30 25 60" stroke="#4B5563" strokeWidth="6" fill="none" strokeLinecap="round" />
        {/* etiqueta blanca */}
        <rect x="42" y="60" width="46" height="60" rx="2" fill="white" opacity="0.9" />
        <text x="52" y="80" fontSize="10" fontWeight="700" fill="#991B1B">ABC</text>
        <text x="46" y="94" fontSize="6" fill="#374151">NOM-002</text>
        <text x="46" y="105" fontSize="6" fill="#374151">STPS</text>
      </g>
      {/* sprinkler line arriba */}
      <path d="M0 40 L720 40" stroke="rgba(238,240,250,0.25)" strokeWidth="2" strokeDasharray="4 6" />
      {[100, 260, 380, 500, 640].map((x, i) => (
        <g key={i} transform={`translate(${x},40)`}>
          <circle cx="0" cy="0" r="4" fill={LAVENDER} />
          <path d="M-6 4 L0 12 L6 4 Z" fill={LAVENDER} />
        </g>
      ))}
      <text x="40" y="240" fontSize="14" fontFamily="ui-sans-serif" fontWeight="600" fill="rgba(238,240,250,0.7)" letterSpacing="2">PPCIEM · PROTECCION CONTRA INCENDIOS</text>
    </g>
  )
}

// SASISOPA — 3 pilares SST + ambiente
function SceneSASISOPA() {
  return (
    <g>
      <g transform="translate(120,60)">
        {/* casco - seguridad */}
        <circle cx="60" cy="90" r="42" fill={AMBER} />
        <rect x="18" y="88" width="84" height="10" fill={AMBER} />
        <path d="M60 48 L60 88" stroke="#B45309" strokeWidth="3" />
        <text x="44" y="95" fontSize="12" fontWeight="800" fill="#7C2D12">STPS</text>
      </g>
      <g transform="translate(300,60)">
        {/* cruz - salud */}
        <rect x="20" y="20" width="100" height="100" rx="12" fill="white" />
        <rect x="60" y="35" width="20" height="70" rx="2" fill={ROSE} />
        <rect x="35" y="60" width="70" height="20" rx="2" fill={ROSE} />
      </g>
      <g transform="translate(480,60)">
        {/* hoja - ambiente */}
        <path d="M70 20 Q120 30 120 90 Q120 130 70 130 Q30 130 30 90 Q30 40 70 20 Z" fill={EMERALD} />
        <path d="M70 20 L70 130" stroke="#047857" strokeWidth="2" />
        <path d="M70 40 L50 55 M70 55 L48 72 M70 72 L50 90 M70 90 L52 108" stroke="#047857" strokeWidth="1.5" />
      </g>
      {/* base union */}
      <path d="M120 190 Q360 210 600 190" stroke="rgba(238,240,250,0.4)" strokeWidth="2" fill="none" strokeDasharray="6 4" />
      <text x="40" y="240" fontSize="14" fontFamily="ui-sans-serif" fontWeight="600" fill="rgba(238,240,250,0.7)" letterSpacing="2">SASISOPA · SST + AMBIENTE</text>
    </g>
  )
}

// CURR — sello con folio ASEA
function SceneCURR() {
  return (
    <g>
      {/* sello circular */}
      <g transform="translate(360,130)">
        <circle cx="0" cy="0" r="90" fill="none" stroke={LAVENDER} strokeWidth="3" strokeDasharray="4 3" />
        <circle cx="0" cy="0" r="72" fill="none" stroke={LAVENDER} strokeWidth="2" />
        <text x="0" y="-30" textAnchor="middle" fontSize="10" fontWeight="700" fill={LAVENDER} letterSpacing="1">AGENCIA DE SEGURIDAD</text>
        <text x="0" y="-16" textAnchor="middle" fontSize="10" fontWeight="700" fill={LAVENDER} letterSpacing="1">ENERGIA Y AMBIENTE</text>
        <path d="M-40 -4 L40 -4" stroke={LAVENDER} strokeWidth="1" />
        <text x="0" y="12" textAnchor="middle" fontSize="20" fontWeight="800" fill="white">CURR</text>
        <text x="0" y="30" textAnchor="middle" fontSize="10" fill={LAVENDER}>CERTIFICADO UNICO</text>
        <text x="0" y="44" textAnchor="middle" fontSize="9" fill={LAVENDER} opacity="0.8">Folio · ASEA-2025-XXXX</text>
      </g>
      {/* firmas laterales */}
      <path d="M120 200 Q140 180 160 195 T200 200 Q220 180 240 195" stroke={LAVENDER} strokeWidth="1.5" fill="none" opacity="0.5" />
      <path d="M480 200 Q500 180 520 195 T560 200 Q580 180 600 195" stroke={LAVENDER} strokeWidth="1.5" fill="none" opacity="0.5" />
      <text x="40" y="240" fontSize="14" fontWeight="600" fill="rgba(238,240,250,0.7)" letterSpacing="2">CURR · CERTIFICADO ASEA</text>
    </g>
  )
}

// ARSH — matriz de riesgos 5x5
function SceneARSH() {
  return (
    <g>
      <g transform="translate(260,50)">
        {/* grid 5x5 con celdas coloreadas por severidad */}
        {[...Array(5)].map((_, r) =>
          [...Array(5)].map((__, c) => {
            const score = (r + 1) * (c + 1)
            const fill = score >= 15 ? ROSE : score >= 9 ? AMBER : score >= 4 ? '#FACC15' : EMERALD
            return <rect key={`${r}-${c}`} x={c * 40} y={(4 - r) * 30} width="38" height="28" rx="3" fill={fill} opacity="0.85" />
          })
        )}
        {/* labels ejes */}
        <text x="-20" y="60" fontSize="10" fill={LAVENDER} transform="rotate(-90,-20,60)">Probabilidad</text>
        <text x="70" y="170" fontSize="10" fill={LAVENDER}>Severidad</text>
      </g>
      <text x="40" y="240" fontSize="14" fontWeight="600" fill="rgba(238,240,250,0.7)" letterSpacing="2">ARSH · MATRIZ DE RIESGOS</text>
    </g>
  )
}

// ERA — estudio de riesgo ambiental: cuerpo de agua + fuente
function SceneERA() {
  return (
    <g>
      {/* terreno */}
      <path d="M0 190 Q180 170 360 180 T720 175 L720 260 L0 260 Z" fill="rgba(6,95,70,0.5)" />
      <path d="M0 210 Q200 200 400 210 T720 205 L720 260 L0 260 Z" fill="rgba(4,120,87,0.6)" />
      {/* tanque + fuente puntual */}
      <g transform="translate(120,80)">
        <ellipse cx="50" cy="30" rx="45" ry="10" fill="#94A3B8" />
        <rect x="5" y="30" width="90" height="70" fill="#CBD5E1" />
        <ellipse cx="50" cy="100" rx="45" ry="10" fill="#94A3B8" />
        <rect x="5" y="30" width="90" height="4" fill="#64748B" />
        <path d="M50 100 Q60 130 55 160" stroke="#64748B" strokeWidth="6" fill="none" strokeLinecap="round" />
        {/* mancha en el suelo */}
        <ellipse cx="60" cy="165" rx="34" ry="6" fill="#78350F" opacity="0.7" />
      </g>
      {/* zona de riesgo circular */}
      <g transform="translate(400,140)">
        <circle cx="0" cy="0" r="70" fill="none" stroke={AMBER} strokeWidth="2" strokeDasharray="6 4" />
        <circle cx="0" cy="0" r="45" fill="none" stroke={ROSE} strokeWidth="2" strokeDasharray="6 4" />
        <text x="-24" y="-80" fontSize="10" fill={LAVENDER} fontWeight="600">RADIO DE AFECTACION</text>
      </g>
      <text x="40" y="240" fontSize="14" fontWeight="600" fill="rgba(238,240,250,0.7)" letterSpacing="2">ERA · RIESGO AMBIENTAL</text>
    </g>
  )
}

// COA — cédula operación anual
function SceneCOA() {
  return (
    <g>
      <g transform="translate(230,40)">
        <rect x="0" y="0" width="260" height="180" rx="6" fill="white" />
        <rect x="0" y="0" width="260" height="26" rx="6" fill={INDIGO} />
        <text x="12" y="18" fontSize="12" fontWeight="700" fill="white">CEDULA DE OPERACION ANUAL</text>
        {/* filas */}
        {[42, 62, 82, 102, 122, 142].map((y, i) => (
          <g key={i}>
            <rect x="12" y={y} width="90" height="8" rx="1" fill={LAVENDER_D} />
            <rect x="112" y={y} width="140" height="8" rx="1" fill={LAVENDER} />
          </g>
        ))}
        <rect x="12" y="160" width="80" height="12" rx="2" fill={EMERALD} />
        <text x="26" y="169" fontSize="8" fontWeight="700" fill="white">SEMARNAT</text>
      </g>
      <text x="40" y="240" fontSize="14" fontWeight="600" fill="rgba(238,240,250,0.7)" letterSpacing="2">COA · SEMARNAT</text>
    </g>
  )
}

// Simulacro — pipa + emergencia
function SceneSimulacro() {
  return (
    <g>
      {/* piso */}
      <rect x="0" y="200" width="720" height="60" fill="rgba(0,0,0,0.15)" />
      <path d="M0 200 L720 200" stroke="rgba(238,240,250,0.3)" strokeWidth="1" />
      {/* pipa */}
      <g transform="translate(120,120)">
        <rect x="50" y="20" width="220" height="60" rx="12" fill="#EF4444" />
        <rect x="50" y="20" width="220" height="12" fill="#DC2626" />
        <rect x="270" y="15" width="60" height="70" rx="6" fill="#7F1D1D" />
        <rect x="284" y="30" width="30" height="20" rx="2" fill="#F87171" />
        <circle cx="90" cy="90" r="16" fill="#111827" />
        <circle cx="90" cy="90" r="8" fill="#4B5563" />
        <circle cx="230" cy="90" r="16" fill="#111827" />
        <circle cx="230" cy="90" r="8" fill="#4B5563" />
        <circle cx="310" cy="90" r="16" fill="#111827" />
        <circle cx="310" cy="90" r="8" fill="#4B5563" />
        <text x="140" y="60" fontSize="14" fontWeight="800" fill="white" letterSpacing="1">EMERGENCIA</text>
      </g>
      {/* conos */}
      {[500, 540, 580].map((x, i) => (
        <g key={i} transform={`translate(${x},170)`}>
          <path d="M0 30 L14 0 L28 30 Z" fill={AMBER} />
          <rect x="4" y="16" width="20" height="4" fill="white" />
          <rect x="-2" y="30" width="32" height="6" fill="#7C2D12" />
        </g>
      ))}
      <text x="40" y="240" fontSize="14" fontWeight="600" fill="rgba(238,240,250,0.7)" letterSpacing="2">SIMULACRO · PLAN DE EMERGENCIAS</text>
    </g>
  )
}

// Seguridad — casco + escudo
function SceneSeguridad() {
  return (
    <g>
      <g transform="translate(260,50)">
        <path d="M100 20 L180 50 L180 110 Q180 160 100 190 Q20 160 20 110 L20 50 Z" fill={SKY} opacity="0.9" />
        <path d="M100 40 L160 60 L160 110 Q160 145 100 170 Q40 145 40 110 L40 60 Z" fill={INDIGO} />
        <path d="M70 105 L92 130 L140 80" stroke="white" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <text x="40" y="240" fontSize="14" fontWeight="600" fill="rgba(238,240,250,0.7)" letterSpacing="2">SEGURIDAD OPERATIVA</text>
    </g>
  )
}

// Ambiental — hoja + CO2
function SceneAmbiental() {
  return (
    <g>
      {/* gran hoja */}
      <g transform="translate(140,50)">
        <path d="M100 20 Q200 40 200 130 Q200 190 100 190 Q30 190 30 130 Q30 40 100 20 Z" fill={EMERALD} />
        <path d="M100 20 L100 190" stroke="#047857" strokeWidth="2" />
        {[[80, 60],[74, 84],[68, 108],[62, 132],[58, 156]].map(([y1, y2], i) => (
          <path key={i} d={`M100 ${y1} L${60 - i * 2} ${y2}`} stroke="#047857" strokeWidth="1.5" />
        ))}
      </g>
      {/* CO2 tachado */}
      <g transform="translate(440,90)">
        <circle cx="60" cy="60" r="55" fill="rgba(0,0,0,0.25)" stroke="white" strokeWidth="2" />
        <text x="30" y="66" fontSize="22" fontWeight="800" fill="white">CO₂</text>
        <path d="M18 18 L102 102" stroke={ROSE} strokeWidth="6" />
      </g>
      <text x="40" y="240" fontSize="14" fontWeight="600" fill="rgba(238,240,250,0.7)" letterSpacing="2">SUSTENTABILIDAD</text>
    </g>
  )
}

// Capacitación — libro abierto + gorra
function SceneCapacitacion() {
  return (
    <g>
      <g transform="translate(220,70)">
        {/* libro abierto */}
        <path d="M0 80 L140 60 L140 140 L0 160 Z" fill="white" />
        <path d="M280 80 L140 60 L140 140 L280 160 Z" fill={LAVENDER} />
        <path d="M140 60 L140 160" stroke={INDIGO} strokeWidth="2" />
        {[75, 90, 105, 120].map((y, i) => (
          <g key={i}>
            <rect x="10" y={y} width="120" height="4" fill={LAVENDER_D} rx="1" />
            <rect x="150" y={y} width="120" height="4" fill="rgba(59,52,134,0.15)" rx="1" />
          </g>
        ))}
      </g>
      {/* gorra */}
      <g transform="translate(500,50)">
        <path d="M0 30 L60 10 L120 30 L60 50 Z" fill={INDIGO} />
        <path d="M60 50 L60 90" stroke={AMBER} strokeWidth="2" />
        <circle cx="60" cy="92" r="6" fill={AMBER} />
      </g>
      <text x="40" y="240" fontSize="14" fontWeight="600" fill="rgba(238,240,250,0.7)" letterSpacing="2">CAPACITACION Y COMPETENCIAS</text>
    </g>
  )
}

// Auditoria — lupa sobre documento
function SceneAuditoria() {
  return (
    <g>
      <g transform="translate(220,50)">
        <rect x="0" y="0" width="180" height="200" rx="4" fill="white" />
        <rect x="0" y="0" width="180" height="26" fill={INDIGO} />
        {[42, 62, 82, 102, 122, 142, 162].map((y, i) => (
          <rect key={i} x="12" y={y} width={120 + (i % 3) * 20} height="6" rx="1" fill={LAVENDER_D} />
        ))}
      </g>
      {/* lupa */}
      <g transform="translate(360,120)">
        <circle cx="0" cy="0" r="50" fill="none" stroke={SKY} strokeWidth="10" />
        <circle cx="0" cy="0" r="42" fill="rgba(56,189,248,0.15)" />
        <path d="M36 36 L80 80" stroke={SKY} strokeWidth="14" strokeLinecap="round" />
        <path d="M-20 -8 L18 -8 M-20 4 L20 4 M-20 16 L14 16" stroke={INDIGO} strokeWidth="2" />
      </g>
      <text x="40" y="240" fontSize="14" fontWeight="600" fill="rgba(238,240,250,0.7)" letterSpacing="2">AUDITORIA INTERNA</text>
    </g>
  )
}

// Estación generica: dispensadores + techo
function SceneEstacion({ variant }: { variant: number }) {
  const isNoct = variant === 0
  return (
    <g>
      {/* horizonte + techo canopy */}
      <rect x="60" y="60" width="600" height="20" rx="6" fill={isNoct ? '#0F172A' : INDIGO_D} />
      <rect x="60" y="80" width="600" height="6" fill="rgba(56,189,248,0.4)" />
      {/* columnas */}
      <rect x="80" y="80" width="14" height="140" fill={INDIGO} />
      <rect x="626" y="80" width="14" height="140" fill={INDIGO} />
      {/* dispensadores */}
      {[220, 360, 500].map((x, i) => (
        <g key={i} transform={`translate(${x - 30},130)`}>
          <rect x="0" y="0" width="60" height="90" rx="4" fill={LAVENDER} />
          <rect x="0" y="0" width="60" height="22" rx="4" fill={INDIGO} />
          <rect x="8" y="30" width="44" height="20" rx="2" fill={EMERALD} opacity="0.85" />
          <text x="14" y="44" fontSize="10" fontWeight="700" fill="white">$21.90</text>
          <rect x="10" y="58" width="40" height="4" rx="1" fill={LAVENDER_D} />
          <rect x="10" y="66" width="40" height="4" rx="1" fill={LAVENDER_D} />
          <path d="M52 74 Q66 74 66 90" stroke="#111827" strokeWidth="3" fill="none" />
        </g>
      ))}
      {/* logo lateral */}
      <g transform="translate(80,20)">
        <rect x="0" y="0" width="80" height="34" rx="4" fill={SKY} />
        <text x="12" y="22" fontSize="14" fontWeight="800" fill={INDIGO}>ESTACION</text>
      </g>
      <text x="40" y="240" fontSize="14" fontWeight="600" fill="rgba(238,240,250,0.7)" letterSpacing="2">ESTACION DE SERVICIO · GAS NATURAL</text>
    </g>
  )
}

// Tanques — batería de almacenamiento
function SceneTanques() {
  return (
    <g>
      {/* piso */}
      <rect x="0" y="210" width="720" height="50" fill="rgba(0,0,0,0.25)" />
      {/* 3 tanques */}
      {[120, 320, 520].map((x, i) => (
        <g key={i} transform={`translate(${x},60)`}>
          <ellipse cx="50" cy="30" rx="60" ry="14" fill="#94A3B8" />
          <rect x="-10" y="30" width="120" height="130" fill="#CBD5E1" />
          <rect x="-10" y="30" width="120" height="6" fill="#64748B" />
          <ellipse cx="50" cy="160" rx="60" ry="14" fill="#94A3B8" />
          {/* escalera lateral */}
          <path d="M110 40 L110 160" stroke="#475569" strokeWidth="2" />
          {[50, 70, 90, 110, 130, 150].map((y, j) => (
            <path key={j} d={`M104 ${y} L116 ${y}`} stroke="#475569" strokeWidth="1.5" />
          ))}
          {/* nivel */}
          <rect x="-10" y="90" width="120" height="70" fill={SKY} opacity="0.35" />
          <text x="16" y="115" fontSize="11" fontWeight="700" fill="white">TQ-{String(i + 1).padStart(2, '0')}</text>
        </g>
      ))}
      {/* ductos conectores */}
      <rect x="0" y="200" width="720" height="4" fill="#64748B" />
      <text x="40" y="240" fontSize="14" fontWeight="600" fill="rgba(238,240,250,0.7)" letterSpacing="2">BATERIA DE ALMACENAMIENTO</text>
    </g>
  )
}

// Ductos — red de tuberías con nodos
function SceneDuctos() {
  return (
    <g>
      {/* red isometrica */}
      <path d="M60 130 L220 130 L220 90 L400 90 L400 170 L560 170 L560 130 L680 130"
            stroke="#94A3B8" strokeWidth="12" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M60 130 L220 130 L220 90 L400 90 L400 170 L560 170 L560 130 L680 130"
            stroke="rgba(238,240,250,0.5)" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* nodos con presión */}
      {[
        [60, 130], [220, 90], [400, 170], [560, 130], [680, 130],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x},${y})`}>
          <circle cx="0" cy="0" r="14" fill={INDIGO} />
          <circle cx="0" cy="0" r="8" fill={SKY} />
          <text x="-14" y="-20" fontSize="9" fontWeight="700" fill="white">N-{i + 1}</text>
        </g>
      ))}
      {/* flujo */}
      <circle cx="140" cy="130" r="5" fill={AMBER}>
        <animate attributeName="cx" from="60" to="680" dur="4s" repeatCount="indefinite" />
      </circle>
      <text x="40" y="240" fontSize="14" fontWeight="600" fill="rgba(238,240,250,0.7)" letterSpacing="2">RED DE DUCTOS</text>
    </g>
  )
}

/* ============================================================
   SectorEvidence — foto de evidencia estilo polaroid
   Para hallazgos: fuga, extintor, tanque, etc.
   ============================================================ */
export type EvidenceKind =
  | 'fuga' | 'extintor' | 'derrame' | 'senalizacion' | 'tanque'
  | 'valvula' | 'medidor' | 'electrico' | 'documento' | 'permiso'
  | 'contencion' | 'ducto' | 'compresor' | 'dispensador' | 'ppe'

export interface SectorEvidenceProps {
  kind: EvidenceKind
  seed?: string
  width?: number | string
  height?: number | string
  style?: CSSProperties
  className?: string
}

export function SectorEvidence({ kind, seed, width = '100%', height = '100%', style, className }: SectorEvidenceProps) {
  const h = seed ? hashSeed(seed) : 0
  const bg = evidenceBackground(kind, h)
  return (
    <div className={className} style={{ width, height, position: 'relative', overflow: 'hidden', background: bg, ...style }}>
      <svg viewBox="0 0 320 220" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }}>
        <EvidenceScene kind={kind} />
        {/* tag adhesiva estilo evidencia */}
        <g transform="translate(10,190)">
          <rect x="0" y="0" width="140" height="20" fill="rgba(0,0,0,0.5)" />
          <text x="8" y="14" fontSize="10" fontFamily="ui-monospace" fill={LAVENDER}>EVIDENCIA · {kind.toUpperCase()}</text>
        </g>
      </svg>
    </div>
  )
}

function evidenceBackground(kind: EvidenceKind, h: number): string {
  const bases = [
    `linear-gradient(135deg, ${INDIGO_D}, ${INDIGO})`,
    `linear-gradient(135deg, #1E293B, ${INDIGO_D})`,
    `linear-gradient(160deg, ${INDIGO}, #1E293B)`,
    `linear-gradient(135deg, #0F172A, ${INDIGO_D})`,
  ]
  // pequeño matiz según categoria
  if (kind === 'fuga' || kind === 'derrame') return `linear-gradient(135deg, #7C2D12, ${INDIGO_D})`
  if (kind === 'extintor') return `linear-gradient(135deg, #991B1B, ${INDIGO_D})`
  if (kind === 'documento' || kind === 'permiso') return `linear-gradient(135deg, ${INDIGO_D}, ${INDIGO_L})`
  return bases[h % bases.length]
}

function EvidenceScene({ kind }: { kind: EvidenceKind }) {
  switch (kind) {
    case 'fuga': return (
      <g>
        <path d="M0 170 L320 170" stroke="rgba(255,255,255,0.15)" />
        <g transform="translate(90,60)">
          <ellipse cx="70" cy="16" rx="60" ry="8" fill="#94A3B8" />
          <rect x="10" y="16" width="120" height="80" fill="#CBD5E1" />
          <ellipse cx="70" cy="96" rx="60" ry="8" fill="#94A3B8" />
          <path d="M70 96 Q80 120 78 140" stroke="#64748B" strokeWidth="5" fill="none" />
          <path d="M78 140 Q76 150 82 158 Q78 148 74 156 Q72 148 78 140" fill={SKY} />
          <circle cx="76" cy="164" r="3" fill={SKY} />
          <circle cx="82" cy="162" r="2" fill={SKY} />
        </g>
      </g>
    )
    case 'extintor': return (
      <g>
        <g transform="translate(120,40)">
          <rect x="20" y="20" width="60" height="120" rx="6" fill="#991B1B" />
          <rect x="20" y="20" width="60" height="18" fill="#7F1D1D" />
          <rect x="42" y="4" width="16" height="20" rx="2" fill="#374151" />
          <rect x="38" y="0" width="24" height="8" rx="1" fill="#4B5563" />
          <path d="M42 12 Q22 22 18 46" stroke="#4B5563" strokeWidth="5" fill="none" strokeLinecap="round" />
          <rect x="30" y="52" width="40" height="52" rx="2" fill="white" opacity="0.9" />
          <text x="38" y="72" fontSize="10" fontWeight="700" fill="#991B1B">ABC</text>
          <text x="32" y="86" fontSize="6" fill="#374151">NOM-002</text>
          <text x="32" y="96" fontSize="6" fill="#374151">STPS</text>
        </g>
      </g>
    )
    case 'derrame': return (
      <g>
        <path d="M0 150 L320 150" stroke="rgba(255,255,255,0.15)" />
        <g transform="translate(60,60)">
          <ellipse cx="70" cy="30" rx="34" ry="10" fill="#94A3B8" />
          <rect x="36" y="30" width="68" height="50" fill="#CBD5E1" />
          <ellipse cx="70" cy="80" rx="34" ry="10" fill="#94A3B8" />
          <path d="M104 80 L130 100" stroke="#64748B" strokeWidth="4" />
          <ellipse cx="180" cy="130" rx="80" ry="16" fill="#78350F" opacity="0.85" />
          <ellipse cx="180" cy="128" rx="60" ry="10" fill="#B45309" opacity="0.6" />
        </g>
      </g>
    )
    case 'senalizacion': return (
      <g>
        <g transform="translate(90,40)">
          {/* poste */}
          <rect x="66" y="90" width="8" height="90" fill="#64748B" />
          {/* señal triangular amarilla */}
          <polygon points="70,10 130,100 10,100" fill={AMBER} stroke="#7C2D12" strokeWidth="4" />
          <text x="66" y="80" textAnchor="middle" fontSize="30" fontWeight="800" fill="#111827">!</text>
        </g>
      </g>
    )
    case 'tanque': return (
      <g>
        <path d="M0 175 L320 175" stroke="rgba(255,255,255,0.15)" />
        <g transform="translate(60,40)">
          <ellipse cx="100" cy="16" rx="90" ry="14" fill="#94A3B8" />
          <rect x="10" y="16" width="180" height="120" fill="#CBD5E1" />
          <rect x="10" y="16" width="180" height="6" fill="#64748B" />
          <ellipse cx="100" cy="136" rx="90" ry="14" fill="#94A3B8" />
          <path d="M190 40 L190 136" stroke="#475569" strokeWidth="2" />
          {[52, 72, 92, 112].map((y, i) => <path key={i} d={`M184 ${y} L196 ${y}`} stroke="#475569" strokeWidth="1.5" />)}
          <rect x="10" y="80" width="180" height="56" fill={SKY} opacity="0.3" />
          <text x="24" y="106" fontSize="12" fontWeight="700" fill="white">TQ-01</text>
        </g>
      </g>
    )
    case 'valvula': return (
      <g>
        <g transform="translate(60,80)">
          <rect x="0" y="30" width="80" height="24" rx="4" fill="#64748B" />
          <rect x="80" y="10" width="60" height="64" rx="4" fill="#334155" />
          <rect x="140" y="30" width="60" height="24" rx="4" fill="#64748B" />
          <circle cx="110" cy="10" r="18" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3" />
          {[0, 60, 120, 180, 240, 300].map((deg, i) => (
            <rect key={i} x="108" y="-8" width="4" height="14" fill="#7F1D1D" transform={`rotate(${deg} 110 10)`} />
          ))}
        </g>
      </g>
    )
    case 'medidor': return (
      <g>
        <g transform="translate(90,40)">
          <circle cx="70" cy="70" r="60" fill="white" stroke="#334155" strokeWidth="4" />
          <circle cx="70" cy="70" r="52" fill="#F1F5F9" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
            <rect key={i} x="68" y="20" width="4" height="10" fill="#111827" transform={`rotate(${deg} 70 70)`} />
          ))}
          <line x1="70" y1="70" x2="100" y2="40" stroke={ROSE} strokeWidth="3" strokeLinecap="round" />
          <circle cx="70" cy="70" r="6" fill="#111827" />
          <text x="70" y="112" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">m³/h</text>
        </g>
      </g>
    )
    case 'electrico': return (
      <g>
        <g transform="translate(80,40)">
          <rect x="0" y="0" width="160" height="140" rx="4" fill="#334155" />
          <rect x="10" y="10" width="140" height="120" rx="2" fill="#1E293B" />
          {[26, 46, 66, 86, 106].map((y, i) => (
            <g key={i}>
              <rect x="20" y={y} width="30" height="12" rx="2" fill={i % 2 ? EMERALD : ROSE} />
              <rect x="60" y={y} width="80" height="4" rx="1" fill="#475569" />
              <rect x="60" y={y + 8} width="60" height="4" rx="1" fill="#475569" />
            </g>
          ))}
          <text x="14" y="8" fontSize="6" fontWeight="700" fill="white">CFE · TABLERO 01</text>
        </g>
      </g>
    )
    case 'documento': case 'permiso': return (
      <g>
        <g transform="translate(80,20)">
          <rect x="0" y="0" width="160" height="200" rx="6" fill="white" />
          <rect x="0" y="0" width="160" height="30" fill={INDIGO} />
          <text x="10" y="20" fontSize="10" fontWeight="800" fill="white">PERMISO ASEA</text>
          {[42, 60, 78, 96, 114, 132].map((y, i) => (
            <rect key={i} x="12" y={y} width={100 + (i % 3) * 30} height="6" rx="1" fill={LAVENDER_D} />
          ))}
          <g transform="translate(90,150)">
            <circle cx="0" cy="0" r="26" fill="none" stroke={ROSE} strokeWidth="2" />
            <text x="0" y="4" textAnchor="middle" fontSize="9" fontWeight="800" fill={ROSE}>ASEA</text>
          </g>
        </g>
      </g>
    )
    case 'contencion': return (
      <g>
        <g transform="translate(30,60)">
          {/* dique */}
          <path d="M0 130 L260 130 L240 90 L20 90 Z" fill="#78350F" />
          <path d="M20 90 L240 90 L240 88 L20 88 Z" fill="#B45309" />
          {/* tanque dentro */}
          <ellipse cx="130" cy="40" rx="40" ry="8" fill="#94A3B8" />
          <rect x="90" y="40" width="80" height="50" fill="#CBD5E1" />
          <ellipse cx="130" cy="90" rx="40" ry="6" fill="#94A3B8" />
          <text x="94" y="150" fontSize="10" fontWeight="700" fill={LAVENDER}>DIQUE DE CONTENCION</text>
        </g>
      </g>
    )
    case 'ducto': return (
      <g>
        <g transform="translate(20,80)">
          <rect x="0" y="20" width="280" height="30" fill="#94A3B8" />
          <rect x="0" y="20" width="280" height="8" fill="rgba(255,255,255,0.2)" />
          {[40, 100, 160, 220].map((x, i) => (
            <rect key={i} x={x} y="14" width="12" height="42" fill="#64748B" />
          ))}
          {/* soporte */}
          <rect x="120" y="50" width="10" height="60" fill="#78350F" />
          <rect x="240" y="50" width="10" height="60" fill="#78350F" />
        </g>
      </g>
    )
    case 'compresor': return (
      <g>
        <g transform="translate(50,50)">
          <rect x="0" y="20" width="220" height="120" rx="4" fill="#334155" />
          <rect x="0" y="20" width="220" height="20" fill="#1E293B" />
          <circle cx="60" cy="90" r="30" fill="#0F172A" />
          <circle cx="60" cy="90" r="20" fill="#475569" />
          {[0, 60, 120, 180, 240, 300].map((deg, i) => (
            <rect key={i} x="58" y="60" width="4" height="30" fill="#94A3B8" transform={`rotate(${deg} 60 90)`} />
          ))}
          <rect x="120" y="60" width="80" height="60" rx="4" fill="#1E293B" />
          <rect x="130" y="70" width="60" height="10" fill={EMERALD} />
          <rect x="130" y="86" width="60" height="10" fill={AMBER} />
          <rect x="130" y="102" width="60" height="10" fill={ROSE} />
          <text x="6" y="34" fontSize="7" fontWeight="700" fill="white">COMPRESOR K-101</text>
        </g>
      </g>
    )
    case 'dispensador': return (
      <g>
        <g transform="translate(100,20)">
          <rect x="0" y="0" width="120" height="180" rx="8" fill={LAVENDER} />
          <rect x="0" y="0" width="120" height="34" rx="8" fill={INDIGO} />
          <text x="14" y="22" fontSize="10" fontWeight="800" fill="white">GAS NAT.</text>
          <rect x="10" y="46" width="100" height="40" rx="3" fill={EMERALD} />
          <text x="20" y="72" fontSize="16" fontWeight="800" fill="white">$21.90</text>
          <rect x="16" y="96" width="90" height="6" rx="1" fill={LAVENDER_D} />
          <rect x="16" y="108" width="70" height="6" rx="1" fill={LAVENDER_D} />
          <rect x="16" y="120" width="80" height="6" rx="1" fill={LAVENDER_D} />
          <path d="M104 140 Q130 140 130 180" stroke="#111827" strokeWidth="4" fill="none" />
        </g>
      </g>
    )
    case 'ppe': return (
      <g>
        {/* casco + guantes + gafas */}
        <g transform="translate(50,60)">
          <path d="M20 60 Q60 10 100 60 L100 80 L20 80 Z" fill={AMBER} />
          <rect x="10" y="78" width="100" height="12" fill="#B45309" />
        </g>
        <g transform="translate(180,60)">
          <ellipse cx="40" cy="20" rx="22" ry="14" fill="#111827" />
          <ellipse cx="80" cy="20" rx="22" ry="14" fill="#111827" />
          <rect x="58" y="16" width="4" height="8" fill="#111827" />
        </g>
        <g transform="translate(120,130)">
          <path d="M10 20 L10 60 L60 60 L60 20 Q50 10 40 20 Q30 30 20 20 Z" fill={INDIGO} />
        </g>
      </g>
    )
  }
}

/* ============================================================
   SectorAvatar — avatar con iniciales sobre gradient deterministic
   ============================================================ */
export interface SectorAvatarProps {
  name?: string
  seed?: string
  size?: number
  square?: boolean
  className?: string
  style?: CSSProperties
}

/**
 * Genera un avatar deterministico basado en el nombre. Reemplazo directo
 * de picsum.photos para <img>. 100% offline, se ve profesional y respeta
 * la paleta corporativa.
 */
export function SectorAvatar({ name = '?', seed, size = 40, square = false, className, style }: SectorAvatarProps) {
  const s = seed || name
  const h = hashSeed(s)
  const gradients = [
    [INDIGO, SKY_D], [INDIGO_D, INDIGO_L], [INDIGO, '#7C3AED'], [SKY_D, INDIGO],
    ['#4C1D95', SKY], [INDIGO_D, '#0EA5E9'], ['#312E81', INDIGO_L], [INDIGO, EMERALD],
    ['#1E3A8A', SKY], [INDIGO_L, '#2563EB'], ['#4338CA', '#0EA5E9'], [INDIGO, '#0EA5E9'],
  ]
  const [c1, c2] = gradients[h % gradients.length]
  const initials = getInitials(name)
  return (
    <div
      className={className}
      role="img"
      aria-label={name}
      style={{
        width: size,
        height: size,
        borderRadius: square ? size * 0.16 : '50%',
        background: `linear-gradient(135deg, ${c1}, ${c2})`,
        color: 'white',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 700,
        fontSize: size * 0.4,
        letterSpacing: 0.5,
        flexShrink: 0,
        boxShadow: `inset 0 -${Math.max(1, size * 0.04)}px ${size * 0.08}px rgba(0,0,0,0.15)`,
        userSelect: 'none',
        fontFamily: 'ui-sans-serif, system-ui, sans-serif',
        ...style,
      }}
    >
      {initials}
    </div>
  )
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

/* ============================================================
   GiroIllustration — icono grande por giro Grupo PERC
   ============================================================ */
export type Giro =
  | 'comp-descomp'    // Compresión / descompresion
  | 'almacenamiento'  // Almacenamiento
  | 'comercializacion'// Comercialización
  | 'distribucion'    // Distribución (ductos)
  | 'eds'             // Estación de servicio

export function GiroIllustration({ giro, size = 64, style }: { giro: Giro; size?: number; style?: CSSProperties }) {
  const common = { width: size, height: size, viewBox: '0 0 64 64', style }
  switch (giro) {
    case 'comp-descomp': return (
      <svg {...common}>
        <rect x="6" y="14" width="52" height="42" rx="4" fill={INDIGO} />
        <rect x="6" y="14" width="52" height="8" fill={INDIGO_D} />
        <circle cx="20" cy="38" r="10" fill="#0F172A" />
        {[0, 60, 120, 180, 240, 300].map((d, i) => (
          <rect key={i} x="18.5" y="30" width="3" height="10" fill={SKY} transform={`rotate(${d} 20 38)`} />
        ))}
        <rect x="36" y="30" width="18" height="4" fill={EMERALD} />
        <rect x="36" y="38" width="18" height="4" fill={AMBER} />
        <rect x="36" y="46" width="18" height="4" fill={ROSE} />
      </svg>
    )
    case 'almacenamiento': return (
      <svg {...common}>
        <ellipse cx="32" cy="14" rx="18" ry="4" fill="#94A3B8" />
        <rect x="14" y="14" width="36" height="40" fill="#CBD5E1" />
        <ellipse cx="32" cy="54" rx="18" ry="4" fill="#94A3B8" />
        <rect x="14" y="30" width="36" height="24" fill={SKY} opacity="0.5" />
        <text x="22" y="46" fontSize="10" fontWeight="700" fill={INDIGO}>TQ</text>
      </svg>
    )
    case 'comercializacion': return (
      <svg {...common}>
        <path d="M10 20 L54 20 L48 48 L16 48 Z" fill={INDIGO} />
        <path d="M18 48 L46 48 L44 56 L20 56 Z" fill={INDIGO_D} />
        <text x="22" y="38" fontSize="14" fontWeight="800" fill="white">$</text>
        <circle cx="14" cy="16" r="4" fill={SKY} />
        <circle cx="50" cy="16" r="4" fill={SKY} />
      </svg>
    )
    case 'distribucion': return (
      <svg {...common}>
        <path d="M4 32 L60 32" stroke="#94A3B8" strokeWidth="10" strokeLinecap="round" />
        <path d="M4 32 L60 32" stroke={LAVENDER} strokeWidth="3" strokeLinecap="round" />
        <circle cx="14" cy="32" r="5" fill={INDIGO} />
        <circle cx="32" cy="32" r="5" fill={INDIGO} />
        <circle cx="50" cy="32" r="5" fill={INDIGO} />
        <circle cx="14" cy="32" r="2" fill={SKY} />
        <circle cx="32" cy="32" r="2" fill={SKY} />
        <circle cx="50" cy="32" r="2" fill={SKY} />
      </svg>
    )
    case 'eds': return (
      <svg {...common}>
        <rect x="6" y="12" width="52" height="6" rx="2" fill={INDIGO_D} />
        <rect x="10" y="18" width="4" height="34" fill={INDIGO} />
        <rect x="50" y="18" width="4" height="34" fill={INDIGO} />
        <rect x="22" y="26" width="20" height="26" rx="2" fill={LAVENDER} />
        <rect x="22" y="26" width="20" height="8" fill={INDIGO} />
        <rect x="26" y="36" width="12" height="6" rx="1" fill={EMERALD} />
        <path d="M40 42 Q46 42 46 52" stroke="#111827" strokeWidth="2" fill="none" />
      </svg>
    )
  }
}
