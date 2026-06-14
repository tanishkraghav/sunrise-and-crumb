import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';

export default function Tart({ spin = true }: { spin?: boolean }) {
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    if (spin && ref.current) ref.current.rotation.y += dt * 0.45;
  });
  return (
    <group ref={ref}>
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.7, 0.6, 0.2, 32]} />
        <meshStandardMaterial color="#B97A4B" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.62, 0.62, 0.08, 32]} />
        <meshStandardMaterial color="#3A1F12" roughness={0.4} metalness={0.1} />
      </mesh>
      {[...Array(8)].map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.4, 0.18, Math.sin(a) * 0.4]}>
            <sphereGeometry args={[0.06, 12, 12]} />
            <meshStandardMaterial color="#8B5A2B" roughness={0.6} />
          </mesh>
        );
      })}
    </group>
  );
}
