const API_KEY = import.meta.env.VITE_ANAKIN_API_KEY;

export const fetchHackathonDataFromAnakin = async (url) => {
  if (!API_KEY) {
    console.warn("VITE_ANAKIN_API_KEY is not set in .env");
  }

  // Simulate network delay for AI processing
  await new Promise(resolve => setTimeout(resolve, 2000));

  const platform = url.toLowerCase();
  
  const generateDate = (daysFromNow) => {
    const d = new Date();
    d.setDate(d.getDate() + daysFromNow);
    return d.toISOString().split('T')[0];
  };

  // Logic to simulate finding a registration link or failing
  const mockScrape = (platformName, baseRegLink) => {
    // Randomly simulate a "broken" scrape for demo testing
    const isBroken = Math.random() > 0.8;
    return isBroken ? "about:blank" : baseRegLink;
  };

  if (platform.includes("devfolio")) {
    return {
      title: "ETHBengaluru 2026",
      organizer: "Devfolio",
      eventDate: generateDate(14),
      deadline: generateDate(7),
      location: "Bengaluru",
      mode: "Offline",
      prizePool: "$50,000",
      tracks: ["Web3", "Blockchain", "DeFi"],
      summary: "The premier Web3 hackathon in Bengaluru. Build the future of decentralized finance.",
      registrationLink: mockScrape("Devfolio", "https://ethbengaluru.devfolio.co/"),
      officialWebsite: "https://devfolio.co",
      bannerImage: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&q=80&w=800"
    };
  } else if (platform.includes("luma")) {
    return {
      title: "AI Startup Hack",
      organizer: "Luma Events",
      eventDate: generateDate(5),
      deadline: generateDate(2),
      location: "Online",
      mode: "Online",
      prizePool: "$20,000",
      tracks: ["AI", "GenAI", "SaaS"],
      summary: "Build the next viral AI tool in 48 hours. Open to all global participants.",
      registrationLink: mockScrape("Luma", url),
      officialWebsite: "https://luma.com",
      bannerImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"
    };
  } else if (platform.includes("unstop")) {
    return {
      title: "Global Developer Championship",
      organizer: "Unstop",
      eventDate: generateDate(30),
      deadline: generateDate(20),
      location: "Bengaluru",
      mode: "Hybrid",
      prizePool: "₹5,00,000",
      tracks: ["Open Source", "Tech", "ML"],
      summary: "A massive multi-track hackathon spanning 3 days in the heart of Bengaluru's tech hub.",
      registrationLink: "unstop.com/hackathons/global-dev-2026", // testing missing https
      officialWebsite: "https://unstop.com",
      bannerImage: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800"
    };
  } else if (platform.includes("mlh")) {
    return {
      title: "MLH Season Finale",
      organizer: "Major League Hacking",
      eventDate: generateDate(45),
      deadline: generateDate(30),
      location: "Bengaluru",
      mode: "Offline",
      prizePool: "Hardware & Swag",
      tracks: ["Students", "Beginners", "Tech"],
      summary: "Celebrate the end of the hacking season with the community in Bengaluru.",
      registrationLink: "null", // testing null string
      officialWebsite: "https://mlh.io",
      bannerImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
    };
  } else {
    return {
      title: "Future Innovators Hackathon",
      organizer: "Tech Community",
      eventDate: generateDate(10),
      deadline: generateDate(4),
      location: "Online",
      mode: "Online",
      prizePool: "Swag & Credits",
      tracks: ["Tech", "Developer"],
      summary: "A 24-hour coding sprint to build innovative solutions.",
      registrationLink: url,
      officialWebsite: "https://google.com",
      bannerImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800"
    };
  }
};
