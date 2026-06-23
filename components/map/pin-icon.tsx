import {
  MapPin,
  Camera,
  Utensils,
  Waves,
  Mountain,
  Bed,
  Coffee,
  Star,
  type LucideIcon,
} from "lucide-react"

const ICON_MAP: Record<string, LucideIcon> = {
  "map-pin": MapPin,
  camera: Camera,
  utensils: Utensils,
  waves: Waves,
  mountain: Mountain,
  bed: Bed,
  coffee: Coffee,
  star: Star,
}

export function getPinIcon(key: string): LucideIcon {
  return ICON_MAP[key] ?? MapPin
}

export function PinIcon({ iconKey, className }: { iconKey: string; className?: string }) {
  const Icon = getPinIcon(iconKey)
  return <Icon className={className} />
}
