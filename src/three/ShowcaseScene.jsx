import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, MeshReflectorMaterial, RoundedBox, useCursor, useTexture } from '@react-three/drei'
import { easing } from 'maath'
import { isSmallScreen } from '../hooks/useInView'

const W = 3.2
const H = 2 // écrans au format 16:10, comme les captures

function Screen({ project, index, active, total, onSelect, onOpen }) {
  const group = useRef()
  const mat = useRef()
  const [hovered, setHovered] = useState(false)
  useCursor(hovered)

  const texture = useTexture(project.image)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8

  useFrame((state, dt) => {
    // Décalage circulaire : avec 3 projets, l'un est à gauche, l'autre à droite
    let d = index - active
    if (d > total / 2) d -= total
    if (d < -total / 2) d += total
    const isActive = d === 0
    easing.damp3(
      group.current.position,
      [d * 3.5, isActive && hovered ? 0.08 : 0, -Math.abs(d) * 2 + (isActive ? 0.3 : 0)],
      0.4,
      dt
    )
    easing.dampE(
      group.current.rotation,
      isActive ? [-state.pointer.y * 0.08, state.pointer.x * 0.14, 0] : [0, -Math.sign(d) * 0.62, 0],
      0.4,
      dt
    )
    easing.dampC(mat.current.color, isActive ? '#ffffff' : hovered ? '#77777f' : '#45454c', 0.3, dt)
  })

  const handleClick = (e) => {
    e.stopPropagation()
    if (e.delta > 8) return // c'était un glissement, pas un clic
    if (index === active) onOpen(index)
    else onSelect(index)
  }

  return (
    <group
      ref={group}
      onClick={handleClick}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHovered(true)
      }}
      onPointerOut={() => setHovered(false)}
    >
      <RoundedBox args={[W + 0.14, H + 0.14, 0.08]} radius={0.05} smoothness={4} position={[0, 0, -0.05]}>
        <meshStandardMaterial color="#141417" metalness={0.8} roughness={0.25} />
      </RoundedBox>
      <mesh>
        <planeGeometry args={[W, H]} />
        <meshBasicMaterial ref={mat} map={texture} toneMapped={false} />
      </mesh>
    </group>
  )
}

// Halo coloré derrière les écrans, teinté avec la couleur du projet actif
function Glow({ color }) {
  const mat = useRef()
  const texture = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 256
    const g = c.getContext('2d')
    const gradient = g.createRadialGradient(128, 128, 0, 128, 128, 128)
    gradient.addColorStop(0, 'rgba(255,255,255,1)')
    gradient.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = gradient
    g.fillRect(0, 0, 256, 256)
    return new THREE.CanvasTexture(c)
  }, [])

  useFrame((_, dt) => easing.dampC(mat.current.color, color, 0.5, dt))

  return (
    <mesh position={[0, 0.6, -5]} scale={[16, 9, 1]}>
      <planeGeometry />
      <meshBasicMaterial ref={mat} map={texture} transparent opacity={0.45} depthWrite={false} toneMapped={false} fog={false} />
    </mesh>
  )
}

function Carousel({ projects, active, onSelect, onOpen, small }) {
  const { viewport } = useThree()
  const scale = Math.min(1.12, viewport.width / 4.2)

  useFrame((state, dt) => {
    easing.damp3(state.camera.position, [state.pointer.x * 0.5, 0.35 + state.pointer.y * 0.2, 6.6], 0.7, dt)
    state.camera.lookAt(0, 0, 0)
  })

  return (
    <>
      <group scale={scale}>
        {projects.map((project, index) => (
          <Screen key={project.id} project={project} index={index} active={active} total={projects.length} onSelect={onSelect} onOpen={onOpen} />
        ))}
      </group>
      <Glow color={projects[active].accent} />
      <mesh rotation-x={-Math.PI / 2} position={[0, -(H / 2) * scale - 0.25, 0]}>
        <planeGeometry args={[60, 60]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={small ? 512 : 1024}
          mixBlur={1}
          mixStrength={small ? 25 : 45}
          roughness={1}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#0c0c0e"
          metalness={0.6}
          mirror={0.6}
        />
      </mesh>
    </>
  )
}

export default function ShowcaseScene({ projects, active, onSelect, onOpen, eventSource, running }) {
  const small = isSmallScreen()
  return (
    <Canvas
      eventSource={eventSource}
      eventPrefix="client"
      frameloop={running ? 'always' : 'never'}
      camera={{ position: [0, 0.35, 7], fov: 35 }}
      dpr={[1, small ? 1.5 : 2]}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
    >
      <color attach="background" args={['#0a0a0b']} />
      <fog attach="fog" args={['#0a0a0b', 8, 17]} />
      <ambientLight intensity={0.4} />
      <Carousel projects={projects} active={active} onSelect={onSelect} onOpen={onOpen} small={small} />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={2} position={[0, 4, 4]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={1} position={[-6, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
      </Environment>
    </Canvas>
  )
}
