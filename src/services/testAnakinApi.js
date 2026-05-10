/**
 * Anakin API Testing & Debugging Utility
 * Designed to validate the scraping pipeline and handle various failure states.
 */

const API_KEY = import.meta.env.VITE_ANAKIN_API_KEY;
// If the user has an appId for a custom Quick App, they can add it here.
const APP_ID = import.meta.env.VITE_ANAKIN_APP_ID || ""; 

export const testAnakinApi = async (testUrl = "https://devfolio.co/hackathons") => {
  const startTime = performance.now();
  const results = {
    status: "idle",
    code: null,
    responseTime: 0,
    apiKeyValid: !!API_KEY && API_KEY.startsWith("ask_"),
    rawResponse: null,
    extractedMarkdown: null,
    error: null,
    details: [],
    success: false
  };

  console.group("🚀 Anakin API Diagnostic Test");
  console.log("Testing URL:", testUrl);
  console.log("API Key present:", !!API_KEY);
  
  if (!results.apiKeyValid) {
    results.status = "error";
    results.error = "Invalid API Key format. Should start with 'ask_'.";
    console.error("❌ API Key Validation Failed");
    console.groupEnd();
    return results;
  }

  try {
    results.status = "connecting";
    console.log("📡 Establishing connection...");

    // Determine the endpoint. 
    // We'll prioritize the Anakin.io scraper via the local proxy (/v1).
    let endpoint = "/v1/url-scraper";
    let body = {
      url: testUrl,
      format: "markdown",
      useBrowser: true
    };
    let headers = {
      "X-API-Key": API_KEY,
      "Content-Type": "application/json"
    };

    if (APP_ID) {
      // If using Quick App, we still use the proxy /v1 which now points to anakin.io
      // Wait, if APP_ID is for anakin.ai, then the proxy needs to be different.
      // But for now, we assume the primary goal is scraping via anakin.io.
      endpoint = `/v1/quickapps/${APP_ID}/runs`;
      body = {
        inputs: {
          url: testUrl
        }
      };
      headers["Authorization"] = `Bearer ${API_KEY}`;
      console.log(`Using Quick App runner with ID: ${APP_ID}`);
    }

    const response = await fetch(endpoint, {
      method: "POST",
      headers: headers,
      body: JSON.stringify(body)
    });

    results.code = response.status;
    results.responseTime = Math.round(performance.now() - startTime);

    if (response.status === 401) {
      throw new Error("Unauthorized: Invalid API Key or expired token.");
    }
    if (response.status === 429) {
      throw new Error("Rate Limited: Too many requests. Please wait.");
    }
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    results.rawResponse = data;
    console.log("✅ Received API Response:", data);

    // Anakin.io Job System (if applicable)
    const jobId = data.jobId || data.id || data.job_id;
    if (jobId && !APP_ID) {
      console.log(`Job created: ${jobId}. Polling for results...`);
      results.status = "polling";
    }

    // Attempt to extract markdown/output
    const resultData = data.data || data;
    results.extractedMarkdown = resultData.markdown || resultData.content || data.markdown || data.content || (data.outputs && data.outputs.result) || null;

    if (!results.extractedMarkdown) {
      results.status = "warning";
      results.error = "Empty Response: Scrape succeeded but no markdown was extracted.";
    } else {
      results.status = "success";
      results.success = true;
      console.log("📝 Extracted Markdown Preview:", results.extractedMarkdown.substring(0, 200) + "...");
    }

  } catch (error) {
    results.status = "error";
    results.error = error.message;
    
    if (error.name === "TypeError" && error.message === "Failed to fetch") {
      results.error = "Network Error / CORS Issue: Check your connection or API configuration.";
    }

    console.error("❌ Diagnostic Failed:", error);
  } finally {
    console.log(`⏱️ Total response time: ${results.responseTime}ms`);
    console.groupEnd();
  }

  return results;
};
