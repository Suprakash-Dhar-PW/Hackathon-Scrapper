export const filterHackathons = (hackathons, options) => {
  const { keywords = [], location = "Bengaluru" } = options;
  const now = new Date();
  
  // 1. Remove duplicates by ID or Registration Link
  const uniqueHackathons = Array.from(new Map(hackathons.map(item => [item.registrationLink, item])).values());

  // 2. Filter logic
  const filtered = uniqueHackathons.filter(hackathon => {
    // a. Date validation: Remove outdated/expired events
    // Assuming eventDate is parseable (e.g., YYYY-MM-DD or valid date string)
    // If date is "TBA", we keep it. If it's a valid date, we check if it's in the past.
    let isUpcoming = true;
    if (hackathon.eventDate && hackathon.eventDate !== "TBA") {
      const eventDate = new Date(hackathon.eventDate);
      if (!isNaN(eventDate.getTime())) {
        // If event date is strictly before today (ignoring time), it's expired
        eventDate.setHours(23, 59, 59, 999);
        if (eventDate < now) {
          isUpcoming = false;
        }
      }
    }

    if (!isUpcoming) return false;

    // b. Location / Mode validation: Only Bengaluru or Online
    const modeStr = (hackathon.mode || "").toLowerCase();
    const locStr = (hackathon.location || "").toLowerCase();
    const filterLoc = location.toLowerCase();
    
    const isOnline = modeStr.includes("online") || locStr.includes("online");
    const isBengaluru = locStr.includes(filterLoc) || locStr.includes("bangalore");
    
    if (!isOnline && !isBengaluru) return false;

    // c. Smart Filtering: Keyword matching (case insensitive, partial matching)
    // Title, description/summary, tracks
    if (keywords.length > 0) {
      const searchableText = `
        ${hackathon.title || ""} 
        ${hackathon.summary || ""} 
        ${hackathon.tracks ? hackathon.tracks.join(" ") : ""}
      `.toLowerCase();

      const hasKeyword = keywords.some(kw => searchableText.includes(kw.toLowerCase()));
      if (!hasKeyword) return false;
    }

    return true;
  });

  // 3. Sort by nearest upcoming date
  filtered.sort((a, b) => {
    const dateA = new Date(a.eventDate);
    const dateB = new Date(b.eventDate);
    
    const isValidA = !isNaN(dateA.getTime());
    const isValidB = !isNaN(dateB.getTime());
    
    if (isValidA && isValidB) return dateA - dateB;
    if (isValidA) return -1;
    if (isValidB) return 1;
    return 0; // Both TBA
  });

  return filtered;
};
