const WooCommerceRestApi = require("@woocommerce/woocommerce-rest-api").default;
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.join(__dirname, ".env") });

const api = new WooCommerceRestApi({
  url: process.env.WP_SITE_URL || "https://msdigitalstore.com",
  consumerKey: process.env.WOO_CONSUMER_KEY || process.env.WP_CLIENT_ID,
  consumerSecret: process.env.WOO_CONSUMER_SECRET || process.env.WP_CLIENT_SECRET,
  version: "wc/v3"
});

async function fixCapCut() {
  try {
    // 1. Fetch current CapCut product
    console.log("Fetching CapCut Pro (ID: 3808)...");
    const { data: product } = await api.get("products/3808");
    
    // 2. Fix description
    let newDesc = product.description;
    newDesc = newDesc.replace(/<!-- ===== FAQ SECTION[\s\S]*?<\/div>\r?\n<\/div>/, '');

    // 3. Define new short description
    const newShortDesc = `✅ <strong>Lifetime Pre-Activated CapCut Pro</strong>
✅ No Watermark & 4K Export
✅ Premium Effects, Transitions & Filters
✅ Instant Delivery with Installation Guide
✅ 100% Safe and Lifetime Support`;

    // 4. Update product
    console.log("Updating product...");
    const updateData = {
      description: newDesc,
      short_description: newShortDesc,
      categories: [{ id: 270 }], // Software
      tags: [
        { name: "capcut pro" },
        { name: "video editor" },
        { name: "lifetime" }
      ]
    };

    const { data: updated } = await api.put("products/3808", updateData);
    console.log("Success! Product updated.");
    console.log("Categories:", updated.categories.map(c => c.name).join(', '));
    console.log("Tags:", updated.tags.map(t => t.name).join(', '));
    
  } catch (error) {
    console.error("Error:", error.response ? error.response.data : error.message);
  }
}

fixCapCut();
