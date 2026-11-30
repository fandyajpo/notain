import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Menu, X } from 'lucide-react';
import { EASE } from './reveal';
import { isActiveSiteLink, SITE_NAV_VISIBILITY, siteNavLinks } from '../../../lib/site-nav';

const NAV_LINK_BASE = 'relative px-2.5 py-2 text-sm transition-colors focus-ring';

/** 44px rows: every entry in the drawer is a primary touch target. */
const MOBILE_LINK_BASE = 'block rounded-control px-3 py-3 text-base transition-colors focus-ring';

/** Header link whose underline wipes in from the left on hover. */
function NavLink({
  href,
  active = false,
  children,
  className = '',
}: {
  href: string;
  /** Current page: stays underlined and bolder instead of waiting for hover. */
  active?: boolean;
  children: string;
  className?: string;
}) {
  return (
    <motion.a
      href={href}
      className={[
        NAV_LINK_BASE,
        active ? 'font-medium text-ink' : 'text-muted hover:text-ink',
        className,
      ].join(' ')}
      aria-current={active ? 'page' : undefined}
      initial="rest"
      animate="rest"
      whileHover="hover"
      variants={{ rest: {}, hover: {} }}
    >
      {children}
      <motion.span
        aria-hidden="true"
        className="absolute inset-x-2.5 -bottom-0.5 h-px bg-mkt-field"
        style={{ originX: 0 }}
        variants={{ rest: { scaleX: active ? 1 : 0 }, hover: { scaleX: 1 } }}
        transition={{ duration: 0.3, ease: EASE }}
      />
    </motion.a>
  );
}

/** Re-render on soft navigations (ClientRouter) as well as back/forward. */
function subscribeToPathname(onChange: () => void): () => void {
  window.addEventListener('popstate', onChange);
  document.addEventListener('astro:page-load', onChange);
  return () => {
    window.removeEventListener('popstate', onChange);
    document.removeEventListener('astro:page-load', onChange);
  };
}

type Props = {
  /** Prefix for on-page anchors: `''` on the landing page, `'/'` anywhere else. */
  anchorPrefix?: string;
};

/**
 * Sticky marketing header: one white bar with a hairline under it, on every
 * marketing page, whatever is behind it.
 *
 * It used to fade its own background in as the page scrolled, which cost two
 * motion values and a frame-by-frame colour interpolation to end up at the same
 * white bar. A header that is always the same surface is also the honest one:
 * the blue field below it is content, not chrome.
 */
export function SiteHeader({ anchorPrefix = '' }: Props) {
  // Server snapshot is '' (no link active) so hydration matches the prerender;
  // the client snapshot lights the current page right after, and `astro:page-load`
  // keeps it right across soft navigations.
  const pathname = useSyncExternalStore(
    subscribeToPathname,
    () => window.location.pathname,
    () => '',
  );

  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // Lock background scroll while the mobile drawer is open, and close on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  // The open drawer is the focused surface: land on its first link, and hand
  // focus back to the hamburger when it closes. (`wasOpen` never steals focus
  // on the initial page mount.)
  const wasOpen = useRef(false);
  useEffect(() => {
    if (menuOpen) {
      wasOpen.current = true;
      firstLinkRef.current?.focus();
    } else if (wasOpen.current) {
      wasOpen.current = false;
      menuButtonRef.current?.focus();
    }
  }, [menuOpen]);

  // One list for both breakpoints, shared with the static Astro twin on the
  // content pages (see components/ui/SiteHeader.astro): mobile shows every
  // entry, desktop hides the ones below its viewport.
  const links = siteNavLinks(anchorPrefix);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-white">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
          <a
            href="/"
            className="flex items-center gap-2 rounded-control font-semibold tracking-tight text-ink focus-ring"
          >
            <motion.img
              src="/notain-remove-bg.png"
              alt=""
              width={26}
              height={26}
              className="size-7 rounded-control"
              whileHover={{ rotate: -10, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 380, damping: 16 }}
            />
            Notain
          </a>

          <nav className="hidden items-center gap-1 sm:flex sm:gap-1.5">
            {links.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                active={isActiveSiteLink(pathname, link.href)}
                className={SITE_NAV_VISIBILITY[link.show]}
              >
                {link.label}
              </NavLink>
            ))}

            <motion.a
              href="/register"
              whileHover={{ y: -1, scale: 1.03 }}
              whileTap={{ y: 0, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              className="button-interaction ml-1.5 inline-flex h-11 items-center rounded-control bg-mkt-field px-4 text-sm font-medium text-white shadow-button focus-ring"
            >
              Buat nota gratis
            </motion.a>
          </nav>

          {/* Mobile: the nav above — and its CTA — is hidden on phones, so the
              header had no visible way to sign up once the hero scrolled away.
              Same destination, 40px tall, beside the hamburger. */}
          <a
            href="/register"
            onClick={() => setMenuOpen(false)}
            className="button-interaction ml-auto inline-flex h-11 items-center rounded-control bg-mkt-field px-4 text-sm font-medium text-white shadow-button focus-ring sm:hidden"
          >
            Buat nota gratis
          </a>

          {/* 44px: the one control a phone reaches for on every scroll. */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            className="-mr-2 ml-1 inline-flex size-11 items-center justify-center rounded-control transition-colors hover:bg-mkt-wash focus-ring sm:hidden"
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.div
              id="mobile-nav"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="overflow-hidden border-t border-border bg-white sm:hidden"
            >
              <div className="flex flex-col gap-0.5 px-4 py-3">
                {links.map((link, index) => {
                  const active = isActiveSiteLink(pathname, link.href);
                  return (
                    <a
                      key={link.href}
                      ref={index === 0 ? firstLinkRef : undefined}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={[
                        MOBILE_LINK_BASE,
                        active
                          ? 'bg-mkt-signal/50 font-medium text-mkt-field'
                          : 'text-ink hover:bg-mkt-wash',
                      ].join(' ')}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Veil behind the drawer: it marks the header as the clear surface and
          doubles as the click-outside target. An ink wash, not a blur — glass
          over a page is decoration, and blurring what is under a sticky element
          is the most expensive frame in the scroll. */}
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            key="nav-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            aria-hidden="true"
            className="fixed inset-0 z-30 bg-ink/25 sm:hidden"
            onClick={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
