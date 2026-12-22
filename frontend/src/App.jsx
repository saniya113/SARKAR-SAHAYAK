
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [status, setStatus] = useState('Checking...')
  const [language, setLanguage] = useState('English')
  const [search, setSearch] = useState('')
  const [schemes, setSchemes] = useState([])
  const [availableSchemes, setAvailableSchemes] = useState([])
  const [selectedScheme, setSelectedScheme] = useState(null)
  const [selectedDocumentScheme, setSelectedDocumentScheme] = useState(null)
  const [preparedDocuments, setPreparedDocuments] = useState({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  // AI Chatbot states
const [chatQuestion, setChatQuestion] = useState('')
const [chatMessages, setChatMessages] = useState([])
const [chatLoading, setChatLoading] = useState(false)
const [chatError, setChatError] = useState('')
  
const [eligibilityForm, setEligibilityForm] = useState({
  age: '',
  district: '',
  beneficiary_category: 'Old Age',

  // NTR Bharosa
  has_white_ration_card: 'true',
  is_local_resident: 'true',
  receives_other_pension: 'false',

  // Post-Matric Scholarship
  annual_family_income: '',
  attendance_percentage: '',
  course_level: 'Degree',
  institution_type: 'Government College',
  study_mode: 'Regular',
  admission_quota: 'Convener',
    // Annadata Sukhibhava
  farmer_type: 'Landowner Farmer',
  has_land_records: 'true',
  has_rofr_document: 'false',
  has_cultivation_certificate: 'false',
  has_e_panta_record: 'false',

  // Preliminary exclusion checks
  is_institutional_landholder: 'false',
  is_income_tax_payer: 'false',
  is_government_employee: 'false',
  is_registered_professional: 'false'
})


const [eligibilityResult, setEligibilityResult] = useState(null)
const [eligibilityLoading, setEligibilityLoading] = useState(false)
const [eligibilityError, setEligibilityError] = useState('')

  useEffect(() => {
    fetch('/api/health')
      .then(response => {
        if (!response.ok) throw new Error('Backend error')
        return response.json()
      })
      .then(data => setStatus(data.status))
      .catch(() => setStatus('Offline'))
  }, [])

useEffect(() => {
  async function loadAvailableSchemes() {
    try {
      const response = await fetch('/api/schemes')

      if (!response.ok) {
        throw new Error('Unable to load schemes')
      }

      const data = await response.json()
      setAvailableSchemes(Array.isArray(data.schemes) ? data.schemes : [])
    } catch (error) {
      console.error('Scheme loading error:', error)
    }
  }

  loadAvailableSchemes()
}, [])


  const translations = {
    English: {
      home: 'Home', services: 'Services', about: 'About', language: 'Select language',
      chatbotTitle: 'Ask SARKAR SAHAYAK', chatbotIntro: 'Have questions about Andhra Pradesh government schemes? Ask our AI assistant.',
      chatWelcome: 'Hello! Ask me about government schemes in Andhra Pradesh.', chatSources: 'Official Sources:', chatThinking: 'SARKAR SAHAYAK is thinking...',
      chatPlaceholder: 'Ask about government schemes...', send: 'Send', sending: 'Sending...',
      eyebrowHero: 'YOUR GOVERNMENT SCHEME COMPANION', searchButton: 'Search', searching: 'Searching schemes...',
      schemesFound: 'Government Schemes Found', department: 'Department:', beneficiaries: 'Beneficiaries:',
      eligibilityDetails: 'View eligibility details', noSchemes: 'No matching schemes found.',
      multilingual: 'Multilingual support', easyEligibility: 'Easy eligibility guidance', aiAssistance: 'AI-powered assistance',
      digitalIndia: 'Digital India', smartAssistance: 'Smart Assistance', whatOffer: 'WHAT WE OFFER',
      welfareIntro: 'Everything you need to access government welfare schemes.', personalized: 'PERSONALIZED SCHEME DISCOVERY',
      checkEligibility: 'Check Your Eligibility', chooseScheme: 'Choose a scheme', eligibilityIntro: 'Enter your details to check preliminary eligibility for Andhra Pradesh government schemes.',
      pensionDetails: 'Pension Applicant Details', studentDetails: 'Student Details', farmerDetails: 'Farmer Details', verificationQuestions: 'Additional Verification Questions',
      age: 'Age', agePlaceholder: 'Enter your age', district: 'District', districtPlaceholder: 'Enter your AP district', category: 'Beneficiary Category',
      yes: 'Yes', no: 'No', whiteCard: 'Do you have a white ration card?', localResident: 'Are you a local resident of Andhra Pradesh?', otherPension: 'Are you receiving another pension?',
      income: 'Annual Family Income (₹)', incomePlaceholder: 'Enter annual family income', attendance: 'Attendance Percentage', attendancePlaceholder: 'Example: 85',
      courseLevel: 'Course Level', institutionType: 'Institution Type', studyMode: 'Study Mode', admissionQuota: 'Admission Quota',
      farmerCategory: 'Farmer Category', landRecords: 'Do you have land ownership records?', rofr: 'Do you have an RoFR document?', cultivation: 'Do you have a cultivation certificate / CCRC?', ePanta: 'Do you have an e-Panta record?',
      institutional: 'Are you an institutional landholder?', taxpayer: 'Are you an income tax payer?', governmentEmployee: 'Are you a government employee?', professional: 'Are you a registered practicing professional?',
      submitEligibility: 'Check My Eligibility', checking: 'Checking...', assessment: 'Assessment:', conditions: 'Conditions not matched:', missing: 'Information required:', verification: 'Verification:', officialSources: 'Official Sources', unavailableSources: 'Official source links are currently unavailable.',
      aboutTitle: 'Making Government Services Easier', aboutText: 'SARKAR SAHAYAK uses artificial intelligence and multilingual technology to help citizens discover government schemes, understand eligibility and access application guidance.',
      footerText: 'Technology for accessible government services.', backend: 'Backend:', documentsEyebrow: 'DOCUMENT ASSISTANCE', documentsTitle: 'Prepare your documents', documentsIntro: 'Review the documents recorded for a scheme and track what you have prepared.', documentsScheme: 'Select Government Scheme', documentsGroup: 'Document category', documentsUnavailable: 'Document information is not available for this scheme. Please verify the required documents with the official department.', documentsNotice: 'This checklist is for preparation only and does not guarantee eligibility or approval.', prepared: 'Prepared', notPrepared: 'Not prepared', openOfficial: 'Open official source', officialVerification: 'Verify current requirements with the official source before applying.', copyright: '© 2026 SARKAR SAHAYAK. Final Year Project.',
      errors: { search: 'Unable to load schemes. Please try again.', chat: 'Something went wrong.', eligibility: 'Unable to assess eligibility.' },
      servicesCards: [
        ['🏛️', 'Find Government Schemes', 'Discover central and state government schemes.', 'Explore Schemes'],
        ['✓', 'Check Eligibility', 'Find schemes based on your eligibility.', 'Check Eligibility'],
        ['🤖', 'AI Assistant', 'Get answers to government scheme questions.', 'Ask AI Assistant'],
        ['📄', 'Document Assistance', 'Understand documents required for applications.', 'Explore Documents']
      ],
      heading: 'Government schemes, made accessible to everyone.',
      subtitle: 'Discover schemes, check your eligibility and get application guidance in your preferred language.',
      search: 'Search government schemes...',
      servicesHeading: 'Explore Our Services'
    },
    Telugu: {
      home: 'హోమ్', services: 'సేవలు', about: 'మా గురించి', language: 'భాషను ఎంచుకోండి', chatbotTitle: 'SARKAR SAHAYAKను అడగండి', chatbotIntro: 'ఆంధ్రప్రదేశ్ ప్రభుత్వ పథకాల గురించి ప్రశ్నలు ఉన్నాయా? మా AI సహాయకుడిని అడగండి.', chatWelcome: 'ఆంధ్రప్రదేశ్ ప్రభుత్వ పథకాల గురించి నన్ను అడగండి.', chatSources: 'అధికారిక వనరులు:', chatThinking: 'SARKAR SAHAYAK ఆలోచిస్తోంది...', chatPlaceholder: 'ప్రభుత్వ పథకాల గురించి అడగండి...', send: 'పంపండి', sending: 'పంపుతోంది...', eyebrowHero: 'మీ ప్రభుత్వ పథకాల సహాయకుడు', searchButton: 'వెతకండి', searching: 'పథకాలను వెతుకుతోంది...', schemesFound: 'ప్రభుత్వ పథకాలు కనుగొనబడ్డాయి', department: 'శాఖ:', beneficiaries: 'లబ్ధిదారులు:', eligibilityDetails: 'అర్హత వివరాలు చూడండి', noSchemes: 'సరిపోలే పథకాలు కనబడలేదు.', multilingual: 'బహుభాషా మద్దతు', easyEligibility: 'సులభమైన అర్హత మార్గదర్శకత్వం', aiAssistance: 'AI ఆధారిత సహాయం', digitalIndia: 'డిజిటల్ ఇండియా', smartAssistance: 'స్మార్ట్ సహాయం', whatOffer: 'మేము అందించేవి', welfareIntro: 'ప్రభుత్వ సంక్షేమ పథకాలను పొందడానికి అవసరమైన ప్రతిదీ.', personalized: 'వ్యక్తిగతీకరించిన పథక అన్వేషణ', checkEligibility: 'మీ అర్హతను తనిఖీ చేయండి', chooseScheme: 'పథకాన్ని ఎంచుకోండి', eligibilityIntro: 'ఆంధ్రప్రదేశ్ ప్రభుత్వ పథకాల ప్రాథమిక అర్హతను తెలుసుకోవడానికి మీ వివరాలను నమోదు చేయండి.', pensionDetails: 'పెన్షన్ దరఖాస్తుదారు వివరాలు', studentDetails: 'విద్యార్థి వివరాలు', farmerDetails: 'రైతు వివరాలు', verificationQuestions: 'అదనపు ధృవీకరణ ప్రశ్నలు', age: 'వయస్సు', agePlaceholder: 'మీ వయస్సు నమోదు చేయండి', district: 'జిల్లా', districtPlaceholder: 'మీ ఆంధ్రప్రదేశ్ జిల్లాను నమోదు చేయండి', category: 'లబ్ధిదారు వర్గం', yes: 'అవును', no: 'కాదు', whiteCard: 'మీ వద్ద తెల్ల రేషన్ కార్డు ఉందా?', localResident: 'మీరు ఆంధ్రప్రదేశ్ స్థానిక నివాసియా?', otherPension: 'మీరు మరొక పెన్షన్ పొందుతున్నారా?', income: 'వార్షిక కుటుంబ ఆదాయం (₹)', incomePlaceholder: 'వార్షిక కుటుంబ ఆదాయం నమోదు చేయండి', attendance: 'హాజరు శాతం', attendancePlaceholder: 'ఉదాహరణ: 85', courseLevel: 'కోర్సు స్థాయి', institutionType: 'సంస్థ రకం', studyMode: 'చదువు విధానం', admissionQuota: 'ప్రవేశ కోటా', farmerCategory: 'రైతు వర్గం', landRecords: 'మీ వద్ద భూమి యాజమాన్య రికార్డులు ఉన్నాయా?', rofr: 'మీ వద్ద RoFR పత్రం ఉందా?', cultivation: 'మీ వద్ద సాగు ధృవపత్రం / CCRC ఉందా?', ePanta: 'మీ వద్ద e-Panta రికార్డు ఉందా?', institutional: 'మీరు సంస్థాగత భూయజమానినా?', taxpayer: 'మీరు ఆదాయపు పన్ను చెల్లింపుదారా?', governmentEmployee: 'మీరు ప్రభుత్వ ఉద్యోగినా?', professional: 'మీరు నమోదు చేసిన వృత్తి నిపుణులా?', submitEligibility: 'నా అర్హతను తనిఖీ చేయండి', checking: 'తనిఖీ చేస్తోంది...', assessment: 'అంచనా:', conditions: 'సరిపోలని షరతులు:', missing: 'అవసరమైన సమాచారం:', verification: 'ధృవీకరణ:', officialSources: 'అధికారిక వనరులు', unavailableSources: 'అధికారిక వనరుల లింకులు ప్రస్తుతం అందుబాటులో లేవు.', aboutTitle: 'ప్రభుత్వ సేవలను సులభతరం చేయడం', aboutText: 'పౌరులు ప్రభుత్వ పథకాలను కనుగొని, అర్హతను అర్థం చేసుకుని, దరఖాస్తు మార్గదర్శకత్వం పొందేందుకు SARKAR SAHAYAK కృత్రిమ మేధస్సు మరియు బహుభాషా సాంకేతికతను ఉపయోగిస్తుంది.', footerText: 'అందరికీ అందుబాటులో ఉండే ప్రభుత్వ సేవల కోసం సాంకేతికత.', copyright: '© 2026 SARKAR SAHAYAK. చివరి సంవత్సరం ప్రాజెక్ట్.', errors: { search: 'పథకాలను లోడ్ చేయలేకపోయాం. మళ్లీ ప్రయత్నించండి.', chat: 'ఏదో తప్పు జరిగింది.', eligibility: 'అర్హతను తనిఖీ చేయలేకపోయాం.' }, servicesCards: [['🏛️', 'ప్రభుత్వ పథకాలను కనుగొనండి', 'కేంద్ర మరియు రాష్ట్ర ప్రభుత్వ పథకాలను కనుగొనండి.', 'పథకాలను చూడండి'], ['✓', 'అర్హతను తనిఖీ చేయండి', 'మీ అర్హత ఆధారంగా పథకాలను కనుగొనండి.', 'అర్హత తనిఖీ'], ['🤖', 'AI సహాయకుడు', 'ప్రభుత్వ పథకాల ప్రశ్నలకు సమాధానాలు పొందండి.', 'AIని అడగండి'], ['📄', 'పత్రాల సహాయం', 'దరఖాస్తులకు అవసరమైన పత్రాలను అర్థం చేసుకోండి.', 'పత్రాలను చూడండి']],
      documentsEyebrow: 'పత్రాల సహాయం', documentsTitle: 'మీ పత్రాలను సిద్ధం చేసుకోండి', documentsIntro: 'పథకానికి నమోదు చేసిన పత్రాలను పరిశీలించి, మీరు సిద్ధం చేసిన వాటిని గుర్తించండి.', documentsScheme: 'ప్రభుత్వ పథకాన్ని ఎంచుకోండి', documentsGroup: 'పత్రాల వర్గం', documentsUnavailable: 'ఈ పథకానికి పత్రాల సమాచారం అందుబాటులో లేదు. అధికారిక శాఖతో అవసరమైన పత్రాలను ధృవీకరించండి.', documentsNotice: 'ఈ చెక్‌లిస్ట్ సిద్ధత కోసం మాత్రమే; ఇది అర్హత లేదా ఆమోదానికి హామీ ఇవ్వదు.', prepared: 'సిద్ధం', notPrepared: 'ఇంకా సిద్ధం కాలేదు', openOfficial: 'అధికారిక వనరును తెరవండి', officialVerification: 'దరఖాస్తు చేయడానికి ముందు అధికారిక వనరులో ప్రస్తుత అవసరాలను ధృవీకరించండి.',
      heading: 'ప్రభుత్వ పథకాలు అందరికీ సులభంగా.',
      subtitle: 'పథకాలను కనుగొనండి, అర్హతను తెలుసుకోండి మరియు దరఖాస్తు మార్గదర్శకత్వం పొందండి.',
      search: 'ప్రభుత్వ పథకాలను వెతకండి...',
      servicesHeading: 'మా సేవలను అన్వేషించండి'
    },
    Hindi: {
      home: 'होम', services: 'सेवाएं', about: 'हमारे बारे में', language: 'भाषा चुनें', chatbotTitle: 'SARKAR SAHAYAK से पूछें', chatbotIntro: 'आंध्र प्रदेश की सरकारी योजनाओं के बारे में सवाल हैं? हमारे AI सहायक से पूछें।', chatWelcome: 'आंध्र प्रदेश की सरकारी योजनाओं के बारे में मुझसे पूछें।', chatSources: 'आधिकारिक स्रोत:', chatThinking: 'SARKAR SAHAYAK सोच रहा है...', chatPlaceholder: 'सरकारी योजनाओं के बारे में पूछें...', send: 'भेजें', sending: 'भेज रहा है...', eyebrowHero: 'आपका सरकारी योजना सहायक', searchButton: 'खोजें', searching: 'योजनाएं खोजी जा रही हैं...', schemesFound: 'सरकारी योजनाएं मिलीं', department: 'विभाग:', beneficiaries: 'लाभार्थी:', eligibilityDetails: 'पात्रता विवरण देखें', noSchemes: 'कोई मिलती-जुलती योजना नहीं मिली।', multilingual: 'बहुभाषी सहायता', easyEligibility: 'सरल पात्रता मार्गदर्शन', aiAssistance: 'AI सहायता', digitalIndia: 'डिजिटल इंडिया', smartAssistance: 'स्मार्ट सहायता', whatOffer: 'हमारी सेवाएं', welfareIntro: 'सरकारी कल्याण योजनाओं तक पहुंचने के लिए आवश्यक सब कुछ।', personalized: 'व्यक्तिगत योजना खोज', checkEligibility: 'अपनी पात्रता जांचें', chooseScheme: 'योजना चुनें', eligibilityIntro: 'आंध्र प्रदेश की सरकारी योजनाओं की प्रारंभिक पात्रता जांचने के लिए अपना विवरण दर्ज करें।', pensionDetails: 'पेंशन आवेदक का विवरण', studentDetails: 'छात्र का विवरण', farmerDetails: 'किसान का विवरण', verificationQuestions: 'अतिरिक्त सत्यापन प्रश्न', age: 'आयु', agePlaceholder: 'अपनी आयु दर्ज करें', district: 'जिला', districtPlaceholder: 'अपना आंध्र प्रदेश जिला दर्ज करें', category: 'लाभार्थी श्रेणी', yes: 'हां', no: 'नहीं', whiteCard: 'क्या आपके पास सफेद राशन कार्ड है?', localResident: 'क्या आप आंध्र प्रदेश के स्थानीय निवासी हैं?', otherPension: 'क्या आपको कोई अन्य पेंशन मिल रही है?', income: 'वार्षिक पारिवारिक आय (₹)', incomePlaceholder: 'वार्षिक पारिवारिक आय दर्ज करें', attendance: 'उपस्थिति प्रतिशत', attendancePlaceholder: 'उदाहरण: 85', courseLevel: 'पाठ्यक्रम स्तर', institutionType: 'संस्था का प्रकार', studyMode: 'अध्ययन का तरीका', admissionQuota: 'प्रवेश कोटा', farmerCategory: 'किसान श्रेणी', landRecords: 'क्या आपके पास भूमि स्वामित्व रिकॉर्ड हैं?', rofr: 'क्या आपके पास RoFR दस्तावेज़ है?', cultivation: 'क्या आपके पास खेती प्रमाणपत्र / CCRC है?', ePanta: 'क्या आपके पास e-Panta रिकॉर्ड है?', institutional: 'क्या आप संस्थागत भूमि धारक हैं?', taxpayer: 'क्या आप आयकरदाता हैं?', governmentEmployee: 'क्या आप सरकारी कर्मचारी हैं?', professional: 'क्या आप पंजीकृत व्यवसायी हैं?', submitEligibility: 'मेरी पात्रता जांचें', checking: 'जांच हो रही है...', assessment: 'आकलन:', conditions: 'पूरी न हुई शर्तें:', missing: 'आवश्यक जानकारी:', verification: 'सत्यापन:', officialSources: 'आधिकारिक स्रोत', unavailableSources: 'आधिकारिक स्रोत लिंक अभी उपलब्ध नहीं हैं।', aboutTitle: 'सरकारी सेवाओं को आसान बनाना', aboutText: 'SARKAR SAHAYAK नागरिकों को सरकारी योजनाएं खोजने, पात्रता समझने और आवेदन मार्गदर्शन प्राप्त करने में मदद करने के लिए कृत्रिम बुद्धिमत्ता और बहुभाषी तकनीक का उपयोग करता है।', footerText: 'सुलभ सरकारी सेवाओं के लिए तकनीक।', copyright: '© 2026 SARKAR SAHAYAK. अंतिम वर्ष परियोजना।', errors: { search: 'योजनाएं लोड नहीं हो सकीं। कृपया फिर प्रयास करें।', chat: 'कुछ गलत हो गया।', eligibility: 'पात्रता जांच नहीं हो सकी।' }, servicesCards: [['🏛️', 'सरकारी योजनाएं खोजें', 'केंद्र और राज्य सरकार की योजनाएं खोजें।', 'योजनाएं देखें'], ['✓', 'पात्रता जांचें', 'अपनी पात्रता के आधार पर योजनाएं खोजें।', 'पात्रता जांचें'], ['🤖', 'AI सहायक', 'सरकारी योजनाओं के सवालों के जवाब पाएं।', 'AI से पूछें'], ['📄', 'दस्तावेज़ सहायता', 'आवेदन के लिए आवश्यक दस्तावेज़ समझें।', 'दस्तावेज़ देखें']],
      documentsEyebrow: 'दस्तावेज़ सहायता', documentsTitle: 'अपने दस्तावेज़ तैयार करें', documentsIntro: 'किसी योजना के लिए दर्ज दस्तावेज़ देखें और तैयार दस्तावेज़ों को चिह्नित करें।', documentsScheme: 'सरकारी योजना चुनें', documentsGroup: 'दस्तावेज़ श्रेणी', documentsUnavailable: 'इस योजना के लिए दस्तावेज़ की जानकारी उपलब्ध नहीं है। आवश्यक दस्तावेज़ों की आधिकारिक विभाग से पुष्टि करें।', documentsNotice: 'यह चेकलिस्ट केवल तैयारी के लिए है और पात्रता या स्वीकृति की गारंटी नहीं देती।', prepared: 'तैयार', notPrepared: 'तैयार नहीं', openOfficial: 'आधिकारिक स्रोत खोलें', officialVerification: 'आवेदन करने से पहले आधिकारिक स्रोत पर वर्तमान आवश्यकताओं की पुष्टि करें।',
      heading: 'सरकारी योजनाएं अब सभी के लिए आसान।',
      subtitle: 'योजनाएं खोजें, अपनी पात्रता जांचें और आवेदन संबंधी मार्गदर्शन प्राप्त करें।',
      search: 'सरकारी योजनाएं खोजें...',
      servicesHeading: 'हमारी सेवाएं'
    }
  }

  const content = translations[language] || translations.English
  const t = key => content[key] ?? translations.English[key] ?? key
  const services = (Array.isArray(content.servicesCards) ? content.servicesCards : []).map(([icon, title, description, action]) => ({ icon, title, description, action }))
  const documentGroups = scheme => {
    const documents = scheme?.required_documents
    if (!Array.isArray(documents) || documents.length === 0) return []
    if (documents.every(item => typeof item === 'object' && item !== null && Array.isArray(item.documents))) {
      return documents.map(item => ({ category: item.category || t('documentsGroup'), documents: item.documents.filter(Boolean) }))
    }
    return [{ category: t('documentsGroup'), documents: documents.filter(Boolean) }]
  }
  const schemeCategories = scheme => Array.isArray(scheme?.beneficiary_categories)
    ? scheme.beneficiary_categories.filter(Boolean).join(', ')
    : t('unavailableSources')
  const schemeConditions = scheme => Array.isArray(scheme?.eligibility?.common_conditions)
    ? scheme.eligibility.common_conditions.filter(Boolean)
    : []
  const safeList = value => Array.isArray(value) ? value.filter(Boolean) : []

  
async function handleSearch(event) {
  event.preventDefault()

  if (!search.trim()) return

  setLoading(true)
  setError('')
  setSchemes([])

  try {
    const response = await fetch(
      `/api/schemes?q=${encodeURIComponent(search)}`
    )

    if (!response.ok) {
      throw new Error('Unable to search schemes')
    }

    const data = await response.json()
    setSchemes(data.schemes || [])
  } catch {
    setError(translations[language]?.errors?.search || translations.English.errors.search)
  } finally {
    setLoading(false)
  }
}

async function handleEligibilitySubmit(event) {
  event.preventDefault()

  setEligibilityLoading(true)
  setEligibilityError('')
  setEligibilityResult(null)

  try {
    const schemeId = selectedScheme?.scheme_id

    if (!schemeId) {
      throw new Error('Please select a government scheme first.')
    }

    // Convert form values safely
    const toBoolean = (value) => {
      if (value === 'true') return true
      if (value === 'false') return false
      return null
    }

    const toNumber = (value) => {
      if (value === '' || value === null || value === undefined) {
        return null
      }
      const number = Number(value)
      return Number.isFinite(number) ? number : null
    }

    const isAnnadata =
      schemeId === 'AP_ANNADATA_SUKHIBHAVA_001'

    const payload = {
      scheme_id: schemeId,

      age: toNumber(eligibilityForm.age),
      district: eligibilityForm.district?.trim() || null,

      beneficiary_category: isAnnadata
        ? eligibilityForm.farmer_type
        : eligibilityForm.beneficiary_category,

      // NTR Bharosa
      has_white_ration_card: toBoolean(
        eligibilityForm.has_white_ration_card
      ),
      is_local_resident: toBoolean(
        eligibilityForm.is_local_resident
      ),
      receives_other_pension: toBoolean(
        eligibilityForm.receives_other_pension
      ),

      // Post-Matric Scholarship
      annual_family_income: toNumber(
        eligibilityForm.annual_family_income
      ),
      attendance_percentage: toNumber(
        eligibilityForm.attendance_percentage
      ),
      course_level: eligibilityForm.course_level || null,
      institution_type: eligibilityForm.institution_type || null,
      study_mode: eligibilityForm.study_mode || null,
      admission_quota: eligibilityForm.admission_quota || null,

      // Annadata Sukhibhava
      farmer_type: eligibilityForm.farmer_type || null,
      has_land_records: toBoolean(eligibilityForm.has_land_records),
      has_rofr_document: toBoolean(eligibilityForm.has_rofr_document),
      has_cultivation_certificate: toBoolean(
        eligibilityForm.has_cultivation_certificate
      ),
      has_e_panta_record: toBoolean(
        eligibilityForm.has_e_panta_record
      ),

      // Preliminary exclusion checks
      is_institutional_landholder: toBoolean(
        eligibilityForm.is_institutional_landholder
      ),
      is_income_tax_payer: toBoolean(
        eligibilityForm.is_income_tax_payer
      ),
      is_government_employee: toBoolean(
        eligibilityForm.is_government_employee
      ),
      is_registered_professional: toBoolean(
        eligibilityForm.is_registered_professional
      )
    }

    const response = await fetch('/api/eligibility/assess-selected', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    })

    const data = await response.json()

    if (!response.ok || data.status === 'error') {
      throw new Error(
        data.detail || data.message || 'Eligibility assessment failed'
      )
    }

    setEligibilityResult(data)

  } catch {
    setEligibilityError(translations[language]?.errors?.eligibility || translations.English.errors.eligibility)
  } finally {
    setEligibilityLoading(false)
  }
}

async function handleChatSubmit(event) {
  event.preventDefault()

  const question = chatQuestion.trim()

  if (!question || chatLoading) return

  setChatMessages(prev => [
    ...prev,
    { role: 'user', content: question }
  ])

  setChatQuestion('')
  setChatLoading(true)
  setChatError('')

  try {
    const response = await fetch('/api/chat/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
  question,
  language
})
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.detail || 'Unable to get an answer.')
    }

    setChatMessages(prev => [
      ...prev,
      {
        role: 'assistant',
        content: data.answer,
        sources: data.sources || []
      }
    ])

  } catch {
    setChatError(translations[language]?.errors?.chat || translations.English.errors.chat)
  } finally {
    setChatLoading(false)
  }
}

  return (
    <div className="app">

      <header className="navbar">
        <a className="brand" href="/">
          <span className="brand-icon">🏛️</span>
          <span>SARKAR <strong>SAHAYAK</strong></span>
        </a>

        <nav className="nav-links">
          <a href="#home">{t('home')}</a>
          <a href="#services">{t('services')}</a>
          <a href="#about">{t('about')}</a>
        </nav>

        <select
          className="language-select"
          value={language}
          onChange={event => setLanguage(event.target.value)}
          aria-label={t('language')}
        >
          <option value="English">English</option>
          <option value="Telugu">తెలుగు</option>
          <option value="Hindi">हिंदी</option>
        </select>
      </header>

      <main>

<section className="chatbot-section" id="chatbot">
  <h2>{t('chatbotTitle')}</h2>
  <p>
    {t('chatbotIntro')}
  </p>

  <div className="chat-window">
    {chatMessages.length === 0 && (
      <p className="chat-welcome">
        {t('chatWelcome')}
      </p>
    )}

    {chatMessages.map((message, index) => (
      <div className={`chat-message ${message.role}`} key={index}>
        <strong>
          {message.role === 'user' ? 'You' : 'SARKAR SAHAYAK'}
        </strong>

        <p>{message.content}</p>

        {message.sources?.length > 0 && (
          <div className="chat-sources">
            <strong>{t('chatSources')}</strong>
            <ul>
              {Array.isArray(message.sources) && message.sources.map((source, sourceIndex) => {
                const url = typeof source === 'string'
                  ? source
                  : source.url

                return url ? (
                  <li key={sourceIndex}>
                    <a href={url} target="_blank" rel="noreferrer">
                      {typeof source === 'string'
                        ? source
                        : source.name || source.title || url}
                    </a>
                  </li>
                ) : null
              })}
            </ul>
          </div>
        )}
      </div>
    ))}

    {chatLoading && (
      <p className="chat-loading">{t('chatThinking')}</p>
    )}

    {chatError && (
      <p className="search-error">{chatError}</p>
    )}
  </div>

  <form className="chat-input-form" onSubmit={handleChatSubmit}>
    <input
      type="text"
      placeholder={t('chatPlaceholder')}
      value={chatQuestion}
      onChange={event => setChatQuestion(event.target.value)}
      maxLength={2000}
    />

    <button type="submit" disabled={chatLoading || !chatQuestion.trim()}>
      {chatLoading ? t('sending') : t('send')}
    </button>
  </form>
</section>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">{t('eyebrowHero')}</span>

            <h1>{content.heading}</h1>

            <p>{content.subtitle}</p>

            <form className="search-box" onSubmit={handleSearch}>
              <input
                type="search"
                placeholder={content.search}
                value={search}
                onChange={event => setSearch(event.target.value)}
              />
              <button type="submit">{t('searchButton')}</button>
            </form>

{loading && <p className="search-message">{t('searching')}</p>}

{error && <p className="search-error">{error}</p>}

{schemes.length > 0 && (
  <div className="search-results">
    <h2>{t('schemesFound')}</h2>

    {schemes.map(scheme => (
      <article className="scheme-card" key={scheme.scheme_id}>
        <span className="scheme-category">{scheme.category}</span>
        <h3>{scheme.scheme_name}</h3>
        <p>{scheme.description}</p>
        <p><strong>{t('department')}</strong> {scheme.department}</p>
        <p>
          <strong>{t('beneficiaries')}</strong>{' '}
          {schemeCategories(scheme)}
        </p>

        <details>
          <summary>{t('eligibilityDetails')}</summary>
          <ul>
            {schemeConditions(scheme).length > 0 ? schemeConditions(scheme).map((condition, index) => (
              <li key={index}>{condition}</li>
            )) : <li>{t('unavailableSources')}</li>}
          </ul>
        </details>
      </article>
    ))}
  </div>
)}

{!loading && !error && search.trim() && schemes.length === 0 && (
  <p className="search-message">{t('noSchemes')}</p>
)}


            <div className="hero-note">
              <span>✓</span> {t('multilingual')}
              <span>✓</span> {t('easyEligibility')}
              <span>✓</span> {t('aiAssistance')}
            </div>
          </div>

          <div className="hero-illustration">
            <div className="illustration-circle">
              <span>🏛️</span>
              <div className="floating-card">🇮🇳 {t('digitalIndia')}</div>
              <div className="floating-card second-card">✨ {t('smartAssistance')}</div>
            </div>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="section-heading">
            <span className="eyebrow">{t('whatOffer')}</span>
            <h2>{t('servicesHeading')}</h2>
            <p>{t('welfareIntro')}</p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => (
              <article className="service-card" key={index}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <button
                  className="service-button"
                  onClick={() => {
                  if (index === 1) {
    document.getElementById('eligibility')?.scrollIntoView({
      behavior: 'smooth'
    })
                  } else if (index === 2) {
    document.getElementById('chatbot')?.scrollIntoView({
      behavior: 'smooth'
    })
                  } else if (index === 3) {
                    setSelectedDocumentScheme(selectedDocumentScheme || availableSchemes[0] || null)
                    document.getElementById('documents')?.scrollIntoView({ behavior: 'smooth' })
                  } else {
                    document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })
  }
}}
                >
                  {service.action} →
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="documents-section" id="documents">
          <div className="section-heading">
            <span className="eyebrow">{t('documentsEyebrow')}</span>
            <h2>{t('documentsTitle')}</h2>
            <p>{t('documentsIntro')}</p>
          </div>

          <label className="scheme-selector">
            {t('documentsScheme')}
            <select
              value={selectedDocumentScheme?.scheme_id || ''}
              onChange={event => setSelectedDocumentScheme(
                availableSchemes.find(item => item.scheme_id === event.target.value) || null
              )}
            >
              <option value="">{t('chooseScheme')}</option>
              {availableSchemes.map(scheme => (
                <option key={scheme.scheme_id} value={scheme.scheme_id}>{scheme.scheme_name}</option>
              ))}
            </select>
          </label>

          {selectedDocumentScheme && documentGroups(selectedDocumentScheme).length > 0 ? (
            <div className="document-checklist">
              {documentGroups(selectedDocumentScheme).map((group, groupIndex) => (
                <div className="document-group" key={`${group.category}-${groupIndex}`}>
                  <h3>{group.category}</h3>
                  {group.documents.map((document, documentIndex) => {
                    const label = typeof document === 'string'
                      ? document
                      : document?.name || document?.title || document?.document
                    if (!label) return null
                    const key = `${selectedDocumentScheme.scheme_id}-${groupIndex}-${documentIndex}`
                    return (
                      <label className="document-item" key={key}>
                        <input
                          type="checkbox"
                          checked={Boolean(preparedDocuments[key])}
                          onChange={() => setPreparedDocuments(previous => ({
                            ...previous,
                            [key]: !previous[key]
                          }))}
                        />
                        <span>{label}</span>
                        <small>{preparedDocuments[key] ? t('prepared') : t('notPrepared')}</small>
                      </label>
                    )
                  })}
                </div>
              ))}
            </div>
          ) : selectedDocumentScheme ? (
            <p className="search-message">{t('documentsUnavailable')}</p>
          ) : null}

          {selectedDocumentScheme && (
            <>
              <p className="eligibility-note">{t('documentsNotice')}</p>
              <p className="eligibility-note">{t('officialVerification')}</p>
              {Array.isArray(selectedDocumentScheme.official_sources) && selectedDocumentScheme.official_sources.length > 0 && (
                <ul>
                  {selectedDocumentScheme.official_sources.map((source, index) => (
                    <li key={index}>
                      <a href={source.url} target="_blank" rel="noopener noreferrer">
                        {source.title || source.name || t('openOfficial')}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </section>

        <section className="eligibility-section" id="eligibility">
  <div className="section-heading">
    <span className="eyebrow">{t('personalized')}</span>
    <h2>{t('checkEligibility')}</h2>

<label className="scheme-selector">
  {t('chooseScheme')}
  <select
    value={selectedScheme?.scheme_id || ''}
    onChange={event => {
      const scheme = availableSchemes.find(
        item => item.scheme_id === event.target.value
      )

      setSelectedScheme(scheme || null)
      setEligibilityResult(null)
      setEligibilityError('')
    }}
    required
  >
    <option value="">{t('chooseScheme')}</option>
    {availableSchemes.map(scheme => (
      <option key={scheme.scheme_id} value={scheme.scheme_id}>
        {scheme.scheme_name}
      </option>
    ))}
  </select>
</label>
    <p>{t('eligibilityIntro')}</p>
  </div>

  
{selectedScheme && (
  <form className="eligibility-form" onSubmit={handleEligibilitySubmit}>

    {/* NTR BHAROSA PENSION SCHEME */}
    {selectedScheme.scheme_id === 'AP_NTR_BHAROSA_001' && (
      <>
        <h3>{t('pensionDetails')}</h3>

        <label>
          {t('age')}
          <input
            type="number"
            min="1"
            max="120"
            required
            value={eligibilityForm.age}
            onChange={e => setEligibilityForm({
              ...eligibilityForm,
              age: e.target.value
            })}
            placeholder={t('agePlaceholder')}
          />
        </label>

        <label>
          {t('district')}
          <input
            type="text"
            required
            value={eligibilityForm.district}
            onChange={e => setEligibilityForm({
              ...eligibilityForm,
              district: e.target.value
            })}
            placeholder={t('districtPlaceholder')}
          />
        </label>

        <label>
          {t('category')}
          <select
            value={eligibilityForm.beneficiary_category}
            onChange={e => setEligibilityForm({
              ...eligibilityForm,
              beneficiary_category: e.target.value
            })}
          >
            {[
              'Old Age', 'Widow', 'Disabled Persons', 'Weavers',
              'Fishermen', 'Single Women', 'Toddy Tappers',
              'Transgender Persons', 'Traditional Cobblers', 'Dappu Artists'
            ].map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </label>

        <label>
          {t('whiteCard')}
          <select
            value={eligibilityForm.has_white_ration_card}
            onChange={e => setEligibilityForm({
              ...eligibilityForm,
              has_white_ration_card: e.target.value
            })}
          >
            <option value="true">{t('yes')}</option>
            <option value="false">{t('no')}</option>
          </select>
        </label>

        <label>
          {t('localResident')}
          <select
            value={eligibilityForm.is_local_resident}
            onChange={e => setEligibilityForm({
              ...eligibilityForm,
              is_local_resident: e.target.value
            })}
          >
            <option value="true">{t('yes')}</option>
            <option value="false">{t('no')}</option>
          </select>
        </label>

        <label>
          {t('otherPension')}
          <select
            value={eligibilityForm.receives_other_pension}
            onChange={e => setEligibilityForm({
              ...eligibilityForm,
              receives_other_pension: e.target.value
            })}
          >
            <option value="false">{t('no')}</option>
            <option value="true">{t('yes')}</option>
          </select>
        </label>
      </>
    )}

    {/* POST-MATRIC SCHOLARSHIP */}
    {selectedScheme.scheme_id === 'AP_POST_MATRIC_001' && (
      <>
        <h3>{t('studentDetails')}</h3>

        <label>
          {t('category')}
          <select
            value={eligibilityForm.beneficiary_category}
            onChange={e => setEligibilityForm({
              ...eligibilityForm,
              beneficiary_category: e.target.value
            })}
          >
            {['SC', 'ST', 'BC', 'EBC', 'Kapu', 'Minority', 'Differently Abled'].map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </label>

        <label>
          {t('income')}
          <input
            type="number"
            min="0"
            required
            value={eligibilityForm.annual_family_income}
            onChange={e => setEligibilityForm({
              ...eligibilityForm,
              annual_family_income: e.target.value
            })}
            placeholder={t('incomePlaceholder')}
          />
        </label>

        <label>
          {t('attendance')}
          <input
            type="number"
            min="0"
            max="100"
            required
            value={eligibilityForm.attendance_percentage}
            onChange={e => setEligibilityForm({
              ...eligibilityForm,
              attendance_percentage: e.target.value
            })}
            placeholder={t('attendancePlaceholder')}
          />
        </label>

        <label>
          {t('courseLevel')}
          <select
            value={eligibilityForm.course_level}
            onChange={e => setEligibilityForm({
              ...eligibilityForm,
              course_level: e.target.value
            })}
          >
            {['ITI', 'Polytechnic', 'Degree', 'Postgraduate'].map(item => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>

        <label>
          {t('institutionType')}
          <select
            value={eligibilityForm.institution_type}
            onChange={e => setEligibilityForm({
              ...eligibilityForm,
              institution_type: e.target.value
            })}
          >
            {['Government College', 'Private College', 'Private University', 'Deemed University'].map(item => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>

        <label>
          {t('studyMode')}
          <select
            value={eligibilityForm.study_mode}
            onChange={e => setEligibilityForm({
              ...eligibilityForm,
              study_mode: e.target.value
            })}
          >
            {['Regular', 'Correspondence', 'Distance Education'].map(item => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>

        <label>
          {t('admissionQuota')}
          <select
            value={eligibilityForm.admission_quota}
            onChange={e => setEligibilityForm({
              ...eligibilityForm,
              admission_quota: e.target.value
            })}
          >
            {['Convener', 'Management', 'Spot'].map(item => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>
      </>
    )}

    {/* ANNADATA SUKHIBHAVA */}
    {selectedScheme.scheme_id === 'AP_ANNADATA_SUKHIBHAVA_001' && (
      <>
        <h3>{t('farmerDetails')}</h3>

        <label>
          {t('farmerCategory')}
          <select
            value={eligibilityForm.farmer_type}
            onChange={e => setEligibilityForm({
              ...eligibilityForm,
              farmer_type: e.target.value
            })}
          >
            {['Landowner Farmer', 'ROFR Land Cultivator', 'Landless Cultivator'].map(item => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>

        {eligibilityForm.farmer_type === 'Landowner Farmer' && (
          <label>
            {t('landRecords')}
            <select
              value={eligibilityForm.has_land_records}
              onChange={e => setEligibilityForm({
                ...eligibilityForm,
                has_land_records: e.target.value
              })}
            >
              <option value="true">{t('yes')}</option>
              <option value="false">{t('no')}</option>
            </select>
          </label>
        )}

        {eligibilityForm.farmer_type === 'ROFR Land Cultivator' && (
          <label>
            {t('rofr')}
            <select
              value={eligibilityForm.has_rofr_document}
              onChange={e => setEligibilityForm({
                ...eligibilityForm,
                has_rofr_document: e.target.value
              })}
            >
              <option value="true">{t('yes')}</option>
              <option value="false">{t('no')}</option>
            </select>
          </label>
        )}

        {eligibilityForm.farmer_type === 'Landless Cultivator' && (
          <label>
            {t('cultivation')}
            <select
              value={eligibilityForm.has_cultivation_certificate}
              onChange={e => setEligibilityForm({
                ...eligibilityForm,
                has_cultivation_certificate: e.target.value
              })}
            >
              <option value="true">{t('yes')}</option>
              <option value="false">{t('no')}</option>
            </select>
          </label>
        )}

        <label>
          {t('ePanta')}
          <select
            value={eligibilityForm.has_e_panta_record}
            onChange={e => setEligibilityForm({
              ...eligibilityForm,
              has_e_panta_record: e.target.value
            })}
          >
            <option value="true">{t('yes')}</option>
            <option value="false">{t('no')}</option>
          </select>
        </label>

        <h3>{t('verificationQuestions')}</h3>

        {[
          ['is_institutional_landholder', t('institutional')],
          ['is_income_tax_payer', t('taxpayer')],
          ['is_government_employee', t('governmentEmployee')],
          ['is_registered_professional', t('professional')]
        ].map(([field, question]) => (
          <label key={field}>
            {question}
            <select
              value={eligibilityForm[field]}
              onChange={e => setEligibilityForm({
                ...eligibilityForm,
                [field]: e.target.value
              })}
            >
              <option value="false">{t('no')}</option>
              <option value="true">{t('yes')}</option>
            </select>
          </label>
        ))}
      </>
    )}

    <button type="submit" disabled={eligibilityLoading}>
      {eligibilityLoading ? t('checking') : t('submitEligibility')}
    </button>
  </form>
)}
  

{eligibilityError && (
  <p className="eligibility-error">
    {eligibilityError}
  </p>
)}
  {eligibilityResult && (
    <div className="eligibility-result">
      <h3>{eligibilityResult.scheme_name}</h3>

      <h4>{t('assessment')} {eligibilityResult.assessment}</h4>

      <p>{eligibilityResult.message}</p>

      {safeList(eligibilityResult.failed_conditions).length > 0 && (
        <>
          <strong>{t('conditions')}</strong>
          <ul>
            {safeList(eligibilityResult.failed_conditions).map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </>
      )}

      <p>{eligibilityResult.age_rule}</p>

      <p>
        <strong>{t('verification')}</strong>{' '}
        {eligibilityResult.verification_status}
      </p>

      
<h4>{t('officialSources')}</h4>

{Array.isArray(eligibilityResult.official_sources) && eligibilityResult.official_sources.length > 0 ? (
  <ul>
    {eligibilityResult.official_sources.map((source, index) => (
      <li key={index}>
        <a
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {source.name || source.title || source.url}
        </a>
      </li>
    ))}
  </ul>
) : (
  <p>{t('unavailableSources')}</p>
)}

    </div>
  )}
</section>
<section className="about-section" id="about">
          <h2>{t('aboutTitle')}</h2>
          <p>
            {t('aboutText')}
          </p>
        </section>
      </main>

      <footer className="footer">
        <div>
          <strong>SARKAR SAHAYAK</strong>
          <p>{t('footerText')}</p>
        </div>

        <div className="backend-status">
          <span className={status === 'Healthy' ? 'status-dot online' : 'status-dot'}></span>
          {t('backend')} {status}
        </div>

        <p>{t('copyright')}</p>
      </footer>

    </div>
  )
}

export default App
