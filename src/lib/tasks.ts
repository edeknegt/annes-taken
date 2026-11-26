import { Home, Baby, MapPin, Gift, MessageSquare, Laptop, Lightbulb, Camera, MoreHorizontal, type LucideIcon } from 'lucide-react'
import type { TaskCategory } from './types'

export const TASK_CATEGORIES: { value: TaskCategory; label: string }[] = [
  { value: 'huishouden', label: 'Huishouden' },
  { value: 'werk', label: 'Werk' },
  { value: 'onderweg', label: 'Onderweg' },
  { value: 'cadeaus', label: 'Cadeaus & Kaarten' },
  { value: 'berichten', label: 'Berichten' },
  { value: 'regelen', label: 'Regelen' },
  { value: 'bedenken', label: 'Bedenken' },
  { value: 'herinneringen', label: 'Herinneringen' },
  { value: 'overig', label: 'Overig' },
]

export function taskCategoryLabel(category: TaskCategory): string {
  return TASK_CATEGORIES.find(c => c.value === category)?.label ?? category
}

// Alle categorieën ondersteunen terugkerende taakregels.
export const TASK_RULE_CATEGORIES = TASK_CATEGORIES

// Kleurtje voor de categorie-badge op een taak (Vandaag/Later-scherm) en de
// filterchips — puur decoratief, geen andere betekenis. Pastel (lichte
// achtergrond), maar op maximaal uit elkaar liggende kleurfamilies (groen/
// blauw/oranje/rood/geel/paars/cyaan/roze/grijs), met stevig donkere tekstkleur (900 i.p.v.
// 700) zodat het onderscheid vooral via helder/donker-contrast loopt — dat
// blijft ook bij kleurenblindheid overeind, puur op tint lukt dat niet.
export const CATEGORY_BADGE_CLASS: Record<TaskCategory, string> = {
  huishouden: 'bg-green-200 text-green-900',
  werk: 'bg-blue-200 text-blue-900',
  onderweg: 'bg-orange-200 text-orange-900',
  cadeaus: 'bg-yellow-200 text-yellow-900',
  berichten: 'bg-red-200 text-red-900',
  regelen: 'bg-purple-200 text-purple-900',
  bedenken: 'bg-cyan-200 text-cyan-900',
  herinneringen: 'bg-pink-200 text-pink-900',
  overig: 'bg-gray-200 text-gray-700',
}

// Icoon per categorie — op de takenlijst staat alleen het icoon (in het
// pastelkleurtje hierboven), zodat de badge geen halve regel meer opslokt.
// In de categorie-kiezer staat het icoon náást de categorienaam.
export const CATEGORY_ICON: Record<TaskCategory, LucideIcon> = {
  huishouden: Home,
  werk: Baby,
  onderweg: MapPin,
  cadeaus: Gift,
  berichten: MessageSquare,
  regelen: Laptop,
  bedenken: Lightbulb,
  herinneringen: Camera,
  overig: MoreHorizontal,
}

// Volgorde van de categorieën voor de "sorteer op categorie"-knop, op Taken
// en in de Backlog.
export const CATEGORY_ORDER: Record<TaskCategory, number> = Object.fromEntries(
  TASK_CATEGORIES.map((c, i) => [c.value, i])
) as Record<TaskCategory, number>
