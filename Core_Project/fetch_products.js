const WooCommerceRestApi = require("@woocommerce/woocommerce-rest-api").default;
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '.env') });

const consumerKey = process.env.WOO_CONSUMER_KEY || process.env.WP_CLIENT_ID;
const consumerSecret = process.env.WOO_CONSUMER_SECRET || process.env.WP_CLIENT_SECRET;

const api = new WooCommerceRestApi({
  url: process.env.WP_SITE_URL || 'https://msdigitalstore.com',
  consumerKey: consumerKey,
  consumerSecret: consumerSecret,
  version: 'wc/v3'
});

async function fetchProducts() {
  try {
    const varPath = path.join(__dirname, '02_Social_Media/43 WordPress/Product_Template/variable_product.json');
    const simPath = path.join(__dirname, '02_Social_Media/43 WordPress/Product_Template/simple_product.json');

    const aiPro = await api.get('products/4208');
    fs.writeFileSync(varPath, JSON.stringify(aiPro.data, null, 4));
    console.log('Saved variable_product.json');

    const capcut = await api.get('products/3808');
    fs.writeFileSync(simPath, JSON.stringify(capcut.data, null, 4));
    console.log('Saved simple_product.json');
  } catch (err) {
    console.error(err.response ? err.response.data : err.message);
  }
}

fetchProducts();
