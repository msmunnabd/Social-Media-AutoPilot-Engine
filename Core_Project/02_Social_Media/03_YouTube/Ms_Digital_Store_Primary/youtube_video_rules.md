# YouTube Shorts & Video Posting Rules — Ms_Digital_Store_Primary

## 1. 🎬 Content Specifications & Native Quality Policy
* **NATIVE RESOLUTION POLICY (1080p / 4K / 8K):**
  * ALWAYS upload video files in their exact original native resolution (e.g., 4K or 8K).
  * NEVER downscale, compress, or re-encode video resolution prior to API upload. Send raw video stream bit-for-bit.
  * **YouTube Processing Behavior:** High-resolution videos (4K/8K) take 15 to 30 minutes after upload to finish rendering in YouTube's backend encoders. During initial upload, YouTube displays "HD" or "SD" processing state while creating the 4320p (8K) / 2160p (4K) playback options.
* **YouTube Shorts:**
  * **Duration:** Under 60 seconds (59s recommended max).
  * **Aspect Ratio:** 9:16 (Vertical) or 1:1 (Square).
* **Standard YouTube Video:**
  * **Duration:** Up to 12 hours (if account is verified).
  * **Aspect Ratio:** 16:9 (Horizontal).

## 2. 📁 Temporary File Storage & Auto-Cleanup Policy
> 📌 **ইউজার নির্দেশিত বাধ্যতামূলক রুল (Mandatory User Directive):**
> *"আপলোডের সময় প্রসেস হওয়া সমস্ত টেম্পরারি কভার পিকচার, প্রসেস করা থাম্বনেইল, ফ্রেম বা ইমেজের অনুলিপি কেবল প্রজেক্টের temp/ ফোল্ডারে (যেমন: temp/thumbnails/) সংরক্ষিত হবে। প্রসেসিং শেষে বা যেকোনো সময়ে আপনি temp/ ফোল্ডার এর মধ্যে যে যে ফাইল গুলো দরকার নাই সেই গুলো আপনি নিজেই ডিলিট করে দিবেন, কোনো প্ল্যাটফর্ম ফোল্ডারের ভেতরে কোনো অপ্রয়োজনীয় ইমেজ ফাইল রাখা যাবে না।"*

* **MANDATORY TEMP ASSET STORAGE:** All temporary thumbnail files, resized images, and processing outputs MUST be stored strictly in `temp/thumbnails/`.
* **AUTO CLEANUP:** AI assistant will automatically clean up unnecessary files in `temp/` after upload operations. NO temporary image or media files should remain in `02_Social_Media/03_YouTube/Ms_Digital_Store_Primary/`.

## 3. 🔐 API Limitations & Authentication
* **Auth Method:** Google OAuth2 (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `YOUTUBE_PRIMARY_REFRESH_TOKEN`).
* **Quota Limits:** 
  * YouTube Data API v3 quota is **10,000 units per day**.
  * A video upload costs **1,600 units**.
  * **Rule:** Do NOT upload more than 5-6 videos per day via API.

## 4. 📝 Metadata & SEO Rules
* **Title:** Max 100 characters. Keep title SEO optimized with primary keywords and brand tag (`| Ms Digital Store`).
* **Description:** Max 5,000 characters. Include chapters, video summary, social links, and relevant hashtags (`#IDM #TechTutorial...`).
* **Tags:** Max 500 characters total across all tags.
* **Thumbnails:** High-resolution custom thumbnail (up to 4K / 1080p), JPEG compressed under 2 MB limit per YouTube API guidelines, stored in `temp/thumbnails/`.
* **Privacy Status:** Can be set to `public`, `private`, or `unlisted`. *Draft uploads are saved as `private`!*
* **Made for Kids (COPPA):** Must define `selfDeclaredMadeForKids: false`.
