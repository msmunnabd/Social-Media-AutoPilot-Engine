const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { google } = require('googleapis');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const spreadsheetId = '1Tz8jdAQeBbNuB5IThPxls7Of4fu1zTzHc5sfWbGGQcg';

async function importLeads() {
  console.log("================ Advanced Google Sheets Lead Importer ================");
  const jsonPath = path.resolve(__dirname, 'scraped_leads.json');
  if (!fs.existsSync(jsonPath)) {
    console.error("Error: scraped_leads.json was not found. Please run scrapeLeads.py first.");
    return;
  }

  const leads = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  console.log(`Loaded ${leads.length} leads from JSON file.`);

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
    const sheets = google.sheets({ version: 'v4', auth: oauth2Client });

    // 1. Fetch existing spreadsheet rows to prevent duplicate records
    console.log("Reading existing records from the Google Sheet for deduplication...");
    const sheetData = await sheets.spreadsheets.values.get({
      spreadsheetId: spreadsheetId,
      range: 'Sheet1!A:B' // Fetch columns A (Name) and B (Address)
    });

    const existingNames = new Set();
    const existingRows = sheetData.data.values || [];
    existingRows.forEach(row => {
      if (row[0]) {
        existingNames.add(row[0].trim().toLowerCase());
      }
    });

    // 2. Filter out leads that already exist in the sheet
    const uniqueLeadsToAppend = leads.filter(l => {
      const isDuplicate = existingNames.has(l.name.trim().toLowerCase());
      if (isDuplicate) {
        console.log(`   [Deduplicated] '${l.name}' already exists in the Google Sheet. Skipping.`);
      }
      return !isDuplicate;
    });

    if (uniqueLeadsToAppend.length === 0) {
      console.log("\nAll scraped leads are already present in the Google Sheet. No new entries added.");
      return;
    }

    // Format new leads into rows
    const rows = uniqueLeadsToAppend.map(l => [
      l.name,
      l.address,
      l.phone,
      l.website,
      l.rating,
      l.category
    ]);

    console.log(`\nAppending ${rows.length} new unique rows to the Google Sheet...`);
    await sheets.spreadsheets.values.append({
      spreadsheetId: spreadsheetId,
      range: 'Sheet1!A2',
      valueInputOption: 'USER_ENTERED',
      resource: {
        values: rows
      }
    });

    console.log("Success! New unique leads imported to Google Sheet successfully.");
    console.log(`Sheet Link: https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit`);
  } catch (err) {
    console.error("Import failed:", err.message);
  }
}

importLeads();
