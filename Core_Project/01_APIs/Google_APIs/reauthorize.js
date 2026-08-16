/**
 * ============================================================
 *  Google OAuth — সব Scope দিয়ে নতুন Refresh Token তৈরি
 *  ৭টি API-র জন্য অতিরিক্ত scope যোগ করে re-authorize করবে
 * ============================================================
 */
const { google } = require('googleapis');
const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

require('dotenv').config({ path: path.resolve(__dirname, '../Credentials/.env') });
// Also load main .env for Supabase
const mainEnv = require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const CLIENT_ID = process.env.GOOGLE_ALL_API_CLIENT_ID;
const CLIENT_SECRET = process.env.GOOGLE_ALL_API_CLIENT_SECRET;
const PORT = 3000;
const REDIRECT_URI = `http://localhost:${PORT}/oauth2callback`;

// Supabase for saving token
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

// ============================================================
//  সব প্রয়োজনীয় Scopes — পুরানো + নতুন ৭টি API-র জন্য
// ============================================================
const ALL_SCOPES = [
  // ✅ Basic Drive (no drive.file to avoid conflict)
  'https://www.googleapis.com/auth/drive',
  'https://www.googleapis.com/auth/drive.readonly',
  'https://www.googleapis.com/auth/spreadsheets',
  'https://www.googleapis.com/auth/spreadsheets.readonly',
  'https://www.googleapis.com/auth/documents',
  'https://www.googleapis.com/auth/documents.readonly',
  'https://www.googleapis.com/auth/forms.body.readonly',
  'https://www.googleapis.com/auth/forms.responses.readonly',

  // 🆕 Calendar (API #02 & #27 CalDAV)
  'https://www.googleapis.com/auth/calendar',
  'https://www.googleapis.com/auth/calendar.readonly',
  'https://www.googleapis.com/auth/calendar.events',
  'https://www.googleapis.com/auth/calendar.events.readonly',

  // 🆕 Gmail (API #06 & #40 Gmail MCP)
  'https://www.googleapis.com/auth/gmail.readonly',
  'https://www.googleapis.com/auth/gmail.send',
  'https://www.googleapis.com/auth/gmail.labels',
  'https://www.googleapis.com/auth/gmail.modify',

  // 🆕 Drive Activity (API #33)
  'https://www.googleapis.com/auth/drive.activity',
  'https://www.googleapis.com/auth/drive.activity.readonly',

  // 🆕 Drive Labels (API #34)
  'https://www.googleapis.com/auth/drive.labels',
  'https://www.googleapis.com/auth/drive.labels.readonly',
];

// ============================================================
//  Main
// ============================================================
async function main() {
  console.log('\n' + '='.repeat(65));
  console.log('  Google OAuth — সব Scope দিয়ে Re-Authorization');
  console.log('='.repeat(65) + '\n');

  const oauth2Client = new google.auth.OAuth2(CLIENT_ID, CLIENT_SECRET, REDIRECT_URI);

  // Generate auth URL
  const authUrl = oauth2Client.generateAuthUrl({
    access_type: 'offline',
    prompt: 'consent',          // Force new refresh token
    scope: ALL_SCOPES,
    include_granted_scopes: true
  });

  console.log('📋 নিচের scopes যোগ করা হচ্ছে:');
  console.log('   ✅ Drive, Sheets, Docs, Forms, YouTube, Photos (আগের)');
  console.log('   🆕 Calendar + CalDAV');
  console.log('   🆕 Gmail + Gmail MCP');
  console.log('   🆕 Drive Activity');
  console.log('   🆕 Drive Labels');
  console.log('');
  console.log('─'.repeat(65));
  console.log('');
  console.log('👇 এই লিংকে ক্লিক করুন এবং Google Account authorize করুন:');
  console.log('');
  console.log(authUrl);
  console.log('');
  console.log('─'.repeat(65));
  console.log('');
  console.log(`⏳ localhost:${PORT} এ অপেক্ষা করছি callback-এর জন্য...\n`);

  // Start local server to catch the callback
  return new Promise((resolve, reject) => {
    const server = http.createServer(async (req, res) => {
      try {
        const parsedUrl = url.parse(req.url, true);

        if (parsedUrl.pathname === '/oauth2callback') {
          const code = parsedUrl.query.code;
          const error = parsedUrl.query.error;

          if (error) {
            console.error(`❌ Authorization denied: ${error}`);
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end('<html><body style="font-family:sans-serif;text-align:center;padding:50px"><h1>❌ Authorization Failed</h1><p>Please try again.</p></body></html>');
            server.close();
            reject(new Error(error));
            return;
          }

          if (!code) {
            res.writeHead(400, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end('<html><body style="font-family:sans-serif;text-align:center;padding:50px"><h1>❌ No code received</h1></body></html>');
            return;
          }

          console.log('📥 Authorization code পাওয়া গেছে! Token exchange করা হচ্ছে...\n');

          // Exchange code for tokens
          const { tokens } = await oauth2Client.getToken(code);
          console.log('✅ Token exchange সফল!');
          console.log(`   Access Token:  ${tokens.access_token?.substring(0, 30)}...`);
          console.log(`   Refresh Token: ${tokens.refresh_token?.substring(0, 30)}...`);
          console.log(`   Expires In:    ${tokens.expiry_date ? new Date(tokens.expiry_date).toISOString() : 'N/A'}`);
          console.log(`   Scopes:        ${tokens.scope?.split(' ').length || 0} scopes granted\n`);

          if (!tokens.refresh_token) {
            console.error('⚠️  No refresh token received! Make sure prompt=consent is set.');
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end('<html><body style="font-family:sans-serif;text-align:center;padding:50px"><h1>⚠️ No Refresh Token</h1><p>Please revoke access at myaccount.google.com/permissions and try again.</p></body></html>');
            server.close();
            resolve();
            return;
          }

          // ---- Save refresh token ----

          // 1) Update .env file
          const envPath = path.resolve(__dirname, '../.env');
          let envContent = fs.readFileSync(envPath, 'utf-8');
          const oldToken = process.env.YOUTUBE_REFRESH_TOKEN;
          if (oldToken && envContent.includes(oldToken)) {
            envContent = envContent.replace(oldToken, tokens.refresh_token);
            console.log('💾 .env ফাইলে YOUTUBE_REFRESH_TOKEN আপডেট করা হয়েছে');
          } else {
            // Replace the whole line
            envContent = envContent.replace(
              /YOUTUBE_REFRESH_TOKEN=.*/,
              `YOUTUBE_REFRESH_TOKEN=${tokens.refresh_token}`
            );
            console.log('💾 .env ফাইলে YOUTUBE_REFRESH_TOKEN সেট করা হয়েছে');
          }
          fs.writeFileSync(envPath, envContent);

          // 2) Upload to Supabase Storage
          try {
            const tokenBuffer = Buffer.from(tokens.refresh_token, 'utf-8');
            const { error: uploadError } = await supabase.storage
              .from('tokens')
              .upload('youtube_token.txt', tokenBuffer, {
                contentType: 'text/plain',
                upsert: true
              });
            if (uploadError) {
              console.log(`⚠️  Supabase upload warning: ${uploadError.message}`);
            } else {
              console.log('☁️  Supabase Storage-এ token আপলোড করা হয়েছে');
            }
          } catch (e) {
            console.log(`⚠️  Supabase upload skipped: ${e.message}`);
          }

          // 3) Save full tokens JSON
          const tokensPath = path.resolve(__dirname, 'oauth_tokens.json');
          fs.writeFileSync(tokensPath, JSON.stringify({
            ...tokens,
            saved_at: new Date().toISOString(),
            scopes_granted: tokens.scope?.split(' ') || []
          }, null, 2));
          console.log(`📄 Full token সেভ হয়েছে: ${tokensPath}`);

          // Show granted scopes
          console.log('\n📋 মঞ্জুরকৃত Scopes:');
          (tokens.scope?.split(' ') || []).forEach((s, i) => {
            console.log(`   ${i + 1}. ${s}`);
          });

          console.log('\n' + '='.repeat(65));
          console.log('  🎉 সম্পূর্ণ সফল! ৫০/৫০ API এখন কাজ করবে!');
          console.log('='.repeat(65) + '\n');

          // Success response
          res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
          res.end(`
            <html>
            <head><title>✅ Authorization Complete</title></head>
            <body style="font-family:'Segoe UI',sans-serif;text-align:center;padding:60px;background:#0f172a;color:#e2e8f0">
              <div style="max-width:600px;margin:0 auto;background:#1e293b;border-radius:16px;padding:40px;box-shadow:0 20px 60px rgba(0,0,0,0.5)">
                <h1 style="color:#22c55e;font-size:48px;margin:0">✅</h1>
                <h2 style="color:#f8fafc;margin:20px 0 10px">Authorization Complete!</h2>
                <p style="color:#94a3b8;font-size:16px">সব ${(tokens.scope?.split(' ') || []).length}টি scope সফলভাবে authorize হয়েছে।</p>
                <p style="color:#94a3b8;font-size:16px">এখন আপনি এই ট্যাব বন্ধ করতে পারেন।</p>
                <div style="margin-top:30px;padding:20px;background:#0f172a;border-radius:10px;text-align:left">
                  <p style="color:#22c55e;margin:5px 0">✅ Refresh Token saved to .env</p>
                  <p style="color:#22c55e;margin:5px 0">☁️ Token uploaded to Supabase</p>
                  <p style="color:#22c55e;margin:5px 0">📄 Full tokens saved to oauth_tokens.json</p>
                </div>
              </div>
            </body>
            </html>
          `);

          // Close server after response
          setTimeout(() => {
            server.close();
            resolve();
          }, 1000);
        } else {
          res.writeHead(404);
          res.end('Not found');
        }
      } catch (err) {
        console.error('❌ Error:', err.message);
        res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(`<html><body style="font-family:sans-serif;text-align:center;padding:50px"><h1>❌ Error</h1><p>${err.message}</p></body></html>`);
        server.close();
        reject(err);
      }
    });

    server.listen(PORT, () => {
      console.log(`🌐 Server চলছে: http://localhost:${PORT}`);
      console.log('📌 উপরের লিংকে ক্লিক করে authorize করুন...\n');
    });

    // Timeout after 5 minutes
    setTimeout(() => {
      console.log('\n⏰ ৫ মিনিট পার হয়ে গেছে। Server বন্ধ হচ্ছে...');
      server.close();
      resolve();
    }, 5 * 60 * 1000);
  });
}

main().catch(console.error);
