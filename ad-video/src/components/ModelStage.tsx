import React, { useEffect, useMemo, useState } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { continueRender, delayRender } from 'remotion';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { AdConfig } from '../config/schema';
import { asset } from './primitives';

/**
 * Real 3D product (visual.mode = "model3d"): loads a GLB, normalises it to the
 * requested height and applies the same rotY / rotX / key-light curves the 2.5D
 * rig uses, so scenes 3–5 keep their choreography with true rotations.
 */
export const ModelStage: React.FC<{ c: AdConfig; height: number; rotY: number; rotX: number; lightX: number }> = ({
  c, height, rotY, rotX, lightX,
}) => {
  const [scene, setScene] = useState<THREE.Group | null>(null);
  const [handle] = useState(() => delayRender('Loading GLB ' + c.visual.model3d));

  useEffect(() => {
    new GLTFLoader().load(
      asset(c.visual.model3d),
      (gltf) => {
        const g = gltf.scene;
        const box = new THREE.Box3().setFromObject(g);
        const size = box.getSize(new THREE.Vector3());
        const centre = box.getCenter(new THREE.Vector3());
        g.position.sub(centre);
        const wrap = new THREE.Group();
        wrap.add(g);
        wrap.scale.setScalar(2 / size.y); // model height = 2 world units
        setScene(wrap);
        continueRender(handle);
      },
      undefined,
      (err) => {
        console.error(err);
        continueRender(handle);
      },
    );
  }, [c.visual.model3d, handle]);

  const width = Math.round(height * 1.1);
  const light = useMemo(() => new THREE.Vector3(lightX * 4, 3, 4), [lightX]);

  return (
    <div style={{ position: 'absolute', left: '50%', top: 0, width, height, marginLeft: -width / 2 }}>
      <ThreeCanvas width={width} height={height} camera={{ fov: 24, position: [0, 0, 5.2] }} gl={{ antialias: true }}>
        <ambientLight intensity={0.25} />
        <directionalLight position={light} intensity={2.2} color={c.colors.light} />
        <directionalLight position={[-light.x, -1, -3]} intensity={0.6} />
        {scene ? (
          <primitive
            object={scene}
            rotation={[(rotX * Math.PI) / 180, (rotY * Math.PI) / 180 + Math.PI + c.visual.model3dYawOffset, 0]}
          />
        ) : null}
      </ThreeCanvas>
    </div>
  );
};
