import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';

export default function Donut({ spin = true }: { spin?: boolean }) {
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    if (spin && ref.current) ref.current.rotation.y += dt * 0.5;
  });
  return (
    <group ref={ref} rotation={[Math.PI / 3, 0, 0]}>
      <mesh>
        <torusGeometry args={[0.6, 0.25, 24, 64]} />
        <meshStandardMaterial color="#C68B59" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.18, 0]}>
        <torusGeometry args={[0.6, 0.18, 24, 64]} />
        <meshStandardMaterial color="#F2B6C0" roughness={0.4} />
      </mesh>
    </group>
  );
}
