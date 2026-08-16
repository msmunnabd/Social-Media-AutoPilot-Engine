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

def scrape_travel_leads():
    print("================ Travel/Visa/Education Leads Scraper (Mirpur) ================")
    
    # Expanded queries to ensure we hit the 100+ unique listings target
    queries = [
        "Travel Agency in Mirpur Dhaka",
        "Visa Processing in Mirpur Dhaka",
        "Education Consultancy in Mirpur Dhaka",
        "Study Abroad Consultant in Mirpur Dhaka",
        "Hajj and Umrah Agency in Mirpur Dhaka",
        "Student Visa Agency in Mirpur Dhaka",
        "Air Ticket Agency in Mirpur Dhaka"
    ]
    
    target_leads = 100
    unique_urls = set()
    places = []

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
        # 1. Gather URLs
        for query in queries:
            if len(unique_urls) >= target_leads * 1.5:
                break
            
            search_url = f"https://www.google.com/maps/search/{query.replace(' ', '+')}/"
            print(f"Searching: '{query}'...")
            driver.get(search_url)
            time.sleep(3)
            
            try:
                WebDriverWait(driver, 10).until(
                    EC.presence_of_element_located((By.XPATH, "//a[contains(@href, '/maps/place/')]"))
                )
                
                feed = driver.find_element(By.XPATH, "//div[@role='feed']")
                # Scroll more times to load more listings per search
                for _ in range(12):
                    driver.execute_script("arguments[0].scrollBy(0, 1000);", feed)
                    time.sleep(0.8)
                    
                links = driver.find_elements(By.XPATH, "//a[contains(@href, '/maps/place/')]")
                for link in links:
                    href = link.get_attribute("href")
                    if href and href not in unique_urls:
                        unique_urls.add(href)
                print(f"Total unique URLs collected: {len(unique_urls)}")
            except Exception:
                print(f"No listings found or timed out for query: {query}")
                
        place_urls = list(unique_urls)[:130] # Limit to 130 candidate listings
        print(f"\nFinal count of listings to process: {len(place_urls)}")
        
        # 2. Extract Details
        success_count = 0
        for idx, url in enumerate(place_urls):
            if success_count >= target_leads:
                break
                
            print(f"[{idx + 1}/{len(place_urls)}] Extracting: {url.split('/place/')[1].split('/')[0] if '/place/' in url else 'Place'}")
            
            try:
                driver.get(url)
                time.sleep(1.2)
                
                try:
                    name = driver.find_element(By.XPATH, "//h1").text.strip()
                except Exception:
                    continue
                    
                try:
                    category = driver.find_element(By.CLASS_NAME, "DkEaL").text.strip()
                except Exception:
                    category = 'Agency'
                    
                try:
                    address = clean_text(driver.find_element(By.XPATH, "//*[@data-item-id='address']").text)
                except Exception:
                    address = 'N/A'
                    
                try:
                    phone = clean_text(driver.find_element(By.XPATH, "//*[contains(@data-item-id, 'phone:tel:')]").text)
                except Exception:
                    phone = 'N/A'
                    
                try:
                    website = driver.find_element(By.XPATH, "//*[@data-item-id='authority']").get_attribute("href") or 'N/A'
                except Exception:
                    website = 'N/A'
                    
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
                success_count += 1
            except Exception as e:
                print(f"Error: {str(e)}")
                continue

        # 3. Sort by Rating (Descending) to get Top Rated!
        places.sort(key=lambda x: x['rating'], reverse=True)
        top_places = places[:target_leads]
        
        # 4. Save to files
        with open("travel_leads.json", "w", encoding="utf-8") as f:
            json.dump(top_places, f, ensure_ascii=False, indent=2)
            
        with open("travel_leads.csv", "w", newline="", encoding="utf-8-sig") as f:
            writer = csv.writer(f)
            writer.writerow(["Business Name", "Address", "Phone Number", "Website URL", "Rating", "Business Category"])
            for p in top_places:
                writer.writerow([p["name"], p["address"], p["phone"], p["website"], p["rating"], p["category"]])
                
        print(f"\nSuccessfully scraped and sorted {len(top_places)} top-rated travel/visa leads!")
        
    except Exception as e:
        print("Scraping failed:", str(e))
    finally:
        driver.quit()

if __name__ == "__main__":
    scrape_travel_leads()
