import os
import sys
import time
import json
import csv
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

def scrape_leads():
    print("================ Advanced Google Maps Web Scraper ================")
    
    # 1. Interactive Inputs for custom queries & filters
    print("Please configure your search filters (press Enter to use defaults):")
    search_query = input("Search query (default: 'Photo Studio Dhaka'): ").strip()
    if not search_query:
        search_query = "Photo Studio Dhaka"
        
    min_rating_input = input("Minimum Rating threshold (default: 4.0): ").strip()
    min_rating = float(min_rating_input) if min_rating_input else 4.0
    
    require_phone_input = input("Require Phone Number? (y/n, default: n): ").strip().lower()
    require_phone = require_phone_input == 'y'
    
    target_leads_input = input("Target number of leads to scrape (default: 10): ").strip()
    target_leads = int(target_leads_input) if target_leads_input else 10

    options = Options()
    options.add_argument("--headless")
    options.add_argument("--disable-gpu")
    options.add_argument("--window-size=1280,1000")
    options.add_argument("--lang=en")
    
    driver = webdriver.Edge(options=options)
    
    search_url = f"https://www.google.com/maps/search/{search_query.replace(' ', '+')}/"
    print(f"\nNavigating to: {search_url}")
    
    places = []
    
    try:
        driver.get(search_url)
        wait = WebDriverWait(driver, 15)
        wait.until(EC.presence_of_element_located((By.XPATH, "//a[contains(@href, '/maps/place/')]")))
        
        feed = driver.find_element(By.XPATH, "//div[@role='feed']")
        
        # Scroll dynamically to get enough listings
        print("Scrolling feed to fetch place listings...")
        collected_urls = []
        scroll_attempts = 0
        while len(collected_urls) < target_leads * 2 and scroll_attempts < 8:
            driver.execute_script("arguments[0].scrollBy(0, 1000);", feed)
            time.sleep(2)
            links = driver.find_elements(By.XPATH, "//a[contains(@href, '/maps/place/')]")
            for link in links:
                href = link.get_attribute("href")
                if href and href not in collected_urls:
                    collected_urls.append(href)
            scroll_attempts += 1
            
        print(f"Found {len(collected_urls)} candidate listings. Starting detail extraction...")
        
        success_count = 0
        for url in collected_urls:
            if success_count >= target_leads:
                break
                
            print(f"\n[{success_count + 1}/{target_leads}] Extracting: {url.split('/place/')[1].split('/')[0] if '/place/' in url else 'Place'}")
            driver.get(url)
            time.sleep(3)
            
            try:
                # Name
                name_el = driver.find_element(By.XPATH, "//h1")
                name = name_el.text.strip()
            except Exception:
                continue
                
            # Rating Filter
            try:
                rating_el = driver.find_element(By.XPATH, "//div[contains(@class, 'F7nice')]")
                raw_rating = rating_el.text.split('\n')[0].strip()
                rating = float(convert_bn_numbers(raw_rating))
            except Exception:
                rating = 0.0
                
            if rating < min_rating:
                print(f"   [Filtered Out] Rating {rating} is below minimum {min_rating}")
                continue
                
            # Category
            try:
                category_el = driver.find_element(By.CLASS_NAME, "DkEaL")
                category = category_el.text.strip()
            except Exception:
                category = 'Photo Studio'
                
            # Address
            try:
                address_el = driver.find_element(By.XPATH, "//*[@data-item-id='address']")
                address = clean_text(address_el.text)
            except Exception:
                address = 'N/A'
                
            # Phone
            try:
                phone_el = driver.find_element(By.XPATH, "//*[contains(@data-item-id, 'phone:tel:')]")
                phone = clean_text(phone_el.text)
            except Exception:
                phone = 'N/A'
                
            if require_phone and phone == 'N/A':
                print("   [Filtered Out] Missing phone number.")
                continue
                
            # Website
            try:
                website_el = driver.find_element(By.XPATH, "//*[@data-item-id='authority']")
                website = website_el.get_attribute("href") or 'N/A'
            except Exception:
                website = 'N/A'
                
            # Place ID (extracted from URL)
            place_id = 'N/A'
            if '!1s' in url:
                try:
                    place_id = url.split('!1s')[1].split('!')[0]
                except Exception:
                    pass

            print(f"   Category: {category} | Rating: {rating}")
            print(f"   Phone:    {phone} | Website: {website}")
            
            places.append({
                "name": name,
                "address": address,
                "phone": phone,
                "website": website,
                "rating": rating,
                "category": category,
                "place_id": place_id
            })
            success_count += 1
            time.sleep(0.5)

        # Save to JSON
        with open("scraped_leads.json", "w", encoding="utf-8") as f:
            json.dump(places, f, ensure_ascii=False, indent=2)
            
        # Save to local CSV (Excel-ready)
        with open("scraped_leads.csv", "w", newline="", encoding="utf-8-sig") as f:
            writer = csv.writer(f)
            writer.writerow(["Business Name", "Address", "Phone Number", "Website URL", "Rating", "Business Category", "Place ID"])
            for p in places:
                writer.writerow([p["name"], p["address"], p["phone"], p["website"], p["rating"], p["category"], p["place_id"]])
                
        print(f"\nSuccessfully saved {len(places)} leads to 'scraped_leads.json' & 'scraped_leads.csv'!")
        
    except Exception as e:
        print("Error during scraping:", str(e))
    finally:
        driver.quit()

if __name__ == "__main__":
    scrape_leads()
