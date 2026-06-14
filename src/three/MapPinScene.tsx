import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';
import CanvasShell from './CanvasShell';
import { useReducedMotion } from '../hooks/useReducedMotion';

function Pin() {
  const ref = useRef<Group>(null);
  const reduced = useReducedMotion();
  useFrame(() => {
    if (reduced || !ref.current) return;
    ref.current.position.y = 0.4 + Math.sin(performance.now() * 0.003) * 0.08;
  });
  return (
    <group ref={ref} position={[0, 0.4, 0]}>
      <mesh position={[0, 0.25, 0]}>
        <sphereGeometry args={[0.28, 24, 24]} />
        <meshStandardMaterial color="#E6859A" roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.1, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.22, 0.5, 24]} />
        <meshStandardMaterial color="#E6859A" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.28, 0.18]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#FFF8F0" />
      </mesh>
    </group>
  );
}

export default function MapPinScene() {
  return (
    <CanvasShell camera={{ position: [0, 0.6, 2.6], fov: 40 }}>
      <Pin />
      <mesh position={[0, -0.45, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.3, 48]} />
        <meshStandardMaterial color="#F4E1C8" roughness={0.9} />
      </mesh>
    </CanvasShell>
  );
}
