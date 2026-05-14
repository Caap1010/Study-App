const meta = {
  "english-hl": {
    title: "English HL",
    subtitle: "Paper-ready language, literature, and writing performance.",
    focus: ["Poetry analysis and theme interpretation", "Novel and drama: character, conflict, context", "Language in context and strong transactional writing"],
    dashboard: "../dashboard.html?subject=English%20HL",
    colors: ["#0f766e", "#2563eb"],
  },
  "isizulu-fal": {
    title: "isiZulu FAL",
    subtitle: "Language precision with confident literature interpretation.",
    focus: ["Language structure and grammar", "Literature devices and theme links", "Oral fluency and preparation"],
    dashboard: "../dashboard.html?subject=isiZulu%20FAL",
    colors: ["#0f766e", "#1d4ed8"],
  },
  mathematics: {
    title: "Mathematics",
    subtitle: "Accurate methods and faster exam problem solving.",
    focus: ["Algebra and manipulation", "Functions and graph interpretation", "Trigonometry and calculus basics"],
    dashboard: "../dashboard.html?subject=Mathematics",
    colors: ["#0f766e", "#9333ea"],
  },
  "physical-science": {
    title: "Physical Science",
    subtitle: "Sharp calculations plus strong concept application.",
    focus: ["Physics mechanics and electricity", "Chemistry stoichiometry and reactions", "Formula selection under exam pressure"],
    dashboard: "../dashboard.html?subject=Physical%20Science",
    colors: ["#ea580c", "#2563eb"],
  },
  it: {
    title: "IT",
    subtitle: "Better code logic, testing habits, and theory retention.",
    focus: ["Programming structures and flow", "Theory and cybersecurity", "Database concepts and query logic"],
    dashboard: "../dashboard.html?subject=IT",
    colors: ["#0f766e", "#4f46e5"],
  },
  "business-studies": {
    title: "Business Studies",
    subtitle: "Case-based strategy and business environment analysis.",
    focus: ["Business environments and PESTLE", "Strategic planning decisions", "HR and leadership application"],
    dashboard: "../dashboard.html?subject=Business%20Studies",
    colors: ["#b45309", "#1d4ed8"],
  },
  "life-orientation": {
    title: "Life Orientation",
    subtitle: "Practical decision-making and responsible citizenship.",
    focus: ["Personal development and resilience", "Citizenship and social responsibility", "Career planning and readiness"],
    dashboard: "../dashboard.html?subject=Life%20Orientation",
    colors: ["#0e7490", "#16a34a"],
  },
};

function setLanding() {
  const key = document.body.dataset.subject || "english-hl";
  const config = meta[key] || meta["english-hl"];

  const title = document.querySelector("#subjectTitle");
  const subtitle = document.querySelector("#subjectSubtitle");
  const list = document.querySelector("#subjectFocus");
  const openLink = document.querySelector("#openDashboardLink");
  const banner = document.querySelector(".subject-banner");

  title.textContent = config.title;
  subtitle.textContent = config.subtitle;
  list.innerHTML = config.focus.map((item) => `<li>${item}</li>`).join("");
  openLink.href = config.dashboard;

  banner.style.setProperty("--start", config.colors[0]);
  banner.style.setProperty("--end", config.colors[1]);

  let seconds = 6;
  const timer = document.querySelector("#redirectTimer");
  timer.textContent = String(seconds);

  const countdown = window.setInterval(() => {
    seconds -= 1;
    timer.textContent = String(seconds);
    if (seconds <= 0) {
      window.clearInterval(countdown);
      window.location.href = config.dashboard;
    }
  }, 1000);
}

setLanding();
