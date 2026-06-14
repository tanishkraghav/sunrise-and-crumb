import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';

export default function Loaf({ spin = true }: { spin?: boolean }) {
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    if (spin && ref.current) ref.current.rotation.y += dt * 0.4;
  });
  return (
    <group ref={ref}>
      <mesh position={[0, 0, 0]} scale={[1.4, 0.7, 0.9]}>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshStandardMaterial color="#B97A4B" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.45, 0]} rotation={[0, 0, 0.4]} scale={[1.1, 0.05, 0.04]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#7A4A24" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.45, 0.15]} rotation={[0, 0, 0.4]} scale={[1.0, 0.04, 0.04]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#7A4A24" roughness={0.9} />
      </mesh>
    </group>
  );
}
