const axios = require('axios');

const accessToken = 'act.X7etpgzRx5QujqimUspRJaPnmb2jjMDjSvEfoBitgRJajUQfr3uibF2Z5fRm!4512.s1';

async function fetchTikTokReportDirect() {
  console.log("================ TikTok Account 2 Live Report (Direct API Call) ================");
  const fields = "open_id,display_name,avatar_url";
  const url = `https://open.tiktokapis.com/v2/user/info/?fields=${fields}`;

  try {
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
      console.error("TikTok API Connection Error:", error.message);
    }
  }
}

fetchTikTokReportDirect();
