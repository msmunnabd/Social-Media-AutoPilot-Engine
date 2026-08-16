const axios = require('axios');
const fs = require('fs');
const path = require('path');

const tokenPath = path.join(__dirname, 'token_Md Munna Islam.json');
const tokenData = JSON.parse(fs.readFileSync(tokenPath, 'utf8'));
const accessToken = tokenData.access_token;

const videoPath = 'D:/Ms Digital Store/IDE/Video/IDM/IDM.mp4';
const videoSize = fs.statSync(videoPath).size;

const testVideoSize = 40000000; // 40MB
const chunkSize = 20000000; // 20MB
const totalChunkCount = 2;

const title = "IDM আর Trial নয়! | Original Lifetime Register | আমরা Register করে দিবো #IDM #TechBD";

async function uploadVideo() {
  console.log(`Starting TikTok video upload for 'Md Munna Islam'...`);
  console.log(`Video Size: ${videoSize} bytes`);
  console.log(`Total Chunks: ${totalChunkCount}`);

  try {
    // Step 1: Initialize Upload
    console.log("Initializing upload...");
    const initRes = await axios.post('https://open.tiktokapis.com/v2/post/publish/inbox/video/init/', {
      source_info: {
        source: "FILE_UPLOAD",
        video_size: testVideoSize,
        chunk_size: chunkSize,
        total_chunk_count: totalChunkCount
      }
    }, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      }
    });

    if (initRes.data.error.code !== "ok") {
      throw new Error(`Init failed: ${JSON.stringify(initRes.data.error)}`);
    }

    const publishId = initRes.data.data.publish_id;
    const uploadUrl = initRes.data.data.upload_url;
    console.log(`Init successful! Publish ID: ${publishId}`);
    return; // Exit for test
    console.log("Uploading chunks...");
    const fileDescriptor = fs.openSync(videoPath, 'r');
    let chunkIndex = 0;
    let offset = 0;

    while (offset < videoSize) {
      const currentChunkSize = Math.min(chunkSize, videoSize - offset);
      const buffer = Buffer.alloc(currentChunkSize);
      fs.readSync(fileDescriptor, buffer, 0, currentChunkSize, offset);

      const chunkStart = offset;
      const chunkEnd = offset + currentChunkSize - 1;

      console.log(`Uploading chunk ${chunkIndex + 1}/${totalChunkCount}...`);
      
      const uploadRes = await axios.put(uploadUrl, buffer, {
        headers: {
          'Content-Type': 'video/mp4',
          'Content-Length': currentChunkSize,
          'Content-Range': `bytes ${chunkStart}-${chunkEnd}/${videoSize}`
        },
        maxBodyLength: Infinity,
        maxContentLength: Infinity
      });

      console.log(`Chunk ${chunkIndex + 1} uploaded successfully.`);
      offset += currentChunkSize;
      chunkIndex++;
    }
    fs.closeSync(fileDescriptor);

    console.log("All chunks uploaded successfully!");
    console.log("TikTok will now process the video. Note: It may take a few minutes for it to appear on your profile.");

  } catch (error) {
    if (error.response) {
      console.error("API Error Response:", JSON.stringify(error.response.data, null, 2));
    } else {
      console.error("Error:", error.message);
    }
  }
}

uploadVideo();
