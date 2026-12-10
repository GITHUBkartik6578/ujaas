'use client';

import { useEffect, useRef, useState } from 'react';
import type { AuthorCard } from '@/lib/api';
import { Picture } from './parts';

// Honorifics are skipped so that "डॉ. रंजना चौबे" gets र, not ड.
const HONORIFIC = /^((डॉ|डा|प्रो|पं)[.॰]?|श्रीमती|सुश्री|श्री|आचार्य)\s+/;

export const initialOf = (name: string) => [...name.trim().replace(HONORIFIC, '')][0] ?? '';

/** A writer's round portrait: the photo, or the first letter of the name when there is none or the file will not load. */
export function AuthorFace({ a, sizes, photoClass, initialClass }: { a: AuthorCard; sizes: string; photoClass: string; initialClass: string }) {
  const box = useRef<HTMLSpanElement>(null);
  const [broken, setBroken] = useState(false);
  useEffect(() => {
    const img = box.current?.querySelector('img');
    if (!img) return;
    const fail = () => setBroken(true);
    if (img.complete && img.naturalWidth === 0) fail(); // it failed before this ran
    img.addEventListener('error', fail);
    return () => img.removeEventListener('error', fail);
  }, [a.photo?.url]);
  if (!a.photo || broken) return <span className={initialClass} aria-hidden="true">{initialOf(a.name)}</span>;
  return <span className={photoClass} ref={box}><Picture cover={a.photo} sizes={sizes} /></span>;
}
