/**
 * YouTube — Ms Digital Store Secondary Channel
 * Ms Digital Store — 100% .env Based (Zero Supabase)
 */
const { google } = require('googleapis');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../../.env') });

async function fetchYouTubeReport() {
  console.log("================ YOUTUBE (Ms Digital Store Secondary) LIVE REPORT ================");
  try {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
    const refreshToken = process.env.YOUTUBE_SECONDARY_REFRESH_TOKEN;

    if (!clientId || !clientSecret || !refreshToken) {
      throw new Error("YouTube Secondary credentials missing in .env");
    }

    const oauth2Client = new google.auth.OAuth2(clientId, clientSecret);
    oauth2Client.setCredentials({ refresh_token: refreshToken });

    const youtube = google.youtube({ version: 'v3', auth: oauth2Client });
    const channelRes = await youtube.channels.list({
      mine: true,
      part: 'snippet,statistics'
    });

    const channel = channelRes.data.items?.[0];
    if (channel) {
      console.log(`✅ Channel Name:      ${channel.snippet.title}`);
      console.log(`🆔 Channel ID:        ${channel.id}`);
      console.log(`👥 Subscribers:       ${channel.statistics.subscriberCount || 0}`);
      console.log(`🎬 Total Videos:      ${channel.statistics.videoCount || 0}`);
      console.log(`👁️  Total Views:       ${channel.statistics.viewCount || 0}`);
    }
  } catch (error) {
    console.error("❌ YouTube API Error:", error.message);
  }
  console.log("=================================================");
}

fetchYouTubeReport();
