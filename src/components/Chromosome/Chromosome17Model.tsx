import { useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";
import { chromosome17, ChromosomeSegment } from "@/data/chromosome17";

const stainColors: Record<string, string> = {
  dark: "#3a8ec0",
  light: "#6fc3ff",
  core: "#f0c419",
};

interface ChromosomeSegmentMeshProps {
  segment: ChromosomeSegment;
  position: [number, number, number];
  onHover: (segment: ChromosomeSegment | null) => void;
}

const ChromosomeSegmentMesh = ({
  segment,
  position,
  onHover,
}: ChromosomeSegmentMeshProps) => {
  const radiusTop = segment.type === "cen" ? 0.8 : 0.9;
  const radiusBottom = segment.type === "cen" ? 0.8 : 0.9;
  const color = stainColors[segment.stain] ?? "#6fc3ff";

  return (
    <mesh
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(segment);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        onHover(null);
      }}
    >
      <cylinderGeometry args={[radiusTop, radiusBottom, segment.length, 48]} />
      <meshStandardMaterial
        color={color}
        metalness={0.2}
        roughness={0.3}
        transparent
        opacity={0.95}
      />
    </mesh>
  );
};

interface Chromosome17ModelProps {
  onHover: (segment: ChromosomeSegment | null) => void;
}

const Chromosome17Model = ({ onHover }: Chromosome17ModelProps) => {
  const segmentsWithPosition = useMemo(() => {
    let cursor = 0;
    return chromosome17.map((segment) => {
      const y = cursor + segment.length / 2;
      cursor += segment.length + 0.15;
      return {
        segment,
        position: [0, y * -1 + 6, 0] as [number, number, number],
      };
    });
  }, []);

  return (
    <Canvas camera={{ position: [4, 0, 10], fov: 45 }}>
      <color attach="background" args={["#030617"]} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 5, 10]} intensity={1.2} />
      <pointLight position={[-4, -4, -6]} intensity={0.8} />

      <group rotation={[0.2, 0.4, 0]}>
        <mesh position={[1.5, 0, 0]}>
          <capsuleGeometry args={[1, 12, 8, 32]} />
          <meshStandardMaterial color="#1c1f2b" transparent opacity={0.2} />
        </mesh>
        <mesh position={[-1.5, 0, 0]}>
          <capsuleGeometry args={[1, 12, 8, 32]} />
          <meshStandardMaterial color="#1c1f2b" transparent opacity={0.2} />
        </mesh>

        {segmentsWithPosition.map(({ segment, position }) => (
          <group key={segment.id}>
            <ChromosomeSegmentMesh
              segment={segment}
              position={[position[0] + 1, position[1], position[2]]}
              onHover={onHover}
            />
            <ChromosomeSegmentMesh
              segment={segment}
              position={[position[0] - 1, position[1], position[2]]}
              onHover={onHover}
            />
          </group>
        ))}
      </group>

      <OrbitControls enableZoom enablePan={false} minDistance={5} maxDistance={12} />
    </Canvas>
  );
};

export default Chromosome17Model;




