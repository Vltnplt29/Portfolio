import { useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, MeshTransmissionMaterial, Sparkles, Text } from '@react-three/drei'
import { easing } from 'maath'
import { isSmallScreen } from '../hooks/useInView'
import { asset } from '../utils/asset'

const ACCENT = '#d4ff3f'

function GlassKnot({ small }) {
  const ref = useRef()
  const { viewport } = useThree()
  const scale = Math.min(1, viewport.width / 6.2) * 0.95

  useFrame((state, dt) => {
    const m = ref.current
    m.rotation.x += dt * 0.12
    m.rotation.y += dt * 0.18
    easing.damp3(m.position, [state.pointer.x * 0.35, state.pointer.y * 0.25, -1.6], 0.6, dt)
  })

  return (
    <mesh ref={ref} scale={scale}>
      <torusKnotGeometry args={[1, 0.3, small ? 140 : 260, small ? 24 : 40]} />
      <MeshTransmissionMaterial
        backside
        backsideThickness={0.3}
        thickness={0.35}
        samples={small ? 3 : 8}
        resolution={small ? 384 : 1024}
        roughness={0.06}
        ior={1.3}
        chromaticAberration={0.09}
        anisotropy={0.3}
        distortion={0.35}
        distortionScale={0.4}
        temporalDistortion={0.12}
        clearcoat={1}
        attenuationDistance={0.8}
        attenuationColor={ACCENT}
        color="#f6ffe6"
      />
    </mesh>
  )
}

function Name() {
  const { viewport } = useThree()
  const size = Math.min(viewport.width / (viewport.aspect < 1 ? 6.3 : 7.3), 1.4)
  const common = {
    font: asset('/fonts/geist-600.woff'),
    fontSize: size,
    letterSpacing: -0.06,
    anchorX: 'center',
    anchorY: 'middle',
    color: '#ededef',
  }
  return (
    <group position={[0, 0.1, 0.4]}>
      <Text {...common} position={[0, size * 0.52, 0]}>
        VALENTIN
      </Text>
      <Text {...common} position={[0, -size * 0.52, 0]}>
        PHILIPPART
      </Text>
    </group>
  )
}

function CameraRig() {
  useFrame((state, dt) => {
    easing.damp3(state.camera.position, [state.pointer.x * 0.4, state.pointer.y * 0.25, 6], 0.8, dt)
    state.camera.lookAt(0, 0, 0)
  })
  return null
}

export default function HeroScene({ eventSource, active }) {
  const small = isSmallScreen()
  return (
    <Canvas
      eventSource={eventSource}
      eventPrefix="client"
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0, 6], fov: 35 }}
      dpr={[1, small ? 1.5 : 2]}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
    >
      <color attach="background" args={['#0a0a0b']} />
      <Name />
      <GlassKnot small={small} />
      <Sparkles count={small ? 30 : 70} scale={[10, 5, 4]} size={2.2} speed={0.25} opacity={0.6} color={ACCENT} />
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer form="circle" intensity={4} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={2} />
          <Lightformer form="circle" intensity={2} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={2} />
          <Lightformer form="ring" color={ACCENT} intensity={6} rotation-y={Math.PI / 2} position={[-0.1, -1, -5]} scale={10} />
          <Lightformer form="rect" intensity={3} rotation-y={-Math.PI / 2} position={[10, 1, 0]} scale={[10, 1, 1]} />
          <Lightformer form="rect" color="#8b5cf6" intensity={2} rotation-y={Math.PI / 2} position={[-10, -1, 0]} scale={[10, 2, 1]} />
        </group>
      </Environment>
      <CameraRig />
    </Canvas>
  )
}
