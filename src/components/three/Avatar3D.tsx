import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { GLOBE_POINTS, LAND_MASK } from './landMask'
import LazyCanvas from './LazyCanvas'

const RADIUS = 1.6
const SPIN = 0.35
const KOKAND = { lat: 40.53, lon: 70.94 }

/** Latitude and longitude in degrees to a point on the globe, east to the right. */
function toVector(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = THREE.MathUtils.degToRad(lat)
  const theta = THREE.MathUtils.degToRad(lon)
  return new THREE.Vector3(
    Math.cos(theta) * Math.cos(phi) * radius,
    Math.sin(phi) * radius,
    -Math.sin(theta) * Math.cos(phi) * radius,
  )
}

/** Land dots only: the same Fibonacci spiral the mask was built on. */
function createLand(): THREE.BufferGeometry {
  const bits = Uint8Array.from(atob(LAND_MASK), (char) => char.charCodeAt(0))
  const golden = Math.PI * (3 - Math.sqrt(5))
  const south = new THREE.Color('#00d4ff')
  const north = new THREE.Color('#00ff88')
  const mixed = new THREE.Color()
  const positions: number[] = []
  const colors: number[] = []

  for (let i = 0; i < GLOBE_POINTS; i += 1) {
    if (!(bits[i >> 3] & (1 << (i & 7)))) continue
    const y = 1 - (i / (GLOBE_POINTS - 1)) * 2
    const r = Math.sqrt(Math.max(0, 1 - y * y))
    const theta = golden * i
    positions.push(Math.cos(theta) * r * RADIUS, y * RADIUS, -Math.sin(theta) * r * RADIUS)
    mixed.copy(south).lerp(north, (y + 1) / 2)
    colors.push(mixed.r, mixed.g, mixed.b)
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  return geometry
}

/** Without a texture WebGL draws points as squares. */
function createDot(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 32
  canvas.height = 32
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#fff'
  ctx.arc(16, 16, 14, 0, Math.PI * 2)
  ctx.fill()
  return new THREE.CanvasTexture(canvas)
}

function Globe() {
  const globeRef = useRef<THREE.Group>(null)
  const pulseRef = useRef<THREE.Mesh>(null)
  const satelliteRef = useRef<THREE.Group>(null)
  const velocity = useRef(0)
  const dragging = useRef(false)
  const gl = useThree((state) => state.gl)

  const land = useMemo(createLand, [])
  const dot = useMemo(createDot, [])
  useEffect(
    () => () => {
      land.dispose()
      dot.dispose()
    },
    [land, dot],
  )

  const marker = useMemo(() => {
    const position = toVector(KOKAND.lat, KOKAND.lon, RADIUS * 1.01)
    const facing = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      position.clone().normalize(),
    )
    return { position, facing }
  }, [])

  // A sideways drag spins the globe; a vertical one still scrolls the page.
  useEffect(() => {
    const element = gl.domElement
    let lastX = 0
    element.style.touchAction = 'pan-y'

    const onDown = (event: PointerEvent) => {
      dragging.current = true
      lastX = event.clientX
      element.setPointerCapture(event.pointerId)
    }
    const onMove = (event: PointerEvent) => {
      if (!dragging.current || !globeRef.current) return
      const step = (event.clientX - lastX) * 0.008
      globeRef.current.rotation.y += step
      velocity.current = step * 40
      lastX = event.clientX
    }
    const onUp = () => {
      dragging.current = false
    }

    element.addEventListener('pointerdown', onDown)
    element.addEventListener('pointermove', onMove)
    element.addEventListener('pointerup', onUp)
    element.addEventListener('pointercancel', onUp)
    return () => {
      element.removeEventListener('pointerdown', onDown)
      element.removeEventListener('pointermove', onMove)
      element.removeEventListener('pointerup', onUp)
      element.removeEventListener('pointercancel', onUp)
    }
  }, [gl])

  useFrame((state, frameDelta) => {
    // After a pause off screen the first frame can report a very long delta.
    const delta = Math.min(frameDelta, 0.1)
    if (globeRef.current && !dragging.current) {
      globeRef.current.rotation.y += (SPIN + velocity.current) * delta
      velocity.current *= Math.exp(-3 * delta)
    }
    if (satelliteRef.current) satelliteRef.current.rotation.z += delta * 0.8
    if (pulseRef.current) {
      const t = (state.clock.elapsedTime % 1.8) / 1.8
      pulseRef.current.scale.setScalar(1 + t * 3)
      ;(pulseRef.current.material as THREE.MeshBasicMaterial).opacity = 0.9 * (1 - t)
    }
  })

  return (
    <group rotation={[0.45, 0, 0.12]}>
      {/* Starts with Central Asia coming into view. */}
      <group ref={globeRef} rotation={[0, THREE.MathUtils.degToRad(-90 - KOKAND.lon - 35), 0]}>
        {/* Opaque core hides the far side of the globe. */}
        <mesh>
          <sphereGeometry args={[RADIUS * 0.985, 48, 32]} />
          <meshBasicMaterial color="#0d1a20" />
        </mesh>
        <points geometry={land}>
          <pointsMaterial size={0.06} map={dot} alphaTest={0.4} vertexColors sizeAttenuation />
        </points>
        <group position={marker.position} quaternion={marker.facing}>
          <mesh>
            <sphereGeometry args={[0.055, 16, 12]} />
            <meshBasicMaterial color="#ffb347" />
          </mesh>
          <mesh ref={pulseRef}>
            <ringGeometry args={[0.07, 0.09, 32]} />
            <meshBasicMaterial color="#ffb347" transparent depthWrite={false} side={THREE.DoubleSide} />
          </mesh>
        </group>
      </group>

      <group rotation={[Math.PI / 2.2, 0.25, 0]}>
        <mesh>
          <torusGeometry args={[2, 0.006, 8, 96]} />
          <meshBasicMaterial color="#00ff88" transparent opacity={0.35} />
        </mesh>
        <group ref={satelliteRef}>
          <mesh position={[2, 0, 0]}>
            <sphereGeometry args={[0.045, 12, 8]} />
            <meshBasicMaterial color="#e8fff5" />
          </mesh>
        </group>
      </group>
    </group>
  )
}

/** A dotted globe with Kokand marked, above the name and city on the about page. */
export default function Avatar3D() {
  return (
    <LazyCanvas
      camera={{ position: [0, 0, 5.4], fov: 45 }}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
    >
      <Globe />
    </LazyCanvas>
  )
}
