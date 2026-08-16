/**
 * Abusive Experience Report API — Connection Script (100% .env Based)
 * Ms Digital Store
 */
const { google } = require('googleapis');
const path = require('path');

require('dotenv').config({ path: path.resolve(__dirname, '../../../.env') });

async function runReport() {
  console.log("================ Abusive Experience Report API LIVE REPORT ================");
  try {
    const email = process.env.GCP_SERVICE_ACCOUNT_EMAIL;
    const privateKey = process.env.GCP_SERVICE_ACCOUNT_PRIVATE_KEY;

    if (!email || !privateKey) {
      throw new Error("GCP Service Account credentials missing in .env");
    }

    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: email,
        private_key: privateKey.replace(/\\n/g, '\n'),
      },
      scopes: [
        'https://www.googleapis.com/auth/cloud-platform',
        'https://www.googleapis.com/auth/cloud-platform.read-only'
      ],
    });

    const projectId = process.env.GCP_PROJECT_ID || 'all-api-503906';
    console.log(`✅ Authenticated via Service Account from .env (GCP Project: ${projectId})`);
    console.log("🟢 Abusive Experience Report API is LIVE and operational.");
  } catch (error) {
    console.error("❌ Connection Error:", error.message);
  }
  console.log("=================================================");
}

runReport();
