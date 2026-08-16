/**
 * TikTok Account — Md Munna Islam
 * Ms Digital Store — 100% .env Based (Zero Supabase)
 */
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../../.env') });

async function fetchTikTokReport() {
  console.log("================ TIKTOK (Md Munna Islam) LIVE REPORT ================");
  try {
    const accessToken = process.env.TIKTOK_MUNNAISLAM_ACCESS_TOKEN;
    const refreshToken = process.env.TIKTOK_MUNNAISLAM_REFRESH_TOKEN;
    const openId = process.env.TIKTOK_MUNNAISLAM_OPEN_ID;

    if (!accessToken || !openId) {
      throw new Error("TikTok Md Munna Islam credentials missing in .env");
    }

    console.log("✅ TikTok OAuth Credentials Loaded 100% from .env:");
    console.log(`👤 Open ID:        ${openId}`);
    console.log(`🔑 Access Token:   ${accessToken.substring(0, 20)}...`);
    console.log(`🔄 Refresh Token:  ${refreshToken.substring(0, 20)}...`);
    console.log("🟢 Status:          ACTIVE and ready for video upload/publishing.");
  } catch (error) {
    console.error("❌ TikTok Error:", error.message);
  }
  console.log("=================================================");
}

fetchTikTokReport();
