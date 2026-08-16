const { google } = require('googleapis');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../../.env') });

async function createProductSheet() {
  console.log("================ Creating Google Sheet ================");
  try {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
    const refreshToken = process.env.GOOGLE_OAUTH_REFRESH_TOKEN || process.env.YOUTUBE_PRIMARY_REFRESH_TOKEN;

    if (!clientId || !clientSecret || !refreshToken) {
      throw new Error("Google OAuth credentials missing in .env");
    }

    const oauth2Client = new google.auth.OAuth2(clientId, clientSecret);
    oauth2Client.setCredentials({ refresh_token: refreshToken });

    const sheets = google.sheets({ version: 'v4', auth: oauth2Client });

    // 1. Create a new spreadsheet
    console.log("Creating new spreadsheet...");
    const createRes = await sheets.spreadsheets.create({
      resource: {
        properties: {
          title: 'Digital Product List & Categories',
        },
      },
      fields: 'spreadsheetId,spreadsheetUrl',
    });

    const spreadsheetId = createRes.data.spreadsheetId;
    const spreadsheetUrl = createRes.data.spreadsheetUrl;
    
    console.log(`✅ Spreadsheet created successfully!`);
    console.log(`🔗 URL: ${spreadsheetUrl}`);

    // 2. Add initial data (Headers + 4 products)
    console.log("Adding initial data...");
    const values = [
      ['সিরিয়াল', 'ক্যাটাগরি', 'সাব ক্যাটাগরি', 'ট্যাগ', 'প্রডাক্ট এর নাম'],
      [1, 'Graphics Tools', 'Online Design Editor', 'design, graphics, canva, premium', 'Canva Pro'],
      [2, 'AI Tools', 'AI Chatbot / Assistant', 'ai, google, gemini, chat', 'Google AI Pro'],
      [3, 'AI Tools', 'AI Chatbot / Assistant', 'ai, openai, chatgpt, plus', 'Chat GPT'],
      [4, 'AI Tools', 'AI Chatbot / Assistant', 'ai, grok, twitter, x', 'Grok']
    ];

    await sheets.spreadsheets.values.update({
      spreadsheetId: spreadsheetId,
      range: 'Sheet1!A1:E5',
      valueInputOption: 'USER_ENTERED',
      resource: {
        values: values
      }
    });

    console.log("✅ Data added successfully!");
    
    // Optional: Format the header row (bold)
    await sheets.spreadsheets.batchUpdate({
        spreadsheetId,
        resource: {
            requests: [
                {
                    repeatCell: {
                        range: {
                            sheetId: 0,
                            startRowIndex: 0,
                            endRowIndex: 1,
                            startColumnIndex: 0,
                            endColumnIndex: 5
                        },
                        cell: {
                            userEnteredFormat: {
                                textFormat: { bold: true },
                                backgroundColor: { red: 0.8, green: 0.9, blue: 0.9 }
                            }
                        },
                        fields: 'userEnteredFormat(textFormat,backgroundColor)'
                    }
                }
            ]
        }
    });

    console.log("✅ Header formatted successfully!");
    console.log("=====================================================");

  } catch (error) {
    console.error("❌ API Request Failed:", error.message);
  }
}

createProductSheet();
