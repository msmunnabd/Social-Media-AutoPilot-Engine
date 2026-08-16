/**
 * LinkedIn Video Upload Script
 * Ms Digital Store — 100% .env Based (Zero Supabase)
 * Uploads IDM.mp4 directly to LinkedIn Profile / Page
 */
const axios = require('axios');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const VIDEO_PATH = 'C:\\Users\\munna\\OneDrive\\Desktop\\Video\\IDM\\IDM.mp4';
const TOKEN = process.env.LINKEDIN_ACCESS_TOKEN;

async function uploadToLinkedIn() {
  console.log("=================================================================");
  console.log("🚀 Starting LinkedIn Video Upload (Md Munna Islam)");
  console.log("=================================================================");

  try {
    if (!TOKEN) throw new Error("LINKEDIN_ACCESS_TOKEN missing in .env");
    if (!fs.existsSync(VIDEO_PATH)) throw new Error(`Video file not found at: ${VIDEO_PATH}`);

    const fileSize = fs.statSync(VIDEO_PATH).size;
    console.log(`📁 Video File:    IDM.mp4 (${(fileSize / (1024 * 1024)).toFixed(2)} MB)`);

    // 1. Get User Profile URN
    const userRes = await axios.get('https://api.linkedin.com/v2/userinfo', {
      headers: { 'Authorization': `Bearer ${TOKEN}` }
    });

    const sub = userRes.data.sub;
    const authorUrn = `urn:li:person:${sub}`;
    console.log(`👤 Author URN:    ${authorUrn} (${userRes.data.name})`);

    // 2. Register Upload Request
    console.log("\n📝 Registering Video Upload with LinkedIn API...");
    const registerRes = await axios.post(
      'https://api.linkedin.com/v2/assets?action=registerUpload',
      {
        registerUploadRequest: {
          recipes: ['urn:li:digitalmediaRecipe:feedshare-video'],
          owner: authorUrn,
          serviceRelationships: [
            {
              relationshipType: 'OWNER',
              identifier: 'urn:li:userGeneratedContent'
            }
          ]
        }
      },
      {
        headers: {
          'Authorization': `Bearer ${TOKEN}`,
          'X-Restli-Protocol-Version': '2.0.0',
          'Content-Type': 'application/json'
        }
      }
    );

    const uploadUrl = registerRes.data.value.uploadMechanism['com.linkedin.digitalmedia.uploading.MediaUploadHttpRequest'].uploadUrl;
    const assetUrn = registerRes.data.value.asset;

    console.log(`🆔 Registered Asset URN: ${assetUrn}`);
    console.log(`⬆️  Uploading raw video stream to LinkedIn... Please wait...\n`);

    // 3. Upload Binary File to uploadUrl
    const fileStream = fs.createReadStream(VIDEO_PATH);
    await axios.put(uploadUrl, fileStream, {
      headers: {
        'Authorization': `Bearer ${TOKEN}`,
        'Content-Type': 'application/octet-stream',
        'Content-Length': fileSize
      },
      maxBodyLength: Infinity,
      maxContentLength: Infinity
    });

    console.log("✅ Binary Video Stream Uploaded to LinkedIn Media Server!");

    // 4. Wait 10 seconds for LinkedIn cloud processing
    console.log("⏳ Waiting 10 seconds for LinkedIn video processing...");
    await new Promise(r => setTimeout(r, 10000));

    // 5. Create UGC Video Post
    console.log("\n🚀 Publishing Video Post to LinkedIn Feed...");
    const postRes = await axios.post(
      'https://api.linkedin.com/v2/ugcPosts',
      {
        author: authorUrn,
        lifecycleState: 'PUBLISHED',
        specificContent: {
          'com.linkedin.ugc.ShareContent': {
            media: [
              {
                media: assetUrn,
                status: 'READY',
                title: { text: 'IDM (Internet Download Manager) Full Setup Guide 2026 | Ms Digital Store' }
              }
            ],
            shareCommentary: {
              text: `IDM (Internet Download Manager) Complete Guide 2026 - Ms Digital Store

Welcome to Ms Digital Store! Learn how to set up, configure, and optimize Internet Download Manager (IDM) for maximum download speeds.

#IDM #InternetDownloadManager #TechTutorial #MsDigitalStore #SoftwareGuide #SpeedBoost`
            },
            shareMediaCategory: 'VIDEO'
          }
        },
        visibility: {
          'com.linkedin.ugc.MemberNetworkVisibility': 'PUBLIC'
        }
      },
      {
        headers: {
          'Authorization': `Bearer ${TOKEN}`,
          'X-Restli-Protocol-Version': '2.0.0',
          'Content-Type': 'application/json'
        }
      }
    );

    const postId = postRes.data.id;
    console.log("\n=================================================================");
    console.log("🎉 SUCCESS: IDM Video Published Live on LinkedIn!");
    console.log(`🆔 Post URN: ${postId}`);
    console.log("=================================================================");

  } catch (error) {
    console.error("❌ LinkedIn Upload Failed:", error.response ? JSON.stringify(error.response.data, null, 2) : error.message);
  }
}

uploadToLinkedIn();
