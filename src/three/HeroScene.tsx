import CanvasShell from './CanvasShell';
import Croissant from './models/Croissant';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Float } from '@react-three/drei';

export default function HeroScene() {
  const reduced = useReducedMotion();
  return (
    <CanvasShell camera={{ position: [0, 0.4, 3.2], fov: 38 }}>
      <Float speed={reduced ? 0 : 1.2} floatIntensity={reduced ? 0 : 0.6} rotationIntensity={reduced ? 0 : 0.3}>
        <Croissant spin={!reduced} />
      </Float>
    </CanvasShell>
  );
}
