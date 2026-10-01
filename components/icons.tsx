import {
  Code,
  Lightning,
  ShieldCheck,
  SquaresFour,
  Stack,
} from '@phosphor-icons/react/ssr'
import type { Icon, IconProps } from '@phosphor-icons/react'

import type { IconName } from '@/lib/types'

/**
 * Capability icons, keyed by the `icon` field the CMS stores.
 * Every icon on the site uses Phosphor at the "regular" weight.
 */
const capabilityIcons: Record<IconName, Icon> = {
  grid: SquaresFour,
  code: Code,
  bolt: Lightning,
  shield: ShieldCheck,
  layers: Stack,
}

export function CapabilityIcon({ name, ...props }: IconProps & { name: IconName }) {
  const Glyph = capabilityIcons[name] ?? SquaresFour
  return <Glyph weight="regular" {...props} />
}
