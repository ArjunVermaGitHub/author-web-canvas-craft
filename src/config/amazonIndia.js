// Single source for the Book 1 Amazon India paperback purchase link (Associates tag included).
// Shared by every purchase button and the welcome email; review links are deliberately not tagged.
export const AMAZON_INDIA_TAG = 'raghavlink1-21';
export const AMAZON_INDIA_ASIN = '9358984015';
export const AMAZON_URL = 'https://www.amazon.in/Raghav-Kartikeya-Tablets-Dharma-Rituraj/dp/9358984015?crid=35R9UO1VL563F&dib=eyJ2IjoiMSJ9.wy6RisSFI2vaNASrpdRhjpSlZ3s7DGFoaqtqHC3N9iI.YzG1uwewuNCCR4MjAvDDdVuZ-17q-VBuoZPk7i__EkY&dib_tag=se&keywords=raghav%2Bkartikeya%2Band%2Btablets%2Bof%2Bdharma&qid=1794141084&sprefix=raghav%2Bkartikeya%2Caps%2C662&sr=8-1&th=1&linkCode=ll2&tag=raghavlink1-21&linkId=92b8f89339f7b43a15bedade33ae1d21&ref_=as_li_ss_tl';

/** True only for the amazon.in Book 1 paperback page carrying the Associates tag. */
export function isTaggedAmazonIndiaUrl(url) {
  try {
    const parsed = new URL(url);
    return /(^|\.)amazon\.in$/.test(parsed.hostname)
      && parsed.pathname.includes(`/dp/${AMAZON_INDIA_ASIN}`)
      && parsed.searchParams.get('tag') === AMAZON_INDIA_TAG;
  } catch { return false; }
}
