import React from 'react';
import { Composition } from 'remotion';
import { ProductAd } from './ProductAd';
import { adSchema } from './config/schema';
import { activeAd, ads } from './config';
import { DURATION, FPS, HEIGHT, WIDTH } from './timeline';
import { ProductComparison, calculateComparisonMetadata, comparisonSchema, iphone17VsPro } from './compositions/ProductComparison';

export const RemotionRoot: React.FC = () => (
  <>
    {/* Universal two-product comparison (src/compositions/ProductComparison/config.ts). */}
    <Composition
      id="ProductComparison"
      component={ProductComparison}
      schema={comparisonSchema}
      defaultProps={iphone17VsPro}
      calculateMetadata={calculateComparisonMetadata}
      durationInFrames={900}
      fps={30}
      width={1080}
      height={1920}
    />
    {/* Main composition: edit src/config/index.ts or pass --props=<file.json>. */}
    <Composition
      id="ProductAd"
      component={ProductAd}
      schema={adSchema}
      defaultProps={activeAd}
      durationInFrames={DURATION}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
    {/* One composition per saved config (handy in Studio). */}
    {Object.entries(ads).map(([id, cfg]) => (
      <Composition
        key={id}
        id={`Ad-${id}`}
        component={ProductAd}
        schema={adSchema}
        defaultProps={cfg}
        durationInFrames={DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    ))}
  </>
);
