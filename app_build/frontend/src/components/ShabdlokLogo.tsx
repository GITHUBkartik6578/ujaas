import { ArtSvg } from './ArtSvg';

/**
 * The शब्दलोक logo: the supplied lockup (open book, lamp, quill and the calligraphic name) as one picture, with the
 * lamp's flame redrawn as vector on top of it (public/art/shabdlok-flame.svg) so it flickers and glows like the old
 * logo's flame did. The flame is erased from the pictures, so there is never a second, still flame underneath.
 * `tone="light"` is the same logo with the maroon turned ivory, for the wine footer, covers and receipt.
 * `scope` keeps the flame's gradient ids unique when the logo appears more than once on a page.
 * The motion stops under the global reduced-motion rule (app/globals.css).
 */
export function ShabdlokLogo({ tone = 'dark', scope, className }: { tone?: 'dark' | 'light'; scope: string; className?: string }) {
  return (
    <span className={`sl-logo${className ? ` ${className}` : ''}`} role="img" aria-label="शब्दलोक">
      {/* eslint-disable-next-line @next/next/no-img-element -- a fixed logo file in public/art; nothing to optimise per request */}
      <img className="sl-img" src={`/art/shabdlok-logo${tone === 'light' ? '-light' : ''}.webp`} alt="" width={1025} height={604} />
      <ArtSvg file="shabdlok-flame.svg" scope={scope} className="sl-flame-art" />
    </span>
  );
}
