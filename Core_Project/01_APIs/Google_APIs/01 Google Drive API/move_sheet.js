const { google } = require('googleapis');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../../.env') });

async function moveSheet() {
  console.log("================ Moving Google Sheet ================");
  try {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
    const refreshToken = process.env.GOOGLE_OAUTH_REFRESH_TOKEN || process.env.YOUTUBE_PRIMARY_REFRESH_TOKEN;

    if (!clientId || !clientSecret || !refreshToken) {
      throw new Error("Google OAuth credentials missing in .env");
    }

    const oauth2Client = new google.auth.OAuth2(clientId, clientSecret);
    oauth2Client.setCredentials({ refresh_token: refreshToken });

    const drive = google.drive({ version: 'v3', auth: oauth2Client });

    const fileId = '1JSfJUKsfvSMOEqNLQy6-QWBdN_XIH9TJdaH-pkfltk4';
    const folderId = '1R_DeZFa6hIXGuUt0L3dr9LQEgEyv5E6_';

    // Retrieve the existing parents to remove
    const file = await drive.files.get({
      fileId: fileId,
      fields: 'parents'
    });
    
    let previousParents = "";
    if (file.data.parents) {
        previousParents = file.data.parents.join(',');
    }

    // Move the file to the new folder
    const updateRes = await drive.files.update({
      fileId: fileId,
      addParents: folderId,
      removeParents: previousParents,
      fields: 'id, parents'
    });

    console.log(`✅ Spreadsheet moved successfully to folder: ${folderId}`);
    console.log("=====================================================");

  } catch (error) {
    console.error("❌ API Request Failed:", error.message);
  }
}

moveSheet();
