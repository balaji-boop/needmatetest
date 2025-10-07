// Image Service: fetch product images from Google Shopping via SerpAPI (optional)
// Falls back gracefully if no API key present or errors occur

class ImageService {
  constructor() {
    this.apiKey = import.meta.env.VITE_SERPAPI_KEY;
    this.endpoint = 'https://serpapi.com/search.json';
    this.cache = new Map();
    this.lastRequestTime = 0;
    this.minIntervalMs = 1500; // simple throttle
  }

  async enrichProductsWithImages(products) {
    if (!Array.isArray(products) || products.length === 0) return products;
    if (!this.apiKey) return products; // no-op without key

    const enriched = [];
    for (const product of products) {
      if (product?.image) {
        enriched.push(product);
        continue;
      }
      const query = [product?.name, product?.brand].filter(Boolean).join(' ').trim();
      const imageUrl = await this.fetchFirstImage(query);
      enriched.push({ ...product, image: imageUrl || product?.image });
    }
    return enriched;
  }

  async fetchFirstImage(query) {
    if (!query) return '';
    const cached = this.cache.get(query);
    if (cached) return cached;
    if (!this.apiKey) return '';

    // throttle
    const now = Date.now();
    const delta = now - this.lastRequestTime;
    if (delta < this.minIntervalMs) {
      await new Promise(r => setTimeout(r, this.minIntervalMs - delta));
    }
    this.lastRequestTime = Date.now();

    try {
      const url = new URL(this.endpoint);
      url.searchParams.set('engine', 'google_shopping');
      url.searchParams.set('q', query);
      url.searchParams.set('gl', 'in');
      url.searchParams.set('api_key', this.apiKey);

      const resp = await fetch(url.toString());
      if (!resp.ok) throw new Error(`SerpAPI ${resp.status}`);
      const data = await resp.json();
      const first = data?.shopping_results?.[0];
      const img = first?.thumbnail || first?.product_photos?.[0];
      if (img) {
        this.cache.set(query, img);
        return img;
      }
    } catch (e) {
      // swallow and fallback
      console.warn('Image fetch failed, fallback to placeholder:', e?.message || e);
    }
    return '';
  }
}

export default new ImageService();


