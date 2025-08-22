'use client';

import { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';

function Model({ url }) {
  const { scene } = useGLTF(url);
  const modelRef = useRef();
  
  // Floating animation
  useFrame((state) => {
    if (modelRef.current) {
      modelRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  return <primitive ref={modelRef} object={scene} scale={0.8} />;
}

function LoadingSpinner() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}

export default function ModelViewer() {
  const [loaded, setLoaded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
      setLoaded(true);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div 
      className={`w-full h-96 md:h-[500px] relative transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
    >
      <Canvas camera={{ position: [5, 5, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
        <pointLight position={[-10, -10, -10]} />
        <Suspense fallback={null}>
          <Model url="/models/product.glb" />
        </Suspense>
        <OrbitControls enableZoom={true} enablePan={false} />
      </Canvas>
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-900 bg-opacity-70">
          <LoadingSpinner />
        </div>
      )}
    </div>
  );
}