/**
 * Shared class strings used across React, Svelte and Astro surfaces.
 *
 * Anything repeated by two or more component files belongs here so a radius,
 * hover tone or spacing tweak lands everywhere at once. Keep helpers small and
 * pure — this file is plain data, no runtime dependencies.
 */

type ClassValue = string | false | null | undefined;

/** Joins truthy class fragments (a 20-line dependency-free `cx`). */
export function cx(...parts: ClassValue[]): string {
  return parts.filter(Boolean).join(' ');
}

/**
 * The canonical control heights, shared by every button, input and select.
 *
 * One record so a form row can never mix a 36px button with a 40px input
 * again: `sm` sits next to toolbar inputs, `md` is the form default, `lg` is
 * the standalone display size (hero CTAs) with no input counterpart.
 */
export const CONTROL_HEIGHT = {
  sm: 'h-10',
  md: 'h-11',
  lg: 'h-12',
} as const;

/** Icon-chip tints for stat cards: soft background + semantic foreground. */
export type SoftTone = 'accent' | 'neutral' | 'success' | 'danger';

export function softToneClass(tone: SoftTone): string {
  return {
    accent: 'bg-accent-soft text-accent',
    neutral: 'border border-border bg-background text-muted',
    success: 'bg-success-soft text-success',
    danger: 'bg-danger-soft text-danger',
  }[tone];
}

type ControlOptions = {
  invalid?: boolean;
  /** Compact controls (toolbars, dense tables) drop to h-10; default h-11. */
  size?: 'sm' | 'md';
  /** Multi-line controls (textarea) drop the fixed height and grow instead. */
  multiline?: boolean;
  className?: string;
};

/**
 * The single source of truth for every text-like control's surface. React
 * (`react/ui/field.tsx`) and the Astro/Svelte/Vue twin (`lib/ui/field.ts`)
 * both re-export this, so a tweak lands in every framework at once.
 */
export function controlClass({
  invalid = false,
  size = 'md',
  multiline = false,
  className = '',
}: ControlOptions = {}): string {
  return [
    'field-control w-full rounded-control border bg-card px-3.5 text-sm text-foreground shadow-card',
    'placeholder:text-muted focus-ring',
    invalid ? 'border-danger' : 'border-border hover:border-border-strong',
    'disabled:cursor-not-allowed disabled:bg-background disabled:text-muted disabled:shadow-none disabled:hover:border-border',
    'read-only:cursor-default read-only:bg-background',
    multiline ? 'min-h-24 resize-y py-2.5 leading-relaxed' : CONTROL_HEIGHT[size],
    className,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * The one icon-button surface: an unfilled square hit target for toolbars,
 * card headers and table rows. Sizes keep the 36/40px touch rhythm.
 */
export function iconButtonClass(size: 'sm' | 'md' = 'md'): string {
  return cx(
    'button-interaction inline-flex shrink-0 select-none items-center justify-center rounded-control text-muted',
    'hover:bg-background hover:text-foreground focus-ring',
    'disabled:pointer-events-none disabled:opacity-50',
    size === 'sm' ? 'p-1.5' : 'p-2',
  );
}

/** The shared floating-surface shell: menus, listboxes, popovers. */
export function popoverClass(className?: string): string {
  return cx(
    'rounded-control border border-border bg-card p-1 shadow-popover animate-popover-in',
    className,
  );
}

const BASE_ROW =
  // py-3 → 44px row (text-sm line box 20px + 24px): every menu and listbox
  // option is a primary selection target, so it carries the full WCAG 2.5.5
  // touch size rather than the 36px the old py-2 gave it.
  'flex w-full items-center gap-2.5 rounded-item px-2.5 py-3 text-left text-sm transition-colors focus-ring';

/**
 * A row inside a menu or listbox.
 *
 * `active` paints the highlight unconditionally — listbox options move with the
 * arrow keys, where `:hover` never fires — while plain menus rely on
 * `:hover`/`:focus-visible`.
 */
export function menuItemClass(
  options: { tone?: 'default' | 'danger'; disabled?: boolean; active?: boolean } = {},
): string {
  const { tone = 'default', disabled = false, active = false } = options;
  if (disabled) {
    return cx(BASE_ROW, 'cursor-not-allowed text-muted/60');
  }
  if (tone === 'danger') {
    return cx(
      BASE_ROW,
      'text-danger',
      active ? 'bg-danger-soft' : 'hover:bg-danger-soft focus:bg-danger-soft',
    );
  }
  return cx(
    BASE_ROW,
    active
      ? 'bg-accent-soft text-accent'
      : 'text-foreground hover:bg-accent-soft hover:text-accent focus:bg-accent-soft focus:text-accent',
  );
}
/**
 * Inline alert surface (validation banners, stale-data notices). One radius,
 * one tint, one icon rhythm — replaces the scattered `border-danger/25` vs
 * `border-danger/40` one-offs.
 */
export function noticeClass(variant: 'danger' | 'accent' | 'success' | 'warning'): string {
  const tint = {
    danger: 'border-danger/25 bg-danger-soft text-danger',
    accent: 'border-accent/25 bg-accent-soft text-accent',
    success: 'border-success/25 bg-success-soft text-success',
    warning: 'border-warning/30 bg-warning-soft text-warning',
  }[variant];
  return cx('flex items-start gap-2.5 rounded-control border px-4 py-3 text-sm', tint);
}

/** The standard page section rhythm: every page root stacks with this gap. */
export const PAGE_GAP = 'flex flex-col gap-6';

/**
 * The public marketing pages' rhythm: one vertical scale for the whole site.
 *
 * A section is 96px of air above and below from `sm` up (64px on a phone), the
 * content sits in one 1152px box with 20px phone gutters and 32px desktop
 * gutters, and the gap from a heading to what it introduces is always the same
 * `mt-10`. Before this every section retyped its own padding and the page read
 * as eleven different documents.
 */
export const MARKETING_SECTION = 'scroll-mt-20 border-t border-border';
export const MARKETING_BOX = 'mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24';

/** Section heading of the public site: one size for the whole page. */
export const MARKETING_H2 =
  'text-balance text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.03em]';

/** The sentence that follows a heading: one width, one size, one ink. */
export const MARKETING_LEAD = 'mt-3 max-w-xl text-base leading-relaxed text-muted';

/**
 * The page's two real buttons: a filled primary and a quiet secondary.
 *
 * Both carry the same height, radius, 20px side padding and the one button
 * shadow, so a pair reads as a pair and every press moves by the same 1px.
 * The primary is the field's blue on white and white on the field; the caller
 * swaps the two colours when it stands on the blue band.
 */
export const BUTTON_PRIMARY =
  'button-interaction inline-flex h-11 items-center justify-center gap-2 rounded-control bg-mkt-field px-5 text-sm font-medium text-white shadow-button transition-colors hover:bg-mkt-field/90 focus-ring';

export const BUTTON_SECONDARY =
  'button-interaction inline-flex h-11 items-center justify-center gap-2 rounded-control border border-border bg-card px-5 text-sm font-medium text-ink shadow-button transition-colors hover:border-ink/20 focus-ring';

/** The same pair on the blue field: a white button and a quiet outline. */
export const BUTTON_ON_FIELD =
  'button-interaction inline-flex h-11 items-center justify-center gap-2 rounded-control bg-white px-5 text-sm font-medium text-ink shadow-button transition-colors hover:bg-white/90 focus-ring';

export const BUTTON_ON_FIELD_QUIET =
  'button-interaction inline-flex h-11 items-center justify-center gap-2 rounded-control border border-white/35 px-5 text-sm font-medium text-white transition-colors hover:border-white/70 hover:bg-white/10 focus-ring';

/**
 * Color treatments for sidebar/mobile nav links. SSR class lists and the
 * client-side `syncNav` script both toggle these exact tokens, so the shell
 * has one source of truth for "active" vs "idle".
 */
export const NAV_ACTIVE_CLASS = 'bg-accent-soft font-medium text-accent';
export const NAV_IDLE_CLASS = 'text-muted hover:bg-background hover:text-foreground';

export function navLinkClass(active: boolean): string {
  return active ? NAV_ACTIVE_CLASS : NAV_IDLE_CLASS;
}
