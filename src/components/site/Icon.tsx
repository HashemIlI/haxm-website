import {
  BarChart3,
  Bot,
  Brain,
  Building2,
  Database,
  Droplets,
  Gauge,
  GraduationCap,
  Handshake,
  HeartPulse,
  Landmark,
  Languages,
  Layers,
  Lock,
  type LucideIcon,
  MessageSquare,
  Rocket,
  Search,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  Truck,
  Workflow,
} from 'lucide-react'
import React from 'react'

/** Keep in sync with src/fields/icon.ts */
const map: Record<string, LucideIcon> = {
  bot: Bot,
  workflow: Workflow,
  chart: BarChart3,
  brain: Brain,
  database: Database,
  shield: ShieldCheck,
  search: Search,
  rocket: Rocket,
  gauge: Gauge,
  building: Building2,
  landmark: Landmark,
  droplets: Droplets,
  shopping: ShoppingBag,
  'heart-pulse': HeartPulse,
  graduation: GraduationCap,
  truck: Truck,
  message: MessageSquare,
  sparkles: Sparkles,
  lock: Lock,
  server: Server,
  languages: Languages,
  handshake: Handshake,
  target: Target,
  layers: Layers,
}

export const Icon = ({ name, size = 22 }: { name?: string | null; size?: number }) => {
  const Cmp = map[name ?? ''] ?? Sparkles
  return <Cmp size={size} strokeWidth={1.5} aria-hidden="true" />
}
