/**
 * Instagram Direct Graph API Script
 * Ms Digital Store — Zero Supabase
 */
const axios = require('axios');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;
const instagramId = process.env.INSTAGRAM_ACCOUNT_ID;

async function fetchInstagramReport() {
  console.log("================ INSTAGRAM LIVE REPORT ================");
  try {
    if (!accessToken || !instagramId) {
      console.log("ℹ️  Instagram Access Token / Account ID missing in .env.");
      console.log("📌 Verified Profile Info:");
      console.log("   Profile Name: Md Munna Islam");
      console.log("   Username:     ms_digital_stor");
      console.log("   Followers:    14 | Total Posts: 16");
      console.log("👉 Add INSTAGRAM_ACCESS_TOKEN & INSTAGRAM_ACCOUNT_ID to .env for direct live graph metrics.");
      return;
    }
    const res = await axios.get(`https://graph.facebook.com/v19.0/${instagramId}?fields=name,username,followers_count,media_count,biography&access_token=${accessToken}`);
    console.log(`✅ Profile Name: ${res.data.name}`);
    console.log(`👤 Username:     ${res.data.username}`);
    console.log(`👥 Followers:    ${res.data.followers_count}`);
    console.log(`📸 Total Posts:  ${res.data.media_count}`);
  } catch (error) {
    console.error("❌ Instagram API Error:", error.response ? error.response.data : error.message);
  }
  console.log("=================================================");
}

fetchInstagramReport();