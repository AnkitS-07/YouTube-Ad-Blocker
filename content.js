let originalSpeed = 1;
let originalMuted = false;
let adPlaying = false;

const defaultSettings = {
  enabled: true,
  mode: "speed", // speed | mute | both
  adSpeed: 10
};

function getSettings() {
  return new Promise(resolve => {
    chrome.storage.sync.get(defaultSettings, resolve);
  });
}

// 🔁 Ad detection loop (kept same)
setInterval(async () => {
  const video = document.querySelector("video");
  if (!video) return;

  const isAd = document.querySelector(".ad-showing");
  const settings = await getSettings();

  if (!settings.enabled) return;

  // Ad started
  if (isAd && !adPlaying) {
    adPlaying = true;

    originalSpeed = video.playbackRate;
    originalMuted = video.muted;

    // Try skipping first
    const skipBtn = document.querySelector(".ytp-ad-skip-button");
    if (skipBtn) {
      skipBtn.click();
      return;
    }

    if (settings.mode === "speed" || settings.mode === "both") {
      video.playbackRate = settings.adSpeed;
    }

    if (settings.mode === "mute" || settings.mode === "both") {
      video.muted = true;
    }
  }

  // Ad ended
  if (!isAd && adPlaying) {
    adPlaying = false;
    video.playbackRate = originalSpeed;
    video.muted = originalMuted;
  }

}, 300);

// 🔔 Toast feedback (kept same)
chrome.storage.onChanged.addListener((changes) => {
  if (changes.enabled) {
    const toast = document.createElement("div");
    toast.textContent = changes.enabled.newValue
      ? "Ad Controller ON"
      : "Ad Controller OFF";

    Object.assign(toast.style, {
      position: "fixed",
      bottom: "20px",
      right: "20px",
      background: "#000",
      color: "#fff",
      padding: "6px 10px",
      borderRadius: "6px",
      zIndex: 9999,
      fontSize: "12px",
      opacity: 0.85
    });

    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 1200);
  }
});

// ⌨️ QUICK TOGGLE — WORKS IN ALL CHROME PROFILES
document.addEventListener("keydown", (e) => {
  if (e.altKey && e.key.toLowerCase() === "a") {
    e.preventDefault();

    chrome.storage.sync.get({ enabled: true }, (data) => {
      chrome.storage.sync.set({
        enabled: !data.enabled
      });
    });
  }
});
