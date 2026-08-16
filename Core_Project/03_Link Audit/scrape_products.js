const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs');

async function scrapeProducts() {
  console.log('Fetching URL...');
  try {
    const { data } = await axios.get('https://www.digitalproductsbd.com/products/');
    const $ = cheerio.load(data);
    
    const products = [];
    
    // WooCommerce default class
    $('.woocommerce-loop-product__title, .product-title, .astra-shop-summary-wrap .woocommerce-loop-product__title').each((i, el) => {
      const name = $(el).text().trim();
      if (name && !products.includes(name)) {
        products.push(name);
      }
    });

    console.log(`Found ${products.length} products.`);
    
    // Output products line by line
    products.forEach((p, i) => {
      console.log(`${i + 1}. ${p}`);
    });
    
    // Save to a local json file for audit logs
    fs.writeFileSync('scraped_products.json', JSON.stringify(products, null, 2));
    
  } catch (error) {
    console.error('Error scraping:', error.message);
  }
}

scrapeProducts();
