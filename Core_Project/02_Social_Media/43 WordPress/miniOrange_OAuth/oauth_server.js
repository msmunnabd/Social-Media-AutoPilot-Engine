const http = require('http');
const https = require('https');
const url = require('url');
const fs = require('fs');
const path = require('path');

// ===== CREDENTIALS =====
const CLIENT_ID     = 'your_miniorange_client_id_here';
const CLIENT_SECRET = 'your_miniorange_client_secret_here';
const REDIRECT_URI  = 'http://localhost:3000/oauth2callback';
const SCOPE         = 'openid profile email';

const AUTH_ENDPOINT  = 'https://msdigitalstore.com/wp-json/moserver/authorize';
const TOKEN_ENDPOINT = 'https://msdigitalstore.com/wp-json/moserver/token';
const USER_ENDPOINT  = 'https://msdigitalstore.com/wp-json/moserver/resource';

const PORT = 3000;

// ===== HELPER: POST request =====
function postRequest(urlStr, data) {
    return new Promise((resolve, reject) => {
        const parsed = new URL(urlStr);
        const body = new URLSearchParams(data).toString();
        const options = {
            hostname: parsed.hostname,
            path: parsed.pathname,
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Content-Length': Buffer.byteLength(body),
            }
        };
        const req = https.request(options, (res) => {
            let responseData = '';
            res.on('data', (chunk) => responseData += chunk);
            res.on('end', () => {
                try { resolve(JSON.parse(responseData)); }
                catch { resolve({ raw: responseData }); }
            });
        });
        req.on('error', reject);
        req.write(body);
        req.end();
    });
}

// ===== HELPER: GET request with Bearer token =====
function getRequest(urlStr, token) {
    return new Promise((resolve, reject) => {
        const parsed = new URL(urlStr);
        const options = {
            hostname: parsed.hostname,
            path: parsed.pathname,
            method: 'GET',
            headers: { 'Authorization': `Bearer ${token}` }
        };
        const req = https.request(options, (res) => {
            let responseData = '';
            res.on('data', (chunk) => responseData += chunk);
            res.on('end', () => {
                try { resolve(JSON.parse(responseData)); }
                catch { resolve({ raw: responseData }); }
            });
        });
        req.on('error', reject);
        req.end();
    });
}

// ===== LOCAL SERVER =====
const server = http.createServer(async (req, res) => {
    const parsedUrl = url.parse(req.url, true);

    // Root: Redirect to OAuth authorization
    if (parsedUrl.pathname === '/') {
        const authUrl = `${AUTH_ENDPOINT}?response_type=code&client_id=${CLIENT_ID}&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&scope=${encodeURIComponent(SCOPE)}&state=msdigitalstore`;
        console.log('\n[→] Redirecting to:', authUrl);
        res.writeHead(302, { Location: authUrl });
        res.end();
        return;
    }

    // OAuth Callback
    if (parsedUrl.pathname === '/oauth2callback') {
        const code  = parsedUrl.query.code;
        const error = parsedUrl.query.error;

        if (error) {
            console.error('[✗] OAuth Error:', error, parsedUrl.query.error_description);
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(`<h2>❌ OAuth Error</h2><p>${error}: ${parsedUrl.query.error_description}</p>`);
            return;
        }

        if (!code) {
            res.writeHead(400, { 'Content-Type': 'text/plain' });
            res.end('No code received');
            return;
        }

        console.log('\n[✓] Authorization Code received:', code);

        // Exchange code for token
        console.log('[→] Exchanging code for token...');
        const tokenData = await postRequest(TOKEN_ENDPOINT, {
            grant_type:    'authorization_code',
            code:          code,
            redirect_uri:  REDIRECT_URI,
            client_id:     CLIENT_ID,
            client_secret: CLIENT_SECRET,
        });

        console.log('\n[✓] Token Response:');
        console.log(JSON.stringify(tokenData, null, 2));

        if (tokenData.access_token) {
            // Get user info
            console.log('\n[→] Fetching user info...');
            const userInfo = await getRequest(USER_ENDPOINT, tokenData.access_token);
            console.log('\n[✓] User Info:');
            console.log(JSON.stringify(userInfo, null, 2));

            // Save tokens to file
            const saveData = {
                timestamp: new Date().toISOString(),
                access_token:  tokenData.access_token,
                token_type:    tokenData.token_type,
                expires_in:    tokenData.expires_in,
                refresh_token: tokenData.refresh_token || null,
                id_token:      tokenData.id_token || null,
                scope:         tokenData.scope,
                user_info:     userInfo
            };

            fs.writeFileSync(
                path.join(__dirname, 'tokens.json'),
                JSON.stringify(saveData, null, 2)
            );
            console.log('\n[✓] Tokens saved to tokens.json');

            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(`
                <html><head><meta charset="utf-8"></head><body style="font-family:sans-serif;padding:30px">
                <h2>✅ সফলভাবে Connected!</h2>
                <p><b>Access Token:</b> <code>${tokenData.access_token.substring(0, 30)}...</code></p>
                <p><b>Token Type:</b> ${tokenData.token_type}</p>
                <p><b>Expires In:</b> ${tokenData.expires_in} seconds</p>
                <hr>
                <h3>User Info:</h3>
                <pre>${JSON.stringify(userInfo, null, 2)}</pre>
                <p style="color:green">✅ Token <b>tokens.json</b> ফাইলে সেভ করা হয়েছে!</p>
                <p>Terminal বন্ধ করতে পারেন।</p>
                </body></html>
            `);
        } else {
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(`<h2>❌ Token Error</h2><pre>${JSON.stringify(tokenData, null, 2)}</pre>`);
        }

        // Stop server after 5s
        setTimeout(() => {
            console.log('\n[✓] Server stopping...');
            server.close();
        }, 5000);
        return;
    }

    res.writeHead(404);
    res.end('Not found');
});

server.listen(PORT, () => {
    const authUrl = `http://localhost:${PORT}/`;
    console.log('╔══════════════════════════════════════════════════╗');
    console.log('║   miniOrange OAuth Connection Server             ║');
    console.log('║   Site: msdigitalstore.com                       ║');
    console.log('╚══════════════════════════════════════════════════╝');
    console.log(`\n[✓] Server running at http://localhost:${PORT}`);
    console.log(`[→] Browser-এ এই URL খুলুন: ${authUrl}`);
    console.log('\n[অপেক্ষা করছি OAuth callback-এর জন্য...]\n');
});
