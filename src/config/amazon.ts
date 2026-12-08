// The tagged Amazon India paperback link lives in amazonIndia.js so the welcome email (server) shares it.
export { AMAZON_URL, AMAZON_INDIA_TAG, AMAZON_INDIA_ASIN, isTaggedAmazonIndiaUrl } from './amazonIndia.js';

export const AMAZON_EBOOK_URL = 'https://www.amazon.in/dp/B0HF7RJB8C?_encoding=UTF8&qid=1794154527&sr=8-1&th=1&linkCode=ll2&tag=raghavlink1-21&linkId=8fe7dba8f47533a344149305503415b6&ref_=as_li_ss_tl';

export const AMAZON_EBOOK_INTL_URL = 'https://a.co/d/09GqaP4f';

export const AMAZON_STORES: [string, string][] = [
  ['United States', 'https://www.amazon.com/dp/9358987448'],
  ['United Kingdom', 'https://www.amazon.co.uk/dp/9358987448'],
  ['Canada', 'https://www.amazon.ca/dp/9358987448'],
  ['Australia', 'https://www.amazon.com.au/dp/9358987448'],
  ['Germany', 'https://www.amazon.de/dp/9358987448'],
  ['France', 'https://www.amazon.fr/dp/9358987448'],
  ['Italy', 'https://www.amazon.it/dp/9358987448'],
  ['Spain', 'https://www.amazon.es/dp/9358987448'],
  ['Japan', 'https://www.amazon.co.jp/dp/9358987448'],
  ['Singapore', 'https://www.amazon.sg/dp/9358987448'],
  ['Netherlands', 'https://www.amazon.nl/dp/9358987448'],
  ['Sweden', 'https://www.amazon.se/dp/9358987448'],
  ['Poland', 'https://www.amazon.pl/dp/9358987448'],
  ['Belgium', 'https://www.amazon.com.be/dp/9358987448'],
];

export const AMAZON_REGION_CODES = ['US', 'GB', 'CA', 'AU', 'DE', 'FR', 'IT', 'ES', 'JP', 'SG', 'NL', 'SE', 'PL', 'BE'];

// Verified on the Amazon India product page; update both together when the listing changes.
export const AMAZON_RATING = 4.5;
export const AMAZON_RATING_COUNT = 95;