import { validateUrl, getPlatformFallback } from './validateUrl';
import { extractEventLinks } from './extractEventLinks';

export const extractHackathonData = (rawTextOrJson, sourceUrl = "") => {
  let extracted = {};
  let rawHtml = "";
  
  if (typeof rawTextOrJson === 'string') {
    // Detect if the input contains HTML or Markdown
    if (rawTextOrJson.includes("<a") || rawTextOrJson.includes("<div")) {
      rawHtml = rawTextOrJson;
    }

    try {
      // Look for JSON block in markdown or raw JSON
      const jsonMatch = rawTextOrJson.match(/```json\n([\s\S]*?)\n```/) || rawTextOrJson.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        extracted = JSON.parse(jsonMatch[1] || jsonMatch[0]);
      } else {
        extracted = fallbackRegexExtraction(rawTextOrJson);
      }
    } catch (e) {
      console.warn("[Parser] JSON parsing failed, falling back to regex.", e);
      extracted = fallbackRegexExtraction(rawTextOrJson);
    }
  } else if (typeof rawTextOrJson === 'object') {
    if (rawTextOrJson.output && typeof rawTextOrJson.output === 'string') {
      return extractHackathonData(rawTextOrJson.output, sourceUrl);
    }
    extracted = rawTextOrJson;
  }

  // Deep Link Extraction Integration
  let bestLink = null;
  if (rawHtml) {
    const discoveredLinks = extractEventLinks(rawHtml, sourceUrl);
    bestLink = discoveredLinks[0]; // Highest priority link
  }

  // Sanitize Registration Link with Fallback Logic
  let registrationLink = validateUrl(bestLink) ||
                         validateUrl(extracted.registrationLink) || 
                         validateUrl(extracted.officialWebsite) || 
                         validateUrl(sourceUrl) || 
                         getPlatformFallback(extracted.organizer, sourceUrl);

  // Prevent generic homepage redirects for specific platforms
  const isBasePlatform = (url) => {
    try {
      const u = new URL(url);
      const isLuma = u.hostname.includes("luma.com") || u.hostname.includes("lu.ma");
      return u.pathname === "/" || u.pathname === "" || (isLuma && u.pathname.length < 5);
    } catch { return false; }
  };

  if (registrationLink && isBasePlatform(registrationLink) && sourceUrl && !isBasePlatform(sourceUrl)) {
      registrationLink = validateUrl(sourceUrl);
  }

  // Date Filtering: Identify Expired Events
  let isExpired = false;
  if (extracted.deadline && extracted.deadline !== "TBA") {
    try {
      const deadlineDate = new Date(extracted.deadline);
      const now = new Date();
      // Allow 24h grace period for ongoing registrations
      if (deadlineDate < new Date(now.getTime() - 86400000)) {
        isExpired = true;
      }
    } catch (e) { /* ignore invalid dates */ }
  }

  return {
    id: extracted.id || `hr-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    title: (extracted.title || "Undetected Hackathon").trim(),
    organizer: (extracted.organizer || "Independent Organizer").trim(),
    prizePool: (extracted.prizePool || "TBA").trim(),
    mode: extracted.mode || detectMode(rawTextOrJson) || "Online",
    deadline: extracted.deadline || "TBA",
    eventDate: extracted.eventDate || "TBA",
    location: (extracted.location || "TBA").trim(),
    tracks: Array.isArray(extracted.tracks) ? extracted.tracks : ["General"],
    technologies: Array.isArray(extracted.technologies) ? extracted.technologies : ["Any"],
    eligibility: extracted.eligibility || "Open to all",
    teamSize: extracted.teamSize || "1-4 members",
    registrationLink: registrationLink,
    sourceUrl: validateUrl(sourceUrl),
    summary: extracted.summary || "Real-time hackathon intelligence signal captured.",
    isExpired: isExpired,
    scrapedAt: new Date().toISOString(),
    bannerImage: extracted.bannerImage || null
  };
};

function fallbackRegexExtraction(text) {
  const data = {};
  const textStr = typeof text === 'string' ? text : JSON.stringify(text);
  
  const titleMatch = textStr.match(/title:\s*(.*)/i) || textStr.match(/^# (.*)/m);
  if (titleMatch) data.title = titleMatch[1].trim();

  const organizerMatch = textStr.match(/organizer:\s*(.*)/i) || textStr.match(/hosted by\s*(.*)/i) || textStr.match(/by\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/);
  if (organizerMatch) data.organizer = organizerMatch[1].trim();

  const prizeMatch = textStr.match(/prize(?: pool)?:\s*(.*)/i) || textStr.match(/\$[\d,]+/);
  if (prizeMatch) data.prizePool = prizeMatch[1] || prizeMatch[0];

  const dateMatch = textStr.match(/date:\s*(.*)/i) || textStr.match(/(\w+ \d{1,2},? \d{4})/);
  if (dateMatch) data.eventDate = dateMatch[1].trim();

  const locationMatch = textStr.match(/location:\s*(.*)/i) || textStr.match(/at\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/);
  if (locationMatch) data.location = locationMatch[1].trim();

  return data;
}

function detectMode(text) {
  const textStr = (typeof text === 'string' ? text : JSON.stringify(text)).toLowerCase();
  if (textStr.includes("online") && !textStr.includes("offline")) return "Online";
  if (textStr.includes("in-person") || textStr.includes("offline")) return "Offline";
  if (textStr.includes("hybrid")) return "Hybrid";
  return "Online";
}
