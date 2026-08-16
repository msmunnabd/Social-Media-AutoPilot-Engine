import os
import sys
import time
import json
import csv
import subprocess
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.edge.options import Options
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

def convert_bn_numbers(text):
    bn_to_en = {'০':'0','১':'1','২':'2','৩':'3','৪':'4','৫':'5','৬':'6','৭':'7','৮':'8','৯':'9','.':'.'}
    return ''.join(bn_to_en.get(c, c) for c in text)

def clean_text(text):
    if not text:
        return 'N/A'
    cleaned = text.replace('', '').replace('', '').replace('', '').replace('', '').replace('', '').strip()
    lines = [line.strip() for line in cleaned.split('\n') if line.strip()]
    return ' '.join(lines) if lines else 'N/A'

def run_bulk_scrape():
    print("================ Bulk Google Maps Web Scraper (Target: 500 Leads) ================")
    
    sub_areas = [
        "Mirpur", "Uttara", "Gulshan", "Banani", "Dhanmondi", "Mohammadpur", 
        "Badda", "Motijheel", "Khilgaon", "Old Dhaka", "Jatrabari", "Malibagh", 
        "Bashundhara", "Savar", "Tongi", "Tejgaon", "Rampura", "Lalbagh"
    ]
    
    target_leads = 500
    places = []
    unique_urls = set()

    # Configure headless Edge with images/extensions disabled for maximum speed
    options = Options()
    options.add_argument("--headless")
    options.add_argument("--disable-gpu")
    options.add_argument("--window-size=1280,1000")
    options.add_argument("--lang=en")
    options.add_argument("--blink-settings=imagesEnabled=false")
    options.add_argument("--disable-extensions")
    
    prefs = {
        "profile.managed_default_content_settings.images": 2,
        "profile.default_content_setting_values.notifications": 2
    }
    options.add_experimental_option("prefs", prefs)
    
    driver = webdriver.Edge(options=options)
    
    try:
        # 1. Gather Unique Place URLs across sub-areas
        print("Gathering unique place URLs across Dhaka sub-areas...")
        for area in sub_areas:
            if len(unique_urls) >= target_leads * 1.5:
                break
                
            query = f"Photo Studio in {area}, Dhaka"
            search_url = f"https://www.google.com/maps/search/{query.replace(' ', '+')}/"
            print(f"Searching for: '{query}'...")
            
            driver.get(search_url)
            time.sleep(3)
            
            try:
                # Wait for listings
                WebDriverWait(driver, 8).until(
                    EC.presence_of_element_located((By.XPATH, "//a[contains(@href, '/maps/place/')]"))
                )
                
                feed = driver.find_element(By.XPATH, "//div[@role='feed']")
                # Scroll a few times per area to get ~30-40 listings
                for _ in range(5):
                    driver.execute_script("arguments[0].scrollBy(0, 1000);", feed)
                    time.sleep(1)
                    
                links = driver.find_elements(By.XPATH, "//a[contains(@href, '/maps/place/')]")
                for link in links:
                    href = link.get_attribute("href")
                    if href and href not in unique_urls:
                        unique_urls.add(href)
                        
                print(f"Total unique URLs collected: {len(unique_urls)}")
            except Exception:
                print(f"No listings found or timed out in {area}.")
                continue
        
        place_urls = list(unique_urls)[:target_leads]
        print(f"\nFinal count of listings to scrape: {len(place_urls)}")
        
        # 2. Extract details from place URLs
        for idx, url in enumerate(place_urls):
            print(f"[{idx + 1}/{len(place_urls)}] Extracting: {url.split('/place/')[1].split('/')[0] if '/place/' in url else 'Place'}")
            
            try:
                driver.get(url)
                time.sleep(1.5) # Fast render with images disabled
                
                # Name
                try:
                    name = driver.find_element(By.XPATH, "//h1").text.strip()
                except Exception:
                    continue
                    
                # Category
                try:
                    category = driver.find_element(By.CLASS_NAME, "DkEaL").text.strip()
                except Exception:
                    category = 'Photo Studio'
                    
                # Address
                try:
                    address = clean_text(driver.find_element(By.XPATH, "//*[@data-item-id='address']").text)
                except Exception:
                    address = 'N/A'
                    
                # Phone
                try:
                    phone = clean_text(driver.find_element(By.XPATH, "//*[contains(@data-item-id, 'phone:tel:')]").text)
                except Exception:
                    phone = 'N/A'
                    
                # Website
                try:
                    website = driver.find_element(By.XPATH, "//*[@data-item-id='authority']").get_attribute("href") or 'N/A'
                except Exception:
                    website = 'N/A'
                    
                # Rating
                try:
                    rating_el = driver.find_element(By.XPATH, "//div[contains(@class, 'F7nice')]")
                    raw_rating = rating_el.text.split('\n')[0].strip()
                    rating = float(convert_bn_numbers(raw_rating))
                except Exception:
                    rating = 0.0
                    
                places.append({
                    "name": name,
                    "address": address,
                    "phone": phone,
                    "website": website,
                    "rating": rating,
                    "category": category
                })
            except Exception as e:
                print(f"Error scraping details: {str(e)}")
                continue

        # Save to JSON
        with open("scraped_leads.json", "w", encoding="utf-8") as f:
            json.dump(places, f, ensure_ascii=False, indent=2)
            
        # Save to local CSV
        with open("scraped_leads.csv", "w", newline="", encoding="utf-8-sig") as f:
            writer = csv.writer(f)
            writer.writerow(["Business Name", "Address", "Phone Number", "Website URL", "Rating", "Business Category"])
            for p in places:
                writer.writerow([p["name"], p["address"], p["phone"], p["website"], p["rating"], p["category"]])
                
        print(f"\nSuccessfully scraped {len(places)} leads.")
        
        # 3. Trigger Node.js Sheets uploader
        print("Uploading scraped leads to Google Sheets...")
        result = subprocess.run(["node", "importLeads.js"], capture_output=True, text=True)
        print(result.stdout)
        if result.stderr:
            print("Upload Error details:", result.stderr)
            
    except Exception as e:
        print("Bulk scraping failed:", str(e))
    finally:
        driver.quit()

if __name__ == "__main__":
    run_bulk_scrape()
