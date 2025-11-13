import { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls, useGLTF } from '@react-three/drei';

function Model({ url }: { url: string }) {
  const gltf = useGLTF(url);
  return <primitive object={gltf.scene} />;
}

export default function ProductModelViewer({ glbUrl }: { glbUrl: string }) {
  const camera = useMemo(() => ({ position: [0, 0, 3] as [number, number, number] }), []);
  return (
    <Canvas camera={camera}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <Suspense fallback={null}>
        <Model url={glbUrl} />
        <Environment preset="city" />
      </Suspense>
      <OrbitControls enablePan={false} autoRotate autoRotateSpeed={0.5} />
    </Canvas>
  );
}

useGLTF.preload('/models/bottle.glb');

