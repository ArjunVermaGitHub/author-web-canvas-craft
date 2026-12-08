import { describe, expect, test } from 'bun:test';
import { selectAmazonStore, selectEbookUrl, trackPurchaseClick, trackOrderSaved, trackAmazonClick, amazonClickEvent, resetAmazonClickDedupe } from './purchase';
import { AMAZON_STORES, AMAZON_URL, AMAZON_EBOOK_URL, AMAZON_EBOOK_INTL_URL, AMAZON_INDIA_TAG, isTaggedAmazonIndiaUrl } from '../config/amazon';
import { FLIPKART_URL, TOTAL_PRICE } from '../config/book';

describe('purchase destinations', () => {
  test('uses the configured ₹399 total', () => { expect(TOTAL_PRICE).toBe(399); });
  test('uses India for India and unknown regions', () => {
    expect(selectAmazonStore('en-IN', 'Asia/Kolkata')).toEqual({ store: 'India', url: AMAZON_URL });
    expect(selectAmazonStore('', 'Etc/UTC').store).toBe('India');
    expect(selectAmazonStore('', '').store).toBe('India');
  });
  test('Indian timezones always give India regardless of browser language', () => {
    expect(selectAmazonStore('en-US', 'Asia/Calcutta')).toEqual({ store: 'India', url: AMAZON_URL });
    expect(selectAmazonStore('en-US', 'Asia/Kolkata')).toEqual({ store: 'India', url: AMAZON_URL });
    expect(selectAmazonStore('en-GB', 'Asia/Kolkata').store).toBe('India');
  });
  test('a known timezone wins over the browser language region', () => {
    expect(selectAmazonStore('en-GB', 'Europe/London').store).toBe('United Kingdom');
    expect(selectAmazonStore('en-US', 'America/New_York').store).toBe('United States');
    expect(selectAmazonStore('en-ZA', 'Europe/London').store).toBe('United Kingdom');
    expect(selectAmazonStore('en', 'Australia/Sydney').store).toBe('Australia');
    expect(selectAmazonStore('invalid_locale', 'Asia/Tokyo').store).toBe('Japan');
  });
  test('falls back to the language region only when the timezone is unknown', () => {
    expect(selectAmazonStore('de-DE', '').store).toBe('Germany');
    const regions = ['US', 'GB', 'CA', 'AU', 'DE', 'FR', 'IT', 'ES', 'JP', 'SG', 'NL', 'SE', 'PL', 'BE'];
    regions.forEach((region, index) => {
      expect(selectAmazonStore(`en-${region}`, '')).toEqual({ store: AMAZON_STORES[index][0], url: AMAZON_STORES[index][1] });
    });
  });
});

describe('optional Meta click tracking', () => {
  for (const placement of ['home_hero', 'home_sticky', 'character_little-yama', 'home_reader_fit', 'header']) {
    test(`Amazon primary action preserves the store and session ad at ${placement}`, () => {
      const calls = [];
      trackPurchaseClick('AmazonClick', placement, 'India', (...args) => calls.push(args), { utm_content: 'gift_ad' });
      expect(calls).toEqual([['trackCustom', 'AmazonClick', { placement, store: 'India', utm_content: 'gift_ad' }]]);
    });
  }
  test('CharacterOpen and its order CTA send only the requested placement', () => {
    const calls = [];
    trackPurchaseClick('CharacterOpen', 'home_characters_raghav', undefined, (...args) => calls.push(args));
    trackPurchaseClick('OrderClick', 'character_raghav', undefined, (...args) => calls.push(args));
    expect(calls).toEqual([
      ['trackCustom', 'CharacterOpen', { placement: 'home_characters_raghav' }],
      ['trackCustom', 'OrderClick', { placement: 'character_raghav' }],
    ]);
    expect(() => trackPurchaseClick('CharacterOpen', 'home_characters_priya')).not.toThrow();
    expect(() => trackPurchaseClick('CharacterOpen', 'home_characters_priya', undefined, () => { throw new Error('blocked'); })).not.toThrow();
  });
  test('sends custom events with placement and Amazon store', () => {
    const calls = [];
    const pixel = (...args) => calls.push(args);
    trackPurchaseClick('OrderClick', 'sticky_bar', undefined, pixel);
    trackPurchaseClick('AmazonClick', 'hero', 'United States', pixel);
    expect(calls).toEqual([
      ['trackCustom', 'OrderClick', { placement: 'sticky_bar' }],
      ['trackCustom', 'AmazonIntlClick', { placement: 'hero', store: 'United States' }],
    ]);
  });
  test('does not interrupt navigation without a pixel or when it fails', () => {
    expect(() => trackPurchaseClick('OrderClick', 'header')).not.toThrow();
    expect(() => trackPurchaseClick('AmazonClick', 'hero', 'India', () => { throw new Error('blocked'); })).not.toThrow();
  });
});

describe('CheckoutStarted tracking', () => {
  for (const placement of ['landing', 'buy', 'modal']) {
    test(`sends CheckoutStarted with ${placement} placement and no personal data`, () => {
      const calls = [];
      trackPurchaseClick('CheckoutStarted', placement, undefined, (...args) => calls.push(args));
      expect(calls).toEqual([['trackCustom', 'CheckoutStarted', { placement }]]);
    });
  }
  test('safely skips an absent or failing pixel', () => {
    expect(() => trackPurchaseClick('CheckoutStarted', 'buy')).not.toThrow();
    expect(() => trackPurchaseClick('CheckoutStarted', 'landing', undefined, () => { throw new Error('blocked'); })).not.toThrow();
  });
});

describe('checkout drop-off tracking', () => {
  for (const event of ['CheckoutFieldDone', 'CheckoutError', 'CheckoutAbandon']) {
    test(`${event} sends only placement and safely tolerates blocked tracking`, () => {
      const calls = [];
      trackPurchaseClick(event, 'home_phone', undefined, (...args) => calls.push(args));
      expect(calls).toEqual([['trackCustom', event, { placement: 'home_phone' }]]);
      expect(() => trackPurchaseClick(event, 'home_phone', undefined, () => { throw new Error('blocked'); })).not.toThrow();
    });
  }
});

describe('campaign/ad attribution on existing events', () => {
  for (const event of ['CheckoutStarted', 'CheckoutFieldDone', 'CheckoutError', 'CheckoutAbandon', 'OrderClick', 'CharacterOpen', 'OrderSaved']) {
    test(`${event} carries the stored campaign and ad after page navigation`, () => {
      const previous = globalThis.window;
      const values = new Map([['rv-campaign-session', JSON.stringify({ id: 'abcdefgh-1', utm: { source: 'meta', medium: 'paid', campaign: 'launch', content: 'ad_a' } })]]);
      globalThis.window = { location: { search: '' }, crypto: { randomUUID: () => 'abcdefgh-2' }, sessionStorage: { getItem: key => values.get(key), setItem: (key, value) => values.set(key, value) } };
      try {
        const calls = []; const pixel = (...args) => calls.push(args);
        if (event === 'OrderSaved') trackOrderSaved('home', 399, 'RK-ABC123', pixel);
        else trackPurchaseClick(event, 'home_phone', undefined, pixel);
        expect(calls[0][1]).toBe(event);
        expect(calls[0][2]).toMatchObject({ utm_campaign: 'launch', utm_content: 'ad_a' });
        expect(Object.keys(calls[0][2]).sort()).toEqual(event === 'OrderSaved'
          ? ['currency', 'order_id', 'placement', 'utm_campaign', 'utm_content', 'value']
          : ['placement', 'utm_campaign', 'utm_content']);
        const unrelated = [];
        trackPurchaseClick('AmazonClick', 'home', 'India', (...args) => unrelated.push(args));
        expect(unrelated[0][2]).toEqual({ placement: 'home', store: 'India' });
      } finally { if (previous === undefined) delete globalThis.window; else globalThis.window = previous; }
    });
  }
  test('explicit extra supports cleaned campaign and content, preserving existing ladder usage', () => {
    const calls = [];
    trackPurchaseClick('LadderStart', 'ladder', undefined, (...args) => calls.push(args), { utm_campaign: ' Launch ', utm_content: ' Ad_A ' });
    expect(calls).toEqual([['trackCustom', 'LadderStart', { placement: 'ladder', utm_campaign: 'launch', utm_content: 'ad_a' }]]);
  });
});

describe('Instagram popup tracking', () => {
  for (const event of ['InstagramPopupShown', 'InstagramFollowClick']) {
    test(`${event} uses the existing custom-event helper with popup placement only`, () => {
      const calls = [];
      trackPurchaseClick(event, 'exit_popup', undefined, (...args) => calls.push(args));
      expect(calls).toEqual([['trackCustom', event, { placement: 'exit_popup' }]]);
    });
    test(`${event} safely skips an absent or failing pixel`, () => {
      expect(() => trackPurchaseClick(event, 'exit_popup')).not.toThrow();
      expect(() => trackPurchaseClick(event, 'exit_popup', undefined, () => { throw new Error('blocked'); })).not.toThrow();
    });
  }
});

describe('UPI app click tracking', () => {
  test('sends UpiAppClick with the placement only', () => {
    const calls = [];
    const pixel = (...args) => calls.push(args);
    trackPurchaseClick('UpiAppClick', 'buy_payment', undefined, pixel);
    expect(calls).toEqual([
      ['trackCustom', 'UpiAppClick', { placement: 'buy_payment' }],
    ]);
  });
  test('does nothing without a pixel and never throws when it fails', () => {
    expect(() => trackPurchaseClick('UpiAppClick', 'buy_payment')).not.toThrow();
    expect(() => trackPurchaseClick('UpiAppClick', 'buy_payment', undefined, () => { throw new Error('blocked'); })).not.toThrow();
  });
});

describe('OrderSaved tracking', () => {
  test('ad-page order and payment tracking use their distinct placements', () => {
    const calls = [];
    const pixel = (...args) => calls.push(args);
    trackOrderSaved('landing', TOTAL_PRICE, 'RK-ABC123', pixel);
    trackPurchaseClick('UpiAppClick', 'landing_payment', undefined, pixel);
    trackPurchaseClick('AmazonClick', 'landing', 'India', pixel);
    expect(calls).toEqual([
      ['trackCustom', 'OrderSaved', { placement: 'landing', value: 399, currency: 'INR', order_id: 'RK-ABC123' }],
      ['trackCustom', 'UpiAppClick', { placement: 'landing_payment' }],
      ['trackCustom', 'AmazonClick', { placement: 'landing', store: 'India' }],
    ]);
  });
  test('sends placement, INR value and order id', () => {
    const calls = [];
    trackOrderSaved('buy', TOTAL_PRICE, 'RK-ABC123', (...args) => calls.push(args));
    expect(calls).toEqual([
      ['trackCustom', 'OrderSaved', { placement: 'buy', value: 399, currency: 'INR', order_id: 'RK-ABC123' }],
    ]);
  });
  test('omits order_id when absent and never throws', () => {
    const calls = [];
    trackOrderSaved('modal', TOTAL_PRICE, undefined, (...args) => calls.push(args));
    expect(calls).toEqual([
      ['trackCustom', 'OrderSaved', { placement: 'modal', value: 399, currency: 'INR' }],
    ]);
    expect(() => trackOrderSaved('buy', TOTAL_PRICE)).not.toThrow();
    expect(() => trackOrderSaved('buy', TOTAL_PRICE, 'RK-X', () => { throw new Error('blocked'); })).not.toThrow();
  });
});

describe('Flipkart click tracking', () => {
  test('uses the exact India-only Flipkart listing URL', () => {
    expect(FLIPKART_URL).toBe('https://www.flipkart.com/raghav-kartikeya-tablets-dharma/p/itmd457e27c6c425?pid=9789358984019&marketplace=FLIPKART');
  });
  test('sends FlipkartClick with placement and the flipkart label', () => {
    const calls = [];
    const pixel = (...args) => calls.push(args);
    trackPurchaseClick('FlipkartClick', 'hero', 'flipkart', pixel);
    trackPurchaseClick('FlipkartClick', 'sticky_bar', 'flipkart', pixel);
    expect(calls).toEqual([
      ['trackCustom', 'FlipkartClick', { placement: 'hero', store: 'flipkart' }],
      ['trackCustom', 'FlipkartClick', { placement: 'sticky_bar', store: 'flipkart' }],
    ]);
  });
  test('does nothing without a pixel and never throws when it fails', () => {
    expect(() => trackPurchaseClick('FlipkartClick', 'header', 'flipkart')).not.toThrow();
    expect(() => trackPurchaseClick('FlipkartClick', 'hero', 'flipkart', () => { throw new Error('blocked'); })).not.toThrow();
  });
});

describe('Ebook click tracking', () => {
  test('sends EbookClick with the placement only', () => {
    const calls = [];
    trackPurchaseClick('EbookClick', 'hero', undefined, (...args) => calls.push(args));
    trackPurchaseClick('EbookClick', 'buy', undefined, (...args) => calls.push(args));
    expect(calls).toEqual([
      ['trackCustom', 'EbookClick', { placement: 'hero' }],
      ['trackCustom', 'EbookClick', { placement: 'buy' }],
    ]);
  });
  test('does nothing without a pixel and never throws when it fails', () => {
    expect(() => trackPurchaseClick('EbookClick', 'hero')).not.toThrow();
    expect(() => trackPurchaseClick('EbookClick', 'buy', undefined, () => { throw new Error('blocked'); })).not.toThrow();
  });
});

describe('Indian-edition ebook link', () => {
  test('points at the Kindle edition with the associates tag', () => {
    expect(AMAZON_EBOOK_URL).toContain('B0HF7RJB8C');
    expect(AMAZON_EBOOK_URL).toContain('tag=raghavlink1-21');
  });
});

describe('Ebook edition by visitor country', () => {
  test('the India store gets the Indian-edition ebook', () => {
    expect(selectEbookUrl('India')).toBe(AMAZON_EBOOK_URL);
  });
  test('every other store gets the international ebook', () => {
    expect(selectEbookUrl('United States')).toBe(AMAZON_EBOOK_INTL_URL);
    expect(selectEbookUrl('United Kingdom')).toBe(AMAZON_EBOOK_INTL_URL);
    expect(selectEbookUrl('Japan')).toBe(AMAZON_EBOOK_INTL_URL);
  });
  test('unknown or missing store defaults to India', () => {
    expect(selectEbookUrl()).toBe(AMAZON_EBOOK_URL);
    expect(selectEbookUrl(undefined)).toBe(AMAZON_EBOOK_URL);
    expect(selectEbookUrl('')).toBe(AMAZON_EBOOK_URL);
  });
  test('the international ebook URL is exactly the short link', () => {
    expect(AMAZON_EBOOK_INTL_URL).toBe('https://a.co/d/09GqaP4f');
  });
  test('EbookClick carries the store only for non-India visitors', () => {
    const calls = [];
    const pixel = (...args) => calls.push(args);
    trackPurchaseClick('EbookClick', 'buy', 'United States', pixel);
    trackPurchaseClick('EbookClick', 'hero', undefined, pixel);
    expect(calls).toEqual([
      ['trackCustom', 'EbookClick', { placement: 'buy', store: 'United States' }],
      ['trackCustom', 'EbookClick', { placement: 'hero' }],
    ]);
  });
});

test('Clarity purchase click fires even when Meta is absent', () => {
 const previous = globalThis.window; const calls = [];
 globalThis.window = { location: { hostname: 'www.riturajverma.com', pathname: '/', search: '' }, clarity: (...args) => calls.push(args) };
 try {
  trackPurchaseClick('AmazonClick', 'home_hero', 'India');
  trackPurchaseClick('EbookClick', 'shop');
  trackPurchaseClick('FlipkartClick', 'shop');
  trackPurchaseClick('OrderClick', 'home_hero_signed');
  trackPurchaseClick('CheckoutStarted', 'home');
  expect(calls).toEqual([['event', 'amazon_click'], ['event', 'kindle_click'], ['event', 'flipkart_click'], ['event', 'signed_copy_click']]);
 } finally { if (previous === undefined) delete globalThis.window; else globalThis.window = previous; }
});

describe('AmazonClick counts only tagged Amazon India paperback clicks', () => {
  const india = { store: 'India', url: AMAZON_URL };
  const collect = () => { const calls = []; return { calls, pixel: (...args) => calls.push(args) }; };

  test('the India paperback link carries the Associates tag and review links do not qualify', () => {
    const url = new URL(AMAZON_URL);
    expect(url.hostname).toBe('www.amazon.in');
    expect(url.pathname).toContain('/dp/9358984015');
    expect(AMAZON_INDIA_TAG).toBe('raghavlink1-21');
    expect(url.searchParams.get('tag')).toBe('raghavlink1-21');
    expect(isTaggedAmazonIndiaUrl(AMAZON_URL)).toBe(true);
    expect(selectAmazonStore('en-IN', 'Asia/Kolkata').url).toBe(AMAZON_URL);
    expect(isTaggedAmazonIndiaUrl('https://www.amazon.in/dp/9358984015')).toBe(false);
    expect(isTaggedAmazonIndiaUrl('https://www.amazon.in/gp/customer-reviews/R2WK37XLPVN6AW?tag=raghavlink1-21')).toBe(false);
    expect(isTaggedAmazonIndiaUrl('https://www.amazon.com/dp/9358987448?tag=raghavlink1-21')).toBe(false);
    expect(isTaggedAmazonIndiaUrl('not a url')).toBe(false);
  });
  test('India fires AmazonClick with the tagged URL', () => {
    resetAmazonClickDedupe();
    const { calls, pixel } = collect();
    expect(amazonClickEvent('India', AMAZON_URL)).toBe('AmazonClick');
    expect(trackAmazonClick('home_hero', india, pixel, { utm_content: 'gift_ad' }, 'page-1')).toBe(true);
    expect(calls).toEqual([['trackCustom', 'AmazonClick', { placement: 'home_hero', store: 'India', utm_content: 'gift_ad' }]]);
  });
  test('every other Amazon store fires AmazonIntlClick with the same data, never AmazonClick', () => {
    resetAmazonClickDedupe();
    for (const [store, url] of AMAZON_STORES) {
      const { calls, pixel } = collect();
      expect(amazonClickEvent(store, url)).toBe('AmazonIntlClick');
      trackAmazonClick('home_hero', { store, url }, pixel, { utm_content: 'gift_ad' }, 'page-1');
      expect(calls).toEqual([['trackCustom', 'AmazonIntlClick', { placement: 'home_hero', store, utm_content: 'gift_ad' }]]);
    }
    expect(amazonClickEvent('India', 'https://www.amazon.in/dp/9358984015')).toBe('AmazonIntlClick');
    const { calls, pixel } = collect();
    trackPurchaseClick('AmazonClick', 'hero', 'Germany', pixel);
    trackPurchaseClick('AmazonClick', 'hero', undefined, pixel);
    expect(calls.map(call => call[1])).toEqual(['AmazonIntlClick', 'AmazonIntlClick']);
  });
  test('fires once per click and once per page view per placement', () => {
    resetAmazonClickDedupe();
    const { calls, pixel } = collect();
    expect(trackAmazonClick('home_hero', india, pixel, undefined, 'page-1')).toBe(true);
    expect(calls).toHaveLength(1);
    expect(trackAmazonClick('home_hero', india, pixel, undefined, 'page-1')).toBe(false);
    expect(trackAmazonClick('home_hero', india, pixel, undefined, 'page-1')).toBe(false);
    expect(calls).toHaveLength(1);
    expect(trackAmazonClick('home_sticky', india, pixel, undefined, 'page-1')).toBe(true);
    expect(trackAmazonClick('home_hero', india, pixel, undefined, 'page-2')).toBe(true);
    expect(calls.map(call => call[2].placement)).toEqual(['home_hero', 'home_sticky', 'home_hero']);
  });
  test('the country list counts each store once', () => {
    resetAmazonClickDedupe();
    const { calls, pixel } = collect();
    trackAmazonClick('country_list', { store: AMAZON_STORES[0][0], url: AMAZON_STORES[0][1] }, pixel, undefined, 'page-1');
    trackAmazonClick('country_list', { store: AMAZON_STORES[1][0], url: AMAZON_STORES[1][1] }, pixel, undefined, 'page-1');
    trackAmazonClick('country_list', { store: AMAZON_STORES[0][0], url: AMAZON_STORES[0][1] }, pixel, undefined, 'page-1');
    expect(calls.map(call => call[2].store)).toEqual(['United States', 'United Kingdom']);
  });
  test('Kindle clicks stay EbookClick', () => {
    const { calls, pixel } = collect();
    trackPurchaseClick('EbookClick', 'hero', undefined, pixel);
    expect(calls).toEqual([['trackCustom', 'EbookClick', { placement: 'hero' }]]);
  });
  test('never throws or blocks the link when the pixel is absent or failing', () => {
    resetAmazonClickDedupe();
    expect(() => trackAmazonClick('home_hero', india, undefined, undefined, 'page-1')).not.toThrow();
    expect(() => trackAmazonClick('header', india, () => { throw new Error('blocked'); }, undefined, 'page-1')).not.toThrow();
  });
});
