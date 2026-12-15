// CUSTOMIZE THESE VALUES before publishing.
const weddingConfig = {
  date: "2027-02-15T18:00:00+05:30", // ISO date/time with timezone
  // Replace names, dates, venue and location in index.html as well.
};

const audio = document.getElementById("weddingMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const intro = document.getElementById("intro");
const envelope = document.getElementById("envelope");
const openInvite = document.getElementById("openInvite");

function updateMusicUI(isPlaying) {
  musicToggle.classList.toggle("playing", isPlaying);
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
  musicToggle.setAttribute("aria-label", isPlaying ? "Pause background music" : "Play background music");
  musicLabel.textContent = isPlaying ? "Music on" : "Music off";
}

async function startMusic() {
  try {
    await audio.play();
    updateMusicUI(true);
  } catch (error) {
    updateMusicUI(false);
    musicLabel.textContent = "Tap for music";
  }
}


openInvite.addEventListener("click", async function () {

    // Open envelope animation
    envelope.classList.add("open");

    // Start background music
    try {
        audio.volume = 0.5;
        await audio.play();
        updateMusicUI(true);
    } catch (error) {
        console.log("Music could not start:", error);
        updateMusicUI(false);
    }

    // Close invitation screen
    setTimeout(function () {
        intro.classList.add("hidden");
    }, 1200);

});


musicToggle.addEventListener("click", async () => {
  if (audio.paused) await startMusic();
  else {
    audio.pause();
    updateMusicUI(false);
  }
});

const target = new Date(weddingConfig.date).getTime();
const countdownCaption = document.getElementById("countdownCaption");
function updateCountdown() {
  const distance = target - Date.now();
  if (!Number.isFinite(target)) {
    countdownCaption.textContent = "Please set a valid wedding date in script.js";
    return;
  }
  if (distance <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => {
      document.getElementById(id).textContent = id === "days" ? "000" : "00";
    });
    countdownCaption.textContent = "Today is the beginning of forever. ♥";
    return;
  }
  const values = {
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance % 86400000) / 3600000),
    minutes: Math.floor((distance % 3600000) / 60000),
    seconds: Math.floor((distance % 60000) / 1000)
  };
  Object.entries(values).forEach(([id, value]) => {
    document.getElementById(id).textContent = String(value).padStart(id === "days" ? 3 : 2, "0");
  });
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

// Reveal content gently as sections enter the viewport.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".hero-content, .welcome, .countdown-section, .events, .venue-copy, .rsvp-section").forEach(el => {
  el.classList.add("reveal");
  revealObserver.observe(el);
});

// Demo-only RSVP response. Connect a form backend/service to actually save replies.
document.getElementById("rsvpForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const guestName = String(data.get("name") || "").trim();
  document.getElementById("formMessage").textContent =
    `Thank you, ${guestName}! Your response is ready. Please connect an RSVP service to submit it to the couple. ♥`;
  form.reset();
});
