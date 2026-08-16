/**
 * LinkedIn Video Upload Script — Ms Digital Store Page
 * Target Organization: urn:li:organization:133377701
 * Ms Digital Store — 100% .env Based (Zero Supabase)
 */
const axios = require('axios');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../../.env') });

const VIDEO_PATH = 'C:\\Users\\munna\\OneDrive\\Desktop\\Video\\IDM\\IDM.mp4';
const TOKEN = process.env.LINKEDIN_ACCESS_TOKEN;
const ORG_ID = '133377701';
const AUTHOR_URN = `urn:li:organization:${ORG_ID}`;

async function uploadToMsDigitalStorePage() {
  console.log("=================================================================");
  console.log("🚀 Starting Video Upload to LinkedIn Page: Ms Digital Store");
  console.log("=================================================================");

  try {
    if (!TOKEN) throw new Error("LINKEDIN_ACCESS_TOKEN missing in .env");
    if (!fs.existsSync(VIDEO_PATH)) throw new Error(`Video file not found at: ${VIDEO_PATH}`);

    const fileSize = fs.statSync(VIDEO_PATH).size;
    console.log(`📁 Video File:    IDM.mp4 (${(fileSize / (1024 * 1024)).toFixed(2)} MB)`);
    console.log(`🏢 Page URN:      ${AUTHOR_URN} (Ms Digital Store)`);

    // 1. Register Upload Request for Organization
    console.log("\n📝 Registering Video Upload with LinkedIn API...");
    const registerRes = await axios.post(
      'https://api.linkedin.com/v2/assets?action=registerUpload',
      {
        registerUploadRequest: {
          recipes: ['urn:li:digitalmediaRecipe:feedshare-video'],
          owner: AUTHOR_URN,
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
    console.log(`⬆️  Uploading raw 8K video stream to Ms Digital Store Page... Please wait...\n`);

    // 2. Upload Binary File to uploadUrl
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

    // 3. Wait 10 seconds for LinkedIn cloud processing
    console.log("⏳ Waiting 10 seconds for LinkedIn video processing...");
    await new Promise(r => setTimeout(r, 10000));

    // 4. Create UGC Video Post for Organization Page
    console.log("\n🚀 Publishing Video Post to Ms Digital Store Page Feed...");
    const postRes = await axios.post(
      'https://api.linkedin.com/v2/ugcPosts',
      {
        author: AUTHOR_URN,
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

Welcome to Ms Digital Store official page! Learn how to set up, configure, and optimize Internet Download Manager (IDM) for maximum download speeds.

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
    console.log("🎉 SUCCESS: IDM Video Published Live on Ms Digital Store LinkedIn Page!");
    console.log(`🆔 Post URN: ${postId}`);
    console.log(`🌐 Page Dashboard: https://www.linkedin.com/company/${ORG_ID}/admin/dashboard/`);
    console.log("=================================================================");

  } catch (error) {
    console.error("❌ LinkedIn Page Upload Failed:", error.response ? JSON.stringify(error.response.data, null, 2) : error.message);
  }
}

uploadToMsDigitalStorePage();
