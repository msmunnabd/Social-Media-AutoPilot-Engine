# General Video Posting Rules & Automation Guidelines

This document outlines the standard operating procedures and universal rules for posting videos across all connected social media platforms via API.

## 1. 🎥 Universal Video Specifications & Native Quality Policy
* **CRITICAL RULE — Native Resolution Preservation:** ALWAYS upload video files in their EXACT original native resolution (e.g., 1080p, 4K, 8K). NEVER compress, transcode, downscale, or lower video resolution/bitrate prior to API upload. Send raw video files bit-for-bit.
* **YouTube 4K/8K Processing Note:** YouTube API accepts raw 4K & 8K uploads instantly. YouTube's background cloud encoders process SD/HD first, followed by 4K/8K options within 15-30 minutes post-upload.
* **File Format:** `.mp4` or `.mov` only (MP4 is highly recommended for best API compatibility).
* **Video Codec:** H.264 / H.265 / AV1 video with AAC audio.
* **Resolution (Short-form):** Native Vertical `1080 x 1920` (Aspect Ratio `9:16`) for Reels, Shorts, and TikTok.
* **Resolution (Long-form):** Original Native Resolution (`1920 x 1080` / `3840 x 2160` 4K / `7680 x 4320` 8K) (Aspect Ratio `16:9`) for YouTube/Facebook.
* **Frame Rate:** 30fps, 60fps, or native source frame rate.
* **File Size:** Always stream large 4K/8K files smoothly via chunked/streamed API uploads.

## 2. 📁 Temporary File Storage & Auto-Cleanup Policy
> 📌 **ইউজার নির্দেশিত বাধ্যতামূলক রুল (Mandatory User Directive):**
> *"আপলোডের সময় প্রসেস হওয়া সমস্ত টেম্পরারি কভার পিকচার, প্রসেস করা থাম্বনেইল, ফ্রেম বা ইমেজের অনুলিপি কেবল প্রজেক্টের temp/ ফোল্ডারে (যেমন: temp/thumbnails/) সংরক্ষিত হবে। প্রসেসিং শেষে বা যেকোনো সময়ে আপনি temp/ ফোল্ডার এর মধ্যে যে যে ফাইল গুলো দরকার নাই সেই গুলো আপনি নিজেই ডিলিট করে দিবেন, কোনো প্ল্যাটফর্ম ফোল্ডারের ভেতরে কোনো অপ্রয়োজনীয় ইমেজ ফাইল রাখা যাবে না।"*

* **MANDATORY TEMP RULE — Zero Clutter in Code Folders:** ALL temporary media assets (thumbnails, resized images, intermediate clips, temp scripts, image conversion outputs) MUST be stored strictly inside the root `temp/` directory (e.g., `temp/thumbnails/`, `temp/assets/`).
* **AUTOMATIC AI CLEANUP:** Immediately after video/thumbnail upload completion, the AI assistant will automatically delete any temporary intermediate processing files from the `temp/` folder.
* **NO Temporary Files in Platform Folders:** NO temporary images, thumbnails, or processing scripts are allowed to stay inside platform code folders (`02_Social_Media/...`). Code folders must contain ONLY executable automation scripts (`getReport.js`, `uploadVideo.js`) and documentation (`.md`).

## 3. 📝 Universal Metadata & Thumbnail Rules
* **Title:** Keep it engaging. Avoid clickbait. Use appropriate emojis.
* **Description:** Include relevant keywords for SEO.
* **Hashtags:** Use 3-5 highly targeted hashtags at the end of the description. Do not spam hashtags.
* **Thumbnails:** Keep custom thumbnails in maximum resolution (e.g., 4K/1080p), JPEG compressed under 2 MB limit per YouTube API guidelines, stored in `temp/thumbnails/`.

## 4. ⏳ Rate Limiting & Scheduling
* **Do NOT spam:** APIs have strict rate limits. Post a maximum of 3-5 short videos per day per platform to avoid account shadowbans or API blocks.
* **Spacing:** Keep at least a 2-hour gap between video uploads on the same platform.
* **Error Handling:** If an upload fails due to API timeout or token expiration, the script must wait, refresh tokens if needed, and retry automatically.

## 5. 🤖 AI & Automated Posting Safety
* Ensure all automatically generated content is reviewed or uses a safe template to avoid community guideline strikes.
* Cross-posting must ensure the video length strictly fits the minimum common denominator (e.g., 60 seconds is safe for all short-form platforms).

---
*Maintain this rulebook when writing backend upload scripts in Node.js/Python.*
