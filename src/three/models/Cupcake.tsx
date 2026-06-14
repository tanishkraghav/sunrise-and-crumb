import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';

export default function Cupcake({ spin = true }: { spin?: boolean }) {
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    if (spin && ref.current) ref.current.rotation.y += dt * 0.6;
  });
  return (
    <group ref={ref} position={[0, -0.2, 0]}>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.45, 0.35, 0.5, 24]} />
        <meshStandardMaterial color="#8B5A2B" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.45, 0]}>
        <sphereGeometry args={[0.55, 24, 24]} />
        <meshStandardMaterial color="#F2B6C0" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.95, 0]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#B23A48" roughness={0.4} />
      </mesh>
    </group>
  );
}
