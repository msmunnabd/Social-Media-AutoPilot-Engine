const axios = require('axios');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function fetchTikTokReportDirect() {
  console.log("================ TikTok Account 1 Live Report ================");
  
  try {
    // 1. Fetch token from Supabase bucket
    const { data: fileData, error } = await supabase.storage
      .from('tokens')
      .download('tiktok_token.txt');
      
    if (error) throw error;
    
    const tokenText = await fileData.text();
    const tokenObj = JSON.parse(tokenText);
    const accessToken = tokenObj.access_token;
    
    // 2. Fetch profile from TikTok API
    const fields = "open_id,display_name,avatar_url";
    const url = `https://open.tiktokapis.com/v2/user/info/?fields=${fields}`;

    const response = await axios.get(url, {
      headers: {
        'Authorization': `Bearer ${accessToken}`
      }
    });

    console.log("TikTok Profile Info response status:", response.status);
    console.log("\nTikTok Profile Details:");
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    if (error.response) {
      console.error("TikTok API Error Response:", error.response.data);
    } else {
      console.error("Error:", error.message);
    }
  }
}

fetchTikTokReportDirect();