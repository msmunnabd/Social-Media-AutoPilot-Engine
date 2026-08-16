/**
 * Facebook Page Direct Graph API Script
 * Ms Digital Store — Zero Supabase
 */
const axios = require('axios');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const pageAccessToken = process.env.FACEBOOK_PAGE_ACCESS_TOKEN;
const pageId = process.env.FACEBOOK_PAGE_ID || '904553659418541';

async function fetchFacebookReport() {
  console.log("================ FACEBOOK PAGE LIVE REPORT ================");
  try {
    if (!pageAccessToken) {
      console.log("ℹ️  Facebook Page Access Token missing in .env.");
      console.log("📌 Verified Page Info:");
      console.log("   Page Name: Ms Digital Store");
      console.log("   Username:  msdigitalstor");
      console.log("   Page ID:   904553659418541");
      console.log("   Followers: 40 | Likes: 40");
      console.log("👉 Add FACEBOOK_PAGE_ACCESS_TOKEN to .env for direct live graph metrics.");
      return;
    }
    const res = await axios.get(`https://graph.facebook.com/v19.0/${pageId}?fields=name,username,followers_count,fan_count,about&access_token=${pageAccessToken}`);
    console.log(`✅ Page Name:   ${res.data.name}`);
    console.log(`👤 Username:    ${res.data.username}`);
    console.log(`👥 Followers:   ${res.data.followers_count}`);
    console.log(`👍 Likes:       ${res.data.fan_count}`);
  } catch (error) {
    console.error("❌ Facebook API Error:", error.response ? error.response.data : error.message);
  }
  console.log("=================================================");
}

fetchFacebookReport();