"use client"

import { Canvas } from "@react-three/fiber"
import { Html, Environment, OrbitControls, ContactShadows } from "@react-three/drei"
import { Suspense, useMemo } from "react"
import { useRouter } from "next/navigation"
import { plants } from "@/data/plants"
import * as THREE from "three"

function Markers() {
  const router = useRouter()
  // Deterministic marker positions
  const positions = useMemo<THREE.Vector3[]>(
    () => plants.map((_, i) => new THREE.Vector3(Math.sin(i) * 3, 0.4, Math.cos(i) * 3)),
    [],
  )

  return (
    <group>
      {plants.map((p, idx) => (
        <mesh key={p.id} position={positions[idx]} onClick={() => router.push(`/plants/${p.slug}`)}>
          <sphereGeometry args={[0.2, 32, 32]} />
          <meshStandardMaterial color="seagreen" />
          <Html center className="pointer-events-none select-none">
            <div className="rounded bg-background/80 px-2 py-1 text-xs shadow">{p.common_name}</div>
          </Html>
        </mesh>
      ))}
    </group>
  )
}

export default function GardenCanvas() {
  return (
    <Canvas camera={{ position: [0, 4, 8], fov: 50 }}>
      <Suspense fallback={null}>
        <Environment preset="park" />
      </Suspense>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 10, 5]} intensity={1} />
      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#9ccc65" />
      </mesh>
      <Markers />
      <ContactShadows opacity={0.4} scale={10} blur={2} far={10} />
      <OrbitControls enablePan enableZoom enableRotate />
    </Canvas>
  )
}
