import React, { useEffect, useState } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { Center } from '@react-three/drei';
import { continueRender, delayRender } from 'remotion';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { ProductConfig } from '../schema';
import { asset } from '../utils/fonts';
import { DeviceSlab } from './ProductImage';

/**
 * Real 3D product from a GLB/GLTF (assets.model3d). Same inputs as DeviceSlab
 * (rotY/rotX/lightX), so a scene can swap 2.5D for 3D without retiming.
 * Animation only comes from props computed from useCurrentFrame() — no useFrame().
 */
export const ProductModel: React.FC<{ p: ProductConfig; height: number; rotY: number; rotX?: number; lightX?: number }> = ({
  p, height, rotY, rotX = 0, lightX = -0.4,
}) => {
  const [scene, setScene] = useState<THREE.Group | null>(null);
  const [handle] = useState(() => delayRender(`GLB ${p.assets.model3d}`));
  useEffect(() => {
    new GLTFLoader().load(
      asset(p.assets.model3d),
      (gltf) => {
        const g = gltf.scene;
        const size = new THREE.Box3().setFromObject(g).getSize(new THREE.Vector3());
        g.scale.setScalar(2 / size.y);
        setScene(g);
        continueRender(handle);
      },
      undefined,
      (e) => {
        console.error(e);
        continueRender(handle);
      },
    );
  }, [p.assets.model3d, handle]);
  const width = Math.round(height * 0.9);
  return (
    <div style={{ width, height, position: 'relative', marginLeft: -(width - height * p.assets.frontAspect) / 2 }}>
      <ThreeCanvas width={width} height={height} camera={{ fov: 22, position: [0, 0, 5.6] }} gl={{ antialias: true }}>
        <ambientLight intensity={0.25} />
        <directionalLight position={[lightX * 4, 3, 4]} intensity={2.4} color={p.accent} />
        <directionalLight position={[-lightX * 3, -1, -3]} intensity={0.7} />
        {scene ? (
          <Center>
            <primitive object={scene} rotation={[(rotX * Math.PI) / 180, (rotY * Math.PI) / 180, 0]} />
          </Center>
        ) : null}
      </ThreeCanvas>
    </div>
  );
};

/** Picks the real 3D model when the product has one, otherwise the 2.5D slab. */
export const ProductHero: React.FC<React.ComponentProps<typeof DeviceSlab>> = (props) =>
  props.p.assets.model3d ? (
    <ProductModel p={props.p} height={props.height} rotY={props.rotY + 180} rotX={props.rotX} lightX={props.lightX} />
  ) : (
    <DeviceSlab {...props} />
  );
