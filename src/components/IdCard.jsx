import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { EffectComposer, Glitch } from '@react-three/postprocessing';
import { useSpring, a } from '@react-spring/three';
import { useDrag } from '@use-gesture/react';
import { Text, Image } from '@react-three/drei';

const IdCard = () => {
  const [flipped, setFlipped] = useState(false);
  const [{ position, rotation }, api] = useSpring(() => ({
    position: [0, 0, 0],
    rotation: [0, 0, 0],
    config: { friction: 25 },
  }));

  const bind = useDrag(({ movement: [x, y], down, event }) => {
    if (down) {
      api.start({ position: [x / 100, -y / 100, 0] });
    } else {
      api.start({ position: [0, 0, 0] });
      setFlipped(!flipped);
    }
    event.stopPropagation();
  });

  return (
    <div className="w-full h-screen bg-black">
      <Canvas>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <EffectComposer>
          <Glitch
            delay={[1.5, 3.5]}
            duration={[0.6, 1.0]}
            strength={[0.01, 0.02]}
            active
            ratio={0.85}
          />
          <a.group position={position} rotation={rotation} {...bind()}>
            {/* Front */}
            <mesh>
              <boxGeometry args={[2, 3, 0.1]} />
              <meshPhysicalMaterial
                color="green"
                transmission={1.0}
                roughness={0.1}
                thickness={0.1}
              />
            </mesh>
            <Image
              url="https://via.placeholder.com/150"
              position={[0, 0.5, 0.1]}
              scale={[0.8, 0.8, 1]}
            />
            <Text
              position={[0, -0.2, 0.1]}
              fontSize={0.2}
              color="white"
              anchorX="center"
              anchorY="middle"
            >
              Ziyad Ahammed
            </Text>
            <group position={[0, -0.8, 0.1]}>
              <mesh position={[-0.5, 0, 0]}>
                <boxGeometry args={[0.05, 0.5, 0.1]} />
                <meshStandardMaterial color="black" />
              </mesh>
              <mesh position={[-0.4, 0, 0]}>
                <boxGeometry args={[0.02, 0.5, 0.1]} />
                <meshStandardMaterial color="black" />
              </mesh>
              <mesh position={[-0.3, 0, 0]}>
                <boxGeometry args={[0.05, 0.5, 0.1]} />
                <meshStandardMaterial color="black" />
              </mesh>
              <mesh position={[-0.2, 0, 0]}>
                <boxGeometry args={[0.02, 0.5, 0.1]} />
                <meshStandardMaterial color="black" />
              </mesh>
              <mesh position={[-0.1, 0, 0]}>
                <boxGeometry args={[0.05, 0.5, 0.1]} />
                <meshStandardMaterial color="black" />
              </mesh>
              <mesh position={[0, 0, 0]}>
                <boxGeometry args={[0.02, 0.5, 0.1]} />
                <meshStandardMaterial color="black" />
              </mesh>
              <mesh position={[0.1, 0, 0]}>
                <boxGeometry args={[0.05, 0.5, 0.1]} />
                <meshStandardMaterial color="black" />
              </mesh>
              <mesh position={[0.2, 0, 0]}>
                <boxGeometry args={[0.02, 0.5, 0.1]} />
                <meshStandardMaterial color="black" />
              </mesh>
              <mesh position={[0.3, 0, 0]}>
                <boxGeometry args={[0.05, 0.5, 0.1]} />
                <meshStandardMaterial color="black" />
              </mesh>
              <mesh position={[0.4, 0, 0]}>
                <boxGeometry args={[0.02, .5, 0.1]} />
                <meshStandardMaterial color="black" />
              </mesh>
              <mesh position={[0.5, 0, 0]}>
                <boxGeometry args={[0.05, 0.5, 0.1]} />
                <meshStandardMaterial color="black" />
              </mesh>
            </group>

            {/* Back */}
            <mesh rotation={[0, Math.PI, 0]}>
              <boxGeometry args={[2, 3, 0.1]} />
              <meshPhysicalMaterial
                color="green"
                transmission={1.0}
                roughness={0.1}
                thickness={0.1}
              />
            </mesh>
            <Text
              position={[0, 1, -0.1]}
              rotation={[0, Math.PI, 0]}
              fontSize={0.2}
              color="white"
              anchorX="center"
              anchorY="middle"
            >
              More Info
            </Text>
            <Text
              position={[0, 0.5, -0.1]}
              rotation={[0, Math.PI, 0]}
              fontSize={0.1}
              color="white"
              anchorX="center"
              anchorY="middle"
            >
              - React
            </Text>
            <Text
              position={[0, 0.3, -0.1]}
              rotation={[0, Math.PI, 0]}
              fontSize={0.1}
              color="white"
              anchorX="center"
              anchorY="middle"
            >
              - Three.js
            </Text>
            <Text
              position={[0, 0.1, -0.1]}
              rotation={[0, Math.PI, 0]}
              fontSize={0.1}
              color="white"
              anchorX="center"
              anchorY="middle"
            >
              - Tailwind CSS
            </Text>
          </a.group>
        </EffectComposer>
      </Canvas>
    </div>
  );
};

export default IdCard;
