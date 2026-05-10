/**
 * Live Scraper Service
 * Handles direct communication with the Anakin API for real-time website extraction.
 */

export const scrapeWebsite = async (url) => {
  try {
    const response = await fetch(
      "/v1/url-scraper",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-API-Key": import.meta.env.VITE_ANAKIN_API_KEY,
        },
        body: JSON.stringify({
          url: url,
          useBrowser: true,
          format: "markdown", // Anakin.io uses format (singular)
        }),
      }
    );

    if (!response.ok) {
      const text = await response.text();
      console.error(`[Scraper] Initial Request Failed (${response.status}):`, text);
      throw new Error(`HTTP ${response.status}: ${text.substring(0, 100)}`);
    }

    const contentType = response.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      const text = await response.text();
      console.error("[Scraper] Expected JSON but received:", text);
      throw new Error("Invalid response format: Expected JSON.");
    }

    let data = await response.json();
    console.log("INITIAL API RESPONSE:", data);

    // Anakin.io returns { id: "job_id", status: "pending" ... }
    // Note: The API might return 'jobId' (camelCase)
    const jobId = data.id || data.job_id || data.jobId;
    
    if (jobId) {
      console.log(`Job detected (${jobId}). Polling for results...`);
      
      let attempts = 0;
      const maxAttempts = 20; // Increased max attempts
      
      while (attempts < maxAttempts) {
        attempts++;
        await new Promise(resolve => setTimeout(resolve, 3000)); // Wait 3s
        
        const pollResponse = await fetch(`/v1/url-scraper/${jobId}`, {
          headers: {
            "X-API-Key": import.meta.env.VITE_ANAKIN_API_KEY,
          }
        });
        
        if (pollResponse.ok) {
          const pollData = await pollResponse.json();
          console.log(`Poll Attempt ${attempts}:`, pollData.status);
          
          if (pollData.status === 'completed') {
            data = pollData;
            break;
          }
          if (pollData.status === 'failed') {
            throw new Error("Scraping job failed on server side.");
          }
        }
      }
    }

    // Anakin.io returns content in different fields depending on the result
    // Often it is nested in data.data or directly in data
    const resultData = data.data || data;
    const markdown = resultData.markdown || resultData.content || data.markdown || data.content || "";
    const html = resultData.html || data.html || "";

    console.log("FINAL EXTRACTED DATA:", { hasMarkdown: !!markdown, hasHtml: !!html });

    return {
      markdown: markdown,
      html: html,
      success: true,
      raw: data
    };
  } catch (error) {
    console.error("SCRAPE ERROR:", error);
    return {
      success: false,
      error: error.message,
      markdown: "",
      html: ""
    };
  }
};
