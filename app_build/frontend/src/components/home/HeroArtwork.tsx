'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { LINES, QUILL_SCALE_ABOUT_NIB, QuillController } from './quill';

const linePath = (l: (typeof LINES)[number]) => `M${l[0]} ${l[1]} Q${l[2]} ${l[3]} ${l[4]} ${l[5]}`;
/** The feather's stem, for the glint that runs along it. */
const RACHIS = 'M547 384 C554 292 624 172 712 82';

/**
 * The hero illustration in three aligned layers that share one viewBox and the same crop:
 * the scene behind the quill and the drape and flowers in front of it come from public/art (inlined on the server,
 * so the birds, petals and shimmer can animate); the quill, the page it writes and the inkpot rim it slides behind
 * are live SVG in between; the peacock feather and the inkwell's neck are art files placed inside that live layer.
 */
export function HeroArtwork({ back, front, feather, neck }: { back: ReactNode; front: ReactNode; feather: ReactNode; neck: ReactNode }) {
  const art = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const ctl = useRef<QuillController | null>(null);

  useEffect(() => {
    const root = svg.current;
    const box = art.current;
    if (!root || !box) return;
    const q = <T extends Element>(id: string) => root.querySelector<T>(`[data-part="${id}"]`)!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const c = new QuillController({
      art: box,
      svg: root,
      quill: q<SVGGElement>('quill'),
      lip: q<SVGGElement>('lip'),
      shadow: q<SVGPathElement>('shadow'),
      ripple: q<SVGEllipseElement>('ripple'),
      sheen: q<SVGPathElement>('sheen'),
      spark: q<SVGPathElement>('spark'),
      hint: q<SVGEllipseElement>('hint'),
      strokes: Array.from(root.querySelectorAll<SVGPathElement>('[data-part="write"] path')),
    }, reduce);
    ctl.current = c;
    c.start();
    return () => { c.destroy(); ctl.current = null; };
  }, []);

  return (
    <div
      ref={art}
      className="hero-art"
      role="img"
      aria-label="नदी किनारे की प्राचीन इमारतें, खुली हस्तलिखित पुस्तक, दवात में कलम, फूलों का गुलदान, पुरानी जिल्ददार किताबें और मखमली कपड़ा"
      onPointerMove={(e) => ctl.current?.move(e.clientX, e.clientY, e.pointerType)}
      onPointerLeave={() => ctl.current?.leave()}
      onPointerDown={(e) => ctl.current?.down(e.clientX, e.clientY, e.pointerType, e.button)}
    >
      {back}
      <svg ref={svg} className="hero-layer quill-layer" viewBox="0 0 960 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <clipPath id="qSurface"><rect x="0" y="358" width="960" height="242" /></clipPath>
          <mask id="qWrite" maskUnits="userSpaceOnUse" x="0" y="0" width="960" height="600">
            <g data-part="write" className="q-reveal">
              {LINES.map((l, i) => <path key={i} pathLength={1} d={linePath(l)} />)}
            </g>
          </mask>
        </defs>

        <g className="q-ink" mask="url(#qWrite)">
          {LINES.map((l, i) => <path key={i} d={linePath(l)} />)}
        </g>
        <path data-part="spark" className="q-spark" d="M424 412 L426.5 421.5 L436 424 L426.5 426.5 L424 436 L421.5 426.5 L412 424 L421.5 421.5Z" opacity="0" />

        <g clipPath="url(#qSurface)">
          <path data-part="shadow" className="q-shadow" d="M547 384 Q607 390 668 398" opacity="0" />
        </g>
        <g data-part="quill">
          <g transform={QUILL_SCALE_ABOUT_NIB}>
            {feather}
            <path data-part="sheen" className="q-sheen" pathLength={1} d={RACHIS} strokeDasharray=".14 2" strokeDashoffset="-1.2" />
          </g>
        </g>
        <g data-part="lip">{neck}</g>
        <ellipse data-part="ripple" className="q-ripple" cx="533" cy="346" rx="28" ry="4.5" opacity="0" />
        <ellipse data-part="hint" className="q-hint" cx="533" cy="347" rx="38" ry="7.5" />
      </svg>
      {front}
    </div>
  );
}
