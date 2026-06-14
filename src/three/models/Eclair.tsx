import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';

export default function Eclair({ spin = true }: { spin?: boolean }) {
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    if (spin && ref.current) ref.current.rotation.y += dt * 0.45;
  });
  return (
    <group ref={ref} rotation={[0, 0, Math.PI / 2]}>
      <mesh>
        <capsuleGeometry args={[0.25, 0.9, 12, 24]} />
        <meshStandardMaterial color="#D9A45B" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.18, 0]} scale={[0.85, 1, 0.85]}>
        <capsuleGeometry args={[0.2, 0.9, 12, 24]} />
        <meshStandardMaterial color="#8FBF6B" roughness={0.5} />
      </mesh>
    </group>
  );
}
