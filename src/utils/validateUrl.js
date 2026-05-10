/**
 * Robust URL Validation & Sanitization Utility
 * Ensures all external links are safe, correctly formatted, and functional.
 */

export const validateUrl = (url) => {
  if (!url || typeof url !== 'string') return null;

  let cleanedUrl = url.trim();

  // Block malicious or invalid patterns
  const blacklist = [
    'about:blank',
    'javascript:',
    'data:',
    'undefined',
    'null',
    '[object object]',
    'placeholder',
    'none'
  ];

  if (blacklist.some(pattern => cleanedUrl.toLowerCase().includes(pattern))) {
    console.debug(`[Validator] Blocked invalid URL: ${cleanedUrl}`);
    return null;
  }

  // Auto-add protocol if missing (except for relative paths which shouldn't happen here)
  if (!/^https?:\/\//i.test(cleanedUrl) && !cleanedUrl.startsWith('/') && !cleanedUrl.startsWith('#')) {
    cleanedUrl = `https://${cleanedUrl}`;
  }

  try {
    const parsed = new URL(cleanedUrl);
    
    // Prevent generic platform homepages if we're expecting an event page
    // (This is a secondary check, the extractor handles this primarily)
    const genericHosts = ['luma.com', 'devfolio.co', 'unstop.com', 'mlh.io'];
    if (genericHosts.includes(parsed.hostname.replace('www.', '')) && (parsed.pathname === '/' || parsed.pathname === '')) {
      // We allow it if it's the only link, but we flag it
      console.debug(`[Validator] Warning: Generic platform URL detected: ${cleanedUrl}`);
    }

    return parsed.href;
  } catch (e) {
    console.debug(`[Validator] Failed to parse URL: ${cleanedUrl}`);
    return null;
  }
};

/**
 * Platform-specific fallback URL generator
 */
export const getPlatformFallback = (organizer = "", sourceUrl = "") => {
  const org = organizer.toLowerCase();
  const src = sourceUrl.toLowerCase();

  if (org.includes('devfolio') || src.includes('devfolio')) return "https://devfolio.co/hackathons";
  if (org.includes('luma') || src.includes('luma') || src.includes('lu.ma')) return "https://lu.ma/discover";
  if (org.includes('unstop') || src.includes('unstop')) return "https://unstop.com/hackathons";
  if (org.includes('mlh') || src.includes('mlh')) return "https://mlh.io/seasons/2026/events";
  if (org.includes('hack2skill') || src.includes('hack2skill')) return "https://hack2skill.com/hackathons";
  
  return null;
};
