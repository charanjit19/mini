/**
 * Ask Ray - RYMEC College Virtual Assistant (Original Icon & Floating Edition)
 * Rao Bahadur Y. Mahabaleswarappa Engineering College (RYMEC), Ballari
 *
 * Features:
 * 1. ORIGINAL "ASK RAY" LAUNCHER: Dark "Ask Ray" pill directly above the glowing green mic button.
 * 2. DUAL AI ENGINE: 24x7 Offline College FAQ Base (50+ topics & HODs) + Google Gemini AI Mode.
 * 3. VOICE INPUT & MALE VOICE OUTPUT: Speech-to-Text (🎙️) + Male-only Text-to-Speech (🔊) with zero overlap.
 * 4. 4-TAB PORTAL: 💬 Chat, 📚 Directory, 🎯 KCET Cutoff Estimator, 📝 Admission Enquiry.
 * 5. CONTROLS: 🗑️ Clear Asked Questions, 🌙 Dark/Light Mode, ⛶ Fullscreen, 📥 Export Transcript.
 */
(function () {
  const memStore = {};
  const safeStore = {
    get(k) {
      try {
        return window.localStorage.getItem(k);
      } catch (e) {
        return Object.prototype.hasOwnProperty.call(memStore, k) ? memStore[k] : null;
      }
    },
    set(k, v) {
      memStore[k] = String(v);
      try {
        window.localStorage.setItem(k, v);
      } catch (e) {}
    },
    remove(k) {
      delete memStore[k];
      try {
        window.localStorage.removeItem(k);
      } catch (e) {}
    }
  };

  function initRay() {
    if (document.getElementById("ryb-btn")) return;
    if (!document.body) return;

    // ================= 1. INSTITUTION CONFIG =================
    const COLLEGE = {
      name: "Rao Bahadur Y. Mahabaleswarappa Engineering College (RYMEC)",
      shortName: "RYMEC, Ballari",
      established: "1980 (Run by V.V. Sangha, est. 1916)",
      address: "Cantonment, Ballari - 583 104, Karnataka, India",
      phone: "08392-244809",
      principalPhone: "08392-244809 / 244744",
      email: "principal@rymec.in",
      site: "https://rymec.edu.in",
      mapsUrl: "https://maps.google.com/?q=RYMEC+Ballari+Cantonment",
      keaCode: "045 / E033",
      comedkCode: "E102 / E018",
      mtechCode: "T860",
      mbaCode: "B-257",
      mcaCode: "C-597",
      principal: "Dr. T. Hanumantha Reddy",
      affiliation: "Affiliated to VTU Belagavi, Approved by AICTE, Accredited by NAAC A+ & NBA"
    };

    const AI_SYSTEM_PROMPT = `You are Ray, the official 24x7 Virtual Assistant and Academic Counselor for Rao Bahadur Y. Mahabaleswarappa Engineering College (RYMEC), Ballari, Karnataka.
Context:
- Founded: 1980 by Veerasaiva Vidyavardhaka (V.V.) Sangha (est. 1916).
- Affiliation & Accreditation: Visvesvaraya Technological University (VTU), Belagavi; Approved by AICTE; Accredited by NAAC (A+ Grade) & NBA.
- Principal: Dr. T. Hanumantha Reddy | Vice Principal: Dr. Savita Sonoli.
- Codes (2026-27): KEA/KCET Code: 045 / E033 | COMEDK Code: E102 / E018 | M.Tech: T860 | MBA: B-257 | MCA: C-597.
- UG (B.E.): CSE (HOD: Dr. H. Girish), AIML (HOD: Dr. D. Sai Madhavi), Data Science, Cyber Security, ECE (HOD: Dr. S. Prabhavathi), EEE (HOD: Dr. S. Kotresh), Mechanical (HOD: Dr. Kori Nagaraj), Civil (HOD: Dr. M. S. Shobha).
- PG: MBA (HOD: Dr. A. Thimmanagouda), MCA (Dr. T. Hanumantha Reddy), M.Tech (2 years); Ph.D. at VTU recognized research centres.
- Cutoffs (KCET): CSE/AIML: 28k-58k; ECE: 45k-85k; EEE/Mech/Civil readily available in extended rounds.
- Eligibility: 10+2/PUC with Physics & Math + Chemistry/Bio/CS/Electronics with min 45% aggregate (40% SC/ST/OBC Karnataka). Lateral entry to 2nd year via DCET with min 45% in diploma.
- Fees: As per KEA Govt rules for KCET quota; COMEDK as per regulatory committee. Management quota depends on branch. Phone for fees: 08392-244809.
- Scholarships: SSP, NSP, Sitaram Jindal Foundation, fee concessions.
- Placements: TPO: Dr. Lingaraj K. | Highest package ₹12-14 LPA, Average ₹3.5-4.8 LPA. Top recruiters: TCS, Infosys, Wipro, Tech Mahindra, Cognizant, Mindtree, JSW Steel, SLK.
- Facilities: Separate Boys & Girls hostels with mess (₹55k-75k/yr), 100K+ volume digital library (IEEE/DELNET), sports grounds, gym, canteen, college bus fleet across Ballari, Wi-Fi.
- Innovation: NAIN incubation funded by Govt of Karnataka with up to ₹3 Lakhs grant per student project.
- VTU Exams: CIE + SEE. Min 35% in SEE & 40% aggregate to pass. 85% attendance mandatory (75% on genuine medical condonation). Results at results.vtu.ac.in.
- Location: Cantonment, Ballari (3.5 km from Railway Station, 4 km from Central Bus Stand).
Tone: Warm, concise, accurate, helpful. Answer with clear bullet points.`;

    // ================= 2. LOCAL KNOWLEDGE REPOSITORY (50+ TOPICS) =================
    const FAQS = [
      {
        id: "about",
        cat: "About RYMEC",
        keys: ["about", "history", "sangha", "established", "founded", "who", "trust", "management", "overview"],
        a: `<b>${COLLEGE.name}</b> was established in 1980 by the historic <b>Veerasaiva Vidyavardhaka (V.V.) Sangha (est. 1916)</b>.<br><br>• <b>Accreditation:</b> <b>NAAC A+</b> &amp; <b>NBA</b> accredited programs<br>• <b>Affiliation:</b> VTU, Belagavi &bull; Approved by AICTE, New Delhi<br>• <b>Vision:</b> "To produce professionally excellent, knowledgeable, globally competitive, socially responsible engineers and entrepreneurs."<br><br>🔗 <a href="${COLLEGE.site}/about-rymec/" target="_blank" rel="noopener">Read College History</a>`
      },
      {
        id: "affiliation",
        cat: "Accreditation",
        keys: ["affiliation", "affiliated", "university", "vtu", "aicte", "approved", "accredited", "nba", "naac", "autonomous", "government"],
        a: `• <b>Affiliation:</b> Visvesvaraya Technological University (VTU), Belagavi.<br>• <b>Approval:</b> AICTE, New Delhi &amp; Govt. of Karnataka.<br>• <b>Accreditation:</b> <b>NAAC A+ Grade</b>; major engineering departments accredited by <b>NBA</b>.<br>• <b>Status:</b> Premier grant-in-aid &amp; unaided engineering college.`
      },
      {
        id: "college_code",
        cat: "Counselling Codes",
        keys: ["code", "counselling code", "cet code", "kea code", "comedk code", "college code", "e033", "e018", "045", "e102", "t860", "b-257", "c-597", "pgcet code"],
        a: `<b>Official RYMEC Counselling Codes:</b><br><br>• <b>KEA / KCET Code:</b> <span style="font-size:15px;color:#0b3d91;font-weight:bold;">${COLLEGE.keaCode}</span><br>• <b>COMEDK Code:</b> <span style="font-size:15px;color:#0b3d91;font-weight:bold;">${COLLEGE.comedkCode}</span><br>• <b>M.Tech (PGCET):</b> <b>${COLLEGE.mtechCode}</b><br>• <b>MBA:</b> <b>${COLLEGE.mbaCode}</b> &bull; <b>MCA:</b> <b>${COLLEGE.mcaCode}</b>`
      },
      {
        id: "contact",
        cat: "Contact & Helpline",
        keys: ["contact", "phone", "email", "call", "number", "reach", "telephone", "helpline", "inquiry"],
        a: `📍 <b>Campus:</b> Cantonment, Ballari - 583 104, Karnataka, India<br>📞 <b>Office:</b> <a href="tel:${COLLEGE.phone}">${COLLEGE.phone}</a><br>✉️ <b>Email:</b> <a href="mailto:${COLLEGE.email}">${COLLEGE.email}</a><br>🌐 <b>Website:</b> <a href="${COLLEGE.site}" target="_blank" rel="noopener">rymec.edu.in</a>`
      },
      {
        id: "location_directions",
        cat: "Location & Directions",
        keys: ["location", "address", "where", "directions", "map", "railway", "station", "bus stand", "distance", "reach", "locate", "cantonment", "how far"],
        a: `RYMEC is situated in <b>Cantonment, Ballari</b>, Karnataka.<br><br>• <b>From Ballari City Railway Station:</b> ~3.5 km (10–15 min drive)<br>• <b>From Ballari Central Bus Stand:</b> ~4 km<br>• <b>From Jindal Airport (Toranagallu):</b> ~38 km<br>📍 <a href="${COLLEGE.mapsUrl}" target="_blank" rel="noopener">Open in Google Maps</a>`
      },
      {
        id: "timings",
        cat: "College Timings",
        keys: ["timing", "timings", "working hours", "hours", "office timing", "class timing", "open", "close", "schedule", "24x7"],
        a: `• <b>Academic Classes:</b> 9:00 AM to 5:00 PM (Monday – Friday)<br>• <b>Saturday:</b> 9:00 AM to 1:30 PM<br>• <b>Administrative Office:</b> 9:30 AM to 5:00 PM<br>• <b>Ask Ray Support:</b> Available <b>24×7</b> online!`
      },
      {
        id: "principal",
        cat: "Principal Profile",
        keys: ["principal", "head of college", "director", "message", "who is principal", "hanumantha reddy", "name of principal"],
        a: `The Principal of RYMEC Ballari is <b>Dr. T. Hanumantha Reddy</b>, an esteemed academician and administrator.<br><br>📞 <b>Phone:</b> 08392-244809 / 244744<br>✉️ <b>Email:</b> <a href="mailto:principal@rymec.in">principal@rymec.in</a><br>🔗 <a href="${COLLEGE.site}/principals-message/" target="_blank" rel="noopener">Read the Principal's Message</a>`
      },
      {
        id: "vice_principal",
        cat: "Administration",
        keys: ["vice principal", "who is vice principal", "vp", "savita sonoli", "name of vice principal"],
        a: `The Vice Principal of RYMEC Ballari is <b>Dr. Savita Sonoli</b> (Professor &amp; Former Head of ECE).<br><br>📞 <b>Phone:</b> +91-9343553487<br>✉️ <b>Email:</b> <a href="mailto:savitachitriki@gmail.com">savitachitriki@gmail.com</a>`
      },
      {
        id: "placement_officer",
        cat: "Placements",
        keys: ["placement officer", "tpo", "who is placement officer", "training and placement officer", "placement head", "lingaraj", "arasu", "name of placement officer"],
        a: `<b>RYMEC Training &amp; Placement Cell Leadership:</b><br><br>• <b>Training &amp; Placement Officer (TPO):</b> <b>Dr. Lingaraj K.</b><br>📞 Contact: +91-9964672233 &bull; ✉️ <a href="mailto:tpo.rymec@gmail.com">tpo.rymec@gmail.com</a><br><br>• <b>Placement Dean:</b> <b>Mr. Arasu M. T.</b><br>📞 Contact: +91-9241103554<br><br>🔗 <a href="${COLLEGE.site}/placements/" target="_blank" rel="noopener">Official Placement Cell Page</a>`
      },

      // --- Department HODs Specific FAQs ---
      {
        id: "hod_cse",
        cat: "Department HODs",
        keys: ["hod of cse", "cse hod", "head of cse", "head of computer science", "who is cse hod", "hod cse", "name of hod of cse department", "hod of computer science and engineering", "name of cse hod", "who is the hod of cse", "girish"],
        a: `The Head of the Department (HOD) for <b>Computer Science &amp; Engineering (CSE)</b> at RYMEC is:<br><br>👤 <b>Dr. H. Girish</b><br>🎓 <i>Professor &amp; HOD, Department of Computer Science &amp; Engineering</i><br>✉️ <b>Email:</b> <a href="mailto:hod_cse@rymec.in">hod_cse@rymec.in</a><br>📞 <b>Office:</b> 08392-244809<br>🔗 <a href="${COLLEGE.site}/departments/computer-science-engineering/" target="_blank" rel="noopener">CSE Department Portal</a>`
      },
      {
        id: "hod_aiml",
        cat: "Department HODs",
        keys: ["hod of aiml", "aiml hod", "head of aiml", "head of artificial intelligence", "who is aiml hod", "sai madhavi", "name of hod of aiml"],
        a: `The Head of the Department (HOD) for <b>Artificial Intelligence &amp; Machine Learning (AIML)</b> at RYMEC is:<br><br>👤 <b>Dr. D. Sai Madhavi</b><br>🎓 <i>Associate Professor &amp; HOD, Department of CSE (AI &amp; ML)</i><br>✉️ <b>Email:</b> <a href="mailto:hod_aiml@rymec.in">hod_aiml@rymec.in</a><br>📞 <b>Office:</b> 08392-244809<br>🔗 <a href="${COLLEGE.site}/departments/artificial-intelligence-machine-learning/" target="_blank" rel="noopener">AIML Department Portal</a>`
      },
      {
        id: "hod_ece",
        cat: "Department HODs",
        keys: ["hod of ece", "ece hod", "head of ece", "head of electronics", "who is ece hod", "prabhavathi", "name of hod of ece"],
        a: `The Head of the Department (HOD) for <b>Electronics &amp; Communication Engineering (ECE)</b> at RYMEC is:<br><br>👤 <b>Dr. S. Prabhavathi</b> (Professor &amp; HOD, ECE)<br><i>(Supported by Vice Principal Dr. Savita Sonoli)</i><br>✉️ <b>Email:</b> <a href="mailto:hod_ece@rymec.in">hod_ece@rymec.in</a><br>📞 <b>Office:</b> 08392-244809<br>🔗 <a href="${COLLEGE.site}/departments/electronics-communication-engineering/" target="_blank" rel="noopener">ECE Department Portal</a>`
      },
      {
        id: "hod_eee",
        cat: "Department HODs",
        keys: ["hod of eee", "eee hod", "head of eee", "head of electrical", "who is eee hod", "kotresh", "name of hod of eee"],
        a: `The Head of the Department (HOD) for <b>Electrical &amp; Electronics Engineering (EEE)</b> at RYMEC is:<br><br>👤 <b>Dr. S. Kotresh</b><br>🎓 <i>Professor &amp; HOD, Department of EEE</i><br>✉️ <b>Email:</b> <a href="mailto:hod_eee@rymec.in">hod_eee@rymec.in</a><br>📞 <b>Office:</b> 08392-244809<br>🔗 <a href="${COLLEGE.site}/departments/electrical-electronics-engineering/" target="_blank" rel="noopener">EEE Department Portal</a>`
      },
      {
        id: "hod_mech",
        cat: "Department HODs",
        keys: ["hod of mechanical", "mech hod", "mechanical hod", "head of mechanical", "who is mechanical hod", "kori nagaraj", "name of hod of mechanical"],
        a: `The Head of the Department (HOD) for <b>Mechanical Engineering</b> at RYMEC is:<br><br>👤 <b>Dr. Kori Nagaraj</b><br>🎓 <i>Professor &amp; HOD, Department of Mechanical Engineering</i><br>✉️ <b>Email:</b> <a href="mailto:hod_mech@rymec.in">hod_mech@rymec.in</a><br>📞 <b>Office:</b> 08392-244809<br>🔗 <a href="${COLLEGE.site}/departments/mechanical-engineering/" target="_blank" rel="noopener">Mechanical Department Portal</a>`
      },
      {
        id: "hod_civil",
        cat: "Department HODs",
        keys: ["hod of civil", "civil hod", "head of civil", "who is civil hod", "shobha", "name of hod of civil"],
        a: `The Head of the Department (HOD) for <b>Civil Engineering</b> at RYMEC is:<br><br>👤 <b>Dr. M. S. Shobha</b><br>🎓 <i>Professor &amp; HOD, Department of Civil Engineering</i><br>✉️ <b>Email:</b> <a href="mailto:hod_civil@rymec.in">hod_civil@rymec.in</a><br>📞 <b>Office:</b> 08392-244809<br>🔗 <a href="${COLLEGE.site}/departments/civil-engineering/" target="_blank" rel="noopener">Civil Department Portal</a>`
      },
      {
        id: "hod_mba",
        cat: "Department HODs",
        keys: ["hod of mba", "mba hod", "head of mba", "who is mba hod", "thimmanagouda", "name of hod of mba"],
        a: `The Head of the Department (HOD) for <b>Master of Business Administration (MBA)</b> at RYMEC is:<br><br>👤 <b>Dr. A. Thimmanagouda</b><br>🎓 <i>Professor &amp; HOD, Department of Management Studies (MBA)</i><br>✉️ <b>Email:</b> <a href="mailto:hod_mba@rymec.in">hod_mba@rymec.in</a><br>📞 <b>Office:</b> 08392-244809`
      },
      {
        id: "hod_mca",
        cat: "Department HODs",
        keys: ["hod of mca", "mca hod", "head of mca", "who is mca hod", "name of hod of mca"],
        a: `The Department of <b>Master of Computer Applications (MCA)</b> at RYMEC is headed by:<br><br>👤 <b>Dr. T. Hanumantha Reddy</b> (Principal &amp; Head, MCA)<br>✉️ <b>Email:</b> <a href="mailto:hod_mca@rymec.in">hod_mca@rymec.in</a><br>📞 <b>Office:</b> 08392-244809`
      },
      {
        id: "all_hods",
        cat: "Department HODs",
        keys: ["all hods", "list of hods", "hod names", "heads of departments", "who are the hods", "faculty heads", "all department heads"],
        a: `<b>RYMEC Heads of Departments (HODs) Directory:</b><br><br>
• <b>Computer Science (CSE):</b> <b>Dr. H. Girish</b> (<a href="mailto:hod_cse@rymec.in">hod_cse@rymec.in</a>)<br>
• <b>AI &amp; Machine Learning (AIML):</b> <b>Dr. D. Sai Madhavi</b> (<a href="mailto:hod_aiml@rymec.in">hod_aiml@rymec.in</a>)<br>
• <b>Electronics &amp; Communication (ECE):</b> <b>Dr. S. Prabhavathi</b> (<a href="mailto:hod_ece@rymec.in">hod_ece@rymec.in</a>)<br>
• <b>Electrical &amp; Electronics (EEE):</b> <b>Dr. S. Kotresh</b> (<a href="mailto:hod_eee@rymec.in">hod_eee@rymec.in</a>)<br>
• <b>Mechanical Engineering:</b> <b>Dr. Kori Nagaraj</b> (<a href="mailto:hod_mech@rymec.in">hod_mech@rymec.in</a>)<br>
• <b>Civil Engineering:</b> <b>Dr. M. S. Shobha</b> (<a href="mailto:hod_civil@rymec.in">hod_civil@rymec.in</a>)<br>
• <b>MBA Department:</b> <b>Dr. A. Thimmanagouda</b> (<a href="mailto:hod_mba@rymec.in">hod_mba@rymec.in</a>)<br>
• <b>MCA Department:</b> <b>Dr. T. Hanumantha Reddy</b> (<a href="mailto:hod_mca@rymec.in">hod_mca@rymec.in</a>)<br>
• <b>Vice Principal:</b> <b>Dr. Savita Sonoli</b> (<a href="mailto:savitachitriki@gmail.com">savitachitriki@gmail.com</a>)<br>
• <b>Training &amp; Placement Officer (TPO):</b> <b>Dr. Lingaraj K.</b> (<a href="mailto:tpo.rymec@gmail.com">tpo.rymec@gmail.com</a>)`
      },

      // --- Admissions & Quotas ---
      {
        id: "admission_process",
        cat: "Admissions",
        keys: ["admission", "admissions", "admit", "join", "apply", "application", "enroll", "seat", "process", "counselling", "procedure"],
        a: `<b>Admission Modes at RYMEC:</b><br><br>1. <b>B.E. (1st Year):</b><br>• <b>KCET:</b> KEA counselling (Code: <b>${COLLEGE.keaCode}</b>) &bull; <a href="https://cetonline.karnataka.gov.in/kea/" target="_blank" rel="noopener">KEA Portal</a><br>• <b>COMEDK:</b> All-India quota (Code: <b>${COLLEGE.comedkCode}</b>) &bull; <a href="https://www.comedk.org/" target="_blank" rel="noopener">COMEDK Portal</a><br>• <b>Management Quota:</b> Direct merit seats<br><br>2. <b>Lateral Entry (2nd Year B.E.):</b> Through KEA DCET.<br>3. <b>PG (M.Tech ${COLLEGE.mtechCode} / MBA ${COLLEGE.mbaCode} / MCA ${COLLEGE.mcaCode}):</b> Through Karnataka PGCET / KMAT.<br><br>🔗 <a href="${COLLEGE.site}/admissions/" target="_blank" rel="noopener">Official RYMEC Admissions Page</a><br>📞 Admissions Desk: <a href="tel:${COLLEGE.phone}">${COLLEGE.phone}</a>`
      },
      {
        id: "eligibility",
        cat: "Admissions",
        keys: ["eligibility", "eligible", "criteria", "qualification", "marks", "percentage", "puc", "12th", "aggregate", "minimum"],
        a: `<b>B.E. Eligibility Criteria:</b><br>• Passed 10+2 / 2nd PUC with Physics &amp; Mathematics along with Chemistry, Biotechnology, Biology, Computer Science, or Electronics.<br>• Minimum <b>45% aggregate</b> marks (<b>40%</b> for Karnataka SC/ST and OBC candidates).<br>• Valid rank in KCET or COMEDK entrance test.`
      },
      {
        id: "lateral_entry",
        cat: "Admissions",
        keys: ["lateral", "diploma", "dcet", "second year", "polytechnic", "3rd sem"],
        a: `<b>Diploma Lateral Entry (to 3rd Semester B.E.):</b><br>• 3-Year Polytechnic Diploma holders in an engineering branch with min. <b>45% aggregate</b> (40% for reserved category) are eligible for direct 2nd-year B.E.<br>• Admission via KEA <b>DCET</b> counselling and management quota.`
      },
      {
        id: "cutoffs",
        cat: "Cutoffs & Ranks",
        keys: ["cutoff", "cutoffs", "rank", "ranks", "closing rank", "kcet cutoff", "comedk cutoff", "cse cutoff"],
        a: `<b>Typical KCET Cutoff Ranks (General Merit):</b><br>• <b>CSE / AIML:</b> 28,000 – 58,000<br>• <b>ECE:</b> 45,000 – 85,000<br>• <b>EEE / Mechanical / Civil:</b> Readily available in extended rounds.<br><i>(Check our in-chat <b>🎯 Cutoff Estimator</b> tab to test your rank!)</i>`
      },
      {
        id: "management_quota",
        cat: "Admissions",
        keys: ["management quota", "direct admission", "management seat", "donation", "direct seat", "nri quota", "spot admission"],
        a: `Management quota seats are available across all B.E. branches, MBA, and MCA.<br><br>• <b>Criteria:</b> Min. 45% in 12th/PUC (PCM) + entrance test attendance.<br>• <b>Process:</b> Contact admissions directly: <a href="tel:${COLLEGE.phone}">${COLLEGE.phone}</a> or <a href="mailto:${COLLEGE.email}">${COLLEGE.email}</a>.`
      },
      {
        id: "fee_structure",
        cat: "Fees & Payment",
        keys: ["fee", "fees", "cost", "tuition", "payment", "structure", "annual fee", "how much fee", "semester fee"],
        a: `<b>Fee Structure:</b><br>• <b>Govt. Quota (KCET):</b> Approx. ₹65,000 – ₹95,000/year (as determined by Govt. of Karnataka).<br>• <b>COMEDK:</b> Regulated by the COMEDK fee committee.<br>• <b>Management Quota:</b> Varies by engineering branch (CSE/AIML vs Core).<br><br>Contact the college accounts counter at <a href="tel:${COLLEGE.phone}">${COLLEGE.phone}</a>.`
      },
      {
        id: "documents_required",
        cat: "Admissions",
        keys: ["document", "documents", "certificate", "required", "papers", "verification", "check list"],
        a: `<b>Original Documents Required for Admission:</b><br>1. 10th (SSLC) Marks Card<br>2. 12th / 2nd PUC Marks Card<br>3. KCET / COMEDK / DCET / PGCET Allotment Letter &amp; Fee Challan<br>4. Transfer Certificate (TC)<br>5. 7 Years Study Certificate (for Karnataka quota candidates)<br>6. Caste &amp; Income Certificate (if applicable)<br>7. Migration Certificate (for non-Karnataka/CBSE/ICSE boards)<br>8. Aadhaar Card copy &amp; 6 Passport photos.`
      },
      {
        id: "scholarships",
        cat: "Scholarships",
        keys: ["scholarship", "financial", "aid", "concession", "ssp", "nsp", "vidyasiri", "fee concession", "jindal"],
        a: `RYMEC supports student scholarship applications:<br>• <b>SSP (State Scholarship Portal):</b> Post-matric scholarship for SC, ST, OBC, EWS Karnataka students.<br>• <b>NSP (National Scholarship Portal):</b> Central sector &amp; AICTE Pragati schemes.<br>• <b>Sitaram Jindal Foundation Scholarship</b> &amp; V.V. Sangha community grants.<br>Assistance is provided at the college scholarship desk.`
      },

      // --- Courses, Branches & Departments ---
      {
        id: "courses_offered",
        cat: "Courses & Branches",
        keys: ["course", "courses", "program", "programs", "branch", "branches", "ug", "be", "engineering", "offer", "which branches", "undergraduate"],
        a: `<b>Undergraduate B.E. Degrees (4 Years):</b><br>• Computer Science &amp; Engineering (CSE)<br>• CSE (Artificial Intelligence &amp; Machine Learning - AIML)<br>• CSE (Data Science) &amp; CSE (Cyber Security)<br>• Electronics &amp; Communication Engineering (ECE)<br>• Electrical &amp; Electronics Engineering (EEE)<br>• Mechanical Engineering (ME)<br>• Civil Engineering (CE)<br><br><b>Postgraduate Degrees (2 Years):</b><br>• MBA (${COLLEGE.mbaCode}), MCA (${COLLEGE.mcaCode}), M.Tech (${COLLEGE.mtechCode})<br><br><b>Doctoral:</b> Ph.D. under VTU Research Centres.`
      },
      {
        id: "departments_overview",
        cat: "Departments",
        keys: ["department", "departments", "all departments", "faculty", "academic departments"],
        a: `<b>Academic Departments at RYMEC Ballari:</b><br><br>• <b>CSE</b> – HOD: Dr. H. Girish<br>• <b>AIML</b> – HOD: Dr. D. Sai Madhavi<br>• <b>CSE (Data Science) &amp; CSE (Cyber Security)</b><br>• <b>ECE</b> – HOD: Dr. S. Prabhavathi<br>• <b>EEE</b> – HOD: Dr. S. Kotresh<br>• <b>Mechanical</b> – HOD: Dr. Kori Nagaraj<br>• <b>Civil</b> – HOD: Dr. M. S. Shobha<br>• <b>MBA</b> (Dr. A. Thimmanagouda) &amp; <b>MCA</b> (Dr. T. Hanumantha Reddy)`
      },
      {
        id: "cse_department",
        cat: "Departments",
        keys: ["cse", "computer science", "aiml", "artificial intelligence", "coding", "software", "machine learning"],
        a: `<b>Department of Computer Science &amp; Engineering (CSE &amp; AIML):</b><br>• NBA accredited program.<br>• Modern computer laboratories with high-speed fiber internet and GPU workstations.<br>• Strong placement track record with IT giants (Infosys, TCS, Wipro, Cognizant).<br>• Regular hackathons, coding contests, and NAIN prototype incubation.<br><br>🔗 <a href="${COLLEGE.site}/departments/computer-science-engineering/" target="_blank" rel="noopener">Visit CSE &amp; AIML Department Page</a>`
      },
      {
        id: "ece_department",
        cat: "Departments",
        keys: ["ece", "electronics", "communication", "vlsi", "embedded", "iot"],
        a: `<b>Department of Electronics &amp; Communication (ECE):</b><br>• Established in 1983; NBA accredited.<br>• Advanced VLSI, Embedded Systems, IoT, Microwave, and DSP laboratories.<br>• Prepares students for careers in semiconductors, telecommunications, and software.<br><br>🔗 <a href="${COLLEGE.site}/departments/electronics-communication-engineering/" target="_blank" rel="noopener">Visit ECE Department Page</a>`
      },
      {
        id: "eee_department",
        cat: "Departments",
        keys: ["eee", "electrical", "power systems", "electric vehicle"],
        a: `<b>Department of Electrical &amp; Electronics (EEE):</b><br>• Fully equipped with Power Electronics, AC/DC Machines, and Control Systems labs.<br>• High demand in government utility boards (KPTCL/BESCOM), solar/wind energy, and EV automotive.<br><br>🔗 <a href="${COLLEGE.site}/departments/electrical-electronics-engineering/" target="_blank" rel="noopener">Visit EEE Department Page</a>`
      },
      {
        id: "mech_department",
        cat: "Departments",
        keys: ["mechanical", "mech", "automobile", "thermal", "cad", "cam", "robotics"],
        a: `<b>Department of Mechanical Engineering:</b><br>• Equipped with CNC machines, 3D printers, Heat Transfer, and CAD/CAM simulation software.<br>• Close industry tie-ups with JSW Steel (Vijayanagar) and manufacturing plants.<br><br>🔗 <a href="${COLLEGE.site}/departments/mechanical-engineering/" target="_blank" rel="noopener">Visit Mechanical Department Page</a>`
      },
      {
        id: "civil_department",
        cat: "Departments",
        keys: ["civil", "construction", "survey", "structures", "concrete"],
        a: `<b>Department of Civil Engineering:</b><br>• Robust testing facilities including Material Testing, Highway Engineering, Geotechnical, and Total Station survey labs.<br>• Offers testing and consultancy services for municipal and regional infrastructure projects.<br><br>🔗 <a href="${COLLEGE.site}/departments/civil-engineering/" target="_blank" rel="noopener">Visit Civil Department Page</a>`
      },
      {
        id: "pg_courses",
        cat: "Postgraduate",
        keys: ["pg", "postgraduate", "mtech", "mba", "mca", "masters"],
        a: `<b>Postgraduate Programs:</b><br>• <b>MBA (${COLLEGE.mbaCode}):</b> Dual specializations in Finance, Marketing, and HR.<br>• <b>MCA (${COLLEGE.mcaCode}):</b> 2-Year master degree in software systems, full-stack, and cloud engineering.<br>• <b>M.Tech (${COLLEGE.mtechCode}):</b> Focused technical master degrees.<br>Admissions through Karnataka <b>PGCET / KMAT</b>.`
      },

      // --- Examinations & VTU Rules ---
      {
        id: "exam_system",
        cat: "Examinations",
        keys: ["exam", "exams", "examination", "examinations", "semester", "cie", "see", "scheme", "evaluation", "internal"],
        a: `<b>VTU Exam Evaluation:</b><br>• <b>CIE (Continuous Internal Evaluation):</b> 3 internal assessments, lab records, quizzes, and assignments conducted by college.<br>• <b>SEE (Semester End Examination):</b> State-wide university examinations administered by VTU Belagavi.`
      },
      {
        id: "passing_marks",
        cat: "Examinations",
        keys: ["passing", "pass", "marks required", "minimum marks", "passing criteria", "fail", "backlog"],
        a: `<b>VTU Passing Criteria:</b><br>• Minimum <b>35% to 40%</b> required in the Semester End Exam (SEE).<br>• Combined aggregate (CIE + SEE) of at least <b>40%</b> to pass any theory/lab course.<br>• Backlogs can be cleared in subsequent supplementary / regular VTU exam sessions.`
      },
      {
        id: "attendance_rule",
        cat: "Examinations",
        keys: ["attendance", "shortage", "condonation", "percentage required", "85%", "75%", "strict"],
        a: `• VTU mandates a minimum of <b>85% attendance</b> in each course.<br>• A condonation of up to 10% (down to 75%) may be considered strictly on documented medical grounds.<br>• Students below 75% are <b>detained</b> and prohibited from taking the VTU Semester End Exam.`
      },
      {
        id: "results",
        cat: "Examinations",
        keys: ["result", "results", "marks card", "grade", "sgpa", "cgpa", "usn", "check result"],
        a: `Check your VTU semester results online:<br>🔗 <a href="https://results.vtu.ac.in" target="_blank" rel="noopener">results.vtu.ac.in</a><br><br>Enter your 10-digit <b>University Seat Number (USN)</b> and captcha code to view your grade card.`
      },
      {
        id: "revaluation",
        cat: "Examinations",
        keys: ["revaluation", "reval", "photocopy", "challenge", "retotaling"],
        a: `Students can apply for answer script photocopy and revaluation directly on the VTU exam portal within the timeline specified in university circulars after result announcements.`
      },

      // --- Training & Placements ---
      {
        id: "placements",
        cat: "Placements",
        keys: ["placement", "placements", "job", "recruit", "company", "package", "training", "salary", "recruiter", "hiring"],
        a: `<b>Training &amp; Placement Cell:</b><br>• Dedicated placement center conducting pre-placement training, aptitude practice, coding workshops, and mock interviews from 2nd year onwards.<br>• <b>Key Recruiters:</b> TCS, Infosys, Wipro, Tech Mahindra, Cognizant, SLK Software, Mindtree, JSW Steel, Jindal, HCL, and more.<br><br>🔗 <a href="${COLLEGE.site}/placements/" target="_blank" rel="noopener">Official Placement Cell Page</a>`
      },
      {
        id: "packages",
        cat: "Placements",
        keys: ["package", "highest package", "average package", "salary package", "lpa", "highest salary"],
        a: `• <b>Highest Package:</b> Ranges between <b>₹10 LPA to ₹14 LPA</b>.<br>• <b>Average Package:</b> Typically <b>₹3.5 LPA to ₹4.8 LPA</b>.<br>Multiple job offers are bagged by students across drives every year.`
      },

      // --- Campus Facilities & Life ---
      {
        id: "facilities_overview",
        cat: "Facilities",
        keys: ["facility", "facilities", "amenities", "campus facilities", "campus life"],
        a: `<b>Campus Facilities at RYMEC:</b><br>• Separate Boys &amp; Girls hostels with hygienic mess &amp; Wi-Fi<br>• 100,000+ volume Central &amp; IEEE Digital Library<br>• Ballari city &amp; nearby area college bus fleet<br>• NAIN Startup Incubation Hub (up to ₹3L grant)<br>• Sports stadium, gymnasium, canteen &amp; high-speed Wi-Fi`
      },
      {
        id: "hostel",
        cat: "Hostel & Stay",
        keys: ["hostel", "accommodation", "stay", "room", "mess", "boarding", "boys hostel", "girls hostel", "hostel fee"],
        a: `<b>Hostel Facilities:</b><br>• Separate hostels for <b>Boys</b> and <b>Girls</b> located adjacent to the campus.<br>• Pure vegetarian and non-vegetarian mess facilities with South/North Indian food.<br>• 24/7 security, CCTV monitoring, backup power, Wi-Fi, and reading halls.<br>• <b>Annual Fee:</b> Approx. ₹55,000 to ₹75,000 (including mess, depending on room type).<br><br>🔗 <a href="${COLLEGE.site}/facilities/hostel/" target="_blank" rel="noopener">RYMEC Hostel Facilities</a><br>📞 Warden Contact: <a href="tel:${COLLEGE.phone}">${COLLEGE.phone}</a>`
      },
      {
        id: "transport",
        cat: "Transportation",
        keys: ["transport", "bus", "travel", "commute", "bus route", "bus fee", "college bus"],
        a: `RYMEC maintains a dedicated fleet of college buses operating across Ballari city, Siruguppa road, and surrounding areas. Bus passes are issued at the start of each semester at the transport counter.<br><br>🔗 <a href="${COLLEGE.site}/facilities/transport/" target="_blank" rel="noopener">RYMEC Transportation Routes</a>`
      },
      {
        id: "library",
        cat: "Library",
        keys: ["library", "books", "journal", "digital library", "reading room", "ieee"],
        a: `<b>Central Library:</b><br>• Stocked with over 100,000+ technical volumes and book-bank facilities.<br>• Digital Library section with access to IEEE, Springer, and DELNET e-resources.<br>• Extended reading hall hours during semester examinations.<br>🔗 <a href="${COLLEGE.site}/library/" target="_blank" rel="noopener">Visit Library Portal</a>`
      },
      {
        id: "nain_startup",
        cat: "Innovation & Startups",
        keys: ["startup", "innovation", "nain", "incubation", "entrepreneur", "iic", "funding", "project grant"],
        a: `<b>NAIN (New Age Innovation Network):</b><br>• Supported by Dept. of Electronics, IT &amp; BT, Govt. of Karnataka.<br>• Provides incubation space, expert mentoring, and funding of up to <b>₹3 Lakhs per student project</b> to build prototypes and commercialize startups.<br>• Institution's Innovation Council (IIC) regularly conducts startup workshops.<br><br>🔗 <a href="${COLLEGE.site}/nain/" target="_blank" rel="noopener">RYMEC NAIN Incubation Portal</a>`
      },
      {
        id: "sports_gym",
        cat: "Sports & Amenities",
        keys: ["sports", "gym", "gymnasium", "ground", "cricket", "football", "volleyball", "badminton", "indoor stadium"],
        a: `• Spacious outdoor grounds for Cricket, Football, Volleyball, and Athletics.<br>• Indoor sports arena for Badminton, Table Tennis, and Chess.<br>• Modern student gymnasium for fitness and wellness.<br>• Active participation in VTU university sports tournaments.`
      },
      {
        id: "canteen",
        cat: "Canteen & Food",
        keys: ["canteen", "cafeteria", "food", "lunch", "snacks", "coffee"],
        a: `The campus cafeteria serves hygienic, nutritious South Indian breakfasts, meals, snacks, and beverages at subsidized student rates throughout working hours.`
      },
      {
        id: "wifi_labs",
        cat: "Infrastructure",
        keys: ["wifi", "wi fi", "internet", "lab", "labs", "computer lab", "infrastructure"],
        a: `• High-speed fiber Wi-Fi enabled across academic departments and library.<br>• 15+ modern computer labs equipped with CAD/CAM, MATLAB, and programming suites.<br>• On-campus ATM, conference halls, and a spacious auditorium.`
      },
      {
        id: "events_fest",
        cat: "Events & Fests",
        keys: ["events", "fest", "cultural", "tech fest", "annual day", "sambhrama", "celebration"],
        a: `• <b>Annual College Fests:</b> Cultural extravaganzas (Sambhrama), national-level technical symposiums, hackathons, and robo-wars.<br>• Celebrations for Engineers' Day, Kannada Rajyotsava, and departmental forum activities.<br>Check <a href="${COLLEGE.site}/news-events/" target="_blank" rel="noopener">RYMEC News &amp; Events</a>.`
      },
      {
        id: "uniform_dress",
        cat: "Discipline",
        keys: ["uniform", "dress", "dress code", "clothes", "discipline", "id card"],
        a: `• Students must maintain decent, formal attire within the campus.<br>• Prescribed lab uniform / aprons are compulsory during laboratory and workshop sessions.<br>• Wearing the college identity card (ID) is mandatory at all times on campus.`
      },
      {
        id: "anti_ragging",
        cat: "Safety & Grievance",
        keys: ["ragging", "anti ragging", "safety", "women helpline", "grievance", "harassment"],
        a: `• RYMEC follows a <b>Zero-Tolerance Policy on Ragging</b> in strict compliance with Supreme Court and AICTE directives.<br>• Anti-Ragging committees, flying squads, and a Women's Grievance Cell monitor the campus and hostels 24/7.<br>• Confidential complaints can be registered directly with the Principal.`
      },
      {
        id: "kannada_help",
        cat: "ಕನ್ನಡ ಸಹಾಯ (Kannada)",
        keys: ["kannada", "ಕನ್ನಡ", "namaskara", "ballari"],
        a: `ನಮಸ್ಕಾರ! 👋 ರಾವ್ ಬಹದ್ದೂರ್ ವೈ. ಮಹಾಬಲೇಶ್ವರಪ್ಪ ಇಂಜಿನಿಯರಿಂಗ್ ಕಾಲೇಜು (RYMEC) ಬಳ್ಳಾರಿಯ ವರ್ಚುವಲ್ ಸಹಾಯಕ <b>Ray</b> ಗೆ ಸುಸ್ವಾಗತ.<br><br>ನೀವು ಪ್ರವೇಶ ಪ್ರಕ್ರಿಯೆ (KCET/COMEDK), ಶುಲ್ಕ, ಹಾಸ್ಟೆಲ್, ಮತ್ತು ಉದ್ಯೋಗಾವಕಾಶಗಳ (Placements) ಬಗ್ಗೆ ಯಾವುದೇ ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳಬಹುದು.`
      },
      {
        id: "greetings",
        cat: "Greetings",
        keys: ["hi", "hello", "hey", "namaste", "good morning", "good afternoon", "greetings", "help", "ray", "ask ray", "who are you", "your name"],
        a: `Hello! 👋 I'm <b>Ray</b>, your virtual assistant for <b>RYMEC Ballari</b>.<br><br>I can provide answers on:<br>• <b>Admissions &amp; Cutoffs</b> (KCET: ${COLLEGE.keaCode}, COMEDK: ${COLLEGE.comedkCode})<br>• <b>B.E., M.Tech, MBA, MCA Courses &amp; HODs</b><br>• <b>Fee Structures &amp; Scholarships</b><br>• <b>Hostel &amp; Bus Routes</b><br>• <b>VTU Exams, Results &amp; Passing Rules</b><br>• <b>Placements &amp; Packages</b><br><br>How can I assist you today?`
      },
      {
        id: "thanks",
        cat: "Chitchat",
        keys: ["thank", "thanks", "thank you", "bye", "goodbye", "ok", "okay", "great"],
        a: `You're very welcome! If you have any more questions about RYMEC, just ask. Wishing you all the best! 😊`
      }
    ];

    const QUICK = [
      "CSE HOD",
      "All HODs",
      "Admission process",
      "Courses offered",
      "College code",
      "Fee structure",
      "Cutoff ranks",
      "Placements",
      "Hostel & Mess",
      "VTU Results",
      "Contact & Location"
    ];

    // ================= 3. NLP SEARCH & MATCHING =================
    const STOP_WORDS = new Set([
      "a", "about", "above", "after", "again", "all", "am", "an", "and", "any", "are", "aren't", "as", "at",
      "be", "because", "been", "before", "being", "below", "between", "both", "but", "by",
      "can", "cannot", "could", "did", "do", "does", "doing", "don't", "down", "during",
      "each", "few", "for", "from", "further", "had", "has", "have", "having", "he", "her", "here",
      "hers", "herself", "him", "himself", "his", "how", "i", "if", "in", "into", "is", "it", "its", "itself",
      "let", "me", "more", "most", "my", "myself", "no", "nor", "not", "of", "off", "on", "once", "only",
      "or", "other", "ought", "our", "ours", "ourselves", "out", "over", "own", "same", "she",
      "should", "so", "some", "such", "than", "that", "the", "their", "theirs", "them", "themselves",
      "then", "there", "these", "they", "this", "those", "through", "to", "too", "under", "until",
      "up", "very", "was", "we", "were", "what", "when", "where", "which", "while", "who", "whom",
      "why", "with", "would", "you", "your", "yours", "yourself", "yourselves",
      "tell", "give", "want", "know", "please", "kindly", "detail", "details", "info", "information",
      "need", "say", "show", "much", "many", "good", "available"
    ]);

    const SYNONYMS = {
      cost: "fee", fees: "fee", pricing: "fee", tuition: "fee", payment: "fee", charges: "fee",
      branch: "branch", branches: "branch", stream: "branch", dept: "department", depts: "department",
      marks: "result", score: "result", grade: "result", grades: "result", gpa: "result", usn: "result",
      cutoff: "cutoff", cutoffs: "cutoff", rank: "cutoff", ranks: "cutoff",
      rooms: "hostel", room: "hostel", dorm: "hostel", dormitory: "hostel", stay: "hostel", mess: "hostel",
      food: "canteen", lunch: "canteen", dinner: "hostel", breakfast: "canteen",
      bus: "transport", buses: "transport", travel: "transport", commute: "transport", route: "transport",
      reach: "location", directions: "location", railway: "location", station: "location",
      jobs: "placement", job: "placement", package: "package", packages: "package", salary: "package",
      kcet: "kcet", cet: "kcet", kea: "kcet", comedk: "comedk", pgcet: "pgcet", dcet: "dcet",
      code: "code", uniform: "uniform", timing: "timing", timings: "timing", hours: "timing",
      exam: "exam", exams: "exam", examination: "exam", examinations: "exam",
      facility: "facilities", facilities: "facilities", amenities: "facilities"
    };

    function stem(w) {
      return w.replace(/(ing|edly|ed|ies|es|s|ment|tion|tions|able|ible|al|ity|ly)$/, "").trim();
    }
    function cleanWord(w) {
      return w.toLowerCase().replace(/[^a-z0-9]/g, "");
    }
    function lev(a, b) {
      if (a === b) return 0;
      const la = a.length, lb = b.length;
      if (Math.abs(la - lb) > 2) return 99;
      const m = Array.from({ length: la + 1 }, (_, i) => [i]);
      for (let j = 1; j <= lb; j++) m[0][j] = j;
      for (let i = 1; i <= la; i++) {
        for (let j = 1; j <= lb; j++) {
          m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        }
      }
      return m[la][lb];
    }

    function offlineAnswer(q) {
      if (!q || !q.trim()) return { html: "", suggestions: null };
      const rawLower = q.toLowerCase();

      // High-precision direct intent matchers for HODs & leadership
      if ((rawLower.includes("hod") || rawLower.includes("head")) && (rawLower.includes("cse") || rawLower.includes("computer science") || rawLower.includes("comp sci"))) {
        const cseFaq = FAQS.find(f => f.id === "hod_cse");
        if (cseFaq) return { html: cseFaq.a, suggestions: ["All HODs", "CSE Department", "Placements", "Contact"] };
      }
      if ((rawLower.includes("hod") || rawLower.includes("head")) && (rawLower.includes("aiml") || rawLower.includes("ai & ml") || rawLower.includes("ai/ml") || rawLower.includes("artificial intelligence"))) {
        const aimlFaq = FAQS.find(f => f.id === "hod_aiml");
        if (aimlFaq) return { html: aimlFaq.a, suggestions: ["All HODs", "AIML Department", "Placements", "Contact"] };
      }
      if ((rawLower.includes("hod") || rawLower.includes("head")) && (rawLower.includes("ece") || rawLower.includes("electronics") || rawLower.includes("communication"))) {
        const eceFaq = FAQS.find(f => f.id === "hod_ece");
        if (eceFaq) return { html: eceFaq.a, suggestions: ["All HODs", "ECE Department", "Placements", "Contact"] };
      }
      if ((rawLower.includes("hod") || rawLower.includes("head")) && (rawLower.includes("eee") || rawLower.includes("electrical"))) {
        const eeeFaq = FAQS.find(f => f.id === "hod_eee");
        if (eeeFaq) return { html: eeeFaq.a, suggestions: ["All HODs", "EEE Department", "Placements", "Contact"] };
      }
      if ((rawLower.includes("hod") || rawLower.includes("head")) && (rawLower.includes("mech") || rawLower.includes("mechanical"))) {
        const mechFaq = FAQS.find(f => f.id === "hod_mech");
        if (mechFaq) return { html: mechFaq.a, suggestions: ["All HODs", "Mechanical Department", "Placements", "Contact"] };
      }
      if ((rawLower.includes("hod") || rawLower.includes("head")) && rawLower.includes("civil")) {
        const civilFaq = FAQS.find(f => f.id === "hod_civil");
        if (civilFaq) return { html: civilFaq.a, suggestions: ["All HODs", "Civil Department", "Placements", "Contact"] };
      }
      if ((rawLower.includes("hod") || rawLower.includes("head")) && rawLower.includes("mba")) {
        const mbaFaq = FAQS.find(f => f.id === "hod_mba");
        if (mbaFaq) return { html: mbaFaq.a, suggestions: ["All HODs", "MBA Department", "Placements", "Contact"] };
      }
      if ((rawLower.includes("hod") || rawLower.includes("head")) && rawLower.includes("mca")) {
        const mcaFaq = FAQS.find(f => f.id === "hod_mca");
        if (mcaFaq) return { html: mcaFaq.a, suggestions: ["All HODs", "MCA Department", "Placements", "Contact"] };
      }
      if (rawLower.includes("all hod") || rawLower.includes("list of hod") || (rawLower.includes("who") && rawLower.includes("hods"))) {
        const allHodsFaq = FAQS.find(f => f.id === "all_hods");
        if (allHodsFaq) return { html: allHodsFaq.a, suggestions: ["Principal", "CSE HOD", "Placements", "Contact"] };
      }
      if (rawLower.includes("tpo") || rawLower.includes("placement officer") || (rawLower.includes("placement") && (rawLower.includes("head") || rawLower.includes("dean") || rawLower.includes("incharge")))) {
        const tpoFaq = FAQS.find(f => f.id === "placement_officer");
        if (tpoFaq) return { html: tpoFaq.a, suggestions: ["Placements", "Highest Package", "Contact"] };
      }
      if (rawLower.includes("vice principal") || rawLower.includes("vp")) {
        const vpFaq = FAQS.find(f => f.id === "vice_principal");
        if (vpFaq) return { html: vpFaq.a, suggestions: ["Principal", "All HODs", "Contact"] };
      }
      if (rawLower.includes("principal") || (rawLower.includes("head") && (rawLower.includes("college") || rawLower.includes("institution")))) {
        const prinFaq = FAQS.find(f => f.id === "principal");
        if (prinFaq) return { html: prinFaq.a, suggestions: ["Vice Principal", "All HODs", "Contact"] };
      }

      const rawTokens = rawLower.replace(/[^a-z0-9\s]/g, " ").split(/\s+/).map(cleanWord).filter(Boolean);
      const mapped = rawTokens.map(t => (STOP_WORDS.has(t) ? "" : SYNONYMS[t] || SYNONYMS[stem(t)] || t));

      const scored = [];
      FAQS.forEach(faq => {
        let score = 0;
        let matchedKeys = 0;
        faq.keys.forEach(key => {
          const keyClean = key.toLowerCase();
          if (keyClean.includes(" ")) {
            if (rawLower.includes(keyClean)) {
              score += 12;
              matchedKeys++;
            }
          } else {
            const keyStem = stem(keyClean);
            let tokenMatched = false;
            for (let i = 0; i < rawTokens.length; i++) {
              const raw = rawTokens[i];
              const mapWord = mapped[i] || raw;
              if (STOP_WORDS.has(raw) && raw !== keyClean) continue;
              if (raw === keyClean || mapWord === keyClean) {
                score += 6;
                tokenMatched = true;
                break;
              } else if (stem(raw) === keyStem || stem(mapWord) === keyStem) {
                score += 5;
                tokenMatched = true;
                break;
              } else if (keyClean.length > 3 && lev(raw, keyClean) <= 1) {
                score += 3;
                tokenMatched = true;
                break;
              }
            }
            if (tokenMatched) matchedKeys++;
          }
        });
        if (matchedKeys > 1) score += matchedKeys * 3;
        if (score > 0) scored.push({ faq, score });
      });

      scored.sort((a, b) => b.score - a.score);

      if (scored.length > 0 && scored[0].score >= 5) {
        return { html: scored[0].faq.a, suggestions: null };
      }

      const suggestionList = scored.slice(0, 3).map(s => s.faq.cat);
      const fallbackSuggestions = Array.from(
        new Set(suggestionList.concat(["Admission process", "Courses offered", "Placements", "Contact & Location"]))
      ).slice(0, 4);

      return {
        html: `I don't have that exact answer in my offline database, but I can assist with Admissions, Cutoffs, Courses, Hostels, and Placements.<br><br>💡 <i>Tip: You can enable <b>AI Mode</b> in ⚙️ Settings with a free Gemini API key to ask literally any detailed question!</i><br><br>Or contact the office: 📞 <a href="tel:${COLLEGE.phone}">${COLLEGE.phone}</a>.`,
        suggestions: fallbackSuggestions
      };
    }

    // ================= 4. GEMINI GENERATIVE AI =================
    async function callGeminiAI(userQuery, apiKey) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;
      const payload = {
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `${AI_SYSTEM_PROMPT}\n\nUser Question: ${userQuery}\n\nPlease answer the question accurately for RYMEC College:`
              }
            ]
          }
        ]
      };
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error?.message || `HTTP ${res.status}`);
      }
      const data = await res.json();
      let text = data.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I could not generate a response.";
      text = text
        .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")
        .replace(/\*(.*?)\*/g, "<i>$1</i>")
        .replace(/^\s*[-•]\s+(.*)$/gm, "• $1<br>")
        .replace(/\n\n/g, "<br><br>")
        .replace(/\n/g, "<br>");
      return text;
    }

    // ================= 5. WEB AUDIO CHIMES =================
    let audioCtx = null;
    let micActive = false;
    function getAudioCtx() {
      if (!audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) audioCtx = new AudioContext();
      }
      if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
      return audioCtx;
    }

    function playTone(type) {
      if (micActive || safeStore.get("ryb_sound") === "off") return;
      if ("speechSynthesis" in window && window.speechSynthesis.speaking) return;
      try {
        const ctx = getAudioCtx();
        if (!ctx) return;
        const triggerTone = () => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);

          const now = ctx.currentTime;
          if (type === "send") {
            osc.frequency.setValueAtTime(440, now);
            osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
            gain.gain.setValueAtTime(0.08, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
            osc.start(now);
            osc.stop(now + 0.12);
          } else {
            osc.frequency.setValueAtTime(600, now);
            osc.frequency.setValueAtTime(800, now + 0.08);
            gain.gain.setValueAtTime(0.08, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
            osc.start(now);
            osc.stop(now + 0.2);
          }
        };

        if (ctx.state === "suspended" && typeof ctx.resume === "function") {
          ctx.resume().then(triggerTone).catch(() => {});
        } else {
          triggerTone();
        }
      } catch (e) {}
    }

    // ================= 6. TEXT-TO-SPEECH (MALE VOICE ONLY) =================
    let cachedVoices = [];
    function loadVoices() {
      if ("speechSynthesis" in window) {
        const v = window.speechSynthesis.getVoices();
        if (v && v.length > 0) cachedVoices = v;
      }
    }
    if ("speechSynthesis" in window) {
      loadVoices();
      if (typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    }

    function pickMaleVoice() {
      const voices = cachedVoices.length ? cachedVoices : (window.speechSynthesis ? window.speechSynthesis.getVoices() : []);
      if (!voices || !voices.length) return null;

      const femalePattern = /(heera|neerja|veena|lekha|priya|kavya|zira|hazel|susan|samantha|victoria|karen|tessa|moira|fiona|jenny|aria|natasha|sonia|libby|female|woman)/i;
      const malePattern = /\b(ravi|prabhat|david|mark|george|daniel|ryan|guy|alex|fred|aaron|arthur|oliver|william|james|thomas|andrew|christopher|brian|eric|steven|google uk english male|male)\b/i;

      return (
        voices.find(v => /^en[-_]IN$/i.test(v.lang) && malePattern.test(v.name) && !femalePattern.test(v.name)) ||
        voices.find(v => /^en[-_]/i.test(v.lang) && malePattern.test(v.name) && !femalePattern.test(v.name)) ||
        voices.find(v => /^en[-_]IN$/i.test(v.lang) && !femalePattern.test(v.name)) ||
        voices.find(v => /^en[-_]/i.test(v.lang) && !femalePattern.test(v.name)) ||
        voices.find(v => !femalePattern.test(v.name)) ||
        voices[0]
      );
    }

    function stopVoiceOutput() {
      try {
        if ("speechSynthesis" in window) {
          window.speechSynthesis.cancel();
        }
      } catch (e) {}
    }

    function speakText(text) {
      if (micActive) return;
      if (!("speechSynthesis" in window)) {
        alert("Text-to-speech is not supported in this browser.");
        return;
      }
      stopVoiceOutput();
      try {
        if (window.speechSynthesis.paused) window.speechSynthesis.resume();
      } catch (e) {}

      const cleanText = text
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;/gi, " ")
        .replace(/&amp;/gi, "&")
        .replace(/https?:\/\/\S+/gi, "")
        .replace(/[\u{1F300}-\u{1FAFF}]/gu, "")
        .replace(/\s+/g, " ")
        .trim();

      if (!cleanText) return;

      const utterance = new SpeechSynthesisUtterance(cleanText);
      const chosenVoice = pickMaleVoice();
      if (chosenVoice) {
        utterance.voice = chosenVoice;
        utterance.lang = chosenVoice.lang || "en-IN";
      } else {
        utterance.lang = "en-IN";
      }
      utterance.rate = 1.0;
      utterance.pitch = 0.88;
      utterance.onerror = () => {
        console.warn("Ray voice narration could not start.");
      };
      window.speechSynthesis.speak(utterance);
    }

    // ================= 7. STYLES & ORIGINAL "ASK RAY" UI =================
    const css = `
      :root {
        --ryb-primary: #0b3d91;
        --ryb-primary-dark: #072863;
        --ryb-primary-light: #1e5cb3;
        --ryb-bg: #ffffff;
        --ryb-surface: #f7f9fc;
        --ryb-text: #1e293b;
        --ryb-text-muted: #64748b;
        --ryb-border: #e2e8f0;
        --ryb-bot-msg: #ffffff;
        --ryb-bot-border: #e2e8f0;
      }
      .ryb-dark {
        --ryb-primary: #1d4ed8;
        --ryb-primary-dark: #1e3a8a;
        --ryb-primary-light: #3b82f6;
        --ryb-bg: #0f172a;
        --ryb-surface: #1e293b;
        --ryb-text: #f1f5f9;
        --ryb-text-muted: #94a3b8;
        --ryb-border: #334155;
        --ryb-bot-msg: #1e293b;
        --ryb-bot-border: #334155;
      }
      #ryb-launcher {
        position: fixed;
        bottom: calc(20px + env(safe-area-inset-bottom, 0px));
        right: calc(20px + env(safe-area-inset-right, 0px));
        z-index: 999999;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      }
      #ryb-ask-title {
        background: #1f2937;
        color: #ffffff;
        padding: 6px 14px;
        border-radius: 999px;
        font-size: 12.5px;
        font-weight: 600;
        letter-spacing: 0.2px;
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.28);
        cursor: pointer;
        white-space: nowrap;
        border: 1px solid rgba(255, 255, 255, 0.14);
        transition: transform 0.2s ease, background 0.2s ease;
      }
      #ryb-ask-title:hover {
        background: #111827;
        transform: translateY(-2px);
      }
      #ryb-btn {
        position: relative;
        width: 62px;
        height: 62px;
        border-radius: 50%;
        background: radial-gradient(circle at 32% 30%, #4ade80, #16a34a 65%, #15803d 100%);
        color: #fff;
        font-size: 26px;
        border: 2px solid rgba(255, 255, 255, 0.85);
        cursor: pointer;
        box-shadow: 0 6px 22px rgba(22, 163, 74, 0.45), 0 0 0 6px rgba(34, 197, 94, 0.18);
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 0.2s ease, box-shadow 0.2s ease;
      }
      #ryb-btn::before,
      #ryb-btn::after {
        content: "";
        position: absolute;
        inset: -8px;
        border-radius: 50%;
        border: 1.5px solid rgba(34, 197, 94, 0.4);
        animation: ryb-ring 2.6s ease-out infinite;
        pointer-events: none;
      }
      #ryb-btn::after {
        inset: -14px;
        border-color: rgba(34, 197, 94, 0.22);
        animation-delay: 1.3s;
      }
      @keyframes ryb-ring {
        0% { transform: scale(0.92); opacity: 0.85; }
        100% { transform: scale(1.22); opacity: 0; }
      }
      #ryb-btn:hover {
        transform: scale(1.08);
        box-shadow: 0 10px 28px rgba(22, 163, 74, 0.55), 0 0 0 8px rgba(34, 197, 94, 0.22);
      }
      #ryb-badge {
        position: absolute;
        top: -2px;
        right: -2px;
        width: 20px;
        height: 20px;
        background: #ef4444;
        color: #fff;
        font-size: 11px;
        font-weight: bold;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 2px solid #fff;
        z-index: 2;
      }
      #ryb-box {
        position: fixed;
        bottom: 96px;
        right: 24px;
        width: 410px;
        max-width: calc(100vw - 32px);
        height: 600px;
        max-height: 84vh;
        background: var(--ryb-bg);
        color: var(--ryb-text);
        border-radius: 16px;
        box-shadow: 0 16px 48px rgba(0, 0, 0, 0.25);
        display: none;
        flex-direction: column;
        overflow: hidden;
        z-index: 999999;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        border: 1px solid var(--ryb-border);
        animation: ryb-fade-in 0.25s ease-out;
        transition: width 0.25s ease, height 0.25s ease;
      }
      #ryb-box.ryb-fullscreen {
        width: 95vw;
        height: 94vh;
        max-width: 95vw;
        max-height: 94vh;
        bottom: 3vh;
        right: 2.5vw;
        border-radius: 12px;
      }
      @media (max-width: 768px) {
        #ryb-box {
          position: fixed !important;
          top: 0 !important;
          left: 0 !important;
          right: 0 !important;
          bottom: 0 !important;
          width: 100vw !important;
          height: 100% !important;
          max-width: 100vw !important;
          max-height: 100dvh !important;
          border-radius: 0 !important;
          border: none !important;
          z-index: 1000000 !important;
        }
        #ryb-head {
          padding: calc(12px + env(safe-area-inset-top, 0px)) 14px 12px 14px !important;
        }
        #ryb-in {
          font-size: 16px !important;
        }
        #ryb-send {
          min-width: 48px;
          min-height: 48px;
        }
        #ryb-launcher {
          bottom: calc(16px + env(safe-area-inset-bottom, 0px)) !important;
          right: calc(16px + env(safe-area-inset-right, 0px)) !important;
        }
        #ryb-btn {
          width: 58px !important;
          height: 58px !important;
        }
        #ryb-ask-title {
          font-size: 12px !important;
          padding: 5px 12px !important;
        }
        .ryb-tab {
          padding: 10px 4px !important;
          font-size: 11.5px !important;
          touch-action: manipulation;
        }
        #ryb-form {
          padding-bottom: env(safe-area-inset-bottom, 0px);
        }
      }
      @keyframes ryb-fade-in {
        from { opacity: 0; transform: translateY(14px); }
        to { opacity: 1; transform: translateY(0); }
      }
      #ryb-head {
        background: linear-gradient(135deg, var(--ryb-primary), var(--ryb-primary-dark));
        color: #fff;
        padding: 10px 14px;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      #ryb-head-title {
        font-weight: 700;
        font-size: 14.5px;
        line-height: 1.25;
      }
      #ryb-head-title small {
        display: flex;
        align-items: center;
        gap: 6px;
        font-weight: normal;
        font-size: 11px;
        opacity: 0.9;
        margin-top: 2px;
      }
      .ryb-dot {
        width: 7px;
        height: 7px;
        background: #34d399;
        border-radius: 50%;
        display: inline-block;
        box-shadow: 0 0 6px #34d399;
      }
      .ryb-head-actions {
        display: flex;
        gap: 4px;
        align-items: center;
      }
      .ryb-hbtn {
        background: transparent;
        border: none;
        color: #ffffff;
        font-size: 14px;
        padding: 4px 6px;
        border-radius: 5px;
        cursor: pointer;
        transition: background 0.15s;
      }
      .ryb-hbtn:hover {
        background: rgba(255, 255, 255, 0.2);
      }
      #ryb-action-bar {
        display: flex;
        align-items: center;
        justify-content: space-around;
        background: var(--ryb-surface);
        border-bottom: 1px solid var(--ryb-border);
        padding: 6px 10px;
        font-size: 11.5px;
      }
      .ryb-act-link {
        display: flex;
        align-items: center;
        gap: 4px;
        color: var(--ryb-primary);
        text-decoration: none;
        font-weight: 600;
        padding: 3px 6px;
        border-radius: 6px;
        transition: background 0.15s;
      }
      .ryb-act-link:hover {
        background: rgba(11, 61, 145, 0.1);
      }
      #ryb-tabs {
        display: flex;
        background: var(--ryb-bg);
        border-bottom: 1px solid var(--ryb-border);
        padding: 0 8px;
      }
      .ryb-tab {
        flex: 1;
        text-align: center;
        padding: 8px 4px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        color: var(--ryb-text-muted);
        border-bottom: 2px solid transparent;
        transition: all 0.2s;
      }
      .ryb-tab.active {
        color: var(--ryb-primary);
        border-bottom: 2px solid var(--ryb-primary);
      }
      .ryb-tab-pane {
        display: none;
        flex: 1;
        overflow-y: auto;
        padding: 14px;
        background: var(--ryb-surface);
      }
      .ryb-tab-pane.active {
        display: flex;
        flex-direction: column;
      }
      #ryb-msgs {
        flex: 1;
        overflow-y: auto;
        padding: 12px;
        scroll-behavior: smooth;
      }
      .ryb-m {
        max-width: 86%;
        padding: 10px 14px;
        margin: 8px 0;
        border-radius: 14px;
        font-size: 13.5px;
        line-height: 1.48;
        word-wrap: break-word;
        position: relative;
      }
      .ryb-bot {
        background: var(--ryb-bot-msg);
        color: var(--ryb-text);
        border: 1px solid var(--ryb-bot-border);
        border-bottom-left-radius: 4px;
        box-shadow: 0 2px 5px rgba(0, 0, 0, 0.04);
      }
      .ryb-user {
        background: var(--ryb-primary);
        color: #ffffff;
        margin-left: auto;
        border-bottom-right-radius: 4px;
      }
      .ryb-bot a {
        color: var(--ryb-primary);
        font-weight: 600;
        text-decoration: underline;
      }
      .ryb-m-meta {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 6px;
        margin-top: 5px;
        font-size: 10.5px;
        color: var(--ryb-text-muted);
      }
      .ryb-m-btn {
        background: none;
        border: none;
        cursor: pointer;
        color: var(--ryb-text-muted);
        padding: 0 2px;
        font-size: 11px;
      }
      .ryb-m-btn:hover {
        color: var(--ryb-primary);
      }
      .ryb-tag {
        display: inline-block;
        font-size: 10px;
        background: #e0e7ff;
        color: #3730a3;
        padding: 1px 6px;
        border-radius: 4px;
        margin-bottom: 5px;
        font-weight: 600;
      }
      .ryb-typing {
        font-style: italic;
        color: var(--ryb-text-muted);
      }
      .ryb-sugg-wrap {
        margin-top: 8px;
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
      }
      .ryb-sugg-btn {
        background: #eef4ff;
        border: 1px solid #c7d9f8;
        color: #0b3d91;
        border-radius: 12px;
        padding: 4px 10px;
        font-size: 11.5px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.15s ease;
      }
      .ryb-sugg-btn:hover {
        background: #0b3d91;
        color: #ffffff;
      }
      #ryb-quick {
        padding: 6px 10px;
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
        background: var(--ryb-bg);
        border-top: 1px solid var(--ryb-border);
        max-height: 80px;
        overflow-y: auto;
      }
      #ryb-quick button {
        border: 1px solid var(--ryb-primary);
        color: var(--ryb-primary);
        background: rgba(11, 61, 145, 0.06);
        border-radius: 14px;
        padding: 4px 9px;
        font-size: 11px;
        font-weight: 500;
        cursor: pointer;
        white-space: nowrap;
        transition: all 0.15s;
      }
      #ryb-quick button:hover {
        background: var(--ryb-primary);
        color: #ffffff;
      }
      #ryb-form {
        display: flex;
        border-top: 1px solid var(--ryb-border);
        background: var(--ryb-bg);
        align-items: center;
      }
      #ryb-in {
        flex: 1;
        border: none;
        padding: 12px 14px;
        font-size: 13.5px;
        outline: none;
        background: transparent;
        color: var(--ryb-text);
      }
      #ryb-mic {
        background: transparent;
        border: none;
        font-size: 17px;
        padding: 0 10px;
        cursor: pointer;
        color: var(--ryb-text-muted);
        transition: color 0.15s, transform 0.15s;
      }
      #ryb-mic.listening {
        color: #ef4444;
        animation: ryb-pulse 1s infinite alternate;
      }
      @keyframes ryb-pulse {
        from { transform: scale(1); }
        to { transform: scale(1.25); }
      }
      #ryb-send {
        background: var(--ryb-primary);
        color: #ffffff;
        border: none;
        padding: 0 18px;
        height: 48px;
        cursor: pointer;
        font-size: 15px;
        transition: background 0.15s;
      }
      #ryb-send:hover {
        background: var(--ryb-primary-dark);
      }
      #ryb-settings-modal {
        display: none;
        background: var(--ryb-bg);
        border-bottom: 1px solid var(--ryb-border);
        padding: 12px 14px;
        font-size: 12px;
      }
      #ryb-settings-modal input {
        width: 100%;
        padding: 7px 9px;
        margin-top: 4px;
        border: 1px solid var(--ryb-border);
        border-radius: 6px;
        font-size: 12px;
        box-sizing: border-box;
        background: var(--ryb-surface);
        color: var(--ryb-text);
      }
      .ryb-kb-search {
        width: 100%;
        padding: 8px 12px;
        border: 1px solid var(--ryb-border);
        border-radius: 8px;
        font-size: 12.5px;
        margin-bottom: 12px;
        box-sizing: border-box;
        background: var(--ryb-bg);
        color: var(--ryb-text);
      }
      .ryb-kb-item {
        background: var(--ryb-bg);
        border: 1px solid var(--ryb-border);
        border-radius: 8px;
        padding: 10px 12px;
        margin-bottom: 8px;
        cursor: pointer;
        transition: border 0.15s;
      }
      .ryb-kb-item:hover {
        border-color: var(--ryb-primary);
      }
      .ryb-kb-title {
        font-weight: 600;
        color: var(--ryb-primary);
        font-size: 13px;
        margin-bottom: 4px;
      }
      .ryb-calc-card, .ryb-enq-card {
        background: var(--ryb-bg);
        border: 1px solid var(--ryb-border);
        border-radius: 10px;
        padding: 14px;
        font-size: 12.5px;
      }
      .ryb-calc-card input, .ryb-calc-card select,
      .ryb-enq-card input, .ryb-enq-card select {
        width: 100%;
        padding: 8px 10px;
        margin: 6px 0 12px 0;
        border: 1px solid var(--ryb-border);
        border-radius: 6px;
        box-sizing: border-box;
        background: var(--ryb-surface);
        color: var(--ryb-text);
      }
      .ryb-calc-btn {
        width: 100%;
        background: var(--ryb-primary);
        color: #fff;
        border: none;
        padding: 9px;
        border-radius: 6px;
        font-weight: 600;
        cursor: pointer;
      }
      .ryb-calc-res {
        margin-top: 12px;
        padding: 10px;
        background: var(--ryb-surface);
        border-radius: 8px;
        display: none;
      }
    `;

    const styleEl = document.createElement("style");
    styleEl.id = "ryb-style";
    styleEl.textContent = css;
    document.head.appendChild(styleEl);

    // ================= 8. INJECT ORIGINAL "ASK RAY" UI =================
    document.body.insertAdjacentHTML(
      "beforeend",
      `
      <!-- Floating Launcher with "Ask Ray" Title Above -->
      <div id="ryb-launcher">
        <div id="ryb-ask-title" role="button" tabindex="0" aria-label="Ask Ray">Ask Ray</div>
        <button id="ryb-btn" aria-label="Open Ray - RYMEC Chat">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
            <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
            <line x1="12" y1="19" x2="12" y2="22"/>
          </svg>
          <span id="ryb-badge">1</span>
        </button>
      </div>

      <!-- Main Chat Window -->
      <div id="ryb-box" role="dialog" aria-label="Ask Ray - RYMEC Support Chatbot">
        <div id="ryb-head">
          <div id="ryb-head-title">
            Ask Ray &bull; RYMEC
            <small><span class="ryb-dot"></span> <span id="ryb-mode-status">Ray AI &bull; Smart College Mode</span></small>
          </div>
          <div class="ryb-head-actions">
            <button class="ryb-hbtn" id="ryb-clear-head-btn" title="Clear Asked Questions &amp; Reset Chat" style="background:rgba(255,255,255,0.18);font-size:11.5px;padding:3px 7px;border-radius:5px;font-weight:600;">🗑️ Clear</button>
            <button class="ryb-hbtn" id="ryb-tts-btn" title="Toggle Voice Output (TTS)">🔇</button>
            <button class="ryb-hbtn" id="ryb-theme-btn" title="Toggle Dark/Light Mode">🌙</button>
            <button class="ryb-hbtn" id="ryb-full-btn" title="Toggle Fullscreen">⛶</button>
            <button class="ryb-hbtn" id="ryb-settings-btn" title="AI Settings">⚙️</button>
            <button class="ryb-hbtn" id="ryb-x" title="Close Chat" style="font-size:16px;padding:2px 8px;">✕</button>
          </div>
        </div>

        <div id="ryb-action-bar">
          <a class="ryb-act-link" href="tel:${COLLEGE.phone}">📞 Call Office</a>
          <a class="ryb-act-link" href="${COLLEGE.mapsUrl}" target="_blank" rel="noopener">📍 Route Map</a>
          <a class="ryb-act-link" href="${COLLEGE.site}" target="_blank" rel="noopener">🌐 rymec.edu.in</a>
          <button class="ryb-m-btn" id="ryb-export-btn" title="Download Chat History">📥 Export</button>
          <button class="ryb-m-btn" id="ryb-clear-btn" title="Clear Conversation">🗑️ Clear</button>
        </div>

        <div id="ryb-settings-modal">
          <b>🤖 Enable Gemini Generative AI:</b>
          <p style="margin:4px 0;color:var(--ryb-text-muted);">Paste a free Google Gemini API Key to answer complex queries conversationally:</p>
          <input id="ryb-api-key" type="password" placeholder="Paste AI Studio API Key here...">
          <div style="margin-top:6px;display:flex;justify-content:space-between;align-items:center;">
            <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener" style="color:var(--ryb-primary);font-size:11px;">Get Free Key ↗</a>
            <button id="ryb-save-key" type="button" style="background:var(--ryb-primary);color:#fff;border:none;padding:4px 10px;border-radius:4px;cursor:pointer;font-size:11px;">Save Settings</button>
          </div>
        </div>

        <div id="ryb-tabs">
          <div class="ryb-tab active" data-tab="tab-chat">💬 Chat</div>
          <div class="ryb-tab" data-tab="tab-kb">📚 Directory</div>
          <div class="ryb-tab" data-tab="tab-calc">🎯 Cutoff Estimator</div>
          <div class="ryb-tab" data-tab="tab-enq">📝 Enquiry</div>
        </div>

        <div id="tab-chat" class="ryb-tab-pane active" style="padding:0;display:flex;flex-direction:column;flex:1;overflow:hidden;">
          <div id="ryb-msgs"></div>
          <div id="ryb-quick">
            ${QUICK.map(q => `<button type="button">${q}</button>`).join("")}
          </div>
          <form id="ryb-form">
            <input id="ryb-in" placeholder="Ask about cutoff, admissions, fees, hostel..." autocomplete="off">
            <button id="ryb-mic" type="button" title="Speak question">🎙️</button>
            <button id="ryb-send" type="submit" aria-label="Send message">➤</button>
          </form>
        </div>

        <div id="tab-kb" class="ryb-tab-pane">
          <input class="ryb-kb-search" id="ryb-kb-search" placeholder="🔍 Search topics (e.g. fees, hostel, cse)...">
          <div id="ryb-kb-list">
            ${FAQS.map(
              f => `
              <div class="ryb-kb-item" data-id="${f.id}">
                <div class="ryb-kb-title">${f.cat}</div>
                <div style="font-size:12px;color:var(--ryb-text-muted);">${f.keys.slice(0, 4).join(", ")}...</div>
              </div>`
            ).join("")}
          </div>
        </div>

        <div id="tab-calc" class="ryb-tab-pane">
          <div class="ryb-calc-card">
            <h4 style="margin:0 0 8px 0;color:var(--ryb-primary);">🎯 RYMEC Branch Estimator</h4>
            <p style="margin:0 0 10px 0;color:var(--ryb-text-muted);font-size:11.5px;">Check which branches you are likely eligible for based on previous KCET trends:</p>
            <label><b>KCET Rank:</b></label>
            <input id="calc-rank" type="number" placeholder="e.g. 42000">
            <label><b>Category:</b></label>
            <select id="calc-cat">
              <option value="GM">General Merit (GM)</option>
              <option value="OBC">OBC (2A / 2B / 3A / 3B)</option>
              <option value="SCST">SC / ST / Cat-1</option>
            </select>
            <label><b>12th / 2nd PUC PCM %:</b></label>
            <input id="calc-pcm" type="number" placeholder="e.g. 78">
            <button class="ryb-calc-btn" id="calc-submit" type="button">Check Eligibility</button>
            <div class="ryb-calc-res" id="calc-res"></div>
          </div>
        </div>

        <div id="tab-enq" class="ryb-tab-pane">
          <div class="ryb-enq-card">
            <h4 style="margin:0 0 6px 0;color:var(--ryb-primary);">📝 Admission Enquiry</h4>
            <p style="margin:0 0 10px 0;color:var(--ryb-text-muted);font-size:11.5px;">Leave your contact info to get connected with the RYMEC admission desk:</p>
            <form id="enq-form">
              <label><b>Student Name:</b></label>
              <input id="enq-name" required placeholder="Your full name">
              <label><b>Phone Number:</b></label>
              <input id="enq-phone" type="tel" required placeholder="10-digit mobile number">
              <label><b>Interested Branch / Program:</b></label>
              <select id="enq-branch">
                <option value="B.E. Computer Science (CSE)">B.E. Computer Science (CSE)</option>
                <option value="B.E. AIML">B.E. AI &amp; Machine Learning</option>
                <option value="B.E. Electronics &amp; Communication">B.E. Electronics &amp; Communication (ECE)</option>
                <option value="B.E. Electrical &amp; Electronics">B.E. Electrical &amp; Electronics (EEE)</option>
                <option value="B.E. Mechanical Engineering">B.E. Mechanical Engineering</option>
                <option value="B.E. Civil Engineering">B.E. Civil Engineering</option>
                <option value="MBA / MCA / M.Tech">Postgraduate (MBA / MCA / M.Tech)</option>
              </select>
              <button class="ryb-calc-btn" type="submit">Submit Enquiry</button>
            </form>
            <div id="enq-res" style="margin-top:10px;font-size:12px;color:#16a34a;display:none;"></div>
          </div>
        </div>
      </div>`
    );

    // ================= 9. ELEMENT HOOKS & CONTROLLERS =================
    const box = document.getElementById("ryb-box");
    const msgs = document.getElementById("ryb-msgs");
    const input = document.getElementById("ryb-in");
    const btn = document.getElementById("ryb-btn");
    const askTitle = document.getElementById("ryb-ask-title");
    const badge = document.getElementById("ryb-badge");
    const micBtn = document.getElementById("ryb-mic");
    const ttsBtn = document.getElementById("ryb-tts-btn");
    const themeBtn = document.getElementById("ryb-theme-btn");
    const fullBtn = document.getElementById("ryb-full-btn");
    const settingsBtn = document.getElementById("ryb-settings-btn");
    const settingsModal = document.getElementById("ryb-settings-modal");
    const apiKeyInput = document.getElementById("ryb-api-key");
    const saveKeyBtn = document.getElementById("ryb-save-key");
    const modeStatus = document.getElementById("ryb-mode-status");

    let savedKey = safeStore.get("rymec_gemini_key") || "";
    let ttsEnabled = safeStore.get("ryb_tts") === "on";
    let isListening = false;
    let opened = false;

    ttsBtn.textContent = ttsEnabled ? "🔊" : "🔇";

    if (savedKey) {
      apiKeyInput.value = savedKey;
      modeStatus.textContent = "✨ Gemini AI Mode";
    }
    if (safeStore.get("ryb_theme") === "dark") {
      box.classList.add("ryb-dark");
      themeBtn.textContent = "☀️";
    }

    if (askTitle) {
      askTitle.onclick = () => toggleChat(true);
      askTitle.onkeydown = e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleChat(true);
        }
      };
    }

    settingsBtn.onclick = () => {
      settingsModal.style.display = settingsModal.style.display === "block" ? "none" : "block";
    };
    saveKeyBtn.onclick = () => {
      savedKey = apiKeyInput.value.trim();
      if (savedKey) {
        safeStore.set("rymec_gemini_key", savedKey);
        modeStatus.textContent = "✨ Gemini AI Mode";
        alert("✅ Gemini API Key saved! AI Mode is now active.");
      } else {
        safeStore.remove("rymec_gemini_key");
        modeStatus.textContent = "Ray AI • Smart College Mode";
        alert("Switched back to Built-in Knowledge Base Mode.");
      }
      settingsModal.style.display = "none";
    };

    themeBtn.onclick = () => {
      box.classList.toggle("ryb-dark");
      const isDark = box.classList.contains("ryb-dark");
      safeStore.set("ryb_theme", isDark ? "dark" : "light");
      themeBtn.textContent = isDark ? "☀️" : "🌙";
    };

    ttsBtn.onclick = () => {
      ttsEnabled = !ttsEnabled;
      safeStore.set("ryb_tts", ttsEnabled ? "on" : "off");
      ttsBtn.textContent = ttsEnabled ? "🔊" : "🔇";
      if (!ttsEnabled) stopVoiceOutput();
      alert(ttsEnabled ? "Voice narration enabled (Male voice)." : "Voice narration muted.");
    };

    fullBtn.onclick = () => {
      box.classList.toggle("ryb-fullscreen");
      fullBtn.textContent = box.classList.contains("ryb-fullscreen") ? "🗗" : "⛶";
    };

    const clearChat = () => {
      if (confirm("Clear all asked questions and reset the chat?")) {
        stopVoiceOutput();
        safeStore.remove("ryb_history");
        msgs.innerHTML = "";
        add(
          `🧹 <b>Questions cleared!</b><br><br>Hello again! 👋 I'm <b>Ray</b>, your RYMEC Virtual Assistant. Ask me anything about admissions, cutoffs, HODs, hostel, or fee structures.`,
          "bot",
          null,
          false,
          false
        );
      }
    };

    const clearHeadBtn = document.getElementById("ryb-clear-head-btn");
    if (clearHeadBtn) clearHeadBtn.onclick = clearChat;
    const clearBtn = document.getElementById("ryb-clear-btn");
    if (clearBtn) clearBtn.onclick = clearChat;

    document.getElementById("ryb-export-btn").onclick = () => {
      let transcript = "Ask Ray - RYMEC Virtual Assistant Conversation Transcript\n" + new Date().toLocaleString() + "\n\n";
      document.querySelectorAll(".ryb-m").forEach(m => {
        const isUser = m.classList.contains("ryb-user");
        const text = m.innerText.replace(/\n\n/g, "\n").trim();
        transcript += (isUser ? "You: " : "Ray: ") + text + "\n\n";
      });
      const blob = new Blob([transcript], { type: "text/plain" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "Ask-Ray-RYMEC-Transcript.txt";
      a.click();
    };

    document.querySelectorAll(".ryb-tab").forEach(tab => {
      tab.onclick = () => {
        document.querySelectorAll(".ryb-tab").forEach(t => t.classList.remove("active"));
        document.querySelectorAll(".ryb-tab-pane").forEach(p => p.classList.remove("active"));
        tab.classList.add("active");
        const target = document.getElementById(tab.getAttribute("data-tab"));
        if (target) target.classList.add("active");
      };
    });

    document.getElementById("ryb-kb-search").oninput = e => {
      const val = e.target.value.toLowerCase();
      document.querySelectorAll(".ryb-kb-item").forEach(item => {
        const text = item.innerText.toLowerCase();
        item.style.display = text.includes(val) ? "block" : "none";
      });
    };
    document.querySelectorAll(".ryb-kb-item").forEach(item => {
      item.onclick = () => {
        const id = item.getAttribute("data-id");
        const faq = FAQS.find(f => f.id === id);
        if (faq) {
          document.querySelector('.ryb-tab[data-tab="tab-chat"]').click();
          ask(faq.keys[0]);
        }
      };
    });

    document.getElementById("calc-submit").onclick = () => {
      const rank = parseInt(document.getElementById("calc-rank").value, 10);
      const pcm = parseFloat(document.getElementById("calc-pcm").value);
      const cat = document.getElementById("calc-cat").value;
      const res = document.getElementById("calc-res");

      if (isNaN(rank) && isNaN(pcm)) {
        alert("Please enter your KCET rank or 12th PCM percentage.");
        return;
      }

      const minPcm = cat === "SCST" ? 40 : 45;
      let msg = `<b>Eligibility Analysis:</b><br>`;
      if (!isNaN(pcm)) {
        if (pcm >= minPcm) {
          msg += `✅ <b>PCM Criteria:</b> Eligible (Secured ${pcm}%, required ${minPcm}%).<br>`;
        } else {
          msg += `❌ <b>PCM Criteria:</b> Below minimum requirement (${pcm}% vs required ${minPcm}%).<br>`;
        }
      }

      if (!isNaN(rank)) {
        msg += `<br><b>Branch Probability at KCET Rank ${rank}:</b><br>`;
        if (rank <= 32000) {
          msg += `🟢 <b>CSE / AIML:</b> High Chance<br>🟢 <b>ECE / EEE:</b> Very High Chance<br>🟢 <b>Mech / Civil:</b> Confirmed`;
        } else if (rank <= 65000) {
          msg += `🟡 <b>CSE / AIML:</b> Moderate / Later Rounds<br>🟢 <b>ECE / EEE:</b> High Chance<br>🟢 <b>Mech / Civil:</b> Confirmed`;
        } else if (rank <= 95000) {
          msg += `🟠 <b>ECE:</b> Moderate Chance<br>🟢 <b>EEE / Mech / Civil:</b> Very High Chance`;
        } else {
          msg += `🟢 <b>EEE / Mech / Civil:</b> Available in Extended Rounds<br>ℹ️ <i>Management quota available for CSE / AIML.</i>`;
        }
      }

      res.innerHTML = msg;
      res.style.display = "block";
    };

    document.getElementById("enq-form").onsubmit = e => {
      e.preventDefault();
      const name = document.getElementById("enq-name").value;
      const phone = document.getElementById("enq-phone").value;
      const branch = document.getElementById("enq-branch").value;
      const res = document.getElementById("enq-res");

      let leads = [];
      try { leads = JSON.parse(safeStore.get("ryb_leads") || "[]"); } catch (err) { leads = []; }
      leads.push({ name, phone, branch, date: new Date().toISOString() });
      safeStore.set("ryb_leads", JSON.stringify(leads));

      res.innerHTML = `✅ Thank you <b>${name}</b>! Your enquiry for <b>${branch}</b> has been received. The admissions desk will connect with you at <b>${phone}</b> shortly.<br><br>Direct Office Helpline: <b>${COLLEGE.phone}</b>`;
      res.style.display = "block";
      document.getElementById("enq-form").reset();
    };

    // Web Speech Recognition (Mic)
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = "en-IN";
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        stopVoiceOutput();
        micActive = true;
        isListening = true;
        micBtn.classList.add("listening");
        micBtn.setAttribute("aria-pressed", "true");
        input.placeholder = "Listening... Speak now!";
      };
      recognition.onresult = event => {
        const transcript = event.results[0][0].transcript;
        micActive = false;
        isListening = false;
        micBtn.classList.remove("listening");
        micBtn.setAttribute("aria-pressed", "false");
        try { recognition.stop(); } catch (e) {}
        input.value = transcript;
        setTimeout(() => {
          input.value = "";
          ask(transcript);
        }, 150);
      };
      recognition.onerror = event => {
        micBtn.classList.remove("listening");
        micActive = false;
        isListening = false;
        input.placeholder = "Ask about cutoff, admissions, fees...";
        micBtn.setAttribute("aria-pressed", "false");
        const errorMessages = {
          "not-allowed": "Microphone permission was denied. Allow microphone access in browser settings.",
          "service-not-allowed": "Speech recognition is blocked by this browser or page.",
          "audio-capture": "No working microphone was found.",
          "network": "Voice recognition needs an internet connection.",
          "no-speech": "No speech was detected. Please try again.",
          "aborted": "Voice recognition was stopped."
        };
        const message = errorMessages[event.error] || "Voice recognition could not start.";
        if (event.error !== "aborted") alert(message);
      };
      recognition.onend = () => {
        micBtn.classList.remove("listening");
        micActive = false;
        isListening = false;
        input.placeholder = "Ask about cutoff, admissions, fees...";
        micBtn.setAttribute("aria-pressed", "false");
      };

      micBtn.onclick = () => {
        stopVoiceOutput();
        if (isListening) {
          micActive = false;
          isListening = false;
          recognition.stop();
        } else {
          const secureContext = window.isSecureContext || (window.location.protocol === "http:" && ["localhost", "127.0.0.1"].includes(window.location.hostname));
          if (!secureContext) {
            alert("Voice input requires localhost or a secure HTTPS page.");
            return;
          }
          try {
            micActive = true;
            recognition.start();
          } catch (e) {
            micActive = false;
            console.warn("Could not start voice recognition:", e);
          }
        }
      };
    } else {
      micBtn.style.display = "none";
    }

    // ================= 10. CHAT MESSAGE RENDERING =================
    const add = (content, who, suggestions = null, isAi = false, save = true) => {
      const d = document.createElement("div");
      d.className = "ryb-m ryb-" + who;

      const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

      if (who === "user") {
        d.textContent = content;
        d.insertAdjacentHTML("beforeend", `<div class="ryb-m-meta">${timeStr}</div>`);
        playTone("send");
      } else {
        const html = isAi ? `<span class="ryb-tag">✨ Gemini AI</span><br>` + content : content;
        d.innerHTML = html;

        const meta = document.createElement("div");
        meta.className = "ryb-m-meta";
        meta.innerHTML = `
          <span>${timeStr}</span>
          <button class="ryb-m-btn" type="button" title="Copy response">📋</button>
          <button class="ryb-m-btn" type="button" title="Read aloud">🔊</button>
        `;

        meta.querySelector("button[title='Copy response']").onclick = () => {
          const text = d.innerText.replace(timeStr, "").trim();
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => alert("Copied to clipboard!")).catch(() => alert(text));
          } else {
            alert(text);
          }
        };
        meta.querySelector("button[title='Read aloud']").onclick = () => {
          speakText(d.innerText.replace(timeStr, ""));
        };

        d.appendChild(meta);

        if (suggestions && suggestions.length > 0) {
          const wrap = document.createElement("div");
          wrap.className = "ryb-sugg-wrap";
          suggestions.forEach(s => {
            const sbtn = document.createElement("button");
            sbtn.className = "ryb-sugg-btn";
            sbtn.type = "button";
            sbtn.textContent = s;
            sbtn.onclick = () => ask(s);
            wrap.appendChild(sbtn);
          });
          d.appendChild(wrap);
        }

        playTone("receive");
        if (ttsEnabled) speakText(content);
      }

      msgs.appendChild(d);
      msgs.scrollTop = msgs.scrollHeight;

      if (save) {
        let history = [];
        try { history = JSON.parse(safeStore.get("ryb_history") || "[]"); } catch (e) { history = []; }
        history.push({ content, who, isAi, time: timeStr });
        if (history.length > 50) history.shift();
        safeStore.set("ryb_history", JSON.stringify(history));
      }
    };

    const ask = async q => {
      if (!q || !q.trim()) return;
      add(q, "user");

      const t = document.createElement("div");
      t.className = "ryb-m ryb-bot ryb-typing";
      t.textContent = savedKey ? "Ray (Gemini AI) is thinking…" : "Ray is typing…";
      msgs.appendChild(t);
      msgs.scrollTop = msgs.scrollHeight;

      if (savedKey) {
        try {
          const aiAnswer = await callGeminiAI(q, savedKey);
          t.remove();
          add(aiAnswer, "bot", null, true);
          return;
        } catch (err) {
          console.warn("Gemini AI API call failed, falling back to local KB:", err);
        }
      }

      if (window.location.protocol.startsWith("http")) {
        try {
          const apiBase = window.RAY_API_URL || "";
          const ctrl = new AbortController();
          const timer = setTimeout(() => ctrl.abort(), 4000);
          const serverRes = await fetch(`${apiBase}/api/chat`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: q, apiKey: savedKey }),
            signal: ctrl.signal
          });
          clearTimeout(timer);
          const ct = serverRes.headers.get("content-type") || "";
          if (serverRes.ok && ct.includes("application/json")) {
            const data = await serverRes.json();
            if (data && data.reply && !data.useLocal) {
              t.remove();
              add(data.reply, "bot", null, data.reply.includes("Gemini AI"));
              return;
            }
          }
        } catch (e) {}
      }

      setTimeout(() => {
        t.remove();
        const res = offlineAnswer(q);
        add(res.html, "bot", res.suggestions);
      }, 350);
    };

    function initGreeting() {
      add(
        `Hello! 👋 I'm <b>Ray</b>, your virtual assistant for <b>Rao Bahadur Y. Mahabaleswarappa Engineering College (RYMEC), Ballari</b>.<br><br>Ask me anything about:<br>• <b>Admissions &amp; Cutoffs</b> (KCET Code: ${COLLEGE.keaCode}, COMEDK: ${COLLEGE.comedkCode})<br>• <b>B.E., M.Tech, MBA, MCA Courses &amp; HODs</b><br>• <b>Fee Structures &amp; Scholarships</b><br>• <b>Hostels, Mess &amp; Bus Routes</b><br>• <b>VTU Exams, Results &amp; Passing Rules</b><br>• <b>Placements &amp; Salary Packages</b><br><br><i>Tip: Use 🎙️ for voice input or check out the <b>🎯 Cutoff Estimator</b> and <b>📚 Directory</b> tabs!</i>`,
        "bot",
        null,
        false,
        false
      );
    }

    function toggleChat(forceOpen = null) {
      const isShowing = forceOpen !== null ? !forceOpen : box.style.display === "flex";
      box.style.display = isShowing ? "none" : "flex";
      if (askTitle) askTitle.style.display = isShowing ? "block" : "none";
      if (!isShowing) {
        if (window.innerWidth <= 768) {
          document.body.style.overflow = "hidden";
        }
        badge.style.display = "none";
        if (!opened) {
          let savedHistory = [];
          try { savedHistory = JSON.parse(safeStore.get("ryb_history") || "[]"); } catch (e) { savedHistory = []; }
          if (savedHistory.length > 0) {
            savedHistory.forEach(h => add(h.content, h.who, null, h.isAi, false));
          } else {
            initGreeting();
          }
          opened = true;
        }
        setTimeout(() => input.focus(), 100);
      } else {
        stopVoiceOutput();
        document.body.style.overflow = "";
      }
    }

    window.RayApp = {
      open: () => toggleChat(true),
      close: () => toggleChat(false),
      toggle: () => toggleChat(),
      ask: q => {
        toggleChat(true);
        ask(q);
      },
      clear: clearChat
    };

    btn.onclick = () => toggleChat();
    document.getElementById("ryb-x").onclick = () => toggleChat(false);

    document.getElementById("ryb-form").onsubmit = e => {
      e.preventDefault();
      const val = input.value;
      input.value = "";
      ask(val);
    };

    document.querySelectorAll("#ryb-quick button").forEach(b => {
      b.onclick = () => ask(b.textContent);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initRay);
  } else {
    initRay();
  }
})();
