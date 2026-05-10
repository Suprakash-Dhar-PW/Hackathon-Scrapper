/**
 * Event Discovery Engine
 * Parses raw HTML/Markdown to identify potential event and hackathon links.
 */

export const discoverEventPages = (html, sourceUrl) => {
  const discoveredLinks = new Set();
  const baseUrl = new URL(sourceUrl);
  
  // Broad pattern matching for various event platforms and generic slugs
  const patterns = [
    /\/event\/([a-zA-Z0-9_-]{5,})/gi,
    /\/events\/([a-zA-Z0-9_-]{5,})/gi,
    /\/hackathon\/([a-zA-Z0-9_-]{5,})/gi,
    /\/hackathons\/([a-zA-Z0-9_-]{5,})/gi,
    /\/competition\/([a-zA-Z0-9_-]{5,})/gi,
    /\/challenges?\/([a-zA-Z0-9_-]{5,})/gi,
    /\/projects?\/([a-zA-Z0-9_-]{5,})/gi,
    /lu\.ma\/([a-zA-Z0-9_-]{5,})/gi,
    /unstop\.com\/([a-zA-Z0-9_-]{5,})/gi,
    /devfolio\.co\/([a-zA-Z0-9_-]{5,})/gi,
  ];

  // 1. Scan for href attributes (standard)
  const hrefRegex = /href=["']([^"']+)["']/g;
  let match;
  while ((match = hrefRegex.exec(html)) !== null) {
    addLink(match[1]);
  }

  // 2. Scan for "slug" or "id" patterns in JSON strings or raw text
  // This helps catch data embedded in JS variables or JSON blocks
  const slugRegex = /"slug"\s*:\s*"([^"]+)"|"id"\s*:\s*"([^"]+)"/g;
  while ((match = slugRegex.exec(html)) !== null) {
    const slugValue = match[1] || match[2];
    if (slugValue && slugValue.length > 5) {
      // Try to reconstruct based on platform
      if (sourceUrl.includes("lu.ma")) addLink(`https://lu.ma/${slugValue}`);
      if (sourceUrl.includes("devfolio.co")) addLink(`https://devfolio.co/hackathons/${slugValue}`);
      if (sourceUrl.includes("unstop.com")) addLink(`https://unstop.com/competition/${slugValue}`);
    }
  }

  // 3. Direct pattern match on raw text (catch text links)
  patterns.forEach(pattern => {
    let textMatch;
    while ((textMatch = pattern.exec(html)) !== null) {
      addLink(textMatch[0]);
    }
  });

  function addLink(link) {
    if (!link) return;
    
    // Convert relative to absolute
    if (link.startsWith('/')) {
      link = `${baseUrl.origin}${link}`;
    } else if (link.startsWith('lu.ma/')) {
      link = `https://${link}`;
    } else if (!link.startsWith('http')) {
      return;
    }

    // Check against patterns
    const matchesAny = patterns.some(p => {
      p.lastIndex = 0; // Reset regex state
      return p.test(link);
    });

    if (matchesAny) {
      try {
        const urlObj = new URL(link);
        if (urlObj.pathname === '/' || urlObj.pathname === '') return;
        
        const cleanLink = `${urlObj.origin}${urlObj.pathname}`.replace(/\/$/, "");
        if (cleanLink !== sourceUrl.replace(/\/$/, "")) {
          discoveredLinks.add(cleanLink);
        }
      } catch (e) {}
    }
  }

  const results = Array.from(discoveredLinks);
  console.log(`[Discovery] Found ${results.length} unique event nodes on ${sourceUrl}`);
  return results;
};
