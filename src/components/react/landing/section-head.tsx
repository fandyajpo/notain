import type { ReactNode } from 'react';
import { MARKETING_H2, MARKETING_LEAD } from '../../../lib/ui/classes';

type Props = {
  title: string;
  description: string;
  /** Something that belongs beside the heading — a link, or a tab strip. */
  action?: ReactNode;
};

/**
 * The one heading block of the marketing page: a title, a sentence, and an
 * optional control on the same baseline.
 *
 * Every section renders its own heading through this, so the size, the measure
 * and the gap to the sections below cannot drift apart one section at a time.
 */
export function SectionHead({ title, description, action }: Props) {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-12">
      <div className="max-w-xl">
        <h2 className={MARKETING_H2}>{title}</h2>
        <p className={MARKETING_LEAD}>{description}</p>
      </div>

      {action}
    </div>
  );
}
