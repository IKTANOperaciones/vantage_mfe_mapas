/**
 * Vantage UI Kit — punto de entrada.
 *
 * Este archivo re-exporta todos los componentes del kit para que se
 * importen en una sola linea:
 *
 *   import { Button, Modal, Drawer, KpiCard, useToasts } from './ui'
 *
 * El script scripts/sync-ui.mjs copia esta carpeta a `src/ui/` en cada
 * MFE. Cuando actualizamos el kit, se corre el sync y todos los MFEs
 * quedan sincronizados.
 */

export { Icon, type IconName } from './Icon'
export { Button } from './Button'
export { Modal, Drawer } from './Modal'
export {
  Card, PageHeader, EmptyState, Divider,
  Field, Input, Textarea, Select, Search, Avatar,
} from './Primitives'
export {
  AnimatedNumber, KpiCard, Badge, StatusPill, Chip,
  ProgressBar, RadialProgress, Tabs,
} from './DataDisplay'
export { useToasts } from './Toast'
export { VantageLogo, VantageMark, PoweredByIktan, VantageSplash } from './Brand'
