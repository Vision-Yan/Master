import snapshot from './content.json' with { type: 'json' };

const localContent = snapshot.content;
export const { siteConfig, pageContent, navLinks, socials, projects, portfolio } = localContent;

export async function fetchPortfolio() {
  if (import.meta.env?.MODE === 'pages') return localContent;
  try {
    const previewToken = new URLSearchParams(window.location.search).get('preview');
    const endpoint = previewToken ? `/api/preview/${encodeURIComponent(previewToken)}` : '/api/site';
    const response = await fetch(endpoint, {
      headers: { Accept: 'application/json' }
    });
    if (!response.ok) throw new Error(`Content API responded with ${response.status}`);
    return await response.json();
  } catch (error) {
    console.warn('[content] backend unavailable, using local fallback:', error.message);
    return localContent;
  }
}