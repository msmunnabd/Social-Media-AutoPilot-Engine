# 📌 WordPress Website Management Rules — Ms Digital Store

## 1. General Principles
- All website automation scripts and API updates for `msdigitalstore.com` must reside inside `02_Social_Media/43 WordPress/`.
- Never delete live products, pages, or active plugins without explicit user authorization.
- Always perform a health check (`royal_mcp_connection_health` or `wp_get_site_status`) before running bulk operations.

---

## 2. Image & Media Handling
- All processed images, logos, banners, or temporary thumbnails must be saved ONLY in `temp/` or `temp/thumbnails/`.
- Delete temporary image files immediately after successful upload (`wp_upload_media_from_url`).

---

## 3. SEO & Content Standards
- Every published post or WooCommerce product must include:
  1. Unique H1 Title with primary keywords.
  2. Compelling Meta Description (150-160 characters).
  3. High-resolution featured image.
  4. Proper category and tag taxonomy assignment.

---

## 4. Product Catalog Rules
- Regular prices and sale prices must be formatted in BDT (`৳`).
- Digital products must have `stock_status: instock` and proper SKU identifier format (`PRODUCT-YEAR`).
