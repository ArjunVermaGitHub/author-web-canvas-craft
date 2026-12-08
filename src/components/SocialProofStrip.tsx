import { Link } from 'react-router-dom';
import { AMAZON_RATING, AMAZON_URL } from '@/config/amazon';
import { trackAmazonClick } from '@/lib/purchase';

export default function SocialProofStrip() {
  const linkClass = 'inline-flex min-h-11 items-center text-accent underline underline-offset-4 hover:text-link-hover';
  return <section className="border-y border-accent/35 py-4" aria-label="Reader rating and press">
    <div className="site-container flex flex-col md:flex-row md:flex-wrap md:justify-between gap-x-8 gap-y-1 text-base">
      <a className={linkClass} href={AMAZON_URL} target="_blank" rel="noopener noreferrer sponsored" onClick={() => trackAmazonClick('social_proof', { store: 'India', url: AMAZON_URL })}>Rated {AMAZON_RATING}★ by readers on Amazon India</a>
      <Link className={linkClass} to="/shop">Signed by the author · Delivered in 5 days</Link>
    </div>
  </section>;
}
