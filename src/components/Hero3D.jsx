import { useEffect, useRef, useState } from 'react'
import { Float } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { Bloom, ChromaticAberration, EffectComposer } from '@react-three/postprocessing'
import { AdditiveBlending } from 'three'

const PURPLE = '#a855f7'
const FULL_TURN = Math.PI * 2

// Flat list of coordinates of `count` points: x, y and z of the first one, then the second…
const pointsAt = (count, positionOf) =>
  new Float32Array(Array.from({ length: count }, (_, i) => positionOf(i, count)).flat())

const RING = pointsAt(200, (i, count) => {
  const angle = (i / count) * FULL_TURN
  const radius = 2 + Math.sin(i * 0.5) * 0.15
  return [Math.cos(angle) * radius, Math.sin(angle) * 0.15, Math.sin(angle) * radius]
})

const STARS = pointsAt(300, () => {
  const radius = 4 + Math.random() * 8
  const theta = Math.random() * FULL_TURN
  const phi = Math.random() * FULL_TURN
  return [Math.sin(theta) * Math.cos(phi) * radius, Math.sin(theta) * Math.sin(phi) * radius, Math.cos(theta) * radius]
})

function TorusKnot() {
  const knotRef = useRef()
  const materialRef = useRef()

  useFrame(({ clock, mouse }) => {
    const seconds = clock.getElapsedTime()
    knotRef.current.rotation.x = Math.sin(seconds * 0.08) * 0.15 + mouse.y * 0.5
    knotRef.current.rotation.y = seconds * 0.12 + mouse.x * 0.5
    materialRef.current.color.setHSL(0.76 + Math.sin(seconds * 0.03) * 0.07, 0.7, 0.55)
  })

  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.6}>
      <group ref={knotRef}>
        <mesh>
          <torusKnotGeometry args={[1, 0.35, 128, 16]} />
          <meshStandardMaterial ref={materialRef} metalness={0.9} roughness={0.1} color={PURPLE} />
        </mesh>
        <mesh scale={1.015}>
          <torusKnotGeometry args={[1, 0.35, 128, 16]} />
          <meshBasicMaterial color={PURPLE} wireframe transparent opacity={0.12} />
        </mesh>
      </group>
    </Float>
  )
}

// Points that turn together. `turn` receives their rotation and the seconds gone by.
function PointCloud({ positions, turn, ...material }) {
  const ref = useRef()

  useFrame(({ clock }) => turn(ref.current.rotation, clock.getElapsedTime()))

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial transparent sizeAttenuation {...material} />
    </points>
  )
}

function turnRing(rotation, seconds) {
  rotation.x = Math.sin(seconds * 0.15) * 0.3
  rotation.y = seconds * 0.08
}

function turnStars(rotation, seconds) {
  rotation.y = seconds * 0.005
}

function Scene() {
  return (
    <>
      <fog attach="fog" args={['#000000', 5, 30]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={3} color={PURPLE} />
      <directionalLight position={[-3, -2, 4]} intensity={1.5} color="#3b82f6" />
      <TorusKnot />
      <PointCloud positions={RING} turn={turnRing} size={0.025} color="#818cf8" opacity={0.4} />
      <PointCloud positions={STARS} turn={turnStars} size={0.02} color="#a78bfa" opacity={0.12} blending={AdditiveBlending} />
      <EffectComposer>
        <Bloom luminanceThreshold={0.08} luminanceSmoothing={0.9} intensity={0.4} />
        <ChromaticAberration offset={[0.0005, 0.0005]} />
      </EffectComposer>
    </>
  )
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return reduced
}

export default function Hero3D() {
  if (usePrefersReducedMotion()) return null

  return (
    <div className="w-full h-full" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }} dpr={[1, 1.5]} gl={{ antialias: true }}>
        <Scene />
      </Canvas>
    </div>
  )
}
