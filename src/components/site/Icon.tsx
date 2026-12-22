import {
  AudioLines,
  BarChart3,
  Bot,
  Brain,
  Building2,
  Database,
  Droplets,
  FileText,
  Gauge,
  GraduationCap,
  Handshake,
  Headset,
  HeartPulse,
  Landmark,
  Languages,
  Layers,
  Lock,
  type LucideIcon,
  MessageSquare,
  Rocket,
  ScanEye,
  Search,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  TrendingUp,
  Truck,
  Workflow,
} from 'lucide-react'
import React from 'react'

import type { IconName } from '@/fields/icon'

/** Every icon offered in the dashboard (src/fields/icon.ts); TypeScript flags a missing one. */
const map: Record<IconName, LucideIcon> = {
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
  headset: Headset,
  'file-text': FileText,
  trending: TrendingUp,
  audio: AudioLines,
  'scan-eye': ScanEye,
}

export const Icon = ({ name, size = 22 }: { name?: string | null; size?: number }) => {
  const Cmp = (name && name in map ? map[name as IconName] : undefined) ?? Sparkles
  return <Cmp size={size} strokeWidth={1.5} aria-hidden="true" />
}
