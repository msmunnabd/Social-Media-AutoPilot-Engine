# TikTok Account 2 - Video Posting Rules

## 1. 🎬 Content Specifications
* **Duration:** 3 seconds to 10 minutes (API endpoint depending). For standard API upload, under 60 seconds is highly recommended.
* **Aspect Ratio:** 9:16 (Vertical only).
* **Format:** MP4, WebM.

## 2. 🔐 API Limitations & Authentication
* **Auth Method:** TikTok API v2 (`access_token` and `refresh_token`).
* **Sandbox vs Production:** 
  * Since this uses a developer app, verify if the app is in "Sandbox" or "Production" mode for posting.
  * Sandbox mode limits posts to only the registered Target Users.
* **Direct Post vs Inbox:** 
  * **Direct Post:** Publishes directly to the feed (requires specific TikTok API approval).
  * **Inbox/Draft Post:** Sends the video to the user's TikTok Inbox or Drafts, requiring the user to open the TikTok app on their phone and manually hit "Publish".

## 3. 📝 Metadata & Rules
* **Caption:** Max 2200 characters.
* **Hashtags:** Must be included within the caption string.
* **Watermarks:** Uploading videos with other platforms' watermarks (e.g., Instagram Reels logo) will severely limit the video's reach on TikTok's For You Page (FYP).

## 4. 🔄 Rate Limiting
* Do not spam the API. TikTok aggressively rate-limits automated POST requests. Max 5 videos a day.
