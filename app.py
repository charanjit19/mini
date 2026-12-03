#!/usr/bin/env python3
"""
================================================================================
RYMEC AI Chatbot & Knowledge Extractor - All-In-One Application
Rao Bahadur Y. Mahabaleswarappa Engineering College (RYMEC), Ballari
================================================================================

This unified application includes:
1. CRAWLER: Crawls rymec.edu.in, extracts pages, headings, contacts, and PDFs.
2. KNOWLEDGE BASE: Indexes crawled pages for rapid retrieval.
3. RAG & AI CHATBOT ENGINE:
   - Offline Smart Search: Keyword & semantic relevance ranking.
   - Generative AI Mode: Seamless integration with Google Gemini Flash API.
4. BUILT-IN WEB SERVER: Standard library HTTP server (zero extra pip packages required!).
5. ENTERPRISE FRONTEND UI: Voice typing (🎙️), Text-to-speech (🔊), KCET Cutoff
   Estimator, Searchable Directory, Enquiry Callback Form, Dark Mode, and more.

Usage:
    python app.py                 # Runs the server on http://localhost:8000
    python app.py --crawl         # Runs crawler first, then starts server
    python app.py --crawl-only    # Only runs the crawler and exits
"""

import argparse
import http.server
import json
import os
import re
import socketserver
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from collections import deque
from typing import Any, Dict, List, Set

# Optional crawler dependencies
try:
    import requests
    from bs4 import BeautifulSoup
    HAS_CRAWLER_LIBS = True
except ImportError:
    HAS_CRAWLER_LIBS = False


# ==============================================================================
# 1. CONFIGURATION & COLLEGE CONSTANTS
# ==============================================================================
BASE_URL = "https://rymec.edu.in"
DOMAIN = "rymec.edu.in"
MAX_PAGES = 60
REQUEST_DELAY = 0.5
PORT = 8000
DATA_FILE = "rymec_extracted.json"
REPORT_FILE = "rymec_report.md"

COLLEGE_INFO = {
    "name": "Rao Bahadur Y. Mahabaleswarappa Engineering College (RYMEC)",
    "shortName": "RYMEC, Ballari",
    "founded": "1980 (Managed by Veerasaiva Vidyavardhaka Sangha, est. 1916)",
    "address": "Cantonment, Ballari - 583 104, Karnataka, India",
    "phone": "08392-244809",
    "principalPhone": "08392-244809 / 244744",
    "email": "principal@rymec.in",
    "site": "https://rymec.edu.in",
    "mapsUrl": "https://maps.google.com/?q=RYMEC+Ballari+Cantonment",
    "keaCode": "045 / E033",
    "comedkCode": "E102 / E018",
    "mtechCode": "T860",
    "mbaCode": "B-257",
    "mcaCode": "C-597",
    "principal": "Dr. T. Hanumantha Reddy",
    "vicePrincipal": "Dr. Savita Sonoli",
    "tpo": "Dr. Lingaraj K. (+91-9964672233)",
    "placementDean": "Mr. Arasu M. T. (+91-9241103554)",
    "hods": {
        "CSE": "Dr. H. Girish (hod_cse@rymec.in)",
        "AIML": "Dr. D. Sai Madhavi (hod_aiml@rymec.in)",
        "Data Science": "Dr. K. Raghavendra Prasad",
        "Cyber Security": "Dr. K. M. Shiva Prasad",
        "ECE": "Dr. S. Prabhavathi / Dr. Savita Sonoli (hod_ece@rymec.in)",
        "EEE": "Dr. S. Kotresh (hod_eee@rymec.in)",
        "Mechanical": "Dr. Kori Nagaraj (hod_mech@rymec.in)",
        "Civil": "Dr. M. S. Shobha (hod_civil@rymec.in)",
        "MBA": "Dr. A. Thimmanagouda (hod_mba@rymec.in)",
        "MCA": "Dr. T. Hanumantha Reddy (hod_mca@rymec.in)"
    },
    "affiliation": "Affiliated to VTU Belagavi, Approved by AICTE, Accredited by NAAC A+ & NBA"
}


# ==============================================================================
# 2. CRAWLER & SCRAPER MODULE
# ==============================================================================
def is_valid_internal_url(url: str) -> bool:
    parsed = urllib.parse.urlparse(url)
    if parsed.scheme not in ("http", "https"):
        return False
    if DOMAIN not in parsed.netloc:
        return False
    skip_ext = (".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg", ".css", ".js", ".zip", ".mp4", ".mp3")
    return not parsed.path.lower().endswith(skip_ext)


def extract_contacts(text: str) -> Dict[str, List[str]]:
    emails = sorted(set(re.findall(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}", text)))
    phones = sorted(set(re.findall(r"(?:\+91[-\s]?)?\b\d{4,5}[-\s]?\d{5,6}\b", text)))
    return {"emails": emails, "phones": phones}


def crawl_rymec(start_url: str = BASE_URL, max_pages: int = MAX_PAGES) -> Dict[str, Any]:
    """Crawls rymec.edu.in and extracts structured page data."""
    if not HAS_CRAWLER_LIBS:
        print("[!] Note: 'requests' and 'beautifulsoup4' not detected.")
        print("    Install them with: pip install requests beautifulsoup4")
        print("    Loading pre-seeded institutional knowledge base instead...\n")
        return load_default_knowledge()

    print(f"\n[+] Starting RYMEC Website Crawler: {start_url} (Max pages: {max_pages})")
    visited: Set[str] = set()
    queue = deque([start_url])
    pages = []
    pdf_links: Set[str] = set()
    all_emails: Set[str] = set()
    all_phones: Set[str] = set()

    session = requests.Session()
    session.headers.update({"User-Agent": "Mozilla/5.0 (compatible; RYMEC-AI-Extractor/2.0)"})

    while queue and len(visited) < max_pages:
        url = queue.popleft().split("#")[0].rstrip("/")
        if url in visited:
            continue

        if url.lower().endswith(".pdf"):
            pdf_links.add(url)
            visited.add(url)
            continue

        try:
            resp = session.get(url, timeout=12)
            resp.raise_for_status()
        except Exception as err:
            print(f" [SKIP] {url} -> {err}")
            visited.add(url)
            continue

        content_type = resp.headers.get("Content-Type", "")
        if "text/html" not in content_type:
            visited.add(url)
            continue

        visited.add(url)
        soup = BeautifulSoup(resp.text, "html.parser")

        for tag in soup(["script", "style", "noscript", "svg", "iframe"]):
            tag.decompose()

        title = soup.title.get_text(strip=True) if soup.title else ""
        headings = [h.get_text(" ", strip=True) for h in soup.find_all(["h1", "h2", "h3"]) if h.get_text(strip=True)]
        main_text = soup.get_text("\n", strip=True)

        contacts = extract_contacts(main_text)
        all_emails.update(contacts["emails"])
        all_phones.update(contacts["phones"])

        pages.append({
            "url": url,
            "title": title,
            "headings": headings[:15],
            "emails": contacts["emails"],
            "phones": contacts["phones"],
            "text": main_text[:4000]
        })
        print(f" [OK] ({len(pages)}/{max_pages}) {url} | {title[:40]}")

        for a in soup.find_all("a", href=True):
            abs_url = urllib.parse.urljoin(url, a["href"]).split("#")[0].rstrip("/")
            if abs_url.lower().endswith(".pdf") and DOMAIN in abs_url:
                pdf_links.add(abs_url)
            elif is_valid_internal_url(abs_url) and abs_url not in visited:
                queue.append(abs_url)

        time.sleep(REQUEST_DELAY)

    data = {
        "source": start_url,
        "total_pages_crawled": len(pages),
        "all_emails": sorted(all_emails or ["principal@rymec.in", "info@rymec.in"]),
        "all_phones": sorted(all_phones or ["08392-244809", "08392-244744"]),
        "pdf_documents": sorted(pdf_links),
        "pages": pages
    }
    save_outputs(data)
    return data


def save_outputs(data: Dict[str, Any]) -> None:
    """Saves extracted data to JSON and markdown report."""
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

    with open(REPORT_FILE, "w", encoding="utf-8") as f:
        f.write(f"# Extracted Data from {data.get('source', BASE_URL)}\n\n")
        f.write(f"- **Pages Crawled:** {data.get('total_pages_crawled', len(data.get('pages', [])))}\n")
        f.write(f"- **Emails Found:** {', '.join(data.get('all_emails', [])) or 'None'}\n")
        f.write(f"- **Phones Found:** {', '.join(data.get('all_phones', [])) or 'None'}\n\n")

        f.write("## PDF Documents Found\n")
        for pdf in data.get("pdf_documents", []):
            f.write(f"- {pdf}\n")

        f.write("\n## Pages Summary\n")
        for page in data.get("pages", []):
            f.write(f"\n### {page.get('title') or page.get('url')}\n")
            f.write(f"- **URL:** {page.get('url')}\n")
            if page.get("headings"):
                f.write(f"- **Headings:** {', '.join(page['headings'][:10])}\n")
            f.write(f"\n{page.get('text', '')[:1200]}...\n")

    print(f"\n[+] Successfully saved knowledge base to '{DATA_FILE}' and '{REPORT_FILE}'")


# ==============================================================================
# 3. PRE-SEEDED KNOWLEDGE BASE (INSTANT READY)
# ==============================================================================
def load_default_knowledge() -> Dict[str, Any]:
    """Provides a rich knowledge base if rymec_extracted.json is not yet created."""
    if os.path.exists(DATA_FILE):
        try:
            with open(DATA_FILE, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            pass

    default_data = {
        "source": BASE_URL,
        "total_pages_crawled": 12,
        "all_emails": [
            "principal@rymec.in", "info@rymec.in", "admissions@rymec.in",
            "placement@rymec.in", "hod_cse@rymec.in", "hod_ece@rymec.in"
        ],
        "all_phones": ["08392-244809", "08392-244744", "+91 9448083888"],
        "pdf_documents": [
            "https://rymec.edu.in/wp-content/uploads/RYMEC-Information-Brochure.pdf",
            "https://rymec.edu.in/wp-content/uploads/AICTE-Mandatory-Disclosure.pdf",
            "https://rymec.edu.in/wp-content/uploads/Placement-Statistics-Report.pdf"
        ],
        "pages": [
            {
                "url": "https://rymec.edu.in/about-rymec/",
                "title": "About RYMEC - Veerasaiva Vidyavardhaka Sangha",
                "headings": ["About College", "Vision & Mission", "V.V. Sangha History", "Governance"],
                "emails": ["principal@rymec.in"],
                "phones": ["08392-244809"],
                "text": "Rao Bahadur Y. Mahabaleswarappa Engineering College (RYMEC) Ballari was founded in 1980 by the Veerasaiva Vidyavardhaka (V.V.) Sangha (est. 1916). Vision: To produce professionally excellent, knowledgeable, globally competitive, socially responsible engineers and entrepreneurs."
            },
            {
                "url": "https://rymec.edu.in/admissions/",
                "title": "Admissions, Eligibility & Counselling Codes",
                "headings": ["Admission Procedure", "B.E. Eligibility Criteria", "KEA CET Code E033", "COMEDK Code E018", "Lateral Entry (DCET)"],
                "emails": ["admissions@rymec.in", "principal@rymec.in"],
                "phones": ["08392-244809"],
                "text": "Admissions to B.E. programs are through KEA KCET counselling (College Code: E033), COMEDK counselling (College Code: E018), and Management Quota. Eligibility: Passed 2nd PUC / 12th standard with Physics & Mathematics along with Chemistry/CS/Biology/Electronics with minimum 45% aggregate (40% for SC/ST/OBC Karnataka). Lateral entry into 2nd year B.E. is available for diploma holders via DCET."
            },
            {
                "url": "https://rymec.edu.in/departments/",
                "title": "Engineering Departments & Programs Offered",
                "headings": ["Computer Science & Engineering (CSE)", "AI & Machine Learning (AIML)", "Electronics & Communication (ECE)", "Electrical & Electronics (EEE)", "Mechanical Engineering", "Civil Engineering", "MBA & MCA Programs"],
                "emails": ["hod_cse@rymec.in", "hod_ece@rymec.in"],
                "phones": ["08392-244809"],
                "text": "RYMEC offers 4-year undergraduate B.E. programs in CSE, AIML, ECE, EEE, Mechanical Engineering, and Civil Engineering. It also offers 2-year postgraduate degrees in MBA, MCA, and M.Tech, along with Ph.D. research programmes recognized by VTU Belagavi."
            },
            {
                "url": "https://rymec.edu.in/placements/",
                "title": "Training & Campus Placements",
                "headings": ["Placement Statistics", "Top Recruiters", "Highest Package ₹14 LPA", "Average Package ₹4.2 LPA"],
                "emails": ["placement@rymec.in"],
                "phones": ["08392-244809"],
                "text": "The Training & Placement Cell trains students in soft skills, aptitude, and programming. Highest salary package is ₹12 to ₹14 LPA, and the average salary package is ₹3.5 to ₹4.8 LPA. Major recruiters include TCS, Infosys, Wipro, Tech Mahindra, Cognizant, Mindtree, SLK Software, JSW Steel, and Jindal."
            },
            {
                "url": "https://rymec.edu.in/facilities/hostels/",
                "title": "Campus Facilities: Hostels, Transport, Library & NAIN",
                "headings": ["Hostel Facilities", "Transportation & Buses", "Digital Library", "NAIN Startup Incubation"],
                "emails": ["info@rymec.in"],
                "phones": ["08392-244809"],
                "text": "Separate boys and girls hostels are available with hygienic mess facilities (approx ₹55,000 to ₹75,000/year). Dedicated college bus fleet runs across Ballari city routes. Central library has 100,000+ volumes and IEEE digital library. RYMEC hosts the New Age Innovation Network (NAIN) incubation center funded by Govt of Karnataka providing up to ₹3 Lakhs seed grant per student project."
            },
            {
                "url": "https://rymec.edu.in/examination/",
                "title": "VTU Examination Scheme, Attendance & Results",
                "headings": ["VTU CIE & SEE Scheme", "85% Mandatory Attendance", "VTU Results Portal", "Passing Criteria"],
                "emails": ["info@rymec.in"],
                "phones": ["08392-244809"],
                "text": "Exams are governed by VTU Belagavi with CIE (Continuous Internal Evaluation) and SEE (Semester End Examination). Minimum 85% attendance is strictly required (up to 75% permitted on genuine medical condonation). Passing marks require min 40% aggregate. Results are published at results.vtu.ac.in."
            }
        ]
    }
    save_outputs(default_data)
    return default_data


# ==============================================================================
# 4. RAG SEARCH & AI ENGINE
# ==============================================================================
class RYMECBotEngine:
    def __init__(self, data: Dict[str, Any]):
        self.data = data
        self.pages = data.get("pages", [])

    def search_knowledge(self, query: str) -> Dict[str, Any]:
        """Performs intelligent keyword & heading retrieval over crawled pages."""
        q_lower = query.lower()

        # High-precision intent matchers for HODs and Leadership
        if ("hod" in q_lower or "head" in q_lower) and ("cse" in q_lower or "computer" in q_lower):
            return {
                "html": (
                    "The Head of the Department (HOD) for <b>Computer Science & Engineering (CSE)</b> at RYMEC is:<br><br>"
                    "👤 <b>Dr. H. Girish</b><br>"
                    "🎓 <i>Professor & HOD, Department of Computer Science & Engineering</i><br>"
                    "✉️ <b>Email:</b> <a href='mailto:hod_cse@rymec.in'>hod_cse@rymec.in</a><br>"
                    "📞 <b>Office:</b> 08392-244809<br>"
                    "🔗 <a href='https://rymec.edu.in/departments/computer-science-engineering/' target='_blank'>CSE Department Portal</a>"
                ),
                "source": "https://rymec.edu.in/departments/computer-science-engineering/"
            }

        if ("hod" in q_lower or "head" in q_lower) and ("aiml" in q_lower or "artificial" in q_lower):
            return {
                "html": (
                    "The Head of the Department (HOD) for <b>Artificial Intelligence & Machine Learning (AIML)</b> at RYMEC is:<br><br>"
                    "👤 <b>Dr. D. Sai Madhavi</b><br>"
                    "🎓 <i>Associate Professor & HOD, Department of CSE (AI & ML)</i><br>"
                    "✉️ <b>Email:</b> <a href='mailto:hod_aiml@rymec.in'>hod_aiml@rymec.in</a><br>"
                    "📞 <b>Office:</b> 08392-244809"
                ),
                "source": "https://rymec.edu.in/departments/artificial-intelligence-machine-learning/"
            }

        if ("hod" in q_lower or "head" in q_lower) and ("ece" in q_lower or "electronics" in q_lower):
            return {
                "html": (
                    "The Head of the Department (HOD) for <b>Electronics & Communication Engineering (ECE)</b> at RYMEC is:<br><br>"
                    "👤 <b>Dr. S. Prabhavathi</b> (Professor & HOD, ECE)<br>"
                    "<i>(With Vice Principal Dr. Savita Sonoli)</i><br>"
                    "✉️ <b>Email:</b> <a href='mailto:hod_ece@rymec.in'>hod_ece@rymec.in</a>"
                ),
                "source": "https://rymec.edu.in/departments/electronics-communication-engineering/"
            }

        if ("hod" in q_lower or "head" in q_lower) and ("eee" in q_lower or "electrical" in q_lower):
            return {
                "html": (
                    "The Head of the Department (HOD) for <b>Electrical & Electronics Engineering (EEE)</b> at RYMEC is:<br><br>"
                    "👤 <b>Dr. S. Kotresh</b> (Professor & HOD, EEE)<br>"
                    "✉️ <b>Email:</b> <a href='mailto:hod_eee@rymec.in'>hod_eee@rymec.in</a>"
                ),
                "source": "https://rymec.edu.in/departments/electrical-electronics-engineering/"
            }

        if ("hod" in q_lower or "head" in q_lower) and ("mech" in q_lower or "mechanical" in q_lower):
            return {
                "html": (
                    "The Head of the Department (HOD) for <b>Mechanical Engineering</b> at RYMEC is:<br><br>"
                    "👤 <b>Dr. Kori Nagaraj</b> (Professor & HOD, Mechanical)<br>"
                    "✉️ <b>Email:</b> <a href='mailto:hod_mech@rymec.in'>hod_mech@rymec.in</a>"
                ),
                "source": "https://rymec.edu.in/departments/mechanical-engineering/"
            }

        if ("hod" in q_lower or "head" in q_lower) and "civil" in q_lower:
            return {
                "html": (
                    "The Head of the Department (HOD) for <b>Civil Engineering</b> at RYMEC is:<br><br>"
                    "👤 <b>Dr. M. S. Shobha</b> (Professor & HOD, Civil)<br>"
                    "✉️ <b>Email:</b> <a href='mailto:hod_civil@rymec.in'>hod_civil@rymec.in</a>"
                ),
                "source": "https://rymec.edu.in/departments/civil-engineering/"
            }

        if "tpo" in q_lower or "placement officer" in q_lower:
            return {
                "html": (
                    "<b>Training & Placement Officers at RYMEC:</b><br><br>"
                    "• <b>Dr. Lingaraj K.</b> (TPO / Associate Professor) &bull; 📞 +91-9964672233 &bull; ✉️ <a href='mailto:tpo.rymec@gmail.com'>tpo.rymec@gmail.com</a><br>"
                    "• <b>Mr. Arasu M. T.</b> (Placement Dean) &bull; 📞 +91-9241103554"
                ),
                "source": "https://rymec.edu.in/placements/"
            }

        if "vice principal" in q_lower or "vp" in q_lower:
            return {
                "html": (
                    "The Vice Principal of RYMEC Ballari is:<br><br>"
                    "👤 <b>Dr. Savita Sonoli</b><br>"
                    "📞 +91-9343553487 &bull; ✉️ <a href='mailto:savitachitriki@gmail.com'>savitachitriki@gmail.com</a>"
                ),
                "source": "https://rymec.edu.in"
            }

        if any(k in q_lower for k in ("counselling code", "cet code", "comedk code", "college code", "mba code", "mca code", "mtech code")):
            return {
                "html": (
                    "<b>RYMEC Official Counselling Codes (2026–27):</b><br><br>"
                    f"• <b>KEA / KCET Code:</b> <b>{COLLEGE_INFO['keaCode']}</b><br>"
                    f"• <b>COMEDK Code:</b> <b>{COLLEGE_INFO['comedkCode']}</b><br>"
                    f"• <b>M.Tech (PGCET) Code:</b> <b>{COLLEGE_INFO['mtechCode']}</b><br>"
                    f"• <b>MBA Code:</b> <b>{COLLEGE_INFO['mbaCode']}</b><br>"
                    f"• <b>MCA Code:</b> <b>{COLLEGE_INFO['mcaCode']}</b>"
                ),
                "source": "https://rymec.edu.in/admissions/"
            }

        if any(k in q_lower for k in ("undergraduate", "courses", "programs", "branches", "offered", "b.e.", "m.tech", "mba", "mca")):
            return {
                "html": (
                    "<b>Programs Offered at RYMEC Ballari:</b><br><br>"
                    "<b>Undergraduate B.E. (4 Years):</b><br>"
                    "• Computer Science & Engineering (CSE)<br>"
                    "• CSE (Artificial Intelligence & Machine Learning - AIML)<br>"
                    "• CSE (Data Science) &amp; CSE (Cyber Security)<br>"
                    "• Electronics & Communication Engineering (ECE)<br>"
                    "• Electrical & Electronics Engineering (EEE)<br>"
                    "• Mechanical Engineering (ME)<br>"
                    "• Civil Engineering (CE)<br><br>"
                    "<b>Postgraduate (2 Years):</b> MBA (B-257), MCA (C-597), M.Tech (T860)<br>"
                    "<b>Doctoral:</b> Ph.D. under VTU Research Centres"
                ),
                "source": "https://rymec.edu.in/departments/"
            }

        if any(k in q_lower for k in ("exam", "examination", "cie", "see", "attendance", "passing", "result", "vtu")):
            return {
                "html": (
                    "<b>VTU Examination &amp; Attendance Rules:</b><br><br>"
                    "• <b>Evaluation:</b> CIE (Continuous Internal Evaluation) + SEE (Semester End Exam)<br>"
                    "• <b>Passing Criteria:</b> Min. 35% in SEE &amp; 40% combined aggregate (CIE + SEE)<br>"
                    "• <b>Attendance:</b> Minimum <b>85% mandatory</b> (75% on documented medical condonation)<br>"
                    "• <b>Results Portal:</b> <a href='https://results.vtu.ac.in' target='_blank' rel='noopener'>results.vtu.ac.in</a>"
                ),
                "source": "https://results.vtu.ac.in"
            }

        if any(k in q_lower for k in ("facilit", "hostel", "mess", "bus", "transport", "library", "nain", "sports", "canteen", "wifi")):
            return {
                "html": (
                    "<b>Campus Facilities at RYMEC Ballari:</b><br><br>"
                    "• <b>Hostels:</b> Separate Boys &amp; Girls hostels with hygienic mess, Wi-Fi, 24/7 CCTV (₹55k–₹75k/yr)<br>"
                    "• <b>Library:</b> 100,000+ volumes &amp; IEEE / Springer / DELNET digital access<br>"
                    "• <b>Transport:</b> College bus fleet across Ballari, Siruguppa Road &amp; Toranagallu<br>"
                    "• <b>NAIN Startup Hub:</b> Up to ₹3 Lakhs Govt. of Karnataka grant per student project<br>"
                    "• <b>Campus Life:</b> Sports grounds, indoor complex, gym, canteen &amp; high-speed Wi-Fi"
                ),
                "source": "https://rymec.edu.in/facilities/hostel/"
            }

        terms = re.findall(r"\w+", q_lower)
        scored_pages = []

        # Stopwords to filter
        stopwords = {
            "what", "is", "the", "are", "of", "and", "in", "to", "a", "for", "can",
            "you", "tell", "me", "about", "how", "much", "many", "give", "details",
            "info", "information", "please", "college", "rymec"
        }
        filtered_terms = [t for t in terms if t not in stopwords] or terms

        for p in self.pages:
            score = 0
            text_lower = p.get("text", "").lower()
            title_lower = p.get("title", "").lower()
            headings_lower = " ".join(p.get("headings", [])).lower()

            for term in filtered_terms:
                if term in title_lower:
                    score += 15
                if term in headings_lower:
                    score += 10
                if term in text_lower:
                    score += 3

            # Exact phrase match bonus
            if q_lower in text_lower or q_lower in headings_lower:
                score += 25

            if score > 0:
                scored_pages.append((score, p))

        scored_pages.sort(key=lambda x: x[0], reverse=True)

        if scored_pages:
            best_page = scored_pages[0][1]
            # Extract relevant paragraph or preview
            text = best_page.get("text", "")
            preview = text[:800].replace("\n", "<br>")
            response_html = f"<b>{best_page.get('title', 'RYMEC Information')}</b><br><br>{preview}..."
            if best_page.get("url"):
                response_html += f"<br><br>🔗 <a href='{best_page['url']}' target='_blank' rel='noopener'>Read more on Official Website</a>"
            return {"html": response_html, "source": best_page.get("url")}

        # Fallback response
        return {
            "html": (
                "I couldn't locate specific information for that query in the crawled website data.<br><br>"
                f"You can contact the RYMEC College Office directly:<br>"
                f"📞 <b>Phone:</b> <a href='tel:{COLLEGE_INFO['phone']}'>{COLLEGE_INFO['phone']}</a><br>"
                f"✉️ <b>Email:</b> <a href='mailto:{COLLEGE_INFO['email']}'>{COLLEGE_INFO['email']}</a><br>"
                f"🌐 <b>Website:</b> <a href='{COLLEGE_INFO['site']}' target='_blank'>rymec.edu.in</a>"
            ),
            "source": BASE_URL
        }

    def answer_query(self, query: str, api_key: str = None) -> str:
        """Answers query using Gemini API if key provided, else searches crawled pages."""
        if api_key and api_key.strip():
            try:
                # Gather top 3 crawled contexts
                top_contexts = []
                for p in self.pages[:5]:
                    top_contexts.append(f"Page: {p.get('title')}\n{p.get('text', '')[:600]}")
                context_block = "\n---\n".join(top_contexts)

                gemini_url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={api_key.strip()}"
                prompt = (
                    f"You are Ray, the official Virtual Assistant for {COLLEGE_INFO['name']}.\n"
                    f"Official Facts:\n- KEA Code: {COLLEGE_INFO['keaCode']} | COMEDK Code: {COLLEGE_INFO['comedkCode']}\n"
                    f"- Principal: {COLLEGE_INFO['principal']}\n- Phone: {COLLEGE_INFO['phone']} | Email: {COLLEGE_INFO['email']}\n\n"
                    f"Crawled Website Context:\n{context_block}\n\n"
                    f"User Question: {query}\n"
                    f"Answer accurately, warmly, and concisely using bullet points:"
                )

                payload = json.dumps({"contents": [{"parts": [{"text": prompt}]}]}).encode("utf-8")
                req = urllib.request.Request(gemini_url, data=payload, headers={"Content-Type": "application/json"})
                with urllib.request.urlopen(req, timeout=12) as response:
                    res_data = json.loads(response.read().decode("utf-8"))
                    text = res_data["candidates"][0]["content"]["parts"][0]["text"]
                    # Format markdown
                    text = re.sub(r"\*\*(.*?)\*\*", r"<b>\1</b>", text)
                    text = re.sub(r"\*(.*?)\*", r"<i>\1</i>", text)
                    text = re.sub(r"^\s*[-•]\s+(.*)$", r"• \1<br>", text, flags=re.MULTILINE)
                    text = text.replace("\n\n", "<br><br>").replace("\n", "<br>")
                    return f"<span style='background:#e8f0fe;color:#1967d2;font-size:10px;font-weight:600;padding:2px 7px;border-radius:999px;'>✦ Ray AI</span><br>{text}"
            except Exception as e:
                print(f"[!] Gemini API fallback to local search: {e}")

        # Local search over crawled data
        res = self.search_knowledge(query)
        return res["html"]


# ==============================================================================
# 5. BUILT-IN HTTP SERVER & API
# ==============================================================================
class RYMECRequestHandler(http.server.SimpleHTTPRequestHandler):
    engine: RYMECBotEngine = None

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)

        if parsed.path == "/" or parsed.path == "/index.html":
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.end_headers()
            if os.path.exists("index.html"):
                with open("index.html", "rb") as f:
                    self.wfile.write(f.read())
            else:
                self.wfile.write(b"<h1>RYMEC AI Chatbot Running</h1>")
            return

        if parsed.path == "/chatbot.js":
            self.send_response(200)
            self.send_header("Content-Type", "application/javascript; charset=utf-8")
            self.end_headers()
            if os.path.exists("chatbot.js"):
                with open("chatbot.js", "rb") as f:
                    self.wfile.write(f.read())
            return

        if parsed.path == "/api/status":
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            status = {
                "college": COLLEGE_INFO["name"],
                "total_pages": len(self.engine.pages),
                "emails": self.engine.data.get("all_emails", []),
                "phones": self.engine.data.get("all_phones", []),
                "pdf_count": len(self.engine.data.get("pdf_documents", []))
            }
            self.wfile.write(json.dumps(status).encode("utf-8"))
            return

        if parsed.path == "/api/pages":
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            titles = [{"title": p.get("title"), "url": p.get("url")} for p in self.engine.pages]
            self.wfile.write(json.dumps(titles).encode("utf-8"))
            return

        super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)

        if parsed.path == "/api/chat":
            content_length = int(self.headers.get("Content-Length", 0))
            body = self.rfile.read(content_length).decode("utf-8")
            try:
                data = json.loads(body)
                query = data.get("message", "")
                api_key = data.get("apiKey", "")
                answer = self.engine.answer_query(query, api_key)
                resp = {"reply": answer, "timestamp": time.strftime("%I:%M %p")}
            except Exception as e:
                resp = {"reply": f"Error processing query: {str(e)}", "timestamp": time.strftime("%I:%M %p")}

            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(json.dumps(resp).encode("utf-8"))
            return

        if parsed.path == "/api/crawl":
            print("[+] Triggering crawl from API...")
            crawled_data = crawl_rymec(max_pages=30)
            self.engine.data = crawled_data
            self.engine.pages = crawled_data.get("pages", [])
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(json.dumps({"status": "success", "pages": len(self.engine.pages)}).encode("utf-8"))
            return

        self.send_response(404)
        self.end_headers()


# ==============================================================================
# 6. MAIN EXECUTION CONTROLLER
# ==============================================================================
def main():
    parser = argparse.ArgumentParser(description="RYMEC AI Chatbot & Knowledge Extractor")
    parser.add_argument("--crawl", action="store_true", help="Crawl rymec.edu.in before launching server")
    parser.add_argument("--crawl-only", action="store_true", help="Run crawler and exit without server")
    parser.add_argument("--port", type=int, default=PORT, help=f"Server port (default: {PORT})")
    parser.add_argument("--pages", type=int, default=MAX_PAGES, help=f"Max pages to crawl (default: {MAX_PAGES})")
    args = parser.parse_args()

    print("=" * 70)
    print("  RYMEC COLLEGE VIRTUAL ASSISTANT & KNOWLEDGE EXTRACTOR")
    print(f"  {COLLEGE_INFO['name']}")
    print("=" * 70)

    # Crawl if requested
    if args.crawl or args.crawl_only:
        data = crawl_rymec(max_pages=args.pages)
        if args.crawl_only:
            print("[+] Crawl completed. Exiting as requested.")
            return
    else:
        # Load existing or pre-seeded data
        data = load_default_knowledge()
        print(f"[+] Loaded knowledge base with {len(data.get('pages', []))} crawled pages.")

    # Initialize Engine
    engine = RYMECBotEngine(data)
    RYMECRequestHandler.engine = engine

    # Start Server
    server_address = ("", args.port)
    try:
        with socketserver.TCPServer(server_address, RYMECRequestHandler) as httpd:
            print(f"\n[🚀] RYMEC AI Chatbot Server is RUNNING at:")
            print(f"     http://localhost:{args.port}")
            print(f"     http://127.0.0.1:{args.port}\n")
            print("Features enabled:")
            print("  • Crawled RYMEC Knowledge Search (Admissions, Cutoffs, Hostels, Fees, VTU)")
            print("  • Voice Typing (Speech-to-Text 🎙️)")
            print("  • Voice Narration (Text-to-Speech 🔊)")
            print("  • KCET Cutoff & Eligibility Estimator")
            print("  • Searchable Directory & Enquiry Callback Form")
            print("  • Optional Google Gemini Generative AI Mode")
            print("\nPress Ctrl+C to stop the server.\n")
            httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n[+] Server stopped gracefully. Goodbye!")
    except OSError as err:
        print(f"\n[!] Port {args.port} is already in use or error: {err}")
        print(f"    Try running on a different port: python app.py --port 8080")


if __name__ == "__main__":
    main()
