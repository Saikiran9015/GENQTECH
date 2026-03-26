import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Text } from '@react-three/drei'
import * as THREE from 'three'

const LogoSegment = ({ index, total, color }: { index: number; total: number; color: string }) => {
  const meshRef = useRef<THREE.Mesh>(null)
  const angle = (index / total) * Math.PI * 2
  const x = Math.cos(angle) * 2.5
  const y = Math.sin(angle) * 2.5

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z += 0.01
      meshRef.current.position.y = y + Math.sin(state.clock.elapsedTime + index) * 0.2
    }
  })

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh ref={meshRef} position={[x, y, 0]} rotation={[0, 0, angle]}>
        <boxGeometry args={[1.2, 0.4, 0.4]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.8}
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>
    </Float>
  )
}

export const ThreeDLogo = () => {
  const groupRef = useRef<THREE.Group>(null)
  const colors = ['#ff00ff', '#bc13fe', '#00f2ff', '#00ffff', '#39ff14', '#ffcf00', '#ff8c00', '#ff00ff']

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.5
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.2
    }
  })

  return (
    <group ref={groupRef}>
      {colors.map((color, i) => (
        <LogoSegment key={i} index={i} total={colors.length} color={color} />
      ))}
      <Text
        position={[0, 0, 0.5]}
        fontSize={1.2}
        color="white"
        maxWidth={2}
        textAlign="center"
      >
        GQ
      </Text>
      <pointLight position={[0, 0, 5]} intensity={2} color="#00f2ff" />
      <ambientLight intensity={0.5} />
    </group>
  )
}
