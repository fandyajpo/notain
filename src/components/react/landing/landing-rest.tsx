import { MotionConfig } from 'motion/react';
import { Audience } from './audience';
import { Bench } from './sections';
import { ProductProof } from './product-proof';
import { PricingPreview } from './pricing-preview';
import { FaqSection } from './faq-section';
import { FinaleCta } from './finale-cta';
import { IslandBoundary } from '../ui/island-boundary';

/**
 * The page below the hero, and nothing else: the band of shop types, the product
 * itself (three steps, the live nota, the tags), product proof, the price, the
 * questions, and one last way in.
 *
 * Six blocks instead of nine. "Kenapa" and "Kapan" were two more sections saying
 * what the demo already shows, so they are gone; the footer link that pointed at
 * the first one went with them.
 *
 * This island mounts with `client:visible` (see `index.astro`), so its chunk is
 * only fetched as the reader scrolls toward it.
 */
export function LandingRest() {
  return (
    <IslandBoundary>
      <MotionConfig reducedMotion="user">
        <Audience />

        <Bench />

        <ProductProof />

        <PricingPreview />

        <FaqSection />

        <FinaleCta landing />
      </MotionConfig>
    </IslandBoundary>
  );
}
