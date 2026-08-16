const axios = require('axios');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const API_TOKEN = process.env.CLICKUP_API_TOKEN;
const listId = '901816415590'; // List: Product under Ms Digital Store (Page)

const headers = {
  'Authorization': API_TOKEN,
  'Content-Type': 'application/json'
};

const title = "IDM আর Trial নয়! | Original Lifetime Register | আমরা Register করে দিবো";
const description = `IDM-এর Trial Version ব্যবহার করতে করতে বিরক্ত?

এখনই নিন Original Internet Download Manager (IDM) Lifetime License এবং নিশ্চিন্তে ব্যবহার করুন।

✨ আপনি যা পাবেন:
✅ Original IDM Lifetime License
✅ আমরা আপনার জন্য সম্পূর্ণ Register করে দিবো
✅ One-Time Payment, Lifetime Use
✅ Official Software
✅ Lifetime Official Updates
✅ Safe & Secure Activation
✅ No Crack
✅ No Pirated Software

আপনার PC-তে Original IDM License দ্রুত ও নিরাপদভাবে Register করে দেওয়া হবে, যাতে আপনি Lifetime ঝামেলামুক্তভাবে ব্যবহার করতে পারেন।

📩 অর্ডার করতে বা বিস্তারিত জানতে নিচের Chat Link থেকে আমাদের সাথে যোগাযোগ করুন।

👍 ভিডিওটি ভালো লাগলে Like, Share & Subscribe করতে ভুলবেন না।

Tags:
#IDM #InternetDownloadManager #OriginalIDM #IDMLifetime #LifetimeLicense #IDMRegister #OfficialSoftware #OriginalSoftware #SoftwareLicense #WindowsSoftware #DownloadManager #LifetimeActivation #TechBD #DigitalProducts #PCSoftware`;

const payload = {
  name: title,
  description: description,
  status: "digital product list",
  tags: [
    "IDM", "InternetDownloadManager", "OriginalIDM", "IDMLifetime", 
    "LifetimeLicense", "IDMRegister", "OfficialSoftware", "OriginalSoftware", 
    "SoftwareLicense", "WindowsSoftware", "DownloadManager", "LifetimeActivation", 
    "TechBD", "DigitalProducts", "PCSoftware"
  ]
};

async function createTask() {
  try {
    console.log(`Creating task in List ID: ${listId}...`);
    const response = await axios.post(`https://api.clickup.com/api/v2/list/${listId}/task`, payload, { headers });
    console.log("Task created successfully!");
    console.log(`Task ID: ${response.data.id}`);
    console.log(`Task URL: ${response.data.url}`);
  } catch (error) {
    if (error.response) {
      console.error("API Error Response:", JSON.stringify(error.response.data, null, 2));
    } else {
      console.error("Error:", error.message);
    }
  }
}

createTask();
