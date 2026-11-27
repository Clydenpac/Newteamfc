const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const navItems = [...primaryNav.querySelectorAll(".nav-item")];
const mobileNavigation = window.matchMedia("(max-width: 700px)");
const navCloseTimers = new WeakMap();
const teamTabs = [...document.querySelectorAll(".team-tab")];
const teamMatches = document.querySelector("#team-matches");
const matchCards = document.querySelector("#match-cards");
const matchDataNote = document.querySelector("#match-data-note");

const menFixtures = [
  {
    status: "Last Match",
    date: "Wed 25 Nov 2026",
    home: "Sporting",
    homeCrest: "SCP",
    away: "Newteam",
    awayCrest: "NT",
    score: "2 – 2",
    result: "FT",
    competition: "League · Estádio José Alvalade, Lisboa",
    links: ["Match report", "Match centre"],
  },
  {
    status: "Next Match",
    date: "Sat 28 Nov 2026",
    home: "Newteam",
    homeCrest: "NT",
    away: "Brentford",
    awayCrest: "BFC",
    score: "17:00",
    result: "",
    competition: "League · The Foundry Ground, Manchester",
    links: ["Match centre"],
  },
  {
    status: "Upcoming Match",
    date: "Wed 02 Dec 2026",
    home: "Newcastle",
    homeCrest: "NU",
    away: "Newteam",
    awayCrest: "NT",
    score: "22:15",
    result: "",
    competition: "League · St. James' Park, Newcastle",
    links: ["Match centre"],
  },
];

function closeNavItem(navItem) {
  window.clearTimeout(navCloseTimers.get(navItem));
  navCloseTimers.delete(navItem);
  navItem.classList.remove("is-open");
  navItem.querySelector(".nav-trigger").setAttribute("aria-expanded", "false");
}

function closeAllNavItems(except = null) {
  navItems.forEach((navItem) => {
    if (navItem !== except) {
      closeNavItem(navItem);
    }
  });
}

function openNavItem(navItem) {
  window.clearTimeout(navCloseTimers.get(navItem));
  navCloseTimers.delete(navItem);
  closeAllNavItems(navItem);
  navItem.classList.add("is-open");
  navItem.querySelector(".nav-trigger").setAttribute("aria-expanded", "true");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open menu" : "Close menu");
  primaryNav.classList.toggle("is-open", !isExpanded);
  if (isExpanded) {
    closeAllNavItems();
  }
});

navItems.forEach((navItem) => {
  const trigger = navItem.querySelector(".nav-trigger");
  const menu = navItem.querySelector(".mega-menu");

  trigger.addEventListener("click", () => {
    const isExpanded = trigger.getAttribute("aria-expanded") === "true";
    if (isExpanded) {
      closeNavItem(navItem);
    } else {
      openNavItem(navItem);
    }
  });

  navItem.addEventListener("pointerenter", (event) => {
    if (!mobileNavigation.matches && event.pointerType === "mouse") {
      openNavItem(navItem);
    }
  });

  menu.addEventListener("pointerenter", (event) => {
    if (!mobileNavigation.matches && event.pointerType === "mouse") {
      openNavItem(navItem);
    }
  });

  navItem.addEventListener("focusout", (event) => {
    if (!mobileNavigation.matches && !navItem.contains(event.relatedTarget)) {
      closeNavItem(navItem);
    }
  });
});

document.addEventListener("pointermove", (event) => {
  if (mobileNavigation.matches || event.pointerType !== "mouse") {
    return;
  }

  const hoveredNavItem = event.target instanceof Element
    ? event.target.closest(".nav-item")
    : null;

  if (hoveredNavItem) {
    const timer = navCloseTimers.get(hoveredNavItem);
    window.clearTimeout(timer);
    navCloseTimers.delete(hoveredNavItem);
    if (!hoveredNavItem.classList.contains("is-open")) {
      openNavItem(hoveredNavItem);
    }
    return;
  }

  navItems.forEach((navItem) => {
    if (navItem.classList.contains("is-open")) {
      window.clearTimeout(navCloseTimers.get(navItem));
      const timer = window.setTimeout(() => {
        if (!navItem.contains(document.activeElement)) {
          closeNavItem(navItem);
        }
      }, 300);
      navCloseTimers.set(navItem, timer);
    }
  });
});

primaryNav.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    closeAllNavItems();
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    primaryNav.classList.remove("is-open");
  }
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".site-header")) {
    closeAllNavItems();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const openNavItem = navItems.find((navItem) => navItem.classList.contains("is-open"));
    closeAllNavItems();
    if (openNavItem) {
      openNavItem.querySelector(".nav-trigger").focus();
    }
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    primaryNav.classList.remove("is-open");
  }
});

mobileNavigation.addEventListener("change", () => {
  closeAllNavItems();
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
  primaryNav.classList.remove("is-open");
});

function renderTeamFixtures(team) {
  const isMen = team === "men";
  teamMatches.setAttribute("aria-labelledby", `tab-${team}`);
  matchDataNote.hidden = !isMen;

  if (!isMen) {
    const teamName = teamTabs.find((tab) => tab.dataset.team === team).textContent.trim();
    matchCards.innerHTML = `<p class="matches-empty">${teamName} fixtures will appear here when the club's schedule is added.</p>`;
    return;
  }

  matchCards.innerHTML = menFixtures.map((fixture) => `
    <article class="match-result-card">
      <div class="result-card-meta">
        <span class="result-status">${fixture.status}</span>
        <time>${fixture.date}</time>
      </div>
      <div class="result-teams">
        <div class="result-team ${fixture.home === "Newteam" ? "result-team-home" : ""}">
          <span class="result-crest" aria-hidden="true">${fixture.homeCrest}</span>
          <span>${fixture.home}</span>
        </div>
        <div class="result-score">
          <strong>${fixture.score}</strong>
          ${fixture.result ? `<span>${fixture.result}</span>` : ""}
        </div>
        <div class="result-team ${fixture.away === "Newteam" ? "result-team-home" : ""}">
          <span class="result-crest" aria-hidden="true">${fixture.awayCrest}</span>
          <span>${fixture.away}</span>
        </div>
      </div>
      <div class="result-competition">${fixture.competition}</div>
      <div class="result-actions">
        ${fixture.links.map((link) => `<a href="#match-centre">${link}</a>`).join("")}
      </div>
    </article>
  `).join("");
}

teamTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    teamTabs.forEach((teamTab) => {
      const isSelected = teamTab === tab;
      teamTab.classList.toggle("is-active", isSelected);
      teamTab.setAttribute("aria-selected", String(isSelected));
      teamTab.tabIndex = isSelected ? 0 : -1;
    });
    renderTeamFixtures(tab.dataset.team);
  });

  tab.addEventListener("keydown", (event) => {
    const direction = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!direction) {
      return;
    }

    event.preventDefault();
    const nextTab = teamTabs[(index + direction + teamTabs.length) % teamTabs.length];
    nextTab.focus();
    nextTab.click();
  });
});

renderTeamFixtures("men");

const skillsForm = document.querySelector("#skills-form");
const skillVideoInput = document.querySelector("#skill-video");
const ageGroupSelect = document.querySelector("#skill-age-group");
const guardianConsent = document.querySelector("#guardian-consent");
const guardianConsentLabel = document.querySelector(".guardian-consent");
const skillFormMessage = document.querySelector(".skills-form-message");
const submissionList = document.querySelector(".submission-list");
const emptyPreviews = document.querySelector(".empty-previews");
const skillVideoName = document.querySelector(".file-name");
const localVideoUrls = new Set();
const maxVideoSize = 100 * 1024 * 1024;
const allowedVideoTypes = new Set(["video/mp4", "video/webm", "video/quicktime"]);
const allowedVideoExtensions = /\.(mp4|webm|mov)$/i;

ageGroupSelect.addEventListener("change", () => {
  const isUnder18 = ageGroupSelect.value === "under-18";
  guardianConsentLabel.hidden = !isUnder18;
  guardianConsent.required = isUnder18;
  if (!isUnder18) {
    guardianConsent.checked = false;
  }
});

skillVideoInput.addEventListener("change", () => {
  const [file] = skillVideoInput.files;
  skillFormMessage.textContent = "";
  skillVideoInput.setCustomValidity("");

  if (!file) {
    skillVideoName.textContent = "MP4, WebM or MOV · Up to 100 MB";
    return;
  }

  skillVideoName.textContent = file.name;
  if (file.size > maxVideoSize) {
    skillVideoInput.setCustomValidity("Choose a video smaller than 100 MB.");
    skillFormMessage.textContent = "This video is larger than 100 MB.";
  } else if (!allowedVideoTypes.has(file.type) && !allowedVideoExtensions.test(file.name)) {
    skillVideoInput.setCustomValidity("Choose an MP4, WebM, or MOV video.");
    skillFormMessage.textContent = "Choose an MP4, WebM, or MOV video.";
  }
});

function addLocalVideoPreview(file, displayName, teamName, ageGroup) {
  const videoUrl = URL.createObjectURL(file);
  localVideoUrls.add(videoUrl);

  const preview = document.createElement("article");
  preview.className = "submission-preview";

  const video = document.createElement("video");
  video.controls = true;
  video.preload = "metadata";
  video.src = videoUrl;
  video.setAttribute("aria-label", `Local preview video submitted by ${displayName}`);

  const info = document.createElement("div");
  info.className = "submission-preview-info";
  const name = document.createElement("strong");
  name.textContent = displayName;
  const details = document.createElement("span");
  details.textContent = `${teamName} · ${ageGroup === "under-18" ? "Under 18" : "18–20"} · ${file.name}`;
  info.append(name, details);

  const status = document.createElement("span");
  status.className = "pending-badge";
  status.textContent = "Local preview · not sent";

  const removeButton = document.createElement("button");
  removeButton.className = "submission-remove";
  removeButton.type = "button";
  removeButton.textContent = "Remove preview";
  removeButton.addEventListener("click", () => {
    URL.revokeObjectURL(videoUrl);
    localVideoUrls.delete(videoUrl);
    preview.remove();
    emptyPreviews.hidden = submissionList.childElementCount > 0;
  });

  preview.append(video, info, status, removeButton);
  submissionList.prepend(preview);
  emptyPreviews.hidden = true;
}

skillsForm.addEventListener("submit", (event) => {
  event.preventDefault();
  skillFormMessage.textContent = "";
  const [file] = skillVideoInput.files;

  if (file && file.size > maxVideoSize) {
    skillVideoInput.setCustomValidity("Choose a video smaller than 100 MB.");
  } else if (file && !allowedVideoTypes.has(file.type) && !allowedVideoExtensions.test(file.name)) {
    skillVideoInput.setCustomValidity("Choose an MP4, WebM, or MOV video.");
  } else {
    skillVideoInput.setCustomValidity("");
  }

  if (!skillsForm.reportValidity()) {
    return;
  }

  const displayName = skillsForm.elements.displayName.value.trim();
  const teamName = skillsForm.elements.team.value;
  const ageGroup = skillsForm.elements.ageGroup.value;
  if (!file || !displayName || !teamName || !ageGroup) {
    return;
  }

  addLocalVideoPreview(file, displayName, teamName, ageGroup);
  skillsForm.reset();
  guardianConsentLabel.hidden = true;
  guardianConsent.required = false;
  skillVideoName.textContent = "MP4, WebM or MOV · Up to 100 MB";
  skillFormMessage.textContent = "Local preview added. Nothing was uploaded or sent for approval.";
});

window.addEventListener("beforeunload", () => {
  localVideoUrls.forEach((videoUrl) => URL.revokeObjectURL(videoUrl));
});

document.querySelector("#year").textContent = String(new Date().getFullYear());

const newsletterForm = document.querySelector(".newsletter-form");
const formMessage = document.querySelector(".form-message");

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const emailInput = newsletterForm.querySelector('input[type="email"]');

  if (!emailInput.reportValidity()) {
    return;
  }

  formMessage.textContent = "Thanks! Connect a mailing list to start sending updates.";
  newsletterForm.reset();
});
