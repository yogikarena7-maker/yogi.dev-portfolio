'use client'

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

import { useReducedMotion } from '@/hooks/use-reduced-motion'

const ACCENT = '#ff6a2b'
const BONE = '#f2ece4'
const SHARD_COUNT = 42
const DUST_COUNT = 520

const ORBITS = [
  { radius: 1.95, tilt: [1.15, 0.2, 0], speed: 0.22, color: BONE, opacity: 0.22 },
  { radius: 2.2, tilt: [1.45, -0.55, 0.3], speed: -0.15, color: ACCENT, opacity: 0.6 },
  { radius: 2.45, tilt: [0.75, 0.9, -0.2], speed: 0.1, color: BONE, opacity: 0.14 },
] as const

type Motion = { pointerX: number; pointerY: number; scroll: number }

function seededRandom(seed: number) {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let value = Math.imul(state ^ (state >>> 15), 1 | state)
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }
}

function createObsidianGeometry() {
  const base = new THREE.IcosahedronGeometry(1, 1)
  base.deleteAttribute('uv')
  base.deleteAttribute('normal')

  const geometry = mergeVertices(base, 1e-4)
  base.dispose()

  const random = seededRandom(11)
  const position = geometry.attributes.position
  const vertex = new THREE.Vector3()
  for (let index = 0; index < position.count; index++) {
    vertex.fromBufferAttribute(position, index)
    vertex.multiplyScalar(0.82 + random() * 0.34)
    position.setXYZ(index, vertex.x, vertex.y * 1.24, vertex.z)
  }
  geometry.computeVertexNormals()
  return geometry
}

function Shards() {
  const mesh = useRef<THREE.InstancedMesh>(null)

  useLayoutEffect(() => {
    const instanced = mesh.current
    if (!instanced) return

    const random = seededRandom(7)
    const dummy = new THREE.Object3D()
    for (let index = 0; index < SHARD_COUNT; index++) {
      dummy.position.setFromSphericalCoords(
        2.1 + random() * 1.5,
        Math.acos(2 * random() - 1),
        random() * Math.PI * 2,
      )
      dummy.rotation.set(
        random() * Math.PI,
        random() * Math.PI,
        random() * Math.PI,
      )
      dummy.scale.setScalar(0.025 + random() * 0.07)
      dummy.updateMatrix()
      instanced.setMatrixAt(index, dummy.matrix)
    }
    instanced.instanceMatrix.needsUpdate = true
  }, [])

  return (
    <instancedMesh
      ref={mesh}
      args={[undefined, undefined, SHARD_COUNT]}
      frustumCulled={false}
    >
      <tetrahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color="#1c1917"
        metalness={1}
        roughness={0.2}
        flatShading
      />
    </instancedMesh>
  )
}

function Dust() {
  const positions = useMemo(() => {
    const random = seededRandom(21)
    const data = new Float32Array(DUST_COUNT * 3)
    const point = new THREE.Vector3()
    for (let index = 0; index < DUST_COUNT; index++) {
      point.setFromSphericalCoords(
        2.4 + random() * 4,
        Math.acos(2 * random() - 1),
        random() * Math.PI * 2,
      )
      data.set([point.x, point.y, point.z], index * 3)
    }
    return data
  }, [])

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={BONE}
        size={0.02}
        sizeAttenuation
        transparent
        opacity={0.5}
        depthWrite={false}
      />
    </points>
  )
}

function Artifact({
  motion,
  animate,
}: {
  motion: RefObject<Motion>
  animate: boolean
}) {
  const group = useRef<THREE.Group>(null)
  const core = useRef<THREE.Group>(null)
  const shell = useRef<THREE.LineSegments>(null)
  const field = useRef<THREE.Group>(null)
  const orbits = useRef<THREE.Group[]>([])
  const settled = useRef(false)

  const size = useThree((state) => state.size)
  const viewport = useThree((state) => state.viewport)
  const compact = size.width < 768

  const coreGeometry = useMemo(createObsidianGeometry, [])
  const coreEdges = useMemo(
    () => new THREE.EdgesGeometry(coreGeometry, 1),
    [coreGeometry],
  )
  const shellEdges = useMemo(() => {
    const source = new THREE.IcosahedronGeometry(1.55, 1)
    const edges = new THREE.EdgesGeometry(source, 1)
    source.dispose()
    return edges
  }, [])

  useEffect(
    () => () => {
      coreGeometry.dispose()
      coreEdges.dispose()
      shellEdges.dispose()
    },
    [coreGeometry, coreEdges, shellEdges],
  )

  useFrame((_, delta) => {
    const root = group.current
    if (!root) return

    const { pointerX, pointerY, scroll } = motion.current
    const targetX = (compact ? 0 : viewport.width * 0.25) + pointerX * 0.18
    const targetY =
      viewport.height * (compact ? 0.2 : 0.13) + pointerY * 0.12 + scroll * 1.1
    const targetScale = (compact ? 0.56 : 0.8) * (1 - scroll * 0.2)
    const targetRotationY = pointerX * 0.45 + scroll * 1.4
    const targetRotationX = -pointerY * 0.3 + scroll * 0.5

    if (!settled.current) {
      settled.current = true
      root.position.set(targetX, targetY, 0)
      root.scale.setScalar(targetScale)
      root.rotation.set(targetRotationX, targetRotationY, 0)
    } else {
      const { damp } = THREE.MathUtils
      root.position.x = damp(root.position.x, targetX, 4, delta)
      root.position.y = damp(root.position.y, targetY, 4, delta)
      root.scale.setScalar(damp(root.scale.x, targetScale, 4, delta))
      root.rotation.y = damp(root.rotation.y, targetRotationY, 3, delta)
      root.rotation.x = damp(root.rotation.x, targetRotationX, 3, delta)
    }

    if (!animate) return

    if (core.current) {
      core.current.rotation.y += delta * 0.16
      core.current.rotation.x += delta * 0.05
    }
    if (shell.current) {
      shell.current.rotation.y -= delta * 0.08
      shell.current.rotation.z += delta * 0.035
    }
    if (field.current) field.current.rotation.y += delta * 0.025
    orbits.current.forEach((orbit, index) => {
      orbit.rotation.z += delta * ORBITS[index].speed
    })
  })

  return (
    <group ref={group}>
      <group ref={core}>
        <mesh geometry={coreGeometry}>
          <meshPhysicalMaterial
            color="#0c0b0b"
            metalness={0.92}
            roughness={0.16}
            clearcoat={1}
            clearcoatRoughness={0.12}
            envMapIntensity={1.5}
            flatShading
          />
        </mesh>
        <lineSegments geometry={coreEdges} scale={1.003}>
          <lineBasicMaterial color={ACCENT} transparent opacity={0.55} />
        </lineSegments>
      </group>

      <lineSegments ref={shell} geometry={shellEdges}>
        <lineBasicMaterial color={BONE} transparent opacity={0.12} />
      </lineSegments>

      {ORBITS.map((orbit, index) => (
        <group key={orbit.radius} rotation={[...orbit.tilt]}>
          <group
            ref={(node) => {
              if (node) orbits.current[index] = node
            }}
          >
            <mesh>
              <torusGeometry args={[orbit.radius, 0.006, 8, 180]} />
              <meshBasicMaterial
                color={orbit.color}
                transparent
                opacity={orbit.opacity}
              />
            </mesh>
            <mesh position={[orbit.radius, 0, 0]}>
              <sphereGeometry args={[0.05, 16, 16]} />
              <meshBasicMaterial color={ACCENT} toneMapped={false} />
            </mesh>
          </group>
        </group>
      ))}

      <group ref={field}>
        <Shards />
        <Dust />
      </group>
    </group>
  )
}

export function HeroScene() {
  const wrapper = useRef<HTMLDivElement>(null)
  const motion = useRef<Motion>({ pointerX: 0, pointerY: 0, scroll: 0 })
  const [inView, setInView] = useState(true)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const handlePointer = (event: PointerEvent) => {
      motion.current.pointerX = (event.clientX / window.innerWidth) * 2 - 1
      motion.current.pointerY = -((event.clientY / window.innerHeight) * 2 - 1)
    }
    const handleScroll = () => {
      motion.current.scroll = Math.min(window.scrollY / window.innerHeight, 1)
    }

    handleScroll()
    window.addEventListener('pointermove', handlePointer, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('pointermove', handlePointer)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    const element = wrapper.current
    if (!element) return

    const observer = new IntersectionObserver(([entry]) =>
      setInView(entry.isIntersecting),
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const frameloop = !inView ? 'never' : reducedMotion ? 'demand' : 'always'

  return (
    <div ref={wrapper} className="pointer-events-none absolute inset-0">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 8], fov: 38 }}
        frameloop={frameloop}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.25} />
        <directionalLight position={[4, 5, 3]} intensity={1.2} color="#fff1e0" />
        <pointLight position={[-3, 2, 4]} intensity={30} color={ACCENT} />

        <Artifact motion={motion} animate={!reducedMotion} />

        <Environment resolution={256} frames={1}>
          <Lightformer
            form="rect"
            intensity={6}
            color={ACCENT}
            position={[-5, 1, 2]}
            scale={[3, 7, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={3}
            color="#fff3e6"
            position={[5, 3, 2]}
            scale={[2, 6, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={4}
            color="#ff8a4c"
            position={[0, 5, -3]}
            scale={3}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            color="#ffffff"
            position={[0, -5, 1]}
            scale={[9, 1, 1]}
            target={[0, 0, 0]}
          />
        </Environment>
      </Canvas>
    </div>
  )
}
