const axios = require('axios');
const fs = require('fs');
const qs = require('qs');

const clientKey = 'sbaw5r50nr8wg4esf2';
const clientSecret = 'B004uLLZj5g1d761W0KujyyoeICtMqWJ';
const redirectUri = 'https://agent.msdigitalstore.com/';
// Replace encoded chars if needed
const code = 'igbsfFLavEMMpRyWiA77DRyq4blZPlmF7lavfM5y_b4nJv1WOnV8lasdb7PuiszRpJRApzH1GFzC4lmRcT_zT8G65Kh3p0ZYd9uwFVIbIatj1zox_M04CIGLKKjaIAv5odjgcCpIqF7h7R_KK_vXelbJQ1-hTJT7iX_Xwe889fMgNvihprKkvgxpcJrhJA0eJtczB8SDVXnYr6nn8nf8Iy8OW-Hu9UtP_Jld8g*v!4503.s1';

async function fetchToken() {
  try {
    console.log("Fetching new TikTok Access Token...");
    const tokenUrl = 'https://open.tiktokapis.com/v2/oauth/token/';
    
    const data = qs.stringify({
      client_key: clientKey,
      client_secret: clientSecret,
      code: code,
      grant_type: 'authorization_code',
      redirect_uri: redirectUri
    });

    const response = await axios.post(tokenUrl, data, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Cache-Control': 'no-cache'
      }
    });

    console.log("Token response success!");
    const tokenData = response.data;
    
    // Fetch user profile to see which account this is
    const profileRes = await axios.get('https://open.tiktokapis.com/v2/user/info/?fields=open_id,display_name', {
      headers: { 'Authorization': `Bearer ${tokenData.access_token}` }
    });
    
    const displayName = profileRes.data.data.user.display_name;
    console.log(`Account Name: ${displayName}`);
    
    // Save token locally
    fs.writeFileSync(`token_${displayName}.json`, JSON.stringify(tokenData, null, 2));
    console.log(`Token saved to token_${displayName}.json`);

  } catch (error) {
    if (error.response) {
      console.error("API Error Response:", JSON.stringify(error.response.data, null, 2));
    } else {
      console.error("Error:", error.message);
    }
  }
}

fetchToken();
