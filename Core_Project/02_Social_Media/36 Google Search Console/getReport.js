const { google } = require('googleapis');
const path = require('path');
const keyPath = path.resolve(__dirname, '../../google-service-account.json');
async function runReport() {
  console.log("Calling Google Search Console API...");
  try {
    const auth = new google.auth.GoogleAuth({ keyFile: keyPath, scopes: ['https://www.googleapis.com/auth/webmasters.readonly'] });
    const authClient = await auth.getClient();
    const searchconsole = google.searchconsole({ version: 'v1', auth: authClient });
    const response = await searchconsole.sites.list();
    const sites = response.data.siteEntry || [];
    console.log("Search Console verified sites:", sites);
  } catch (error) { console.error(error.message); }
}
runReport();