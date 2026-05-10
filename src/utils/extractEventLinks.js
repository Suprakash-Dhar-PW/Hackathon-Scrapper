/**
 * Advanced Event Link Extraction Utility
 * Designed to identify real hackathon registration/event pages and filter out noise.
 */

export const extractEventLinks = (html, baseUrl) => {
  if (!html) return [];

  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");
    const anchors = [...doc.querySelectorAll("a")];

    // Patterns that strongly indicate a real event/hackathon page
    const validPatterns = [
      "/event",
      "/events",
      "/hackathon",
      "/hackathons",
      "/register",
      "/apply",
      "/join",
      "lu.ma",
      "devfolio.co",
      "unstop.com",
      "mlh.io",
      "eventbrite.com",
      "hack2skill.com"
    ];

    // Patterns to exclude (common noise/legal/social links)
    const invalidPatterns = [
      "login",
      "signup",
      "signin",
      "privacy",
      "terms",
      "contact",
      "about",
      "facebook",
      "twitter",
      "linkedin",
      "instagram",
      "youtube",
      "github",
      "help",
      "blog",
      "pricing",
      "settings",
      "profile"
    ];

    const links = anchors
      .map((a) => a.getAttribute("href"))
      .filter(Boolean)
      .map((href) => {
        try {
          // Resolve relative URLs against the base URL
          return new URL(href, baseUrl).href;
        } catch {
          return null;
        }
      })
      .filter(Boolean)
      .filter((url) => {
        const lower = url.toLowerCase();

        // 1. Must contain at least one valid pattern
        const hasValidPattern = validPatterns.some((p) =>
          lower.includes(p.toLowerCase())
        );

        // 2. Must NOT contain any invalid patterns
        const hasInvalidPattern = invalidPatterns.some((p) =>
          lower.includes(p.toLowerCase())
        );

        // 3. Prevent generic platform homepage redirects
        const baseOrigin = new URL(baseUrl).origin.toLowerCase();
        const isBareHomepage = lower === baseOrigin + "/" || 
                               lower === baseOrigin ||
                               lower.endsWith("/hackathons") ||
                               lower.endsWith("/events");

        // 4. IMPORTANT LUMA FIX: lu.ma/[event-id] is much better than luma.com
        // If it's a luma.com URL without a specific path, reject it in favor of lu.ma
        if (lower.includes("luma.com") && !lower.includes("lu.ma/")) {
           const path = new URL(url).pathname;
           if (path === "/" || path === "") return false;
        }

        return hasValidPattern && !hasInvalidPattern && !isBareHomepage;
      });

    // Remove duplicates and sort by specificity (longer URLs are usually more specific)
    const uniqueLinks = [...new Set(links)].sort((a, b) => b.length - a.length);

    console.debug(`[Extractor] Discovered ${uniqueLinks.length} valid event signals for: ${baseUrl}`);
    uniqueLinks.forEach(link => console.debug(`  > ${link}`));

    return uniqueLinks;
  } catch (error) {
    console.error("[Extractor] Critical failure:", error);
    return [];
  }
};
