/**
 * MFE vantage_mfe_mapas — mapas de instalaciones georreferenciadas.
 *
 * Layout:
 *   - Header con KPIs (total, operativas, en mantenimiento)
 *   - Grid maestro/detalle:
 *       IZQ: lista de sitios con estatus, avatar del encargado y
 *            metricas breves.
 *       DER: mapa OSM embebido + info panel con datos completos del
 *            sitio seleccionado (dirección, capacidad, contacto, hitos).
 */

import { useEffect, useMemo, useState } from 'react'
import { AnimatedNumber } from './components/AnimatedNumber'

type SiteStatus = 'operativa' | 'mantenimiento' | 'cerrada'
type Site = {
  id: string; code: string; alias: string
  lat: number; lng: number
  status: SiteStatus
  address: string
  manager: { name: string; initials: string; color: string; phone: string }
  capacity: string
  fuels: string[]
  operatingSince: string
  lastInspection: string
  openFindings: number
}

const SITES: Site[] = [
  {
    id: 'S01', code: 'EDS-Norte-01', alias: 'Estacion Norte',
    lat: 19.4650, lng: -99.1150, status: 'operativa',
    address: 'Av. Norte km 12, Ciudad Industrial',
    manager: { name: 'Maria Lopez',   initials: 'ML', color: '#3b3486', phone: '+52 55 1234 0001' },
    capacity: '90,000 L', fuels: ['Magna', 'Premium', 'Diesel'],
    operatingSince: '2018-05-10', lastInspection: '2026-06-14', openFindings: 2,
  },
  {
    id: 'S02', code: 'EDS-Centro-04', alias: 'Estacion Centro',
    lat: 19.4326, lng: -99.1332, status: 'operativa',
    address: 'Centro historico, Av. Reforma 245',
    manager: { name: 'Jose Ramirez',  initials: 'JR', color: '#38bdf8', phone: '+52 55 1234 0002' },
    capacity: '65,000 L', fuels: ['Magna', 'Premium'],
    operatingSince: '2015-11-20', lastInspection: '2026-05-28', openFindings: 6,
  },
  {
    id: 'S03', code: 'EDS-Poniente-02', alias: 'Estacion Poniente',
    lat: 19.4200, lng: -99.1900, status: 'mantenimiento',
    address: 'Blvd. Poniente km 3.5',
    manager: { name: 'Ana Torres',    initials: 'AT', color: '#10b981', phone: '+52 55 1234 0003' },
    capacity: '45,000 L', fuels: ['Magna', 'Diesel'],
    operatingSince: '2020-03-15', lastInspection: '2026-06-30', openFindings: 0,
  },
  {
    id: 'S04', code: 'EDS-Sur-07', alias: 'Estacion Sur',
    lat: 19.3800, lng: -99.1500, status: 'operativa',
    address: 'Carretera Federal Sur km 22',
    manager: { name: 'Luis Mendoza',  initials: 'LM', color: '#f59e0b', phone: '+52 55 1234 0004' },
    capacity: '110,000 L', fuels: ['Magna', 'Premium', 'Diesel'],
    operatingSince: '2012-08-05', lastInspection: '2026-06-02', openFindings: 3,
  },
  {
    id: 'S05', code: 'EDS-Este-03', alias: 'Estacion Este',
    lat: 19.4400, lng: -99.0700, status: 'operativa',
    address: 'Autopista Este km 87',
    manager: { name: 'Carla Vega',    initials: 'CV', color: '#a855f7', phone: '+52 55 1234 0005' },
    capacity: '75,000 L', fuels: ['Magna', 'Premium', 'Diesel'],
    operatingSince: '2019-01-12', lastInspection: '2026-07-01', openFindings: 1,
  },
]

const STATUS_META: Record<SiteStatus, { dot: string; label: string; bg: string; fg: string }> = {
  operativa:     { dot: '#10b981', label: 'Operativa',     bg: 'rgba(16, 185, 129, 0.12)', fg: '#047857' },
  mantenimiento: { dot: '#f59e0b', label: 'Mantenimiento', bg: 'rgba(245, 158, 11, 0.14)', fg: '#b45309' },
  cerrada:       { dot: '#dc2626', label: 'Cerrada',       bg: 'rgba(220, 38, 38, 0.12)', fg: '#b91c1c' },
}

type SiteNote = { id: string; siteId: string; text: string; author: string; at: string; kind: 'info' | 'alerta' | 'accion' }

export default function App() {
  const [activeId, setActiveId] = useState(SITES[0].id)
  const [query, setQuery] = useState('')
  const [routeOpen, setRouteOpen] = useState(false)
  const [notes, setNotes] = useState<SiteNote[]>([
    { id: 'N01', siteId: 'S01', text: 'Verificar extintor caducado de la isla 2 en próxima ronda.', author: 'M. Lopez', at: '2026-07-05 14:22', kind: 'accion' },
    { id: 'N02', siteId: 'S02', text: 'Aumento de trafico entre 18:00 y 20:00. Considerar refuerzo de personal.', author: 'J. Ramirez', at: '2026-07-04 11:08', kind: 'info' },
  ])
  const [noteDraft, setNoteDraft] = useState('')
  const [noteKind, setNoteKind] = useState<SiteNote['kind']>('info')

  const addNote = () => {
    if (!noteDraft.trim()) return
    const now = new Date()
    const at = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`
    setNotes((prev) => [{
      id: 'N' + Math.random().toString(36).slice(2, 6).toUpperCase(),
      siteId: activeId, text: noteDraft.trim(),
      author: 'Usuario actual', at, kind: noteKind,
    }, ...prev])
    setNoteDraft('')
  }

  const active = SITES.find((s) => s.id === activeId) ?? SITES[0]
  const filtered = useMemo(() => {
    if (!query.trim()) return SITES
    const q = query.trim().toLowerCase()
    return SITES.filter((s) =>
      s.code.toLowerCase().includes(q) ||
      s.address.toLowerCase().includes(q) ||
      s.manager.name.toLowerCase().includes(q)
    )
  }, [query])

  const kpis = useMemo(() => ({
    total: SITES.length,
    operativas: SITES.filter((s) => s.status === 'operativa').length,
    mantenimiento: SITES.filter((s) => s.status === 'mantenimiento').length,
    findings: SITES.reduce((a, s) => a + s.openFindings, 0),
  }), [])

  const osmUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${active.lng - 0.03}%2C${active.lat - 0.02}%2C${active.lng + 0.03}%2C${active.lat + 0.02}&marker=${active.lat}%2C${active.lng}`

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontSize: 10.5, color: 'var(--vg-text-subtle)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.6 }}>
          Instalaciones georreferenciadas
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
          <h1 style={{ margin: '4px 0 0', fontSize: 24, fontWeight: 600, color: 'var(--vg-primary)' }}>
            Mapa de sitios
          </h1>
          <p style={{ margin: 0, fontSize: 12, color: 'var(--vg-text-muted)' }}>
            {kpis.total} instalaciones registradas · <strong style={{ color: 'var(--vg-text)' }}>{kpis.operativas} operativas</strong>
          </p>
        </div>
      </div>

      {/* KPIs con count-up + stagger */}
      <div className="vg-stagger" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 18 }}>
        <MiniKpi label="Total sitios"       value={kpis.total}         accent="var(--vg-primary)" />
        <MiniKpi label="Operativas"          value={kpis.operativas}    accent="#047857" />
        <MiniKpi label="En mantenimiento"    value={kpis.mantenimiento} accent="#b45309" />
        <MiniKpi label="Hallazgos abiertos"  value={kpis.findings}      accent="#dc2626" pulse={kpis.findings > 0} />
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 14, alignItems: 'flex-start' }}>
        {/* Sidebar sitios */}
        <div style={{ background: '#fff', borderRadius: 'var(--vg-radius-card)', padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ position: 'relative', padding: '2px 4px' }}>
            <input value={query} onChange={(e) => setQuery(e.target.value)}
                   placeholder="Buscar sitio…"
                   style={{
                     width: '100%', padding: '7px 12px 7px 30px',
                     borderRadius: 8, border: '1px solid var(--vg-border)',
                     background: 'var(--vg-surface)', fontSize: 11.5,
                     color: 'var(--vg-text)', outline: 'none', boxSizing: 'border-box',
                   }} />
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                 style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--vg-text-subtle)' }}>
              <circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>
            </svg>
          </div>

          <div style={{ padding: '4px 8px', fontSize: 10, color: 'var(--vg-text-subtle)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>
            {filtered.length} sitios
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, maxHeight: 540, overflowY: 'auto' }}>
            {filtered.map((s) => {
              const meta = STATUS_META[s.status]
              const isActive = s.id === active.id
              return (
                <button key={s.id} onClick={() => setActiveId(s.id)} style={{
                  padding: '11px 12px', borderRadius: 10,
                  background: isActive ? 'rgba(56, 189, 248, 0.12)' : 'transparent',
                  border: 'none', cursor: 'pointer', textAlign: 'left',
                  display: 'grid', gridTemplateColumns: '36px 1fr auto', gap: 10, alignItems: 'center',
                  transition: 'background 0.12s',
                }}
                onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = 'var(--vg-surface)' }}
                onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.background = 'transparent' }}
                >
                  <span style={{
                    width: 36, height: 36, borderRadius: '50%',
                    background: s.manager.color, color: '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 11, fontWeight: 700, letterSpacing: 0.3,
                  }}>{s.manager.initials}</span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: meta.dot }} />
                      <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: isActive ? 'var(--vg-primary)' : 'var(--vg-text)', lineHeight: 1.2 }}>
                        {s.code}
                      </p>
                    </div>
                    <p style={{ margin: '2px 0 0', fontSize: 10, color: 'var(--vg-text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {s.manager.name}
                    </p>
                  </div>
                  {s.openFindings > 0 && (
                    <span style={{
                      fontSize: 9.5, fontWeight: 700, color: '#b45309',
                      background: 'rgba(245, 158, 11, 0.14)', padding: '2px 6px', borderRadius: 999,
                    }}>{s.openFindings}</span>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Mapa + info panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ background: '#fff', borderRadius: 'var(--vg-radius-card)', overflow: 'hidden' }}>
            {/* Cabecera del mapa */}
            <div style={{
              padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              gap: 12, borderBottom: '1px solid var(--vg-border)',
              background: `linear-gradient(90deg, ${active.manager.color}08 0%, transparent 40%)`,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                <span style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: active.manager.color, color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontWeight: 700, flexShrink: 0,
                }}>{active.manager.initials}</span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <p style={{ margin: 0, fontSize: 14.5, fontWeight: 600, color: 'var(--vg-primary)' }}>{active.code}</p>
                    <StatusPill status={active.status} />
                  </div>
                  <p style={{ margin: '2px 0 0', fontSize: 11, color: 'var(--vg-text-muted)' }}>
                    {active.alias} · {active.address}
                  </p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button onClick={() => setRouteOpen(true)} style={{
                  fontSize: 11, color: '#fff', border: 'none',
                  padding: '7px 12px', borderRadius: 8, cursor: 'pointer',
                  background: 'linear-gradient(135deg, #3b3486 0%, #38bdf8 100%)',
                  display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 600,
                }}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                  </svg>
                  Ver ruta
                </button>
                <a href={`https://www.openstreetmap.org/?mlat=${active.lat}&mlon=${active.lng}#map=17/${active.lat}/${active.lng}`}
                   target="_blank" rel="noreferrer"
                   style={{
                     fontSize: 11, color: 'var(--vg-primary)', textDecoration: 'none',
                     padding: '6px 10px', border: '1px solid var(--vg-border)', borderRadius: 8,
                     display: 'inline-flex', alignItems: 'center', gap: 4, background: '#fff',
                   }}>
                  Abrir OSM
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                </a>
              </div>
            </div>

            <iframe key={active.id} src={osmUrl} title={active.code}
                    style={{ width: '100%', height: 380, border: 'none', display: 'block' }} />
          </div>

          {/* Info panel del sitio */}
          <div style={{
            background: '#fff', borderRadius: 'var(--vg-radius-card)', padding: 18,
            display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16,
          }}>
            <InfoBlock label="Encargado" mainText={active.manager.name} subText={active.manager.phone} icon="user" color={active.manager.color} />
            <InfoBlock label="Capacidad" mainText={active.capacity}      subText={active.fuels.join(' · ')} icon="fuel" color="#3b3486" />
            <InfoBlock label="Operando desde" mainText={active.operatingSince} subText={`Última inspección ${active.lastInspection}`} icon="calendar" color="#38bdf8" />
          </div>

          {/* Notas rapidas del sitio */}
          <div style={{
            background: '#fff', borderRadius: 'var(--vg-radius-card)', padding: 18,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--vg-text-subtle)', textTransform: 'uppercase', letterSpacing: 0.6 }}>
                  Notas de sitio
                </div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--vg-primary)', marginTop: 2 }}>
                  {active.code}
                </div>
              </div>
              <span style={{
                fontSize: 10, fontWeight: 700, color: 'var(--vg-primary)',
                background: 'var(--vg-surface)', padding: '3px 8px', borderRadius: 999,
              }}>{notes.filter((n) => n.siteId === activeId).length} notas</span>
            </div>

            {/* Input de nueva nota */}
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 130px auto', gap: 6,
              marginBottom: 12,
            }}>
              <input value={noteDraft} onChange={(e) => setNoteDraft(e.target.value)}
                     onKeyDown={(e) => { if (e.key === 'Enter') addNote() }}
                     placeholder="Escribe una nota rápida sobre este sitio…"
                     style={{
                       padding: '9px 12px', borderRadius: 8,
                       border: '1px solid var(--vg-border)', background: 'var(--vg-surface)',
                       fontSize: 12, color: 'var(--vg-text)', outline: 'none',
                     }} />
              <div style={{ display: 'inline-flex', background: 'var(--vg-surface)', padding: 2, borderRadius: 8 }}>
                <NoteKindBtn active={noteKind === 'info'} onClick={() => setNoteKind('info')} label="Info" color="#38bdf8" />
                <NoteKindBtn active={noteKind === 'alerta'} onClick={() => setNoteKind('alerta')} label="Alerta" color="#dc2626" />
                <NoteKindBtn active={noteKind === 'accion'} onClick={() => setNoteKind('accion')} label="Acción" color="#b45309" />
              </div>
              <button onClick={addNote} disabled={!noteDraft.trim()} style={{
                padding: '0 14px', borderRadius: 8, border: 'none',
                background: noteDraft.trim() ? 'var(--vg-primary)' : 'var(--vg-border-strong)',
                color: noteDraft.trim() ? '#fff' : 'var(--vg-text-subtle)',
                fontSize: 12, fontWeight: 600,
                cursor: noteDraft.trim() ? 'pointer' : 'not-allowed',
                display: 'inline-flex', alignItems: 'center', gap: 4,
              }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14M5 12h14"/>
                </svg>
                Agregar
              </button>
            </div>

            {/* Lista de notas */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 260, overflowY: 'auto' }}>
              {notes.filter((n) => n.siteId === activeId).length === 0 ? (
                <p style={{ margin: 0, fontSize: 11.5, color: 'var(--vg-text-muted)', textAlign: 'center', padding: 20 }}>
                  Sin notas registradas para este sitio.
                </p>
              ) : notes.filter((n) => n.siteId === activeId).map((n) => (
                <NoteCard key={n.id} note={n} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {routeOpen && <RouteModal sites={SITES} onClose={() => setRouteOpen(false)} />}
    </div>
  )
}

/* ============================================================
   ROUTE MODAL — recorrido animado entre estaciones
   ============================================================ */

function RouteModal({ sites, onClose }: { sites: Site[]; onClose: () => void }) {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => {
      setStep((s) => (s + 1 > sites.length ? 0 : s + 1))
    }, 1400)
    return () => clearTimeout(t)
  }, [step, playing, sites.length])

  // Coordenadas normalizadas al viewBox del SVG (400x300)
  const viewW = 480
  const viewH = 300
  const lats = sites.map((s) => s.lat)
  const lngs = sites.map((s) => s.lng)
  const latMin = Math.min(...lats), latMax = Math.max(...lats)
  const lngMin = Math.min(...lngs), lngMax = Math.max(...lngs)
  const pad = 40

  const project = (lat: number, lng: number): [number, number] => {
    const x = pad + ((lng - lngMin) / (lngMax - lngMin)) * (viewW - pad * 2)
    const y = pad + ((latMax - lat) / (latMax - latMin)) * (viewH - pad * 2)
    return [x, y]
  }

  const routePts = sites.map((s) => project(s.lat, s.lng))
  const pathD = routePts.slice(0, step).map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ')

  const totalDist = routePts.reduce((sum, p, i) => {
    if (i === 0) return 0
    const dx = p[0] - routePts[i - 1][0]
    const dy = p[1] - routePts[i - 1][1]
    return sum + Math.sqrt(dx * dx + dy * dy)
  }, 0)

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(29, 26, 68, 0.55)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 24, animation: 'vg-fade-in 0.2s ease-out',
    }} onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div style={{
        background: '#fff', borderRadius: 20, width: '100%', maxWidth: 720,
        overflow: 'hidden', animation: 'vg-slide-in 0.28s cubic-bezier(0.4, 0, 0.2, 1)',
      }}>
        {/* Cabecera */}
        <div style={{
          padding: '16px 22px',
          background: 'linear-gradient(135deg, #3b3486 0%, #38bdf8 100%)',
          color: '#fff',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6, opacity: 0.85 }}>
              Ruta sugerida
            </div>
            <h2 style={{ margin: '2px 0 0', fontSize: 17, fontWeight: 600 }}>
              Recorrido de auditoria
            </h2>
          </div>
          <button onClick={onClose} style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'rgba(255,255,255,0.18)', border: 'none', color: '#fff',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div style={{ padding: 20 }}>
          {/* Mapa esquematico */}
          <svg width="100%" height={viewH} viewBox={`0 0 ${viewW} ${viewH}`} style={{
            background: 'var(--vg-surface)', borderRadius: 12, display: 'block', marginBottom: 14,
          }}>
            {/* Grid decorativo */}
            {Array.from({ length: 8 }).map((_, i) => (
              <line key={`v${i}`} x1={(viewW / 8) * i} y1={0} x2={(viewW / 8) * i} y2={viewH} stroke="rgba(29, 26, 68, 0.04)" />
            ))}
            {Array.from({ length: 5 }).map((_, i) => (
              <line key={`h${i}`} x1={0} y1={(viewH / 5) * i} x2={viewW} y2={(viewH / 5) * i} stroke="rgba(29, 26, 68, 0.04)" />
            ))}

            {/* Path de la ruta */}
            <path d={pathD} fill="none" stroke="url(#route-gradient)" strokeWidth="3"
                  strokeLinecap="round" strokeLinejoin="round" strokeDasharray="6 5" />
            <defs>
              <linearGradient id="route-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3b3486" />
                <stop offset="100%" stopColor="#38bdf8" />
              </linearGradient>
            </defs>

            {/* Pins */}
            {sites.map((s, i) => {
              const [x, y] = routePts[i]
              const visited = i < step
              const current = i === step - 1
              return (
                <g key={s.id}>
                  {current && (
                    <circle cx={x} cy={y} r="14" fill="#38bdf8" opacity="0.25">
                      <animate attributeName="r" from="14" to="24" dur="1.4s" repeatCount="indefinite" />
                      <animate attributeName="opacity" from="0.35" to="0" dur="1.4s" repeatCount="indefinite" />
                    </circle>
                  )}
                  <circle cx={x} cy={y} r={current ? 8 : 6}
                          fill={visited ? '#3b3486' : '#fff'}
                          stroke={visited ? '#38bdf8' : 'var(--vg-border-strong)'}
                          strokeWidth="2" />
                  <text x={x} y={y - 12} textAnchor="middle" fontSize="9"
                        fontWeight="700" fill="var(--vg-primary)">
                    {i + 1}
                  </text>
                  {(visited || current) && (
                    <text x={x} y={y + 22} textAnchor="middle" fontSize="8.5"
                          fontWeight="600" fill="var(--vg-text-muted)">
                      {s.alias}
                    </text>
                  )}
                </g>
              )
            })}
          </svg>

          {/* Controles y stats */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex', gap: 20, fontSize: 11, color: 'var(--vg-text-muted)' }}>
              <div>
                <div style={{ fontSize: 9.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--vg-text-subtle)' }}>
                  Progreso
                </div>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--vg-primary)', marginTop: 2 }}>
                  {step}/{sites.length}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 9.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--vg-text-subtle)' }}>
                  Distancia
                </div>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--vg-primary)', marginTop: 2 }}>
                  {Math.round(totalDist * 0.15)} km
                </div>
              </div>
              <div>
                <div style={{ fontSize: 9.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--vg-text-subtle)' }}>
                  Estación actual
                </div>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--vg-accent)', marginTop: 2 }}>
                  {step > 0 ? sites[step - 1].code : '—'}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 6 }}>
              <button onClick={() => setStep(0)} style={{
                width: 34, height: 34, borderRadius: 8, border: '1px solid var(--vg-border)',
                background: '#fff', color: 'var(--vg-primary)', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
                </svg>
              </button>
              <button onClick={() => setPlaying(!playing)} style={{
                padding: '0 14px', height: 34, borderRadius: 8, border: 'none',
                background: 'var(--vg-primary)', color: '#fff',
                fontSize: 12, fontWeight: 600, cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', gap: 6,
              }}>
                {playing ? (
                  <><svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>Pausar</>
                ) : (
                  <><svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>Reproducir</>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================
   Presentación
   ============================================================ */

function StatusPill({ status }: { status: SiteStatus }) {
  const meta = STATUS_META[status]
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '2px 8px', borderRadius: 999,
      background: meta.bg, color: meta.fg,
      fontSize: 9.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.4,
    }}>
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: meta.dot }} />
      {meta.label}
    </span>
  )
}

function MiniKpi({ label, value, accent, pulse }: { label: string; value: number; accent: string; pulse?: boolean }) {
  return (
    <div className="vg-card-hover" style={{ background: '#fff', borderRadius: 12, padding: '12px 14px', position: 'relative', overflow: 'hidden' }}>
      <span className={pulse ? 'vg-pulse' : ''} style={{
        position: 'absolute', left: 0, top: 0, bottom: 0, width: 3,
        background: `linear-gradient(180deg, ${accent} 0%, ${accent}88 100%)`,
      }} />
      <span style={{
        position: 'absolute', right: -18, top: -18,
        width: 68, height: 68, borderRadius: '50%',
        background: `radial-gradient(circle, ${accent}18 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />
      <div style={{ fontSize: 10.5, color: 'var(--vg-text-subtle)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, position: 'relative' }}>
        {label}
      </div>
      <div style={{ fontSize: 22, fontWeight: 600, color: accent, marginTop: 4, position: 'relative' }}>
        <AnimatedNumber value={value} />
      </div>
    </div>
  )
}

/* ============================================================
   Notas de sitio — subcomponentes
   ============================================================ */

function NoteKindBtn({ active, onClick, label, color }: {
  active: boolean; onClick: () => void; label: string; color: string
}) {
  return (
    <button onClick={onClick} type="button" style={{
      padding: '6px 10px', borderRadius: 6, border: 'none',
      background: active ? color : 'transparent',
      color: active ? '#fff' : 'var(--vg-text-muted)',
      fontSize: 10.5, fontWeight: active ? 700 : 500, cursor: 'pointer',
      transition: 'all 0.12s',
    }}>{label}</button>
  )
}

function NoteCard({ note }: { note: SiteNote }) {
  const meta = {
    info:   { bg: 'rgba(56, 189, 248, 0.12)', fg: '#0369a1', label: 'Info',   icon: 'info' },
    alerta: { bg: 'rgba(220, 38, 38, 0.12)', fg: '#b91c1c', label: 'Alerta', icon: 'alert' },
    accion: { bg: 'rgba(245, 158, 11, 0.14)', fg: '#b45309', label: 'Accion', icon: 'check' },
  }[note.kind]

  const icons: Record<string, React.ReactNode> = {
    info:  <><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></>,
    alert: <><path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></>,
    check: <><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></>,
  }

  return (
    <div style={{
      padding: '10px 12px', borderRadius: 10,
      background: 'var(--vg-surface)',
      borderLeft: `3px solid ${meta.fg}`,
      display: 'grid', gridTemplateColumns: '24px 1fr', gap: 10,
      animation: 'vg-rise 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
    }}>
      <div style={{
        width: 24, height: 24, borderRadius: 6,
        background: meta.bg, color: meta.fg,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {icons[meta.icon]}
        </svg>
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 3 }}>
          <span style={{
            fontSize: 9, fontWeight: 700, color: meta.fg, background: meta.bg,
            padding: '1px 6px', borderRadius: 999,
            textTransform: 'uppercase', letterSpacing: 0.4,
          }}>{meta.label}</span>
          <span style={{ fontSize: 10, color: 'var(--vg-text-muted)', fontWeight: 600 }}>
            {note.author}
          </span>
          <span style={{ marginLeft: 'auto', fontSize: 9.5, color: 'var(--vg-text-subtle)', fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace' }}>
            {note.at}
          </span>
        </div>
        <p style={{ margin: 0, fontSize: 12, color: 'var(--vg-text)', lineHeight: 1.45 }}>
          {note.text}
        </p>
      </div>
    </div>
  )
}

function InfoBlock({ label, mainText, subText, icon, color }: {
  label: string; mainText: string; subText: string; icon: 'user' | 'fuel' | 'calendar'; color: string
}) {
  const icons: Record<string, React.ReactNode> = {
    user:     <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
    fuel:     <><line x1="3" y1="22" x2="15" y2="22"/><line x1="4" y1="9" x2="14" y2="9"/><path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"/><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V9l-3-3"/></>,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
  }
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
      <div style={{
        width: 40, height: 40, borderRadius: 10,
        background: `${color}18`, color,
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          {icons[icon]}
        </svg>
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 10, color: 'var(--vg-text-subtle)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>
          {label}
        </div>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--vg-primary)', marginTop: 3 }}>{mainText}</div>
        <div style={{ fontSize: 11, color: 'var(--vg-text-muted)', marginTop: 2 }}>{subText}</div>
      </div>
    </div>
  )
}
