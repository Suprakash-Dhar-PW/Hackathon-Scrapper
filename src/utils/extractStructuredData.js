/**
 * Structured Data Extractor
 * Extracts embedded JSON-LD, Next.js hydration data, and other hidden metadata from HTML/Markdown.
 */

export const extractStructuredData = (html) => {
  const results = {
    jsonLd: [],
    nextData: null,
    genericJson: []
  };

  if (!html || typeof html !== 'string') return results;

  try {
    // 1. Extract JSON-LD
    const jsonLdRegex = /<script type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/gi;
    let match;
    while ((match = jsonLdRegex.exec(html)) !== null) {
      try {
        const data = JSON.parse(match[1].trim());
        results.jsonLd.push(data);
      } catch (e) {
        // Skip malformed JSON
      }
    }

    // 2. Extract Next.js Data (__NEXT_DATA__)
    const nextDataRegex = /<script id=["']__NEXT_DATA__["'] type=["']application\/json["']>([\s\S]*?)<\/script>/gi;
    const nextMatch = nextDataRegex.exec(html);
    if (nextMatch) {
      try {
        results.nextData = JSON.parse(nextMatch[1].trim());
      } catch (e) {}
    }

    // 3. Extract generic JSON blocks (often found in markdown or scripts)
    const genericJsonRegex = /```json\n([\s\S]*?)\n```/gi;
    while ((match = genericJsonRegex.exec(html)) !== null) {
      try {
        const data = JSON.parse(match[1].trim());
        results.genericJson.push(data);
      } catch (e) {}
    }

    console.log(`[StructuredData] Extracted ${results.jsonLd.length} JSON-LD blocks and Next.js data: ${!!results.nextData}`);
  } catch (err) {
    console.error("[StructuredData] Extraction failed:", err);
  }

  return results;
};

/**
 * Normalizes extracted structured data into a flat array of event-like objects.
 */
export const normalizeStructuredEvents = (structuredData) => {
  const events = [];

  // Parse JSON-LD
  structuredData.jsonLd.forEach(item => {
    // Handle both single objects and arrays of @graph
    const items = item['@graph'] || (Array.isArray(item) ? item : [item]);
    
    items.forEach(obj => {
      if (obj['@type'] === 'Event' || obj['@type'] === 'EducationEvent') {
        events.push({
          title: obj.name,
          organizer: obj.organizer?.name || obj.location?.name,
          startDate: obj.startDate,
          endDate: obj.endDate,
          location: obj.location?.address?.addressLocality || obj.location?.name || 'Online',
          description: obj.description,
          url: obj.url
        });
      }
    });
  });

  // Parse Next.js Data (common in Luma/Devfolio)
  if (structuredData.nextData) {
    const props = structuredData.nextData.props?.pageProps || {};
    
    // Attempt to find event objects in common keys
    const potentialEvents = props.event || props.initialEvent || props.initialData?.event || [];
    const eventArray = Array.isArray(potentialEvents) ? potentialEvents : [potentialEvents];

    eventArray.forEach(ev => {
      if (ev && (ev.name || ev.title)) {
        events.push({
          title: ev.name || ev.title,
          organizer: ev.host?.name || ev.organizer?.name || ev.organization?.name,
          startDate: ev.start_at || ev.startDate,
          description: ev.description || ev.tagline,
          url: ev.url || ev.slug ? `https://lu.ma/${ev.slug}` : null
        });
      }
    });
  }

  return events.filter(e => e.title);
};
