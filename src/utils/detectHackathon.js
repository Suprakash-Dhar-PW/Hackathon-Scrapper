/**
 * Hackathon Detection Logic
 * Analyzes metadata and content to verify if a page is a valid upcoming hackathon.
 */

const HACKATHON_KEYWORDS = [
  'hackathon', 'buildathon', 'codefest', 'datathon', 'competition',
  'prize pool', 'tracks', 'submission', 'register', 'team size',
  'innovation', 'develop', 'coding sprint', 'bounty'
];

const TECH_KEYWORDS = [
  'AI', 'ML', 'Web3', 'Blockchain', 'GenAI', 'LLM', 'Startup',
  'Open Source', 'Software', 'Engineering', 'Robotics', 'Cloud'
];

export const detectHackathon = (data, rawContent = "") => {
  const content = (rawContent + " " + (data.title || "") + " " + (data.summary || "")).toLowerCase();
  
  let score = 0;
  const reasons = [];

  // 1. Title Keywords (+3 each)
  const highValueKeywords = ['hackathon', 'buildathon', 'codefest', 'sprint'];
  highValueKeywords.forEach(k => {
    if ((data.title || "").toLowerCase().includes(k)) {
      score += 3;
      reasons.push(`Title contains "${k}"`);
    }
  });

  // 2. Tech Context (+1 each)
  const techKeywords = ['ai', 'ml', 'web3', 'blockchain', 'genai', 'startup', 'innovation', 'developer'];
  techKeywords.forEach(k => {
    if (content.includes(k)) {
      score += 1;
      reasons.push(`Content contains "${k}"`);
    }
  });

  // 3. Structural Indicators (+2 each)
  if (data.prizePool && data.prizePool !== "TBA") {
    score += 2;
    reasons.push("Prize pool detected");
  }
  if (data.tracks && data.tracks.length > 0 && data.tracks[0] !== "General") {
    score += 2;
    reasons.push("Multiple tracks detected");
  }
  if (content.includes("register") || content.includes("submit") || content.includes("deadline")) {
    score += 2;
    reasons.push("Call-to-action detected");
  }
  if (data.organizer && data.organizer !== "Independent Organizer") {
    score += 1;
    reasons.push("Verified organizer detected");
  }

  // 4. Status check: Only upcoming/active events
  let isUpcoming = true;
  if (data.deadline) {
    try {
      const deadline = new Date(data.deadline);
      const gracePeriod = 24 * 60 * 60 * 1000; // 24h grace
      if (deadline.getTime() + gracePeriod < new Date().getTime()) {
        isUpcoming = false;
        reasons.push("Event expired");
      }
    } catch (e) {}
  }

  // Final Decision (Threshold: 4)
  const isHackathon = score >= 4 && isUpcoming;

  console.log(`[Detection] ${data.title}: Score=${score}, Upcoming=${isUpcoming} -> ${isHackathon ? 'VALID' : 'REJECTED'}`);
  if (!isHackathon) console.log(`[Detection] Reasons for failure/score:`, reasons);

  return isHackathon;
};
