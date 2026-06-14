import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';

export default function Scone({ spin = true }: { spin?: boolean }) {
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    if (spin && ref.current) ref.current.rotation.y += dt * 0.5;
  });
  return (
    <group ref={ref}>
      <mesh>
        <coneGeometry args={[0.7, 0.6, 3]} />
        <meshStandardMaterial color="#E2933B" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.32, 0]}>
        <coneGeometry args={[0.5, 0.25, 3]} />
        <meshStandardMaterial color="#F4B860" roughness={0.5} />
      </mesh>
    </group>
  );
}
