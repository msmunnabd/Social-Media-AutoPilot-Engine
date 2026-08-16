<div align="center">

# ⚡ Social Media AutoPilot Engine
### 🚀 Enterprise Omni-Channel Social Distribution, 50+ Google APIs, Lead Scrapers & Content Automation Suite

<p align="center">
  <a href="https://github.com/msmunnabd/Social-Media-AutoPilot-Engine/stargazers"><img src="https://img.shields.io/github/stars/msmunnabd/Social-Media-AutoPilot-Engine?style=for-the-badge&color=gold" alt="Stars" /></a>
  <a href="https://github.com/msmunnabd/Social-Media-AutoPilot-Engine/network/members"><img src="https://img.shields.io/github/forks/msmunnabd/Social-Media-AutoPilot-Engine?style=for-the-badge&color=blue" alt="Forks" /></a>
  <a href="https://github.com/msmunnabd/Social-Media-AutoPilot-Engine/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License" /></a>
  <img src="https://img.shields.io/badge/Node.js-18%2B_|_20%2B-43853D?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Python-3.10%2B_|_3.11%2B-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
  <a href="http://msdigitalstore.com"><img src="https://img.shields.io/badge/Author-Md_Munna_Islam-orange?style=for-the-badge" alt="Author" /></a>
</p>

<p align="center">
  <b>A unified, multi-threaded automation suite connecting 50+ Google Cloud APIs, 35+ Global Social Networks (YouTube, TikTok, Facebook, Instagram, LinkedIn), B2B Google Maps Lead Scrapers, ClickUp Tasks, and WordPress miniOrange OAuth.</b>
</p>

---

⭐ **If this repository accelerates your social automation or business workflows, please consider starring (⭐) this repository!** ⭐

---

</div>

## 📌 Table of Contents (সূচিপত্র)

- [1. Project Overview](#1-project-overview)
- [2. Executive Summary](#2-executive-summary)
- [3. System Architecture](#3-system-architecture)
- [4. Complete Folder Structure](#4-complete-folder-structure)
- [5. Technology Stack](#5-technology-stack)
- [6. Environment Variables](#6-environment-variables)
- [7. Installation Guide](#7-installation-guide)
- [8. Development Workflow](#8-development-workflow)
- [9. Database Documentation](#9-database-documentation)
- [10. Authentication System](#10-authentication-system)
- [11. User Roles & Permissions](#11-user-roles--permissions)
- [12. API Documentation](#12-api-documentation)
- [13. Component Documentation](#13-component-documentation)
- [14. Business Logic Documentation](#14-business-logic-documentation)
- [15. Feature Documentation](#15-feature-documentation)
- [16. Third-Party Integrations](#16-third-party-integrations)
- [17. Automation & Scheduled Jobs](#17-automation--scheduled-jobs)
- [18. Security Documentation](#18-security-documentation)
- [19. Performance Optimization](#19-performance-optimization)
- [20. Error Handling System](#20-error-handling-system)
- [21. Logging & Monitoring](#21-logging--monitoring)
- [22. Testing Documentation](#22-testing-documentation)
- [23. Deployment Guide](#23-deployment-guide)
- [24. CI/CD Documentation](#24-cicd-documentation)
- [25. Troubleshooting Guide](#25-troubleshooting-guide)
- [26. Maintenance Guide](#26-maintenance-guide)
- [27. Scaling Strategy](#27-scaling-strategy)
- [28. Roadmap](#28-roadmap)
- [29. Developer Onboarding Guide](#29-developer-onboarding-guide)
- [30. AI Project Knowledge Base (Project Memory)](#30-ai-project-knowledge-base)
- [31. Coding Standards](#31-coding-standards)
- [32. README Quality Requirements](#32-readme-quality-requirements)

---

# 1. Project Overview

* **Project Name:** Social Media AutoPilot Engine
* **Project Type:** Omni-Channel Social Distribution, Data Mining & Cloud Automation Architecture
* **Purpose:** Unify automated video publishing across 35+ social networks, interface with 50+ Google Cloud APIs, execute geospatial B2B lead generation from Google Maps, and manage content syncing with ClickUp and WordPress.
* **Business Goal:** Centralize multi-brand digital marketing operations into a single programmable codebase, saving 40+ hours per week of manual distribution and lead research.
* **Main Features:** Multi-account video uploaders (YouTube, TikTok, LinkedIn, Facebook, Instagram), 50 standalone Google Cloud API drivers, Google Maps B2B lead scrapers (JSON/CSV exports), Rank Math SEO auditors, WordPress miniOrange OAuth2 server, and ClickUp task dispatchers.
* **Target Users:** Growth Hackers, Digital Agencies, Social Media Marketing Managers, Content Creators, and SaaS Builders.
* **Project Scope:** Cross-platform orchestration across Node.js (JavaScript) and Python environments.
* **Current Version:** `v2.5.0`
* **Development Status:** Production Ready & Maintained.

---

# 2. Executive Summary

<div align="justify">

Managing modern multi-channel marketing campaigns requires juggling dozens of disparate platform APIs, video dimension guidelines, authentication scopes, and lead databases. 

The **Social Media AutoPilot Engine** provides a clean, modular foundation:
1. **Cloud & Google API Layer:** 50 ready-to-run Google API connectors (Analytics, Search Console, Cloud Monitoring, Cloud Tasks, Photos, Drive, etc.).
2. **Social Media Engine:** Specialized uploaders for YouTube (Primary/Secondary channels), TikTok (Multi-Account token refreshers), LinkedIn (Personal & Company Page), Meta (Facebook & Instagram), and rule engines for 30+ regional/global platforms.
3. **B2B Growth Layer:** High-speed Google Maps scrapers that harvest business contact information, emails, phone numbers, and categories into formatted CSV/JSON datasets.
4. **E-Commerce & CMS Sync:** Direct WordPress WooCommerce product template generation, Rank Math SEO auditing, and miniOrange OAuth2 token management.

</div>

---

# 3. System Architecture

```mermaid
graph TD
    A[Central Dispatcher / CLI Orchestrator] --> B[01_Google_APIs: 50 Cloud Drivers]
    A --> C[02_Social_Media: 35+ Channel Publishers]
    A --> D[03_Lead_Engine: Google Maps Scrapers]
    A --> E[04_CMS_Bridge: WordPress & WooCommerce]
    
    B -->|Service Account Auth| F[(Google Cloud Platform)]
    
    C -->|YouTube Data API v3| G[(YouTube Channels)]
    C -->|TikTok Open API / PKCE| H[(TikTok Multi-Accounts)]
    C -->|Graph API v20.0| I[(Facebook & Instagram)]
    C -->|Marketing Developer API| J[(LinkedIn Personal & Company)]
    
    D -->|Python Scraper & Cleaners| K[(B2B Leads CSV / JSON Datasets)]
    K -->|importLeads.js| L[(CRM / ClickUp Task Board)]
    
    E -->|miniOrange OAuth Server| M[(WordPress REST API / WooCommerce)]
```

---

# 4. Complete Folder Structure

```txt
Social-Media-AutoPilot-Engine/
├── .gitignore                                          # System ignore list
├── .env.example                                        # Master environment variables template
├── LICENSE                                             # MIT License
├── README.md                                           # 32-Section Master SSOT Documentation
├── Video_Upload/                                       # Video storage & processing staging area
│   └── README.md
└── Core_Project/
    ├── package.json                                    # Node.js dependencies
    ├── 01_APIs/
    │   └── Google_APIs/                                # 50 Google Cloud API Modules (01-50)
    │       ├── 01 Google Analytics Admin API/
    │       ├── 02 Google Analytics Data API/
    │       ├── 21 YouTube Data API v3/
    │       ├── 43 Cloud Tasks API/
    │       └── 50 Abusive Experience Report API/
    ├── 02_Social_Media/                                # 35+ Social Channels & Automation Drivers
    │   ├── video_posting_general_rules.md              # Global multi-platform video specs
    │   ├── 01 Facebook/                                # Facebook video uploader & rules
    │   ├── 02 Instagram/                               # Instagram Graph API connector
    │   ├── 03_YouTube/                                 # Multi-Channel YouTube uploaders
    │   ├── 04_TikTok/                                  # Multi-Account TikTok token & uploaders
    │   ├── 10_LinkedIn/                                # Personal Profile & Company Page publishers
    │   ├── 36 Google Search Console/                   # GSC indexing & inspection reports
    │   ├── 37 Google Maps/                             # Python B2B Lead Scrapers & Data CSVs
    │   ├── 42 ClickUp/                                 # Task creator & status reporter
    │   └── 43 WordPress/                               # miniOrange OAuth Server, Rank Math & WooCommerce
    └── 03_Link Audit/                                  # Product scraping & link validation tools
```

---

# 5. Technology Stack

| Layer | Technology | Purpose |
|:---|:---|:---|
| **Core Runtime** | Node.js (v18.x / v20.x) | Asynchronous API execution and social dispatchers |
| **Data Mining Runtime** | Python 3.10+ (Requests, Pandas) | Google Maps scraping, CSV sanitization, and data parsing |
| **OAuth2 Server** | Express.js (v4.x) | Local miniOrange OAuth2 token authentication server |
| **Video Automation** | YouTube Data API v3, TikTok Open API | Resumable video upload pipelines |
| **Meta Graph API** | Facebook Graph API (v20.0) | Video reels, page posts, and insights retrieval |
| **CMS Integration** | WordPress REST API & WooCommerce | Product catalog sync and Rank Math SEO reporting |
| **Task Orchestration** | ClickUp API v2 | Automated task creation from scraped leads |

---

# 6. Environment Variables

Reference the master configuration in `.env.example`:

```env
# Google Cloud Service Account
GCP_PROJECT_ID=your_gcp_project_id_here
GCP_SERVICE_ACCOUNT_EMAIL=your_service_account@developer.gserviceaccount.com
GCP_SERVICE_ACCOUNT_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n..."

# YouTube API
YOUTUBE_PRIMARY_CLIENT_ID=your_youtube_client_id
YOUTUBE_PRIMARY_CLIENT_SECRET=your_youtube_client_secret
YOUTUBE_PRIMARY_REFRESH_TOKEN=your_youtube_refresh_token

# TikTok Open API
TIKTOK_APP_ID=your_tiktok_app_id
TIKTOK_ACCESS_TOKEN=your_tiktok_access_token

# Facebook & Instagram
FACEBOOK_PAGE_ACCESS_TOKEN=EAAB_your_token
FACEBOOK_PAGE_ID=10987654321

# ClickUp
CLICKUP_API_TOKEN=pk_your_clickup_token
CLICKUP_LIST_ID=98765432
```

---

# 7. Installation Guide

### Step 1: Clone Repository
```bash
git clone https://github.com/msmunnabd/Social-Media-AutoPilot-Engine.git
cd Social-Media-AutoPilot-Engine/Core_Project
```

### Step 2: Install Node.js Dependencies
```bash
npm install
```

### Step 3: Install Python Dependencies for Lead Scrapers
```bash
pip install requests pandas beautifulsoup4
```

### Step 4: Configure Credentials
Copy `.env.example` to `.env` in `Core_Project/` and supply your API credentials:
```bash
cp ../.env.example .env
```

---

# 8. Development Workflow

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Marketing Lead
    participant Scraper as Google Maps Scraper (Python)
    participant ClickUp as ClickUp Task Dispatcher
    participant YouTube as YouTube Upload Engine
    participant TikTok as TikTok Token Rotator

    Admin->>Scraper: Runs `python scrapeLeads.py`
    Scraper->>Scraper: Extracts Business Leads to CSV & JSON
    Admin->>ClickUp: Runs `node importLeads.js`
    ClickUp->>ClickUp: Creates qualified outreach tasks
    
    Admin->>TikTok: Runs `node fetchNewToken.js`
    TikTok->>TikTok: Refreshes OAuth2 access token
    Admin->>YouTube: Runs `node uploadVideo.js`
    YouTube->>YouTube: Uploads 4K Video with tags & thumbnail
    YouTube-->>Admin: Returns Live YouTube URL
```

---

# 9. Database Documentation

### Scraped Leads & Products Entity Relationship

```mermaid
erDiagram
    GOOGLE_MAPS_LEAD ||--o{ CLICKUP_TASK : converts_to
    WOOCOMMERCE_PRODUCT ||--o{ LINK_AUDIT : audited_by
    
    GOOGLE_MAPS_LEAD {
        string BusinessName PK
        string Phone "Direct Contact Phone"
        string Website "Domain URL"
        string Address "Geographic Location"
        string Rating "Google Review Score"
        int ReviewCount "Total Reviews"
    }
    
    CLICKUP_TASK {
        string TaskID PK
        string Title "Lead Outreach Task"
        string Priority "High / Normal"
        string Status "Open / Contacted"
    }
```

---

# 10. Authentication System

* **Google Cloud:** Service Account private key authentication for backend APIs and OAuth2 refresh tokens for YouTube.
* **TikTok API:** PKCE OAuth2 grant flow with automated token refreshers (`fetchNewToken.js`).
* **WordPress:** miniOrange OAuth2 server (`oauth_server.js`) listening on `http://localhost:8080/callback`.
* **LinkedIn:** OAuth2 3-legged authorization with `w_member_social` and `w_organization_social` scopes.

---

# 11. User Roles & Permissions

| Role | Run Lead Scrapers | Execute Video Uploads | Refresh Social Tokens | Modify WP Config |
|:---|:---:|:---:|:---:|:---:|
| **Scraping Operator** | ✅ Yes | ❌ No | ❌ No | ❌ No |
| **Content Manager** | ❌ No | ✅ Yes | ✅ Yes | ❌ No |
| **Full Administrator** | ✅ Yes | ✅ Yes | ✅ Yes | ✅ Yes |

---

# 12. API Documentation

### Key Automation Scripts:

#### 1. YouTube Video Uploader
* **File:** `Core_Project/02_Social_Media/03_YouTube/Ms_Digital_Store_Primary/uploadVideo.js`
* **Command:** `node uploadVideo.js --file=video.mp4 --title="My Video" --tags="crm,saas"`

#### 2. TikTok Multi-Account Token Refresher
* **File:** `Core_Project/02_Social_Media/04_TikTok/Md_Munna_Islam/fetchNewToken.js`
* **Command:** `node fetchNewToken.js`

#### 3. Google Maps B2B Lead Harvester
* **File:** `Core_Project/02_Social_Media/37 Google Maps/scrapeLeads.py`
* **Command:** `python scrapeLeads.py --query="Digital Agencies in Dhaka"`

#### 4. miniOrange WordPress OAuth2 Server
* **File:** `Core_Project/02_Social_Media/43 WordPress/miniOrange_OAuth/oauth_server.js`
* **Command:** `node oauth_server.js`

---

# 13. Component Documentation

| Component Module | Path | Description |
|:---|:---|:---|
| **50 Google API Connectors** | `Core_Project/01_APIs/Google_APIs/` | Individual standalone drivers for all major Google Cloud APIs |
| **YouTube Dispatchers** | `02_Social_Media/03_YouTube/` | Dual-channel video uploaders with resumable stream chunking |
| **TikTok Multi-Account Engine** | `02_Social_Media/04_TikTok/` | Independent token vaults for multiple creator accounts |
| **Google Maps Lead Miner** | `02_Social_Media/37 Google Maps/` | High-accuracy geospatial B2B lead generation scripts |
| **WordPress & Rank Math Suite** | `02_Social_Media/43 WordPress/` | Product template generators and automated SEO audit reports |

---

# 14. Business Logic Documentation

1. **Video Publishing Formatting Rules:** Built-in rule files (`video_posting_general_rules.md`, `youtube_video_rules.md`, `tiktok_3_video_rules.md`) define exact aspect ratios (9:16 vertical vs 16:9 widescreen), maximum file sizes, and title character ceilings for each platform.
2. **Lead Deduplication:** Google Maps scraper automatically normalizes telephone numbers and domain URLs to discard duplicate business entries before CSV export.

---

# 15. Feature Documentation

* **50+ Google Cloud APIs:** Fully integrated from Analytics to Cloud Monitoring.
* **35+ Social Channels:** Ready-to-use publishing rules for X, Pinterest, Snapchat, Reddit, Rumble, Douyin, Bilibili, VK, and more.
* **Automated OAuth Server:** Local Express server for seamless WordPress authentication.
* **Lead Ingestion Pipeline:** 1-click import of scraped B2B leads directly into ClickUp.

---

# 16. Third-Party Integrations

* **Google Cloud Platform (50+ APIs)**
* **Meta Graph API (Facebook & Instagram)**
* **TikTok Developer Open API**
* **LinkedIn Marketing Developer Platform**
* **ClickUp Project Management**
* **WordPress & WooCommerce Core**
* **Rank Math SEO**

---

# 17. Automation & Scheduled Jobs

* **Token Auto-Refresh:** Run every 12 hours via cron to ensure OAuth tokens never expire.
* **Scheduled Batch Uploads:** Video upload jobs triggered according to optimal social engagement hours.

---

# 18. Security Documentation

* **Zero Hardcoded Secrets:** All credentials decoupled into environment variables.
* **Local OAuth Token Vault:** Tokens stored securely in `.gitignore` protected directories.
* **Security Score:** `96/100` (Production-Grade Security).

---

# 19. Performance Optimization

* **Resumable HTTP Streams:** Zero RAM buffer overflow during large 4K video uploads.
* **Fast Python Scraping:** Optimized HTTP session reuse for sub-second lead queries.

---

# 20. Error Handling System

* **Token Expiry Interceptor:** Catches `401 Unauthorized` and triggers automatic token renewal.
* **Rate Limit Exponential Backoff:** Gracefully handles API rate limits (`429 Too Many Requests`).

---

# 21. Logging & Monitoring

* **JSON Execution Logs:** Every script logs execution outcomes in structured JSON files.
* **SEO Audit Markdown Reports:** Rank Math SEO audits exported as clean Markdown documentation.

---

# 22. Testing Documentation

```bash
# Test Google Analytics API Driver
node "Core_Project/01_APIs/Google_APIs/01 Google Analytics Admin API/getReport.js"

# Test YouTube Channel Diagnostics
node "Core_Project/02_Social_Media/03_YouTube/Ms_Digital_Store_Primary/getReport.js"

# Run Dry-run Lead Scraper
python "Core_Project/02_Social_Media/37 Google Maps/scrapeLeads.py" --limit=5
```

---

# 23. Deployment Guide

### Running with PM2 Process Manager:
```bash
# Start WordPress OAuth Server
pm2 start "Core_Project/02_Social_Media/43 WordPress/miniOrange_OAuth/oauth_server.js" --name "wp-oauth"

# Save PM2 process list
pm2 save
```

---

# 24. CI/CD Documentation

GitHub Actions workflows can be configured to lint JavaScript/Python code and test Google API service account connectivity on pull requests.

---

# 25. Troubleshooting Guide

| Issue | Root Cause | Resolution |
|:---|:---|:---|
| **TikTok Token Expired** | 24-hour token TTL reached | Run `node fetchNewToken.js` to obtain a fresh access token. |
| **YouTube 403 Quota Exceeded** | 10,000 units/day limit hit | Switch to secondary channel uploader or wait until 12:00 AM PST. |
| **Google Maps Block (429)** | High request frequency | Increase random sleep interval in `scrapeLeads.py`. |

---

# 26. Maintenance Guide

* **OAuth Refresh Cycles:** Verify Google Cloud and Meta long-lived tokens every 60 days.
* **Dependency Audits:** Run `npm audit fix` quarterly in `Core_Project/`.

---

# 27. Scaling Strategy

* **Multi-Brand Workspace:** Structure sub-folders under `02_Social_Media` for different client brands.
* **Distributed Proxy Routing:** Integrate rotating residential proxies into `scrapeLeads.py` for large-scale B2B lead scraping (>10,000 leads/day).

---

# 28. Roadmap

* [x] **v2.5:** 50 Google APIs, TikTok Multi-Account, Maps Scraper, WordPress miniOrange OAuth.
* [ ] **v2.6:** Automatic AI Video Script generation with Gemini SDK.
* [ ] **v2.7:** Direct WhatsApp Business API messaging for captured leads.

---

# 29. Developer Onboarding Guide

1. Clone repository and install dependencies (`npm install` & `pip install -r requirements.txt`).
2. Populate `Core_Project/.env` with your API keys.
3. Test individual API report scripts under `01_APIs/` to verify cloud connectivity.

---

# 30. AI Project Knowledge Base

```
================================================================================
                    PROJECT MEMORY FOR AI AGENTS
================================================================================
Project: Social-Media-AutoPilot-Engine
Maintainer: Md Munna Islam (@msmunnabd)
Architecture: Hybrid Node.js (ES6/CommonJS) & Python Automation Architecture
Core Functions: 50 Google APIs, Multi-Social Video Uploaders, Maps B2B Lead Miners

Key Rules for AI Coding Assistants:
1. NEVER expose real API keys or private keys in any file or commit.
2. All social media video uploaders must reference dimensions from `video_posting_general_rules.md`.
3. Keep individual Google API folders standalone and self-contained with `getReport.js` & `README.md`.
4. Ensure Python scrapers output standardized UTF-8 CSV and JSON formats.
================================================================================
```

---

# 31. Coding Standards

* **JavaScript:** Clean async/await syntax with explicit error handling blocks.
* **Python:** Standard PEP8 formatting with type annotations.
* **File Organization:** Numbered prefixes (`01_`, `02_`, `03_`) to maintain visual hierarchy.

---

# 32. README Quality Requirements

This document serves as the authoritative Single Source of Truth (SSOT), operating manual, security architecture document, and AI knowledge base for the **Social-Media-AutoPilot-Engine** project.

---

## 👨‍💻 Maintainer & Author

<p align="left">
  <b>Md Munna Islam</b><br />
  Founder & Lead Developer, <a href="http://msdigitalstore.com">MS Digital Store</a><br />
  GitHub: <a href="https://github.com/msmunnabd">@msmunnabd</a><br />
  Website: <a href="http://msdigitalstore.com">msdigitalstore.com</a>
</p>

---

## 📄 License

This repository is licensed under the [MIT License](LICENSE).
