// ==========================================
// CARESAATHI - RECOVERY COMPANION
// Full 22-Language Frontend + LocalStorage
// ==========================================

const languages = [
    { name: "English", code: "en-IN" },
    { name: "हिन्दी - Hindi", code: "hi-IN" },
    { name: "বাংলা - Bengali", code: "bn-IN" },
    { name: "मराठी - Marathi", code: "mr-IN" },
    { name: "ગુજરાતી - Gujarati", code: "gu-IN" },
    { name: "ਪੰਜਾਬੀ - Punjabi", code: "pa-IN" },
    { name: "தமிழ் - Tamil", code: "ta-IN" },
    { name: "తెలుగు - Telugu", code: "te-IN" },
    { name: "ಕನ್ನಡ - Kannada", code: "kn-IN" },
    { name: "മലയാളം - Malayalam", code: "ml-IN" },
    { name: "ଓଡ଼ିଆ - Odia", code: "or-IN" },
    { name: "অসমীয়া - Assamese", code: "as-IN" },
    { name: "اردو - Urdu", code: "ur-IN" },
    { name: "संस्कृतम् - Sanskrit", code: "sa-IN" },
    { name: "कोंकणी - Konkani", code: "kok-IN" },
    { name: "नेपाली - Nepali", code: "ne-IN" },
    { name: "मैथिली - Maithili", code: "mai-IN" },
    { name: "डोगरी - Dogri", code: "doi-IN" },
    { name: "মণিপুরী - Manipuri", code: "mni-IN" },
    { name: "बड़ो - Bodo", code: "brx-IN" },
    { name: "संताली - Santali", code: "sat-IN" },
    { name: "कश्मीरी - Kashmiri", code: "ks-IN" }
];

// Translation Dictionary for all 22 languages
const translations = {
    "en-IN": {
        brand_sub: "RECOVERY COMPANION", menu_heading: "MAIN MENU", home: "Home", label_language: "Language",
        nav_dashboard: "Dashboard", nav_checklist: "Recovery Checklist", nav_reminders: "Reminders",
        nav_medicines: "My Medicines", nav_doctors: "Doctor Directory", nav_prescriptions: "E-Prescriptions",
        nav_emergency: "Emergency Contacts", nav_voice: "Voice Companion", nav_feedback: "Feedback", nav_logout: "Logout",
        title_dashboard: "Your Recovery Dashboard", title_medicines: "Medicine Management",
        title_prescriptions: "E-Prescription Documents", title_voice: "Multilingual Voice Companion",
        hero_label: "YOUR HEALTH, YOUR JOURNEY", welcome_prefix: "Welcome back",
        hero_subtitle: "Stay informed, follow your verified recovery plan and keep track of your progress.",
        hero_btn: "Upload Discharge Summary →", overview_title: "Your Overview",
        overview_sub: "Here is your recovery activity at a glance.",
        stat_docs: "Documents Uploaded", stat_docs_sub: "Uploaded documents",
        stat_meds: "Medicine Records", stat_meds_sub: "Saved medicines",
        stat_tasks: "Pending Tasks", stat_tasks_sub: "Recovery activities",
        stat_rems: "Upcoming Reminders", stat_rems_sub: "Scheduled reminders",
        panel_meds: "Current Medicines", panel_doctors: "Your Doctors", view_all: "View all →",
        notice_label: "Important:", notice_text: "This website is an organisational demonstration, not a medical service. Always follow your authorised healthcare professional's instructions.",
        privacy_title: "Privacy reminder", privacy_desc: "This demo stores records in this browser only. Do not enter real patient information.",
        emergency_title: "India Emergency Helpline", emergency_sub: "For urgent emergency assistance, call 112.", call_112: "Call 112",
        voice_heading: "Talk to CareSaathi", login_name: "Your Name", login_role: "Login As",
        login_lang: "Preferred Language", login_btn: "Enter Dashboard →",
        login_note: "CareSaathi student project demonstration. Data is stored locally in your browser."
    },
    "hi-IN": {
        brand_sub: "रिकवरी साथी", menu_heading: "मुख्य मेनू", home: "होम", label_language: "भाषा",
        nav_dashboard: "डैशबोर्ड", nav_checklist: "रिकवरी चेकलिस्ट", nav_reminders: "रिमाइंडर",
        nav_medicines: "मेरी दवाइयाँ", nav_doctors: "डॉक्टर निर्देशिका", nav_prescriptions: "ई-प्रिस्क्रिप्शन",
        nav_emergency: "आपातकालीन संपर्क", nav_voice: "वॉइस साथी", nav_feedback: "फीडबैक", nav_logout: "लॉगआउट",
        title_dashboard: "आपका रिकवरी डैशबोर्ड", title_medicines: "दवा प्रबंधन",
        title_prescriptions: "ई-प्रिस्क्रिप्शन दस्तावेज़", title_voice: "बहुभाषी वॉइस साथी",
        hero_label: "आपका स्वास्थ्य, आपकी यात्रा", welcome_prefix: "वापसी पर स्वागत है",
        hero_subtitle: "जानकारी रखें, अपनी सत्यापित रिकवरी योजना का पालन करें और अपनी प्रगति ट्रैक करें।",
        hero_btn: "डिस्चार्ज सारांश अपलोड करें →", overview_title: "आपका अवलोकन",
        overview_sub: "एक नज़र में आपकी रिकवरी गतिविधि।",
        stat_docs: "अपलोड किए गए दस्तावेज़", stat_docs_sub: "अपलोड दस्तावेज़",
        stat_meds: "दवा रिकॉर्ड", stat_meds_sub: "सहेजी गई दवाइयाँ",
        stat_tasks: "लंबित कार्य", stat_tasks_sub: "रिकवरी गतिविधियाँ",
        stat_rems: "आगामी रिमाइंडर", stat_rems_sub: "निर्धारित रिमाइंडर",
        panel_meds: "वर्तमान दवाइयाँ", panel_doctors: "आपके डॉक्टर", view_all: "सभी देखें →",
        notice_label: "महत्वपूर्ण:", notice_text: "यह वेबसाइट केवल प्रदर्शन के लिए है, चिकित्सा सेवा नहीं। हमेशा अपने डॉक्टर के निर्देशों का पालन करें।",
        privacy_title: "गोपनीयता अनुस्मारक", privacy_desc: "यह डेमो केवल इस ब्राउज़र में रिकॉर्ड सहेजता है।",
        emergency_title: "भारत आपातकालीन हेल्पलाइन", emergency_sub: "तुरंत सहायता के लिए 112 पर कॉल करें।", call_112: "112 कॉल करें",
        voice_heading: "CareSaathi से बात करें", login_name: "आपका नाम", login_role: "लॉगिन करें",
        login_lang: "पसंदीदा भाषा", login_btn: "डैशबोर्ड में प्रवेश करें →",
        login_note: "CareSaathi छात्र परियोजना प्रदर्शन।"
    },
    "bn-IN": {
        brand_sub: "রিকভারি সঙ্গী", menu_heading: "মূল মেনু", home: "হোম", label_language: "ভাষা",
        nav_dashboard: "ড্যাশবোর্ড", nav_checklist: "সুস্থতার চেকলিস্ট", nav_reminders: "রিমাইন্ডার",
        nav_medicines: "আমার ওষুধ", nav_doctors: "ডাক্তার তালিকা", nav_prescriptions: "ই-প্রেসক্রিপশন",
        nav_emergency: "জরুরি যোগাযোগ", nav_voice: "ভয়েস সঙ্গী", nav_feedback: "মতামত", nav_logout: "লগআউট",
        title_dashboard: "আপনার সুস্থতার ড্যাশবোর্ড", title_medicines: "ওষুধ ব্যবস্থাপনা",
        title_prescriptions: "ই-প্রেসক্রিপশন নথি", title_voice: "বহুভাষিক ভয়েস সঙ্গী",
        hero_label: "আপনার স্বাস্থ্য, আপনার যাত্রা", welcome_prefix: "স্বাগতম",
        hero_subtitle: "সচেতন থাকুন, আপনার যাচাইকৃত সুস্থতার পরিকল্পনা অনুসরণ করুন এবং আপনার অগ্রগতি ট্র্যাক করুন।",
        hero_btn: "ডিসচার্জ সামারি আপলোড করুন →", overview_title: "আপনার সংক্ষিপ্ত বিবরণ",
        overview_sub: "এক নজরে আপনার সুস্থতার কার্যক্রম।",
        stat_docs: "আপলোড করা নথি", stat_docs_sub: "মোট নথি",
        stat_meds: "ওষুধের রেকর্ড", stat_meds_sub: "সংরক্ষিত ওষুধ",
        stat_tasks: "বাকি কাজ", stat_tasks_sub: "সুস্থতার কাজ",
        stat_rems: "আসন্ন রিমাইন্ডার", stat_rems_sub: "নির্ধারিত রিমাইন্ডার",
        panel_meds: "বর্তমান ওষুধ", panel_doctors: "আপনার ডাক্তার", view_all: "সব দেখুন →",
        notice_label: "গুরুত্বপূর্ণ:", notice_text: "এই ওয়েবসাইটটি শুধুমাত্র প্রদর্শনের জন্য, কোনো চিকিৎসা পরিষেবা নয়। সর্বদা আপনার ডাক্তারের পরামর্শ অনুসরণ করুন।",
        privacy_title: "গোপনীয়তা সতর্কতা", privacy_desc: "এই ডেমো শুধুমাত্র আপনার ব্রাউজারে তথ্য সংরক্ষণ করে।",
        emergency_title: "ভারত জরুরি হেল্পলাইন", emergency_sub: "জরুরি সহায়তার জন্য ১১২ নম্বরে কল করুন।", call_112: "১১২ কল করুন",
        voice_heading: "CareSaathi-এর সাথে কথা বলুন", login_name: "আপনার নাম", login_role: "ভূমিকা",
        login_lang: "পছন্দের ভাষা", login_btn: "ড্যাশবোর্ডে প্রবেশ করুন →",
        login_note: "CareSaathi ছাত্র প্রকল্প প্রদর্শনী।"
    },
    "mr-IN": {
        brand_sub: "रिकव्हरी सोबती", menu_heading: "मुख्य मेनू", home: "होम", label_language: "भाषा",
        nav_dashboard: "डॅशबोर्ड", nav_checklist: "रिकव्हरी चेकलिस्ट", nav_reminders: "रिमाइंडर्स",
        nav_medicines: "माझी औषधे", nav_doctors: "डॉक्टर यादी", nav_prescriptions: "ई-प्रिस्क्रिप्शन",
        nav_emergency: "आपत्कालीन संपर्क", nav_voice: "व्हॉइस सोबती", nav_feedback: "अभिप्राय", nav_logout: "लॉगआउट",
        title_dashboard: "तुमचा रिकव्हरी डॅशबोर्ड", title_medicines: "औषध व्यवस्थापन",
        title_prescriptions: "ई-प्रिस्क्रिप्शन दस्तऐवज", title_voice: "बहुभाषिक व्हॉइस सोबती",
        hero_label: "तुमचे आरोग्य, तुमचा प्रवास", welcome_prefix: "पुन्हा स्वागत आहे",
        hero_subtitle: "माहितीपूर्ण राहा, तुमच्या डॉक्टरांच्या योजनेचे पालन करा आणि प्रगती ट्रॅक करा.",
        hero_btn: "डिस्चार्ज सारांश अपलोड करा →", overview_title: "तुमचा आढावा",
        overview_sub: "एका दृष्टीक्षेपात तुमची रिकव्हरी.",
        stat_docs: "अपलोड केलेली कागदपत्रे", stat_docs_sub: "एकूण कागदपत्रे",
        stat_meds: "औषधांच्या नोंदी", stat_meds_sub: "जतन केलेली औषधे",
        stat_tasks: "प्रलंबित कामे", stat_tasks_sub: "रिकव्हरी कामे",
        stat_rems: "येणारे रिमाइंडर्स", stat_rems_sub: "नियोजित रिमाइंडर्स",
        panel_meds: "सध्याची औषधे", panel_doctors: "तुमचे डॉक्टर", view_all: "सर्व पहा →",
        notice_label: "महत्त्वाचे:", notice_text: "ही वेबसाइट केवळ प्रात्यक्षिकासाठी आहे. नेहमी तुमच्या डॉक्टरांच्या सूचनांचे पालन करा.",
        privacy_title: "गोपनीयता सूचना", privacy_desc: "हा डेमो फक्त ब्राउझरमध्ये माहिती जतन करतो.",
        emergency_title: "आपत्कालीन हेल्पलाइन", emergency_sub: "तात्काळ मदतीसाठी ११२ वर कॉल करा.", call_112: "११२ कॉल करा",
        voice_heading: "CareSaathi शी बोला", login_name: "तुमचे नाव", login_role: "भूमिका",
        login_lang: "पसंतीची भाषा", login_btn: "डॅशबोर्डमध्ये प्रवेश करा →", login_note: "CareSaathi विद्यार्थी प्रकल्प."
    },
    "gu-IN": {
        brand_sub: "રિકવરી સાથી", menu_heading: "મુખ્ય મેનુ", home: "હોમ", label_language: "ભાષા",
        nav_dashboard: "ડેશબોર્ડ", nav_checklist: "રિકવરી ચેકલિસ્ટ", nav_reminders: "રિમાઇન્ડર્સ",
        nav_medicines: "મારી દવાઓ", nav_doctors: "ડૉક્ટર ડિરેક્ટરી", nav_prescriptions: "ઇ-પ્રિસ્ક્રિપ્શન",
        nav_emergency: "ઇમરજન્સી સંપર્કો", nav_voice: "વૉઇસ સાથી", nav_feedback: "પ્રતિસાદ", nav_logout: "લૉગઆઉટ",
        title_dashboard: "તમારું રિકવરી ડેશબોર્ડ", hero_label: "તમારું સ્વાસ્થ્ય, તમારી યાત્રા", welcome_prefix: "સ્વાગત છે",
        hero_subtitle: "માહિતગાર રહો અને તમારી રિકવરી પ્રગતિને ટ્રેક કરો.", hero_btn: "ડિસ્ચાર્જ સમરી અપલોડ કરો →",
        overview_title: "તમારી ઝાંખી", overview_sub: "એક નજરમાં તમારી પ્રવૃત્તિ.",
        stat_docs: "અપલોડ કરેલા દસ્તાવેજો", stat_meds: "દવાઓનો રેકોર્ડ", stat_tasks: "બાકી કાર્યો", stat_rems: "આગામી રિમાઇન્ડર્સ",
        panel_meds: "હાલની દવાઓ", panel_doctors: "તમારા ડૉક્ટર", view_all: "બધા જુઓ →", call_112: "૧૧૨ કૉલ કરો"
    },
    "pa-IN": {
        brand_sub: "ਰਿਕਵਰੀ ਸਾਥੀ", menu_heading: "ਮੁੱਖ ਮੇਨੂ", home: "ਹੋਮ", label_language: "ਭਾਸ਼ਾ",
        nav_dashboard: "ਡੈਸ਼ਬੋਰਡ", nav_checklist: "ਰਿਕਵਰੀ ਚੈਕਲਿਸਟ", nav_reminders: "ਰਿਮਾਈਂਡਰ",
        nav_medicines: "ਮੇਰੀਆਂ ਦਵਾਈਆਂ", nav_doctors: "ਡਾਕਟਰ ਸੂਚੀ", nav_prescriptions: "ਈ-ਪ੍ਰਿਸਕ੍ਰਿਪਸ਼ਨ",
        nav_emergency: "ਐਮਰਜੈਂਸੀ ਸੰਪਰਕ", nav_voice: "ਵੌਇਸ ਸਾਥੀ", nav_feedback: "ਫੀਡਬੈਕ", nav_logout: "ਲਾਗਆਊਟ",
        title_dashboard: "ਤੁਹਾਡਾ ਰਿਕਵਰੀ ਡੈਸ਼ਬੋਰਡ", hero_label: "ਤੁਹਾਡੀ ਸਿਹਤ, ਤੁਹਾਡਾ ਸਫ਼ਰ", welcome_prefix: "ਜੀ ਆਇਆਂ ਨੂੰ",
        hero_subtitle: "ਜਾਣੂ ਰਹੋ ਅਤੇ ਆਪਣੀ ਰਿਕਵਰੀ ਦੀ ਪ੍ਰਗਤੀ ਨੂੰ ਟਰੈਕ ਕਰੋ।", hero_btn: "ਡਿਸਚਾਰਜ ਸਮਰੀ ਅਪਲੋਡ ਕਰੋ →",
        overview_title: "ਤੁਹਾਡੀ ਝਲਕ", stat_docs: "ਅਪਲੋਡ ਦਸਤਾਵੇਜ਼", stat_meds: "ਦਵਾਈ ਰਿਕਾਰਡ",
        stat_tasks: "ਬਾਕੀ ਕੰਮ", stat_rems: "ਆਉਣ ਵਾਲੇ ਰਿਮਾਈਂਡਰ", panel_meds: "ਮੌਜੂਦਾ ਦਵਾਈਆਂ", panel_doctors: "ਤੁਹਾਡੇ ਡਾਕਟਰ", call_112: "112 ਕਾਲ ਕਰੋ"
    },
    "ta-IN": {
        brand_sub: "மீட்பு துணை", menu_heading: "முதன்மை மெனு", home: "முகப்பு", label_language: "மொழி",
        nav_dashboard: "டாஷ்போர்டு", nav_checklist: "மீட்பு பட்டியல்", nav_reminders: "நினைவூட்டல்கள்",
        nav_medicines: "என் மருந்துகள்", nav_doctors: "மருத்துவர் பட்டியல்", nav_prescriptions: "இ-மருந்துச் சீட்டு",
        nav_emergency: "அவசர தொடர்புகள்", nav_voice: "குரல் துணை", nav_feedback: "கருத்து", nav_logout: "வெளியேறு",
        title_dashboard: "உங்கள் மீட்பு டாஷ்போர்டு", hero_label: "உங்கள் ஆரோக்கியம், உங்கள் பயணம்", welcome_prefix: "மீண்டும் வருக",
        hero_subtitle: "உங்கள் மீட்பு திட்டத்தைப் பின்பற்றி முன்னேற்றத்தைக் கண்காணிக்கவும்.", hero_btn: "டிஸ்சார்ஜ் சுருக்கத்தைப் பதிவேற்றவும் →",
        overview_title: "உங்கள் சுருக்கம்", stat_docs: "பதிவேற்றப்பட்ட ஆவணங்கள்", stat_meds: "மருந்து பதிவுகள்",
        stat_tasks: "நிலுவையில் உள்ள பணிகள்", stat_rems: "வரவிருக்கும் நினைவூட்டல்கள்", panel_meds: "தற்போதைய மருந்துகள்", panel_doctors: "உங்கள் மருத்துவர்கள்", call_112: "112 அழைக்கவும்"
    },
    "te-IN": {
        brand_sub: "రికవరీ సహాయకుడు", menu_heading: "ప్రధాన మెనూ", home: "హోమ్", label_language: "భాష",
        nav_dashboard: "డాష్‌బోర్డ్", nav_checklist: "రికవరీ చెక్‌లిస్ట్", nav_reminders: "రిమైండర్లు",
        nav_medicines: "నా మందులు", nav_doctors: "డాక్టర్ డైరెక్టరీ", nav_prescriptions: "ఇ-ప్రిస్క్రిప్షన్",
        nav_emergency: "అత్యవసర సంప్రదింపులు", nav_voice: "వాయిస్ సహాయకుడు", nav_feedback: "అభిప్రాయం", nav_logout: "లాగౌట్",
        title_dashboard: "మీ రికవరీ డాష్‌బోర్డ్", hero_label: "మీ ఆరోగ్యం, మీ ప్రయాణం", welcome_prefix: "స్వాగతం",
        hero_subtitle: "మీ రికవరీ ప్రణాళికను అనుసరించి మీ పురోగతిని ట్రాక్ చేయండి.", hero_btn: "డిశ్చార్జ్ సారాంశం అప్‌లోడ్ చేయండి →",
        overview_title: "మీ అవలోకనం", stat_docs: "అప్‌లోడ్ చేసిన పత్రాలు", stat_meds: "మందుల రికార్డులు",
        stat_tasks: "పెండింగ్ పనులు", stat_rems: "రాబోయే రిమైండర్లు", panel_meds: "ప్రస్తుత మందులు", panel_doctors: "మీ డాక్టర్లు", call_112: "112 కాల్ చేయండి"
    },
    "kn-IN": {
        brand_sub: "ಚೇತರಿಕೆ ಸಂಗಾತಿ", menu_heading: "ಮುಖ್ಯ ಮೆನು", home: "ಮುಖಪುಟ", label_language: "ಭಾಷೆ",
        nav_dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", nav_checklist: "ಚೇತರಿಕೆ ಪಟ್ಟಿ", nav_reminders: "ಜ್ಞಾಪನೆಗಳು",
        nav_medicines: "ನನ್ನ ಔಷಧಿಗಳು", nav_doctors: "ವೈದ್ಯರ ಪಟ್ಟಿ", nav_prescriptions: "ಇ-ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್",
        nav_emergency: "ತುರ್ತು ಸಂಪರ್ಕಗಳು", nav_voice: "ಧ್ವನಿ ಸಂಗಾತಿ", nav_feedback: "ಪ್ರತಿಕ್ರಿಯೆ", nav_logout: "ಲಾಗ್‌ಔಟ್",
        title_dashboard: "ನಿಮ್ಮ ಚೇತರಿಕೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", hero_label: "ನಿಮ್ಮ ಆರೋಗ್ಯ, ನಿಮ್ಮ ಪಯಣ", welcome_prefix: "ಮತ್ತೆ ಸ್ವಾಗತ",
        hero_subtitle: "ನಿಮ್ಮ ಚೇತರಿಕೆ ಯೋಜನೆಯನ್ನು ಅನುಸರಿಸಿ ಮತ್ತು ಪ್ರಗತಿಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.", hero_btn: "ಡಿಸ್ಚಾರ್ಜ್ ಸಾರಾಂಶ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ →",
        overview_title: "ನಿಮ್ಮ ಅವಲೋಕನ", stat_docs: "ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ದಾಖಲೆಗಳು", stat_meds: "ಔಷಧ ದಾಖಲೆಗಳು",
        stat_tasks: "ಬಾಕಿ ಇರುವ ಕೆಲಸಗಳು", stat_rems: "ಮುಂಬರುವ ಜ್ಞಾಪನೆಗಳು", call_112: "112 ಕರೆ ಮಾಡಿ"
    },
    "ml-IN": {
        brand_sub: "രോഗശാന്തി സഹായി", menu_heading: "പ്രധാന മെനു", home: "ഹോം", label_language: "ഭാഷ",
        nav_dashboard: "ഡാഷ്‌ബോർഡ്", nav_checklist: "ചെക്ക്‌ലിസ്റ്റ്", nav_reminders: "ഓർമ്മപ്പെടുത്തലുകൾ",
        nav_medicines: "എന്റെ മരുന്നുകൾ", nav_doctors: "ഡോക്ടർമാർ", nav_prescriptions: "ഇ-പ്രിസ്ക്രിപ്ഷൻ",
        nav_emergency: "അടിയന്തിര നമ്പറുകൾ", nav_voice: "വോയ്‌സ് സഹായി", nav_feedback: "പ്രതികരണം", nav_logout: "ലോഗൗട്ട്",
        title_dashboard: "നിങ്ങളുടെ റിക്കവറി ഡാഷ്‌ബോർഡ്", hero_label: "നിങ്ങളുടെ ആരോഗ്യം, നിങ്ങളുടെ യാത്ര", welcome_prefix: "സ്വാഗതം",
        overview_title: "നിങ്ങളുടെ അവലോകനം", stat_docs: "അപ്‌ലോഡ് ചെയ്ത രേഖകൾ", stat_meds: "മരുന്ന് രേഖകൾ",
        stat_tasks: "ബാക്കിയുള്ള ജോലികൾ", stat_rems: "വരാനിരിക്കുന്ന ഓർമ്മപ്പെടുത്തലുകൾ", call_112: "112 വിളിക്കുക"
    },
    "or-IN": {
        brand_sub: "ସୁସ୍ଥତା ସାଥୀ", menu_heading: "ମୁଖ୍ୟ ମେନୁ", home: "ହୋମ୍", label_language: "ଭାଷା",
        nav_dashboard: "ଡ୍ୟାଶବୋର୍ଡ", nav_checklist: "ଚେକଲିଷ୍ଟ", nav_reminders: "ରିମାଇଣ୍ଡର",
        nav_medicines: "ମୋର ଔଷଧ", nav_doctors: "ଡାକ୍ତର ତାଲିକା", nav_prescriptions: "ଇ-ପ୍ରେସକ୍ରିପସନ",
        nav_emergency: "ଜରୁରୀ ଯୋଗାଯୋଗ", nav_voice: "ଭଏସ୍ ସାଥୀ", nav_feedback: "ମତାମତ", nav_logout: "ଲଗଆଉଟ",
        title_dashboard: "ଆପଣଙ୍କ ଡ୍ୟାଶବୋର୍ଡ", welcome_prefix: "ସ୍ୱାଗତ", call_112: "112 କଲ୍ କରନ୍ତୁ"
    },
    "as-IN": {
        brand_sub: "আৰোগ্য সাথী", menu_heading: "মূল মেনু", home: "হোম", label_language: "ভাষা",
        nav_dashboard: "ডেশ্বব'ৰ্ড", nav_checklist: "চেকলিষ্ট", nav_reminders: "ৰিমাইণ্ডাৰ",
        nav_medicines: "মোৰ দৰব", nav_doctors: "চিকিৎসকৰ তালিকা", nav_prescriptions: "ই-প্ৰেছক্ৰিপশ্বন",
        nav_emergency: "জৰুৰী যোগাযোগ", nav_voice: "ভয়েচ সাথী", nav_feedback: "মতামত", nav_logout: "লগআউট",
        title_dashboard: "আপোনাৰ আৰোগ্য ডেশ্বব'ৰ্ড", welcome_prefix: "স্বাগতম", call_112: "112 কল কৰক"
    },
    "ur-IN": {
        brand_sub: "صحت یابی ساتھی", menu_heading: "مین مینو", home: "ہوم", label_language: "زبان",
        nav_dashboard: "ڈیش بورڈ", nav_checklist: "ریکوری چیک لسٹ", nav_reminders: "یاد دہانیاں",
        nav_medicines: "میری دوائیں", nav_doctors: "ڈاکٹروں کی فہرست", nav_prescriptions: "ای نسخے",
        nav_emergency: "ہنگامی رابطے", nav_voice: "وائس ساتھی", nav_feedback: "رائے", nav_logout: "لاگ آؤٹ",
        title_dashboard: "آپ کا ریکوری ڈیش بورڈ", welcome_prefix: "خوش آمدید", call_112: "112 پر کال کریں"
    },
    "sa-IN": {
        brand_sub: "आरोग्यसहायकः", menu_heading: "मुख्यसूची", home: "गृहम्", label_language: "भाषा",
        nav_dashboard: "डैशबोर्ड", nav_checklist: "कार्यसूची", nav_reminders: "स्मारकानि",
        nav_medicines: "मम औषधानि", nav_doctors: "वैद्यसूची", nav_prescriptions: "औषधपत्रम्",
        nav_emergency: "आपातसम्पर्कः", nav_voice: "ध्वनिसहायकः", nav_feedback: "प्रतिक्रिया", nav_logout: "निर्गच्छतु",
        title_dashboard: "भवतः आरोग्य-डैशबोर्ड", welcome_prefix: "स्वागतम्"
    },
    "kok-IN": {
        brand_sub: "रिकव्हरी सांगाती", menu_heading: "मुखेल मेनू", home: "घर", label_language: "भास",
        nav_dashboard: "डॅशबोर्ड", nav_checklist: "चेकलिस्ट", nav_reminders: "रिमाइंडर",
        nav_medicines: "म्हजीं वखदां", nav_doctors: "डॉक्टर वळेरी", nav_prescriptions: "ई-प्रिस्क्रिप्शन",
        nav_emergency: "तात्काळ संपर्क", nav_voice: "व्हॉइस सांगाती", nav_feedback: "अभिप्राय", nav_logout: "लॉगआउट",
        welcome_prefix: "येवकार"
    },
    "ne-IN": {
        brand_sub: "रिकभरी साथी", menu_heading: "मुख्य मेनु", home: "गृहपृष्ठ", label_language: "भाषा",
        nav_dashboard: "ड्यासबोर्ड", nav_checklist: "चेकलिस्ट", nav_reminders: "रिमाइन्डर",
        nav_medicines: "मेरो औषधि", nav_doctors: "डाक्टर सूची", nav_prescriptions: "ई-प्रेस्क्रिप्शन",
        nav_emergency: "आपतकालीन सम्पर्क", nav_voice: "भ्वाइस साथी", nav_feedback: "प्रतिक्रिया", nav_logout: "लगआउट",
        welcome_prefix: "स्वागत छ"
    },
    "mai-IN": {
        brand_sub: "रिकवरी साथी", menu_heading: "मुख्य मेनू", home: "होम", label_language: "भाषा",
        nav_dashboard: "डैशबोर्ड", nav_checklist: "चेकलिस्ट", nav_reminders: "रिमाइंडर",
        nav_medicines: "हमर दवाइ", nav_doctors: "डॉक्टर सूची", nav_prescriptions: "ई-प्रिस्क्रिप्शन",
        nav_emergency: "आपात संपर्क", nav_voice: "वॉइस साथी", nav_feedback: "प्रतिक्रिया", nav_logout: "लॉगआउट",
        welcome_prefix: "स्वागत अछि"
    },
    "doi-IN": {
        brand_sub: "रिकवरी साथी", menu_heading: "मुक्ख मेनू", home: "घर", label_language: "भासा",
        nav_dashboard: "डैशबोर्ड", nav_checklist: "चेकलिस्ट", nav_reminders: "रिमाइंडर",
        nav_medicines: "मेरी दवाइयां", nav_doctors: "डॉक्टर सूची", nav_prescriptions: "ई-प्रिस्क्रिप्शन",
        nav_emergency: "आपात संपर्क", nav_voice: "वॉइस साथी", nav_feedback: "राय", nav_logout: "लॉगआउट",
        welcome_prefix: "सुआगत ऐ"
    },
    "mni-IN": {
        brand_sub: "রিকভরি সাথী", menu_heading: "মেনু", home: "হোম", label_language: "লোল",
        nav_dashboard: "ড্যাশবোর্ড", nav_checklist: "চেকলিস্ট", nav_reminders: "রিমাইন্ডার",
        nav_medicines: "ঐগী হিদাক", nav_doctors: "ডাক্টর লিস্ট", nav_prescriptions: "ই-প্রেসক্রিপশন",
        nav_emergency: "জরুরি যোগাযোগ", nav_voice: "ভয়েস সাথী", nav_feedback: "মতামত", nav_logout: "লগআউট",
        welcome_prefix: "তরাম্না ওকচরি"
    },
    "brx-IN": {
        brand_sub: "रिकभरी लोगो", menu_heading: "मेनु", home: "न'", label_language: "राव",
        nav_dashboard: "डैशबोर्ड", nav_checklist: "चेकलिस्ट", nav_reminders: "रिमाइन्डर",
        nav_medicines: "आंनि मुलि", nav_doctors: "डाक्टर लिसट", nav_prescriptions: "इ-प्रिस्क्रिप्शन",
        nav_emergency: "इमारजेन्सि", nav_voice: "भइस लोगो", nav_feedback: "मिथिनाय", nav_logout: "लगआउट",
        welcome_prefix: "बरायबाय"
    },
    "sat-IN": {
        brand_sub: "रिकभरी साँव", menu_heading: "मेनु", home: "ओड़ाक्", label_language: "पा़रसी",
        nav_dashboard: "डैशबोर्ड", nav_checklist: "चेकलिस्ट", nav_reminders: "रिमाइन्डर",
        nav_medicines: "इञाक् रान", nav_doctors: "डाक्टर लिसट", nav_prescriptions: "इ-प्रिस्क्रिप्शन",
        nav_emergency: "जरुरी संपर्क", nav_voice: "भइस साँव", nav_feedback: "फीडबैक", nav_logout: "लगआउट",
        welcome_prefix: "सगुन दाराम"
    },
    "ks-IN": {
        brand_sub: "ريكवरी ساتھی", menu_heading: "مینو", home: "گھر", label_language: "زبان",
        nav_dashboard: "ڈیش بورڈ", nav_checklist: "چیک لسٹ", nav_reminders: "یاد دہانی",
        nav_medicines: "مین دوائیاں", nav_doctors: "ڈاکٹر فہرست", nav_prescriptions: "ای نسخے",
        nav_emergency: "ہنگامی رابطے", nav_voice: "وائس ساتھی", nav_feedback: "رائے", nav_logout: "لاگ آؤٹ",
        welcome_prefix: "خوش آمدید"
    }
};

const defaultTasks = [
    { id: 1, title: "Drink 8 glasses of water", category: "Diet & Hydration", done: false },
    { id: 2, title: "10-minute gentle walk indoors", category: "Exercise / Mobility", done: false },
    { id: 3, title: "Review evening medication schedule", category: "Medication", done: false }
];

const load = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const save = (key, val) => localStorage.setItem(key, JSON.stringify(val));

let state = {
    user: load("cs_user", null),
    lang: load("cs_lang", "en-IN"),
    tasks: load("cs_tasks", defaultTasks),
    reminders: load("cs_reminders", []),
    medicines: load("cs_medicines", []),
    doctors: load("cs_doctors", []),
    emergency: load("cs_emergency", []),
    prescriptions: load("cs_prescriptions", [])
};

function t(key) {
    const dict = translations[state.lang] || translations["en-IN"];
    return dict[key] || translations["en-IN"][key] || key;
}

function applyLanguage(langCode) {
    state.lang = langCode;
    save("cs_lang", langCode);

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        el.textContent = t(key);
    });

    if (state.user) {
        document.getElementById("welcomeTitle").textContent = `${t("welcome_prefix")}, ${state.user.name}! 👋`;
    }

    const activeNav = document.querySelector(".nav-link.active");
    if (activeNav) {
        const pageId = activeNav.dataset.page;
        document.getElementById("breadcrumb").textContent = activeNav.innerText.trim();
        const titleKey = `title_${pageId}`;
        document.getElementById("pageTitle").textContent = translations[state.lang]?.[titleKey] || activeNav.innerText.trim();
    }
}

function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2600);
}

function populateLanguages() {
    const loginLang = document.getElementById("loginLanguage");
    const topLang = document.getElementById("languageSelect");
    const options = languages.map(l => `<option value="${l.code}">${l.name}</option>`).join("");
    loginLang.innerHTML = options;
    topLang.innerHTML = options;
    loginLang.value = state.lang;
    topLang.value = state.lang;

    loginLang.addEventListener("change", () => applyLanguage(loginLang.value));
    topLang.addEventListener("change", () => {
        applyLanguage(topLang.value);
        showToast(`Language set to ${topLang.options[topLang.selectedIndex].text}`);
    });
}

function setCurrentDate() {
    const el = document.getElementById("currentDate");
    el.textContent = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function goToPage(pageId) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.querySelectorAll(".nav-link[data-page]").forEach(b => b.classList.remove("active"));

    const targetPage = document.getElementById(pageId);
    const targetNav = document.querySelector(`.nav-link[data-page="${pageId}"]`);
    if (targetPage) targetPage.classList.add("active");
    if (targetNav) targetNav.classList.add("active");

    document.getElementById("breadcrumb").textContent = targetNav ? targetNav.innerText.trim() : pageId;
    const titleKey = `title_${pageId}`;
    document.getElementById("pageTitle").textContent = translations[state.lang]?.[titleKey] || (targetNav ? targetNav.innerText.trim() : "CareSaathi");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderUser() {
    const loginScreen = document.getElementById("loginScreen");
    const app = document.getElementById("app");
    if (!state.user) {
        loginScreen.classList.remove("hidden");
        app.classList.add("hidden");
        return;
    }
    loginScreen.classList.add("hidden");
    app.classList.remove("hidden");
    document.getElementById("userName").textContent = state.user.name;
    document.getElementById("userRole").textContent = state.user.role;
    document.getElementById("userInitial").textContent = state.user.name.charAt(0).toUpperCase();
    document.getElementById("languageSelect").value = state.lang;
    applyLanguage(state.lang);
}

document.getElementById("loginForm").addEventListener("submit", e => {
    e.preventDefault();
    state.user = {
        name: document.getElementById("loginName").value.trim(),
        role: document.getElementById("loginRole").value
    };
    state.lang = document.getElementById("loginLanguage").value;
    save("cs_user", state.user);
    save("cs_lang", state.lang);
    renderUser();
    renderAll();
    showToast(`${t("welcome_prefix")}, ${state.user.name}!`);
});

document.getElementById("logoutBtn").addEventListener("click", () => {
    state.user = null;
    localStorage.removeItem("cs_user");
    renderUser();
});

document.querySelectorAll(".nav-link[data-page]").forEach(btn => {
    btn.addEventListener("click", () => goToPage(btn.dataset.page));
});
document.querySelectorAll("[data-go]").forEach(el => {
    el.addEventListener("click", () => goToPage(el.dataset.go));
});

function renderAll() {
    document.getElementById("prescriptionCount").textContent = state.prescriptions.length;
    document.getElementById("medicineCount").textContent = state.medicines.length;
    document.getElementById("pendingTaskCount").textContent = state.tasks.filter(t => !t.done).length;
    document.getElementById("reminderCount").textContent = state.reminders.length;
    renderTasks();
    renderReminders();
    renderMedicines();
    renderDoctors();
    renderEmergency();
    renderPrescriptions();
}

function renderTasks() {
    const list = document.getElementById("taskList");
    const dash = document.getElementById("dashboardChecklist");
    const completed = state.tasks.filter(t => t.done).length;
    document.getElementById("taskProgressPill").textContent = `${completed} / ${state.tasks.length} Completed`;
    if (!state.tasks.length) {
        list.innerHTML = `<p class="empty-message">No recovery tasks added yet.</p>`;
        dash.innerHTML = `<p class="empty-message">No tasks yet.</p>`;
        return;
    }
    list.innerHTML = state.tasks.map(tk => `
        <div class="record">
            <label class="task-item" style="margin:0;">
                <input type="checkbox" ${tk.done ? "checked" : ""} onchange="toggleTask(${tk.id})">
                <div><strong class="${tk.done ? "task-done" : ""}">${tk.title}</strong><small>${tk.category}</small></div>
            </label>
            <div class="record-actions"><button class="delete" onclick="deleteItem('tasks', ${tk.id})">Delete</button></div>
        </div>
    `).join("");
    dash.innerHTML = state.tasks.slice(0, 3).map(tk => `
        <div class="mini-record"><div><strong class="${tk.done ? "task-done" : ""}">${tk.done ? "✓ " : "○ "}${tk.title}</strong><small>${tk.category}</small></div></div>
    `).join("");
}

window.toggleTask = id => {
    const task = state.tasks.find(tk => tk.id === id);
    if (task) task.done = !task.done;
    save("cs_tasks", state.tasks);
    renderAll();
};

document.getElementById("taskForm").addEventListener("submit", e => {
    e.preventDefault();
    state.tasks.unshift({ id: Date.now(), title: document.getElementById("taskTitle").value.trim(), category: document.getElementById("taskCategory").value, done: false });
    save("cs_tasks", state.tasks);
    e.target.reset();
    renderAll();
    showToast("Task added.");
});

function renderReminders() {
    const list = document.getElementById("reminderList");
    const dash = document.getElementById("dashboardReminders");
    if (!state.reminders.length) {
        list.innerHTML = `<p class="empty-message">No reminders scheduled.</p>`;
        dash.innerHTML = `<p class="empty-message">No upcoming reminders.</p>`;
        return;
    }
    list.innerHTML = state.reminders.map(r => `
        <div class="record"><div><strong>${r.title}</strong><small>${r.date} at ${r.time}${r.notes ? " • " + r.notes : ""}</small></div>
        <div class="record-actions"><button class="delete" onclick="deleteItem('reminders', ${r.id})">Delete</button></div></div>
    `).join("");
    dash.innerHTML = state.reminders.slice(0, 3).map(r => `<div class="mini-record"><div><strong>${r.title}</strong><small>${r.date} • ${r.time}</small></div></div>`).join("");
}

document.getElementById("reminderForm").addEventListener("submit", e => {
    e.preventDefault();
    state.reminders.unshift({ id: Date.now(), title: document.getElementById("reminderTitle").value.trim(), date: document.getElementById("reminderDate").value, time: document.getElementById("reminderTime").value, notes: document.getElementById("reminderNotes").value.trim() });
    save("cs_reminders", state.reminders);
    e.target.reset();
    renderAll();
    showToast("Reminder saved.");
});
document.getElementById("clearReminder").addEventListener("click", () => document.getElementById("reminderForm").reset());

function renderMedicines() {
    const list = document.getElementById("medicineList");
    const dash = document.getElementById("dashboardMedicines");
    if (!state.medicines.length) {
        list.innerHTML = `<p class="empty-message">No medicine records added yet.</p>`;
        dash.innerHTML = `<p class="empty-message">No medicines added yet.</p>`;
        return;
    }
    list.innerHTML = state.medicines.map(m => `
        <div class="record"><div><strong>${m.name} ${m.dose ? `(${m.dose})` : ""}</strong><small>${m.schedule || ""} ${m.doctor ? `• Dr. ${m.doctor}` : ""}</small></div>
        <div class="record-actions"><button class="delete" onclick="deleteItem('medicines', ${m.id})">Delete</button></div></div>
    `).join("");
    dash.innerHTML = state.medicines.slice(0, 3).map(m => `<div class="mini-record"><div><strong>${m.name}</strong><small>${m.dose || "Prescribed"}</small></div></div>`).join("");
}

document.getElementById("medicineForm").addEventListener("submit", e => {
    e.preventDefault();
    state.medicines.unshift({ id: Date.now(), name: document.getElementById("medicineName").value.trim(), dose: document.getElementById("medicineDose").value.trim(), schedule: document.getElementById("medicineSchedule").value.trim(), doctor: document.getElementById("medicineDoctor").value.trim() });
    save("cs_medicines", state.medicines);
    e.target.reset();
    renderAll();
    showToast("Medicine saved.");
});
document.getElementById("clearMedicine").addEventListener("click", () => document.getElementById("medicineForm").reset());

function renderDoctors() {
    const list = document.getElementById("doctorList");
    const dash = document.getElementById("dashboardDoctors");
    if (!state.doctors.length) {
        list.innerHTML = `<p class="empty-message">No doctors added yet.</p>`;
        dash.innerHTML = `<p class="empty-message">No doctors listed yet.</p>`;
        return;
    }
    list.innerHTML = state.doctors.map(d => `
        <div class="record"><div><strong>${d.name}</strong><small>${d.speciality || "General"} ${d.hospital ? "• " + d.hospital : ""} ${d.phone ? "• " + d.phone : ""}</small></div>
        <div class="record-actions"><button class="delete" onclick="deleteItem('doctors', ${d.id})">Delete</button></div></div>
    `).join("");
    dash.innerHTML = state.doctors.slice(0, 3).map(d => `<div class="mini-record"><div><strong>${d.name}</strong><small>${d.speciality || "Doctor"}</small></div></div>`).join("");
}

document.getElementById("doctorForm").addEventListener("submit", e => {
    e.preventDefault();
    state.doctors.unshift({ id: Date.now(), name: document.getElementById("doctorName").value.trim(), speciality: document.getElementById("doctorSpeciality").value.trim(), phone: document.getElementById("doctorPhone").value.trim(), hospital: document.getElementById("doctorHospital").value.trim() });
    save("cs_doctors", state.doctors);
    e.target.reset();
    renderAll();
    showToast("Doctor saved.");
});
document.getElementById("clearDoctor").addEventListener("click", () => document.getElementById("doctorForm").reset());

function renderEmergency() {
    const list = document.getElementById("emergencyList");
    if (!state.emergency.length) {
        list.innerHTML = `<p class="empty-message">No emergency contacts saved yet.</p>`;
        return;
    }
    list.innerHTML = state.emergency.map(c => `
        <div class="record"><div><strong>${c.name} (${c.relation || "Contact"})</strong><small>${c.phone} • ${c.availability}</small></div>
        <div class="record-actions"><a href="tel:${c.phone}"><button type="button">Call</button></a><button class="delete" onclick="deleteItem('emergency', ${c.id})">Delete</button></div></div>
    `).join("");
}

document.getElementById("emergencyForm").addEventListener("submit", e => {
    e.preventDefault();
    state.emergency.unshift({ id: Date.now(), name: document.getElementById("emergencyName").value.trim(), relation: document.getElementById("emergencyRelation").value.trim(), phone: document.getElementById("emergencyPhone").value.trim(), availability: document.getElementById("emergencyAvailability").value });
    save("cs_emergency", state.emergency);
    e.target.reset();
    renderAll();
    showToast("Emergency contact saved.");
});
document.getElementById("clearEmergency").addEventListener("click", () => document.getElementById("emergencyForm").reset());

function renderPrescriptions() {
    const list = document.getElementById("prescriptionList");
    if (!state.prescriptions.length) {
        list.innerHTML = `<p class="empty-message">No PDF documents uploaded yet.</p>`;
        return;
    }
    list.innerHTML = state.prescriptions.map(p => `
        <div class="record"><div><strong>📄 ${p.name}</strong><small>Uploaded on ${p.date} • ${p.size}</small></div>
        <div class="record-actions"><button class="delete" onclick="deleteItem('prescriptions', ${p.id})">Delete</button></div></div>
    `).join("");
}

document.getElementById("uploadPrescription").addEventListener("click", () => {
    const input = document.getElementById("prescriptionFile");
    const file = input.files[0];
    if (!file) return showToast("Please select a PDF file first.");
    state.prescriptions.unshift({ id: Date.now(), name: file.name, size: (file.size / 1024).toFixed(1) + " KB", date: new Date().toLocaleDateString("en-GB") });
    save("cs_prescriptions", state.prescriptions);
    input.value = "";
    renderAll();
    showToast("PDF document saved.");
});

window.deleteItem = (collection, id) => {
    state[collection] = state[collection].filter(item => item.id !== id);
    save(`cs_${collection}`, state[collection]);
    renderAll();
    showToast("Record removed.");
};

// Voice Companion
const chatWindow = document.getElementById("chatWindow");
const voiceStatus = document.getElementById("voiceStatus");

function addChatMessage(text, sender) {
    const empty = chatWindow.querySelector(".empty-message");
    if (empty) empty.remove();
    const div = document.createElement("div");
    div.className = `chat-message ${sender}`;
    div.textContent = text;
    chatWindow.appendChild(div);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

function speak(text) {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = state.lang;
        window.speechSynthesis.speak(utter);
    }
}

function handleUserMessage(text) {
    const clean = text.trim();
    if (!clean) return;
    addChatMessage(clean, "user");
    const reply = "I can help you navigate CareSaathi. Check your medicines, checklist, reminders, or call 112 for emergencies.";
    setTimeout(() => { addChatMessage(reply, "bot"); speak(reply); }, 300);
}

document.getElementById("sendMessage").addEventListener("click", () => {
    const input = document.getElementById("voiceMessage");
    handleUserMessage(input.value);
    input.value = "";
});
document.getElementById("voiceMessage").addEventListener("keydown", e => {
    if (e.key === "Enter") { handleUserMessage(e.target.value); e.target.value = ""; }
});
document.getElementById("welcomeVoice").addEventListener("click", () => {
    const msg = `${t("welcome_prefix")} CareSaathi${state.user ? ", " + state.user.name : ""}.`;
    addChatMessage(msg, "bot");
    speak(msg);
});

let recognition = null;
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.onstart = () => {
        voiceStatus.textContent = "Listening...";
        document.getElementById("startVoice").disabled = true;
        document.getElementById("stopVoice").disabled = false;
    };
    recognition.onresult = e => handleUserMessage(e.results[0][0].transcript);
    recognition.onend = () => {
        voiceStatus.textContent = "Microphone is off.";
        document.getElementById("startVoice").disabled = false;
        document.getElementById("stopVoice").disabled = true;
    };
}
document.getElementById("startVoice").addEventListener("click", () => {
    if (!recognition) return showToast("Speech recognition not supported.");
    recognition.lang = state.lang;
    recognition.start();
});
document.getElementById("stopVoice").addEventListener("click", () => { if (recognition) recognition.stop(); });

document.getElementById("feedbackForm").addEventListener("submit", e => {
    e.preventDefault();
    document.getElementById("feedbackSuccess").classList.remove("hidden");
    e.target.reset();
    showToast("Feedback submitted!");
});

// Initialize
populateLanguages();
setCurrentDate();
renderUser();
renderAll();
applyLanguage(state.lang);