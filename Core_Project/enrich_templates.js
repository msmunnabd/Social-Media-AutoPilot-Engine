const fs = require('fs');
const path = require('path');

const varPath = path.join(__dirname, '02_Social_Media/43 WordPress/Product_Template/variable_product.json');
const simPath = path.join(__dirname, '02_Social_Media/43 WordPress/Product_Template/simple_product.json');

let varProd = JSON.parse(fs.readFileSync(varPath, 'utf8'));
let simProd = JSON.parse(fs.readFileSync(simPath, 'utf8'));

varProd.attributes = [
    {
        "name": "duration",
        "options": ["1 Month", "3 Month", "6 Month", "12 Month"],
        "position": 0,
        "visible": true,
        "variation": true
    }
];

varProd.variations = [
    {
        "id": 4209,
        "description": "1 Month Subscription Upgrade",
        "price": "100",
        "regular_price": "2500",
        "attributes": [{"name": "duration", "option": "1 Month"}]
    },
    {
        "id": 4210,
        "description": "3 Month Subscription Upgrade",
        "price": "280",
        "regular_price": "7500",
        "attributes": [{"name": "duration", "option": "3 Month"}]
    },
    {
        "id": 4211,
        "description": "6 Month Subscription Upgrade",
        "price": "550",
        "regular_price": "15000",
        "attributes": [{"name": "duration", "option": "6 Month"}]
    },
    {
        "id": 4212,
        "description": "12 Month Subscription Upgrade",
        "price": "1000",
        "regular_price": "30000",
        "attributes": [{"name": "duration", "option": "12 Month"}]
    }
];

varProd.meta_data = [
    { "key": "rank_math_title", "value": "Google AI Pro – Official Premium Subscription | 5TB Cloud Storage | Gemini Advanced | Instant Delivery" },
    { "key": "rank_math_description", "value": "Buy Google AI Pro Premium Subscription with Gemini Advanced, 5TB Cloud Storage, NotebookLM Premium, Veo Video Generation, AI Workspace Tools and Instant Activation." },
    { "key": "rank_math_focus_keyword", "value": "Google AI Pro, Gemini Advanced, Google AI Subscription, Google AI Premium" },
    { "key": "_product_image_gallery", "value": "4200,4201,4202,4206,4207" }
];

simProd.meta_data = [
    { "key": "rank_math_title", "value": "CapCut Pro Lifetime for Android & PC" },
    { "key": "rank_math_description", "value": "No Watermark, 4K Ultra HD, Export 4K, Premium Effects & Filters, Premium Transitions, Premium Music & Sound, Copyright, No Ads" },
    { "key": "rank_math_focus_keyword", "value": "CapCut Pro,CapCut Pro Pre-Activated" },
    { "key": "_downloadable_files", "value": "https://drive.google.com/uc?export=download&id=1WtUDG5YaCltiiu8lznPVwdhCGDRcjPN_" }
];

simProd.faqs = [
    { "title": "QQQQQQQQQQQ111", "content": "AAAAAAAAAAAA111" },
    { "title": "QQQQQQQQQQQ2222", "content": "AAAAAAAAA222" }
];

// Formatting HTML to make it more readable in IDE by breaking it into array of lines for template purpose
varProd.description_lines = varProd.description.split('\r\n');
simProd.description_lines = simProd.description.split('\r\n');

fs.writeFileSync(varPath, JSON.stringify(varProd, null, 4));
fs.writeFileSync(simPath, JSON.stringify(simProd, null, 4));

console.log('Templates enriched!');
