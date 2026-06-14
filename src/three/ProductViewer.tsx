import { OrbitControls } from '@react-three/drei';
import CanvasShell from './CanvasShell';
import Croissant from './models/Croissant';
import Loaf from './models/Loaf';
import Cupcake from './models/Cupcake';
import Donut from './models/Donut';
import Tart from './models/Tart';
import Cake from './models/Cake';
import Eclair from './models/Eclair';
import Scone from './models/Scone';
import { ModelKind } from '../data/products';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface Props {
  model: ModelKind;
  interactive?: boolean;
  autoRotate?: boolean;
}

function Model({ kind, spin }: { kind: ModelKind; spin: boolean }) {
  switch (kind) {
    case 'croissant': return <Croissant spin={spin} />;
    case 'loaf': return <Loaf spin={spin} />;
    case 'cupcake': return <Cupcake spin={spin} />;
    case 'donut': return <Donut spin={spin} />;
    case 'tart': return <Tart spin={spin} />;
    case 'cake': return <Cake spin={spin} />;
    case 'eclair': return <Eclair spin={spin} />;
    case 'scone': return <Scone spin={spin} />;
    default: return <Croissant spin={spin} />;
  }
}

export default function ProductViewer({ model, interactive = false, autoRotate = true }: Props) {
  const reduced = useReducedMotion();
  const spin = autoRotate && !reduced;
  return (
    <CanvasShell>
      <Model kind={model} spin={spin} />
      {interactive && <OrbitControls enablePan={false} enableZoom={true} autoRotate={false} />}
    </CanvasShell>
  );
}
