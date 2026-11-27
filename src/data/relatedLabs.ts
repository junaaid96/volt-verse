export type LabAccent = 'amber' | 'leaf' | 'signal' | 'clay' | 'teal' | 'spruce'

export type LabDeepLink = {
  href: string
  label: string
}

export type RelatedLab = {
  id: string
  title: string
  /** Optional official subtitle when the product name and site title differ. */
  subtitle?: string
  description: string
  href: string
  badge?: string
  /** Dark “start here” chip, used for the first warm-up step. */
  badgeEmphasis?: boolean
  tags: string[]
  accent: LabAccent
  deepLink?: LabDeepLink
}

export const warmupLabs: RelatedLab[] = [
  {
    id: 'electronics-101',
    title: 'Electronics 101',
    description:
      "Resistors, Ohm's law, breadboards and circuit maths in hands-on 3D lessons. Start here if volts, amps and ohms still feel fuzzy.",
    href: 'https://electronics-101-six.vercel.app',
    badge: 'Step 1 · Start here',
    badgeEmphasis: true,
    tags: ['3D lessons', 'Circuits'],
    accent: 'amber',
  },
  {
    id: 'learn-arduino',
    title: 'Learn Arduino',
    description:
      'LEDs, buttons, sensors, motors and servos on a 3D Uno, with guided lessons and a built-in simulator. The fastest way to get ready for Uno-based guides.',
    href: 'https://learn-arduino-red.vercel.app/',
    badge: 'Step 2 · Blink and sense',
    tags: ['Arduino Uno', 'Simulator'],
    accent: 'leaf',
  },
  {
    id: 'learn-esp32',
    title: 'Learn ESP32',
    description:
      'Wi-Fi, Bluetooth and bigger IoT builds on the ESP32, with pinout and schematic reference. Do this after Arduino — or start here if your guide uses an ESP32 or NodeMCU board.',
    href: 'https://learn-esp32.vercel.app/',
    badge: 'Step 3 · Go wireless',
    tags: ['ESP32', 'Wi-Fi', 'Bluetooth'],
    accent: 'signal',
  },
  {
    id: 'protocol-explorer',
    title: 'Protocol Explorer',
    description:
      'How the internet actually works — packets, HTTP, MQTT and the protocols your IoT builds speak. Do this before the cloud-connected guides.',
    href: 'https://protocol-explorer-alpha.vercel.app',
    badge: 'Step 4 · Speak IoT',
    tags: ['HTTP', 'MQTT'],
    accent: 'clay',
  },
]

/** Companion sites (same author as the warm-up path), not part of the 4-step sequence. */
export const furtherLabs: RelatedLab[] = [
  {
    id: 'roverkit',
    title: 'RoverKit',
    subtitle: 'Build & simulate a robot car',
    description:
      'Build a four-wheel robot car with an Arduino UNO or ESP32, step by step in 3D, then drive it in the built-in simulator.',
    href: 'https://roverkit.vercel.app/',
    badge: 'Robotics lab',
    tags: ['Arduino UNO', 'ESP32', '3D', 'Simulator'],
    accent: 'teal',
    deepLink: { href: 'https://roverkit.vercel.app/#parts', label: 'View parts' },
  },
  {
    id: 'designed-to-scale',
    title: 'Designed to Scale',
    subtitle: 'System Design — an interactive course',
    description:
      'An interactive system design course: each idea is an animated diagram you step through — load balancing, caching, sharding, consensus, queues and whole-system designs, from one server to millions of users.',
    href: 'https://designed-to-scale.vercel.app/',
    badge: 'System design',
    tags: ['Interactive course', 'Animated diagrams'],
    accent: 'spruce',
    // Hash-router root (#/) is the same app entry as / — no separate deep link.
  },
  {
    id: 'algo-lab',
    title: 'Algo Lab',
    subtitle: 'Data structures and algorithms, step by step',
    description:
      'Learn data structures and algorithms in 86 short lessons. Each one is a step-by-step walkthrough with an isometric diagram that moves as you go.',
    href: 'https://byte-sized-algorithms.vercel.app/',
    badge: 'Algorithms',
    tags: ['86 lessons', 'Data structures', 'Animated diagrams'],
    accent: 'signal',
  },
  {
    id: 'how-its-wired',
    title: 'How It’s Wired',
    subtitle: 'The power in your home, explained in 3D',
    description:
      'Interactive 3D lessons on the electricity in your home — wiring a plug, house circuits, switches and dimmers, solar panels, the distribution board, fuses, RCDs and earthing. Switch each circuit on, make it go wrong and watch what keeps you safe.',
    href: 'https://how-its-wired.vercel.app/',
    badge: 'Home wiring',
    tags: ['3D lessons', 'Mains safety', 'Circuits'],
    accent: 'amber',
  },
]
