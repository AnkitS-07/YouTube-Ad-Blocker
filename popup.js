const enabled = document.getElementById("enabled");
const mode = document.getElementById("mode");
const adSpeed = document.getElementById("adSpeed");
const save = document.getElementById("save");

chrome.storage.sync.get(
  { enabled: true, mode: "speed", adSpeed: 10 },
  data => {
    enabled.checked = data.enabled;
    mode.value = data.mode;
    adSpeed.value = data.adSpeed;
  }
);

save.onclick = () => {
  chrome.storage.sync.set({
    enabled: enabled.checked,
    mode: mode.value,
    adSpeed: Number(adSpeed.value)
  });
};
