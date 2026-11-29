import { MotionConfig } from 'motion/react';
import { Audience } from './audience';
import { Why } from './why';
import { Moments } from './moments';
import { Bench, FeatureList } from './sections';
import { Testimonials } from './testimonials';
import { PricingPreview } from './pricing-preview';
import { FaqSection } from './faq-section';
import { FinaleCta } from './finale-cta';
import { IslandBoundary } from '../ui/island-boundary';

/**
 * The page below the hero, in reading order: who it is for, why it exists, when
 * it is needed, the three steps you can try, what already works, what other
 * owners say, the price list, the questions, and one last way in.
 *
 * Nine short sections instead of fourteen long ones, every one on the same
 * hairline rhythm, so the whole sheet can be read in about half the scroll it
 * used to take.
 *
 * This island mounts with `client:visible` (see `index.astro`), so its chunk is
 * only fetched as the reader scrolls toward it.
 */
export function LandingRest() {
  return (
    <IslandBoundary>
      <MotionConfig reducedMotion="user">
        <Audience />

        <Why />

        <Moments />

        <Bench />

        <FeatureList />

        <Testimonials />

        <PricingPreview />

        <FaqSection />

        <FinaleCta />
      </MotionConfig>
    </IslandBoundary>
  );
}
