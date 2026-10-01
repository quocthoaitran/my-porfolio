'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Float, Lightformer, RoundedBox } from '@react-three/drei'
import { useRef, type ReactNode } from 'react'
import { MathUtils, type Group } from 'three'

/**
 * Hero WebGL scene: three stacked slabs read as the layers of a fullstack
 * product — an ember base plate, a carbon "backend" slab with code lines,
 * and a paper "frontend" slab with UI blocks. The stack eases toward the
 * pointer; Float adds a slow idle drift.
 *
 * Loaded client-only (see hero-stage.tsx), so nothing here runs on the server.
 */

const EMBER = '#e0592a'
const CARBON = '#18181b'
const PAPER = '#fafafa'
const STEEL = '#a1a1aa'

// Slab size follows a card's 1.586 aspect so the stack reads as "cards".
const W = 2.6
const H = W / 1.586
const D = 0.08

function Slab({ color, children, roughness = 0.35 }: { color: string; children?: ReactNode; roughness?: number }) {
  return (
    <group>
      <RoundedBox args={[W, H, D]} radius={0.07} smoothness={6}>
        <meshPhysicalMaterial color={color} roughness={roughness} clearcoat={1} clearcoatRoughness={0.15} />
      </RoundedBox>
      {/* details sit just proud of the front face */}
      <group position={[0, 0, D / 2 + 0.006]}>{children}</group>
    </group>
  )
}

/** A flat rounded bar, left-aligned at x. */
function Bar({ x, y, w, h = 0.06, color }: { x: number; y: number; w: number; h?: number; color: string }) {
  return (
    <RoundedBox args={[w, h, 0.012]} radius={h / 2.2} smoothness={3} position={[x + w / 2, y, 0]}>
      <meshStandardMaterial color={color} roughness={0.5} />
    </RoundedBox>
  )
}

function CodeSlab() {
  const left = -W / 2 + 0.22
  // indentation + widths sketch a small function body
  const lines: [number, number, string][] = [
    [0, 0.7, EMBER],
    [0.18, 1.1, '#3f3f46'],
    [0.18, 0.8, '#3f3f46'],
    [0.36, 0.95, '#27272a'],
    [0.36, 0.55, '#27272a'],
    [0.18, 0.4, '#3f3f46'],
    [0, 0.2, EMBER],
  ]
  return (
    <Slab color={CARBON} roughness={0.45}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[left + 0.02 + i * 0.12, H / 2 - 0.16, 0.004]}>
          <circleGeometry args={[0.035, 24]} />
          <meshStandardMaterial color={i === 0 ? EMBER : '#3f3f46'} />
        </mesh>
      ))}
      {lines.map(([indent, w, c], i) => (
        <Bar key={i} x={left + indent} y={H / 2 - 0.36 - i * 0.13} w={w} color={c} />
      ))}
    </Slab>
  )
}

function UiSlab() {
  const left = -W / 2 + 0.2
  const tile = (W - 0.4 - 0.2) / 3
  return (
    <Slab color={PAPER} roughness={0.3}>
      <Bar x={left} y={H / 2 - 0.2} w={0.5} h={0.08} color="#18181b" />
      <Bar x={W / 2 - 0.2 - 0.42} y={H / 2 - 0.2} w={0.42} h={0.12} color={EMBER} />
      <Bar x={left} y={H / 2 - 0.46} w={1.5} h={0.1} color="#27272a" />
      <Bar x={left} y={H / 2 - 0.62} w={1.05} h={0.06} color={STEEL} />
      {[0, 1, 2].map((i) => (
        <RoundedBox
          key={i}
          args={[tile, 0.5, 0.014]}
          radius={0.05}
          smoothness={3}
          position={[left + tile / 2 + i * (tile + 0.1), -H / 2 + 0.42, 0]}
        >
          <meshStandardMaterial color={i === 1 ? '#f8dccf' : '#e4e4e7'} roughness={0.6} />
        </RoundedBox>
      ))}
    </Slab>
  )
}

function Stack({ interactive }: { interactive: boolean }) {
  const ref = useRef<Group>(null)

  useFrame((state, delta) => {
    const g = ref.current
    if (!g || !interactive) return
    // ease toward the pointer; damp keeps it frame-rate independent
    g.rotation.y = MathUtils.damp(g.rotation.y, -0.5 + state.pointer.x * 0.35, 3, delta)
    g.rotation.x = MathUtils.damp(g.rotation.x, 0.32 - state.pointer.y * 0.22, 3, delta)
  })

  return (
    <group ref={ref} rotation={[0.32, -0.5, 0.06]}>
      <group position={[0.55, -0.8, -0.8]} rotation={[0, 0, -0.1]}>
        <Slab color={EMBER} roughness={0.3} />
      </group>
      <group position={[0, 0, 0]} rotation={[0, 0, 0.04]}>
        <CodeSlab />
      </group>
      <group position={[-0.55, 0.8, 0.8]} rotation={[0, 0, 0.1]}>
        <UiSlab />
      </group>
    </group>
  )
}

export default function HeroScene({ animate, dark }: { animate: boolean; dark: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={animate ? 'always' : 'demand'}
      aria-hidden="true"
    >
      <ambientLight intensity={dark ? 0.5 : 0.7} />
      <directionalLight position={[4, 5, 6]} intensity={dark ? 1.6 : 1.9} />
      <directionalLight position={[-5, -2, 3]} intensity={0.5} color={EMBER} />

      <Float
        enabled={animate}
        speed={1.4}
        rotationIntensity={0.25}
        floatIntensity={0.6}
        floatingRange={[-0.08, 0.08]}
      >
        <Stack interactive={animate} />
      </Float>

      {/* baked once: re-rendering the blur pass every frame is the priciest thing here */}
      <ContactShadows
        frames={1}
        resolution={256}
        position={[0, -1.9, 0]}
        opacity={dark ? 0.55 : 0.28}
        scale={9}
        blur={2.8}
        far={4}
        color={dark ? '#09090b' : '#18181b'}
      />

      {/* studio reflections built from light panels — no HDR download */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={2.2} position={[0, 4, 3]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={1.2} position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[4, 6, 1]} />
        <Lightformer form="rect" intensity={1.4} color={EMBER} position={[5, -1, 1]} rotation-y={-Math.PI / 2} scale={[3, 4, 1]} />
      </Environment>
    </Canvas>
  )
}
