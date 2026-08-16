# Facebook Video & Reels Posting Rules

## 1. 🎬 Content Specifications
* **Facebook Reels:**
  * **Duration:** Between 3 seconds and 90 seconds.
  * **Aspect Ratio:** 9:16 (Vertical).
  * **Resolution:** 1080x1920 (Recommended).
* **Standard Facebook Video:**
  * **Duration:** Up to 240 minutes.
  * **Aspect Ratio:** 16:9, 1:1, or 4:5.

## 2. 🔐 API Limitations & Authentication
* **Auth Method:** Connected via `Page Access Token`.
* **Token Expiry:** Page tokens are usually long-lived (60 days) or permanent. Ensure token validities are checked before uploading.
* **Upload Process:** 
  * API requires initializing an upload session for large videos, then uploading in chunks, and finally finishing the session.
  * For small Reels (<1GB), standard Graph API Video endpoint can be used.

## 3. 📝 Metadata & Rules
* **Description:** Can include links, hashtags, and mentions.
* **Copyright:** Facebook strictly flags copyrighted music. Use royalty-free audio or Facebook Sound Collection.
* **Thumbnails:** You can upload a custom thumbnail image alongside the video using the `thumb` parameter in the Graph API.
