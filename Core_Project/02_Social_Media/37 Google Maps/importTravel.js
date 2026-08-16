const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { google } = require('googleapis');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const targetFolderId = '1R_DeZFa6hIXGuUt0L3dr9LQEgEyv5E6_';

async function runImport() {
  console.log("================ Google Sheets New Sheet Creator & Leads Importer ================");
  
  const jsonPath = path.resolve(__dirname, 'travel_leads.json');
  if (!fs.existsSync(jsonPath)) {
    console.error("Error: travel_leads.json was not found. Please run scrapeTravel.py first.");
    return;
  }

  const leads = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  console.log(`Loaded ${leads.length} sorted travel leads from JSON.`);

  if (!supabaseUrl || !supabaseServiceKey) {
    console.error("Error: Supabase environment variables are missing.");
    return;
  }

  try {
    console.log("Downloading refresh token from Supabase Storage...");
    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    const { data: tokenData, error: tokenError } = await supabase.storage.from('tokens').download('youtube_token.txt');
    if (tokenError || !tokenData) {
      throw new Error("Failed to download refresh token from Supabase Storage.");
    }
    const refreshToken = await tokenData.text();
    const secretsPath = path.resolve(__dirname, '../../all-api-client-secrets.json');
    const creds = require(secretsPath).web;

    const oauth2Client = new google.auth.OAuth2(creds.client_id, creds.client_secret, creds.redirect_uris[0]);
    oauth2Client.setCredentials({ refresh_token: refreshToken });
    const drive = google.drive({ version: 'v3', auth: oauth2Client });
    const sheets = google.sheets({ version: 'v4', auth: oauth2Client });

    // 1. Create a NEW Google Sheet inside the parent folder
    console.log("Creating new Google Sheet: 'Travel & Visa Leads Mirpur' inside folder...");
    const fileMetadata = {
      name: 'Travel & Visa Leads Mirpur',
      mimeType: 'application/vnd.google-apps.spreadsheet',
      parents: [targetFolderId]
    };

    const file = await drive.files.create({
      resource: fileMetadata,
      fields: 'id, name, webViewLink'
    });

    const newSpreadsheetId = file.data.id;
    console.log(`New Spreadsheet Created! ID: ${newSpreadsheetId}`);

    // 2. Set headers on Sheet1
    console.log("Setting headers on Sheet1...");
    const headers = [
      ["Business Name", "Address", "Phone Number", "Website URL", "Rating", "Business Category"]
    ];

    await sheets.spreadsheets.values.update({
      spreadsheetId: newSpreadsheetId,
      range: 'Sheet1!A1:F1',
      valueInputOption: 'USER_ENTERED',
      resource: {
        values: headers
      }
    });

    // 3. Format leads rows and append them
    const rows = leads.map(l => [
      l.name,
      l.address,
      l.phone,
      l.website,
      l.rating,
      l.category
    ]);

    console.log(`Appending ${rows.length} sorted leads to Sheet1...`);
    await sheets.spreadsheets.values.append({
      spreadsheetId: newSpreadsheetId,
      range: 'Sheet1!A2',
      valueInputOption: 'USER_ENTERED',
      resource: {
        values: rows
      }
    });

    console.log("\nSuccess! Travel & Visa leads imported successfully to the new sheet.");
    console.log(`SPREADSHEET_URL=${file.data.webViewLink}`);
  } catch (err) {
    console.error("Import failed:", err.message);
  }
}

runImport();
