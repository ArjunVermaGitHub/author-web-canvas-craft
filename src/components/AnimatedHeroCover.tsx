import { useEffect, useState } from 'react';
import coverDesktop from '@/assets/hero-cover-desktop.webp.asset.json';
import coverMobile from '@/assets/hero-cover-mobile.webp.asset.json';
import loop from '@/assets/hero-cover-loop.mp4.asset.json';
import poster from '@/assets/hero-cover-loop-poster.jpg.asset.json';
import { BOOK_TITLE } from '@/config/book';

const mediaUrl = (asset: { url: string }) => `https://author-web-canvas-craft.lovable.app${asset.url}`;

export function heroCoverMode(reducedMotion: boolean | null, failed: boolean) {
  if (failed) return 'static';
  return reducedMotion === false ? 'video' : 'poster';
}

export default function AnimatedHeroCover() {
  const [reducedMotion, setReducedMotion] = useState<boolean | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  const mode = heroCoverMode(reducedMotion, failed);
  const className = 'w-full h-auto border border-accent object-cover';
  // Preserve the original 1200 × 1920 cover box, including its border.
  const style = { aspectRatio: '1200 / 1920' };

  if (mode === 'static') return <img src={mediaUrl(coverMobile)} srcSet={`${mediaUrl(coverMobile)} 768w, ${mediaUrl(coverDesktop)} 1200w`} sizes="(min-width: 1024px) 320px, 104px" decoding="async" alt={`${BOOK_TITLE} — book cover`} width={1200} height={1920} {...{ fetchpriority: 'high' }} className={className} style={style} />;

  if (mode === 'poster') return <img src={mediaUrl(poster)} decoding="async" alt={`${BOOK_TITLE} — book cover`} width={1200} height={1920} {...{ fetchpriority: 'high' }} className={className} style={style} onError={() => setFailed(true)} />;

  return <video autoPlay muted loop playsInline preload="metadata" poster={mediaUrl(poster)} aria-label="Animated cover of Raghav Kartikeya and the Tablets of Dharma" width={1200} height={1920} className={className} style={style} onError={() => setFailed(true)}>
    <source src={mediaUrl(loop)} type="video/mp4" onError={() => setFailed(true)} />
  </video>;
}