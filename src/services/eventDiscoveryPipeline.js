/**
 * Event Discovery Pipeline
 * Orchestrates multi-stage scraping: Root -> Discovery -> Deep Crawl -> Validation
 */

import { scrapeWebsite } from './liveScraper';
import { discoverEventPages } from '../utils/discoverEventPages';
import { extractHackathonData } from '../utils/extractHackathonData';
import { detectHackathon } from '../utils/detectHackathon';
import { extractStructuredData, normalizeStructuredEvents } from '../utils/extractStructuredData';

export const runEventDiscoveryPipeline = async (rootUrl) => {
  console.log(`[Pipeline] Starting discovery on: ${rootUrl}`);
  
  // STAGE 1: Scrape Root Page
  const rootResult = await scrapeWebsite(rootUrl);
  if (!rootResult.success) {
    return { success: false, error: rootResult.error, events: [] };
  }

  const rootContent = rootResult.markdown || rootResult.html;
  if (!rootContent) {
    return { success: false, error: "No content found on root page.", events: [] };
  }

  // NEW: Extract Structured Data (JSON-LD, Next.js, etc.)
  const structuredData = extractStructuredData(rootContent);
  const structuredEvents = normalizeStructuredEvents(structuredData);
  console.log(`[Pipeline] Extracted ${structuredEvents.length} events from structured data.`);

  // STAGE 2: Discover Event URLs
  const discoveredUrls = discoverEventPages(rootContent, rootUrl);
  
  // Combine discovered URLs with URLs found in structured data
  structuredEvents.forEach(e => {
    if (e.url) {
      try {
        const cleanUrl = new URL(e.url).href;
        if (!discoveredUrls.includes(cleanUrl)) {
          discoveredUrls.push(cleanUrl);
        }
      } catch (err) {}
    }
  });

  if (discoveredUrls.length === 0) {
    console.log("[Pipeline] No nested event links found. Attempting direct analysis of root page.");
    const data = extractHackathonData(rootContent, rootUrl);
    if (detectHackathon(data, rootContent)) {
      return { success: true, events: [data] };
    }
    return { success: false, error: "No valid hackathons detected on this page.", events: [] };
  }

  // STAGE 3: Deep Crawl Discovered Pages (Limit to top 8 to prevent API spam)
  const targetUrls = discoveredUrls.slice(0, 8);
  console.log(`[Pipeline] Proceeding to crawl ${targetUrls.length} discovered nodes...`);
  
  const events = [];
  
  // Sequential processing to respect API limits/load
  for (const url of targetUrls) {
    try {
      console.log(`[Pipeline] Crawling node: ${url}`);
      const result = await scrapeWebsite(url);
      
      if (result.success) {
        const content = result.markdown || result.html;
        const data = extractHackathonData(content, url);
        
        // STAGE 4: Validate & Filter
        if (detectHackathon(data, content)) {
          events.push(data);
          console.log(`[Pipeline] Successfully extracted and validated: ${data.title}`);
        } else {
          console.log(`[Pipeline] Rejected node: ${data.title} (Reason: Did not meet hackathon criteria)`);
        }
      }
    } catch (err) {
      console.error(`[Pipeline] Error crawling ${url}:`, err);
    }
  }

  console.log(`[Pipeline] Discovery completed. Found ${events.length} valid hackathons.`);
  
  return {
    success: events.length > 0,
    events: events,
    error: events.length === 0 ? "No active hackathons found after deep crawling." : null
  };
};
