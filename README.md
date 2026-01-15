# 🎬 YouTube Ad Controller (Chrome Extension)

A lightweight Chrome extension that automatically **skips skippable YouTube ads**, **speeds up non-skippable ads**, and **restores your original playback settings** once the ad ends.

Designed for **personal use**, stability, and minimal overhead.

---

## ✨ Features

- ⏭️ **Auto-skip skippable ads**
- ⚡ **Speed up non-skippable ads** (default: 10×)
- 🔇 Optional **mute ads**
- 🔄 Automatically restores:
  - original playback speed
  - original mute state
- ⌨️ **Quick keyboard toggle (Alt + A)**
- 🎯 Works directly on YouTube without external servers
- 🚀 Lightweight, no background services

---

## ⚙️ How It Works

The extension runs a content script on `youtube.com` that:

1. Detects when an ad is playing
2. Saves the current video speed and volume
3. Tries to skip the ad if a skip button is available
4. If skipping isn’t possible:
   - speeds up the ad playback
   - optionally mutes audio
5. Restores original settings once the ad ends

No network interception or unsafe hacks are used.

---

## ⌨️ Keyboard Shortcut

- **Alt + A** → Toggle extension ON / OFF  
- A small on-screen message confirms the state

> Shortcut works when a YouTube tab is focused.

---

## 🧩 Ad Handling Behavior

| Ad Type | Behavior |
|-------|----------|
| Skippable ads | Auto-skipped |
| Non-skippable ads | Sped up (10× by default) |
| Bumper ads | Sped up / muted |
| After ad | Original speed & volume restored |

> Non-skippable ads cannot be truly skipped due to YouTube limitations.

---

## 🛠 Installation (Developer Mode)

1. Clone or download this repository
2. Open Chrome and go to: **chrome://extensions**
3. Enable **Developer mode**
4. Click **Load unpacked**
5. Select the extension folder
6. Open YouTube and enjoy 🎉

---

## 🧪 Customization

You can customize from the popup:
- Enable / disable extension
- Ad handling mode:
- Speed up
- Mute
- Speed + mute
- Ad playback speed (2× – 16×)

---

## ⚠️ Limitations

- Does **not truly skip non-skippable ads** (YouTube restriction)
- Some server-stitched ads of 5-6 seconds may briefly play
- Intended for **personal use**
- YouTube DOM changes may affect detection over time

---

## 🔐 Privacy

- No data collection
- No analytics
- No tracking
- No external API calls
- All logic runs locally in your browser

---

## 🧠 Why This Extension?

- Simple, transparent logic
- No aggressive hacks
- No performance overhead
- No subscription or ads (ironically)

---

## 📌 Disclaimer

This project is for **educational and personal use**.  
YouTube is a trademark of Google LLC.  
This extension is **not affiliated with or endorsed by YouTube**.

---

## 🚀 Future Improvements (Optional)

- MutationObserver-based detection
- Time-saved statistics
- Per-channel whitelist
- Floating in-video toggle
- Per-tab enable/disable

---

## 📄 License

Standard MIT License

---

**Author:** Ankit Sarkar  
**Project:** YouTube Ad-Controller  
**Date:** December 2025


---

