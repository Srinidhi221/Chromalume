import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

interface PunnettSquare3DProps {
  pattern: 'dominant' | 'recessive' | 'xDominant' | 'xRecessive';
}

const patterns = {
  dominant: ["AA", "Aa", "Aa", "aa"],
  recessive: ["AA", "Aa", "Aa", "aa"],
  xDominant: ["XᴰXᴰ", "XᴰX", "XᴰY", "XY"],
  xRecessive: ["XʳXʳ", "XʳX", "XʳY", "XY"]
};

function getColor(genotype: string): string {
  if (genotype.includes("aa") || genotype.includes("XʳY") || genotype.includes("XʳXʳ")) return "#ff3b3b"; // affected - red
  if (genotype.includes("Aa") || genotype.includes("XʳX")) return "#ffd93b"; // carrier - yellow
  return "#55ff7e"; // healthy - green
}

function Square({ 
  genotype, 
  position, 
  onHover, 
  onLeave 
}: { 
  genotype: string; 
  position: [number, number, number];
  onHover: (genotype: string) => void;
  onLeave: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const color = getColor(genotype);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002;
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        onHover(genotype);
      }}
      onPointerOut={() => {
        setHovered(false);
        onLeave();
      }}
      scale={hovered ? 1.15 : 1}
    >
      <boxGeometry args={[1, 1, 0.1]} />
      <meshStandardMaterial 
        color={color} 
        metalness={0.3} 
        roughness={0.3} 
      />
    </mesh>
  );
}

function PunnettSquare3D({ pattern }: PunnettSquare3DProps) {
  const [tooltip, setTooltip] = useState<{ show: boolean; text: string }>({
    show: false,
    text: ''
  });

  const genotypeSet = patterns[pattern];
  const offset = 1.2;

  const handleHover = (genotype: string) => {
    setTooltip({
      show: true,
      text: `Genotype: ${genotype}`
    });
  };

  const handleLeave = () => {
    setTooltip({ show: false, text: '' });
  };

  return (
    <div className="relative w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 60 }}
        gl={{ antialias: true }}
      >
        <ambientLight intensity={1.5} />
        <pointLight position={[2, 2, 5]} intensity={2} />
        
        {genotypeSet.map((genotype, i) => {
          const x = (i % 2) * offset - 0.6;
          const y = -Math.floor(i / 2) * offset + 0.6;
          
          return (
            <Square
              key={i}
              genotype={genotype}
              position={[x, y, 0]}
              onHover={handleHover}
              onLeave={handleLeave}
            />
          );
        })}
        
        <OrbitControls enableZoom={true} enablePan={true} enableRotate={true} />
      </Canvas>
      
      {tooltip.show && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/90 text-white px-4 py-2 rounded-md pointer-events-none z-10 text-sm font-medium">
          {tooltip.text}
        </div>
      )}
    </div>
  );
}

export default PunnettSquare3D;

