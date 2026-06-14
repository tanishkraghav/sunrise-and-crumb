import { Canvas } from '@react-three/fiber';
import { ReactNode, Suspense } from 'react';

interface Props {
  children: ReactNode;
  camera?: { position?: [number, number, number]; fov?: number };
  className?: string;
}

export default function CanvasShell({ children, camera, className = '' }: Props) {
  return (
    <div className={`canvas-wrap ${className}`}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: camera?.position ?? [0, 0.6, 3.2], fov: camera?.fov ?? 38 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={["#FFF8F0"]} />
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 4, 2]} intensity={1.1} castShadow />
        <directionalLight position={[-3, 2, -2]} intensity={0.3} color="#F4B860" />
        <Suspense fallback={null}>{children}</Suspense>
      </Canvas>
    </div>
  );
}
