const { google } = require('googleapis');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../../.env') });

async function updateProductSheet() {
  console.log("================ Updating Google Sheet ================");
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
    const spreadsheetId = '1JSfJUKsfvSMOEqNLQy6-QWBdN_XIH9TJdaH-pkfltk4'; // ID from previous step

    const products = [
      [5, 'AI Tools', 'AI Chatbot', 'ai, chatgpt, openai, plus', 'ChatGPT Plus Subscription'],
      [6, 'Educational Tools', 'Bundles', 'education, combo, bundle, premium', 'Educational Combo'],
      [7, 'Writing Tools', 'Writing Assistant', 'quillbot, premium, writing, grammar', 'Quillbot Premium'],
      [8, 'Writing Tools', 'Writing Assistant', 'grammarly, premium, writing, account', 'Grammarly Premium Account'],
      [9, 'AI Tools', 'AI Writing', 'hix ai, writing, ai', 'Hix AI Premium'],
      [10, 'AI Tools', 'AI Search', 'perplexity, ai, pro, search', 'Perplexity AI Pro Subscription'],
      [11, 'Video & Animation', 'Video Editor', 'invideo, premium, video, editing', 'Invideo Premium'],
      [12, 'Educational Tools', 'Online Courses', 'udemy, subscription, course, learning', 'Udemy Subscription'],
      [13, 'Software & Apps', 'Productivity', 'office 365, pro plus, microsoft, word', 'Office 365 Pro Plus'],
      [14, 'Graphics Resources', 'Design Assets', 'envato, elements, graphics, template', 'Envato Elements'],
      [15, 'Graphics Resources', 'Design Assets', 'freepik, premium, graphics, vector', 'Freepik Premium'],
      [16, 'AI Tools', 'AI Chatbot', 'grok, ai, twitter, x', 'Grok AI'],
      [17, 'Graphics Tools', 'Design Tool', 'canva, premium, edu, design', 'Canva Premium (EDU)'],
      [18, 'Web Elements', 'WordPress Plugins', 'elementor, pro, wordpress, page builder', 'Elementor Pro'],
      [19, 'Graphics Resources', 'Design Assets', 'envato, elements, graphics, assets', 'Envato Elements'],
      [20, 'Video & Animation', 'Video Editor', 'capcut, pro, video, editor', 'Capcut Pro'],
      [21, 'AI Tools', 'AI Video/Chat', 'google, ai, pro, ultra, veo 3', 'Google AI Pro & Ultra with Veo 3'],
      [22, 'Gift Cards', 'Apple', 'apple, gift card, ios, app store', 'Apple Gift Card'],
      [23, 'Educational Tools', 'Document Reading', 'scribd, premium, books, reading', 'Scribd Premium Account'],
      [24, 'AI Tools', 'AI Chatbot', 'claude, ai, anthropic, chat', 'Claude AI'],
      [25, 'Software & Apps', 'Operating System', 'windows 11, license, os, key', 'Windows 11 License'],
      [26, 'Web Elements', 'WordPress Plugins', 'cartflows, premium, funnel, woocommerce', 'CartFlows Premium'],
      [27, 'Marketing Tools', 'Social Media', 'facebook, bin, ads, marketing', 'Facebook BIN'],
      [28, 'Educational Tools', 'Online Courses', 'skillshare, premium, learning, course', 'Skillshare Premium Account'],
      [29, 'Writing Tools', 'Academic Writing', 'paperpal, writing, academic, ai', 'Paperpal'],
      [30, 'Educational Tools', 'Study Tool', 'quizlet, plus, study, flashcards', 'Quizlet Plus Account'],
      [31, 'Educational Tools', 'Presentations', 'slideshare, premium, slides, presentation', 'SlideShare Premium'],
      [32, 'Streaming Platform', 'Music', 'spotify, premium, music, streaming', 'Spotify Premium Account'],
      [33, 'Graphics Resources', 'Templates', 'infographics, canva, powerpoint, templates', '3600+ Infographics Templates'],
      [34, 'Premium VPN', 'VPN Service', 'nordvpn, vpn, security, premium', 'NordVPN'],
      [35, 'Writing Tools', 'AI Detector', 'originality, ai, detector, writing', 'Originality.ai'],
      [36, 'Marketing Tools', 'WhatsApp Marketing', 'whatsapp, marketing, software, bulk', 'WhatsApp Marketing Software'],
      [37, 'Professional Networking', 'Career', 'linkedin, premium, career, network', 'LinkedIn Premium'],
      [38, 'Video & Animation', 'Video Editor', 'filmora, premium, video, editing', 'Filmora Premium Account'],
      [39, 'Gaming', 'In-Game Items', 'free fire, level up, pass, topup', 'Free Fire Level Up Pass'],
      [40, 'Graphics Tools', 'Design Tool', 'adobe, master collection, creative, design', 'Adobe Master Collection'],
      [41, 'Software & Apps', 'Caller ID', 'truecaller, premium, caller id, app', 'Truecaller Premium'],
      [42, 'Gaming', 'In-Game Items', 'free fire, uid, topup, diamond', 'Free Fire UID Topup'],
      [43, 'Software & Apps', 'Operating System', 'windows 10, license, key, os', 'Windows 10 License'],
      [44, 'Software & Apps', 'Download Manager', 'idm, internet download manager, lifetime', 'Internet Download Manager (IDM) Lifetime'],
      [45, 'Marketing Tools', 'SEO', 'seo, checklist, optimization, technical', 'Technical SEO Checklist 2026'],
      [46, 'Streaming Platform', 'Video', 'youtube, premium, subscription, video', 'YouTube Premium Subscription'],
      [47, 'Educational Tools', 'Book Summaries', 'blinkist, premium, book, summary', 'Blinkist Premium'],
      [48, 'Graphics Resources', 'Presets', 'presets, bundle, lightroom, photo', 'The Ultimate Presets Bundle'],
      [49, 'AI Tools', 'AI Team', 'chatgpt, team, openai, plan', 'ChatGPT Team Plan'],
      [50, 'Web Elements', 'WordPress Plugins', 'pixelyoursite, pro, pixel, tracking', 'PixelYourSite Pro'],
      [51, 'Software & Apps', 'Productivity', 'microsoft, combo, office, windows', 'Microsoft Combo'],
      [52, 'Educational Tools', 'Online Courses', 'linkedin, learning, lifetime, course', 'LinkedIn Learning Lifetime'],
      [53, 'Software & Apps', 'Cloud Storage', 'google, one, storage, cloud', 'Google One'],
      [54, 'Premium VPN', 'VPN Service', 'ipvanish, vpn, security, proxy', 'IPVanish VPN'],
      [55, 'Educational Tools', 'Data Science', 'datacamp, personal, subscription, code', 'DataCamp Personal Subscription'],
      [56, 'Writing Tools', 'Writing Assistant', 'wordtune, premium, account, writing', 'Wordtune Premium Account'],
      [57, 'Gaming', 'In-Game Items', 'free fire, weekly, monthly, membership', 'Free Fire Weekly/Monthly Membership'],
      [58, 'Premium VPN', 'VPN Service', 'surfshark, vpn, security, proxy', 'Surfshark VPN'],
      [59, 'Educational Tools', 'Bundles', 'mega, edu, combo, learning', 'Mega Edu Combo'],
      [60, 'Graphics Tools', 'Design Tool', 'adobe, creative cloud, design, cc', 'Adobe Creative Cloud'],
      [61, 'Graphics Resources', 'Templates', 'cv, resume, professional, templates', '100+ Professional CV/Resume'],
      [62, 'AI Tools', 'AI Writing', 'stealth, writer, ai, bypass', 'Stealth Writer'],
      [63, 'Software & Apps', 'Productivity', 'microsoft, office, 2021, word', 'Microsoft Office 2021'],
      [64, 'Web Elements', 'WordPress Plugins', 'wp rocket, wordpress, cache, speed', 'WP Rocket'],
      [65, 'Graphics Resources', 'Design Assets', 'creative fabrica, account, graphics, fonts', 'Creative Fabrica Account'],
      [66, 'AI Tools', 'Voice Generation', 'elevenlabs, ai, voice, tts', 'Elevenlabs'],
      [67, 'Gaming', 'In-Game Items', 'free fire, weekly, lite, diamond', 'Free Fire Weekly Lite'],
      [68, 'Software & Apps', 'Productivity', 'microsoft, office 365, subscription', 'Microsoft Office 365 Official Subscription'],
      [69, 'Educational Tools', 'Online Courses', 'coursera, plus, learning, certificate', 'Coursera Plus'],
      [70, 'Graphics Tools', 'Design Tool', 'figma, pro, ui, ux', 'Figma Pro'],
      [71, 'Web Elements', 'WordPress Themes', 'astra, premium, theme, wordpress', 'Astra Premium'],
      [72, 'Educational Tools', 'Math Solver', 'symbolab, premium, math, solver', 'Symbolab Premium'],
      [73, 'Graphics Resources', 'Presets', 'lightroom, presets, mobile, photo', '750+ Lightroom Mobile Presets Pack'],
      [74, 'Misc', 'Test', 'test', 'Test Product'],
      [75, 'Software & Apps', 'Productivity', 'microsoft, office, 2019, key', 'Microsoft Office 2019'],
      [76, 'Premium VPN', 'VPN Service', 'pia, private internet access, vpn', 'Private Internet Access (PIA) VPN'],
      [77, 'Graphics Resources', 'Design Assets', 'freepik, premium, account, vectors', 'Freepik Premium Account'],
      [78, 'AI Tools', 'AI Assistant', 'copilot, pro, microsoft 365, ai', 'Copilot Pro Microsoft 365'],
      [79, 'Gaming', 'In-Game Items', 'free fire, badge, evo, access', 'Free Fire E Badge Evo Access'],
      [80, 'AI Tools', 'AI Writing', 'copy ai, account, writing, generator', 'Copy.ai Account'],
      [81, 'Video & Animation', 'Video Editor', 'video, creator, editor, software', 'Video Creator'],
      [82, 'Graphics Tools', 'Design Tool', 'design, beast, graphics, software', 'Design Beast'],
      [83, 'Video & Animation', 'Animation', 'doodly, whiteboard, animation, video', 'Doodly'],
      [84, 'Premium VPN', 'VPN Service', 'proton, vpn, secure, privacy', 'Proton VPN'],
      [85, 'Marketing Tools', 'WhatsApp Marketing', 'whatsapp, marketing, combo, bulk', 'WhatsApp Marketing Combo'],
      [86, 'Gaming', 'In-Game Items', 'free fire, less is more, topup, event', 'Free Fire Less is More Event Top UP'],
      [87, 'Web Elements', 'WordPress Plugins', 'element pack, pro, elementor, addons', 'Element Pack Pro'],
      [88, 'Video & Animation', 'Animation', 'toonly, animation, video, creator', 'Toonly'],
      [89, 'Premium VPN', 'VPN Service', 'hma, hide my ass, vpn, proxy', 'Hide My Ass (HMA) VPN'],
      [90, 'Premium VPN', 'VPN Service', 'turbo, vpn, proxy, secure', 'Turbo VPN'],
      [91, 'Premium VPN', 'VPN Service', 'express, vpn, premium, proxy', 'ExpressVPN'],
      [92, 'Web Elements', 'WordPress Plugins', 'ultimate store kit, pro, woocommerce', 'Ultimate Store Kit Pro'],
      [93, 'Web Elements', 'WordPress Plugins', 'sigma forms, pro, form, wordpress', 'Sigma Forms Pro'],
      [94, 'Web Elements', 'WordPress Plugins', 'launch guard, pro, maintenance, coming soon', 'Launch Guard Pro'],
      [95, 'Web Elements', 'WordPress Plugins', 'smart admin assistant, pro, admin, ui', 'Smart Admin Assistant Pro'],
      [96, 'Web Elements', 'WordPress Plugins', 'dark reader, pro, dark mode, ui', 'Dark Reader Pro'],
      [97, 'Web Elements', 'WordPress Plugins', 'spin wheel, pro, discount, gamification', 'Spin Wheel Pro'],
      [98, 'Web Elements', 'WordPress Plugins', 'pixel gallery, pro, gallery, elementor', 'Pixel Gallery Pro'],
      [99, 'Web Elements', 'WordPress Plugins', 'ultimate post kit, pro, blog, elementor', 'Ultimate Post Kit Pro'],
      [100, 'Web Elements', 'WordPress Plugins', 'prime slider, pro, slider, elementor', 'Prime Slider Pro'],
      [101, 'Services', 'Writing', 'assignment, writing, service, academic', 'Assignment Writing Service'],
      [102, 'Software & Apps', 'Productivity', 'office, home, business, 2021', 'Office Home and Business 2021'],
      [103, 'Services', 'Payment', 'international, payment, service, gateway', 'International Payment Service']
    ];

    console.log(`Appending ${products.length} products to the sheet...`);
    
    await sheets.spreadsheets.values.append({
      spreadsheetId: spreadsheetId,
      range: 'Sheet1!A6:E104',
      valueInputOption: 'USER_ENTERED',
      resource: {
        values: products
      }
    });

    console.log("✅ Sheet updated successfully with all products!");
    console.log("=====================================================");

  } catch (error) {
    console.error("❌ API Request Failed:", error.message);
  }
}

updateProductSheet();
