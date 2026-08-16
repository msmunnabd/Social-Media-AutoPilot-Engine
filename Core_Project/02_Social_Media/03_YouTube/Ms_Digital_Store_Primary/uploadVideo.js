/**
 * YouTube Video & Thumbnail Upload Script (Native 8K Stream)
 * Target Channel: Ms_Digital_Store_Primary
 * Mode: Private (Draft)
 */
const { google } = require('googleapis');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../../.env') });

const VIDEO_PATH = 'C:\\Users\\munna\\OneDrive\\Desktop\\Video\\IDM\\IDM.mp4';
const THUMBNAIL_PATH = path.resolve(__dirname, '../../../temp/thumbnails/IDM-Cover.jpg');

// SEO Optimized Metadata for IDM Video
const VIDEO_TITLE = 'IDM (Internet Download Manager) Full Setup & Customization Guide 2026 | Ms Digital Store';

const VIDEO_DESCRIPTION = `IDM (Internet Download Manager) Complete Guide 2026 - Ms Digital Store

Welcome to Ms Digital Store! In this video, we cover everything you need to know about Internet Download Manager (IDM), including setup, configuration, speed optimization, and browser integration for fast downloading.

📌 Video Highlights:
0:00 - Introduction to Internet Download Manager (IDM)
1:30 - IDM Setup & Installation Steps
3:45 - High-Speed Download Configuration
5:20 - Browser Extension & Integration
7:10 - Tips for Maximum Download Speed

🔔 Subscribe to Ms Digital Store for more Tech Tutorials, Software Guides, and Digital Tips!
#IDM #InternetDownloadManager #TechTutorial #MsDigitalStore #SoftwareGuide #SpeedBoost`;

const VIDEO_TAGS = [
  'IDM',
  'Internet Download Manager',
  'IDM tutorial',
  'IDM setup',
  'IDM extension',
  'how to use IDM',
  'IDM speed boost',
  'Internet Download Manager guide',
  'Ms Digital Store',
  'Software Tutorial',
  'Tech Tips 2026'
];

async function uploadVideo() {
  console.log("=================================================================");
  console.log("🚀 Starting YouTube Video Upload (Ms_Digital_Store_Primary)");
  console.log("=================================================================");

  try {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
    const refreshToken = process.env.YOUTUBE_PRIMARY_REFRESH_TOKEN || process.env.GOOGLE_OAUTH_REFRESH_TOKEN;

    if (!clientId || !clientSecret || !refreshToken) {
      throw new Error("YouTube Primary OAuth credentials missing in .env");
    }

    if (!fs.existsSync(VIDEO_PATH)) {
      throw new Error(`Video file not found at: ${VIDEO_PATH}`);
    }

    if (!fs.existsSync(THUMBNAIL_PATH)) {
      throw new Error(`Thumbnail file not found at: ${THUMBNAIL_PATH}`);
    }

    const oauth2Client = new google.auth.OAuth2(clientId, clientSecret);
    oauth2Client.setCredentials({ refresh_token: refreshToken });

    const youtube = google.youtube({ version: 'v3', auth: oauth2Client });

    const fileSize = fs.statSync(VIDEO_PATH).size;
    console.log(`📁 Raw Video File:   IDM.mp4 (${(fileSize / (1024 * 1024)).toFixed(2)} MB)`);
    console.log(`🎥 Resolution Mode:  RAW NATIVE SOURCE STREAM (Full Resolution 8K)`);
    console.log(`🖼️  Thumbnail File:  IDM-Cover.jpg (${(fs.statSync(THUMBNAIL_PATH).size / 1024).toFixed(2)} KB)`);
    console.log(`🔒 Privacy Mode:    Private (Draft)`);
    console.log(`📝 SEO Title:        ${VIDEO_TITLE}`);
    console.log("\n⬆️  Uploading raw stream to YouTube... Please wait...\n");

    // 1. Upload Video
    const videoRes = await youtube.videos.insert({
      part: 'snippet,status',
      requestBody: {
        snippet: {
          title: VIDEO_TITLE,
          description: VIDEO_DESCRIPTION,
          tags: VIDEO_TAGS,
          categoryId: '28', // Science & Technology
          defaultLanguage: 'bn',
          defaultAudioLanguage: 'bn'
        },
        status: {
          privacyStatus: 'private', // Draft Mode
          selfDeclaredMadeForKids: false
        }
      },
      media: {
        body: fs.createReadStream(VIDEO_PATH)
      }
    });

    const videoId = videoRes.data.id;
    console.log(`✅ Video Uploaded Successfully! Video ID: ${videoId}`);

    // 2. Upload Custom Thumbnail
    console.log("\n🖼️  Uploading Custom Thumbnail...");
    await youtube.thumbnails.set({
      videoId: videoId,
      media: {
        body: fs.createReadStream(THUMBNAIL_PATH)
      }
    });
    console.log(`✅ Thumbnail Attached Successfully!`);

    console.log("\n=================================================================");
    console.log("🎉 SUCCESS: IDM Video & Thumbnail uploaded as DRAFT (Private)!");
    console.log(`🆔 Video ID:       ${videoId}`);
    console.log(`🔗 Draft Link:      https://youtu.be/${videoId}`);
    console.log(`📺 Studio Edit Link: https://studio.youtube.com/video/${videoId}/edit`);
    console.log("=================================================================");

  } catch (error) {
    console.error("❌ Upload Failed:", error.message);
  }
}

uploadVideo();
