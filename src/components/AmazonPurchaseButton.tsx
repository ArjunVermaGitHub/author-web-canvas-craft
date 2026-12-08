import BookButton from './BookButton';
import { getBrowserAmazonStore, trackAmazonClick } from '@/lib/purchase';
import { getCampaignTrackingData } from '@/lib/campaign.js';

export default function AmazonPurchaseButton({ placement, children = 'Buy on Amazon', className, id }: { placement: string; children?: React.ReactNode; className?: string; id?: string }) {
  const amazon = getBrowserAmazonStore();
  return <BookButton id={id} href={amazon.url} target="_blank" rel="noopener noreferrer sponsored" className={className}
    onClick={() => trackAmazonClick(placement, amazon, undefined, { utm_content: getCampaignTrackingData().utm_content })}>{children}</BookButton>;
}