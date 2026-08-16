/**
 * LinkedIn Direct API Connection Script
 * Ms Digital Store — Zero Supabase
 */
const axios = require('axios');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const token = process.env.LINKEDIN_ACCESS_TOKEN;

async function fetchLinkedInReport() {
  console.log("================ LINKEDIN LIVE REPORT ================");
  try {
    if (!token) throw new Error("LINKEDIN_ACCESS_TOKEN missing in .env");
    
    const res = await axios.get('https://api.linkedin.com/v2/userinfo', {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    console.log(`✅ Profile Name: ${res.data.name}`);
    console.log(`📧 Email:        ${res.data.email}`);
    console.log(`🆔 User Sub ID:  ${res.data.sub}`);
  } catch (error) {
    console.error("❌ LinkedIn API Error:", error.response ? error.response.data : error.message);
  }
  console.log("=================================================");
}

fetchLinkedInReport();