import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';

export default function Croissant({ spin = true }: { spin?: boolean }) {
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    if (spin && ref.current) {
      ref.current.rotation.y += dt * 0.5;
      ref.current.position.y = Math.sin(performance.now() * 0.0015) * 0.05;
    }
  });
  return (
    <group ref={ref} rotation={[0.2, 0, 0.2]}>
      <mesh>
        <torusGeometry args={[0.7, 0.3, 24, 48, Math.PI * 1.2]} />
        <meshStandardMaterial color="#E0A56A" roughness={0.6} metalness={0.05} />
      </mesh>
      <mesh position={[0.55, 0.15, 0]} rotation={[0, 0, 0.6]}>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshStandardMaterial color="#D38F4F" roughness={0.7} />
      </mesh>
      <mesh position={[-0.55, 0.15, 0]} rotation={[0, 0, -0.6]}>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshStandardMaterial color="#D38F4F" roughness={0.7} />
      </mesh>
    </group>
  );
}
