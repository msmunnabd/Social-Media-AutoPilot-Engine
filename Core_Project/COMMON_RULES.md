# 📋 Ms Digital Store — Master Common Rules (সর্বজনীন নীতিমালা)

This document serves as the single authoritative source of truth for all universal operating rules across all connected APIs, social media automation, and background processes.

---

## 1. 🔑 Credential Isolation & `.env` Standards
* **100% Root `.env` Storage:** All API keys, Access Tokens, Refresh Tokens, Client IDs, Client Secrets, and Service Account private keys MUST be stored exclusively inside the root `.env` file.
* **ZERO Local Tokens on Disk:** No JSON token files (`token_*.json`, `credentials.json`, etc.) or hardcoded API keys are ever allowed to exist inside platform code folders.
* **Zero Supabase Dependency:** The codebase is 100% decoupled from Supabase. All API calls connect directly to third-party endpoints using `.env` credentials.

---

## 2. 🎥 Universal Video Quality & Resolution Policy
* **NATIVE RESOLUTION PRESERVATION:** ALWAYS upload videos in their EXACT original native resolution (e.g., 1080p, 4K, 8K). NEVER downscale, compress, transcode, or lower video quality/bitrate prior to API upload. Send raw video files bit-for-bit.
* **Asynchronous Platform Processing Note:** High-resolution uploads (4K/8K) are sent raw. Platform servers (YouTube, LinkedIn, Facebook) process SD/HD versions first and generate 4K/8K playback options asynchronously post-upload (typically within 15–30 minutes).

---

## 3. 📂 Folder Architecture & Account Naming Conventions
* **Generalized API Root (`01_APIs/`):** All API integrations are grouped under the `01_APIs/` parent directory (e.g., `01_APIs/Google_APIs/`, `01_APIs/Payment_APIs/`, `01_APIs/AI_APIs/`).
* **Descriptive Account Subfolders:** Multi-account social media platforms MUST use subfolders named after real, descriptive Usernames or Channel Names (e.g., `02_Social_Media/03_YouTube/Ms_Digital_Store_Primary`, `02_Social_Media/04_TikTok/Md_Munna_Islam`). Generic names like `Account_1` or `Channel_1` are forbidden for active accounts.

---

## 4. 🧹 Temporary File Storage & AI Auto-Cleanup Policy
> 📌 **ইউজার নির্দেশিত বাধ্যতামূলক রুল (Mandatory User Directive):**
> *"আপলোডের সময় প্রসেস হওয়া সমস্ত টেম্পরারি কভার পিকচার, প্রসেস করা থাম্বনেইল, ফ্রেম বা ইমেজের অনুলিপি কেবল প্রজেক্টের temp/ ফোল্ডারে (যেমন: temp/thumbnails/) সংরক্ষিত হবে। প্রসেসিং শেষে বা যেকোনো সময়ে আপনি temp/ ফোল্ডার এর মধ্যে যে যে ফাইল গুলো দরকার নাই সেই গুলো আপনি নিজেই ডিলিট করে দিবেন, কোনো প্ল্যাটফর্ম ফোল্ডারের ভেতরে কোনো অপ্রয়োজনীয় ইমেজ ফাইল রাখা যাবে না।"*

* **Centralized `temp/` Directory:** All temporary image processing, resized covers, converted thumbnails, and intermediate video clips MUST be created exclusively inside the root `temp/` folder.
* **Automatic AI Cleanup:** The AI assistant MUST automatically delete unnecessary temporary assets from `temp/` immediately after processing or uploading.
* **Clean Code Folders:** Platform script folders (`02_Social_Media/...`) MUST contain ONLY executable automation scripts (`getReport.js`, `uploadVideo.js`) and platform-specific markdown rules files (`*.md`). Zero temporary media files allowed.

---

## 5. 🤖 Automated Execution & Safety Protocols
* **Rate Limits:** Observe strict API rate limits for each platform to prevent account blocks or shadowbans.
* **Error Tracebacks:** Always inspect full error stack traces silently before diagnosing or retriving tokens.
