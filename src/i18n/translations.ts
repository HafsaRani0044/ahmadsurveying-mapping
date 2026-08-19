export type Language = "en" | "ur";

export interface TranslationDict {
  // Navigation & Top Bar
  topBar: {
    phoneTitle: string;
    officeHours: string;
    whatsappDirect: string;
    adminLogin: string;
    adminDashboard: string;
  };
  nav: {
    home: string;
    about: string;
    services: string;
    allServices: string;
    projects: string;
    faqs: string;
    contact: string;
    requestQuote: string;
    quickQuote: string;
    viewAllServices: string;
    callNow: string;
  };

  // Common UI & Badges
  common: {
    licensedFirm: string;
    certifiedEngineers: string;
    legalDemarcation: string;
    accuracyGuaranteed: string;
    cadGisReady: string;
    isoGeodesy: string;
    yearsExp: string;
    viewDetails: string;
    learnMore: string;
    callChiefSurveyor: string;
    whatsappUs: string;
    submit: string;
    submitting: string;
    cancel: string;
    close: string;
    searchPlaceholder: string;
    allCategories: string;
    exploreCatalog: string;
    readMore: string;
    getInTouch: string;
    headOffice: string;
    regionalBranches: string;
    location: string;
    phone: string;
    email: string;
    workingHours: string;
    status: string;
    success: string;
    error: string;
    language: string;
    english: string;
    urdu: string;
  };

  // Hero Section
  hero: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    baseStation: string;
    rtkCorrection: string;
    stationName: string;
    stationCoord: string;
    fixedSatellites: string;
    equipmentOverlayTitle: string;
    equipmentOverlayAccuracy: string;
    equipmentOverlayDesc: string;
    experienceBadgeYears: string;
    experienceBadgeLabel: string;
    experienceBadgeLoc: string;
  };

  // Stats Counters
  stats: {
    stat1Value: string;
    stat1Label: string;
    stat1Desc: string;
    stat2Value: string;
    stat2Label: string;
    stat2Desc: string;
    stat3Value: string;
    stat3Label: string;
    stat3Desc: string;
    stat4Value: string;
    stat4Label: string;
    stat4Desc: string;
  };

  // About Preview Section
  aboutPreview: {
    badge: string;
    title: string;
    paragraph1: string;
    paragraph2: string;
    feature1: string;
    feature2: string;
    feature3: string;
    feature4: string;
    feature5: string;
    feature6: string;
    profileCta: string;
    chiefSurveyorCta: string;
    experienceBoxYears: string;
    experienceBoxTitle: string;
    experienceBoxDesc: string;
  };

  // Services Catalog
  servicesSection: {
    badge: string;
    title: string;
    subtitle: string;
    catAll: string;
    catBoundary: string;
    catTopographic: string;
    catConstruction: string;
    catGis: string;
    cardDetails: string;
    cardQuickQuote: string;
    viewAllCta: string;
  };

  // Why Choose Us
  whyChoose: {
    badge: string;
    title: string;
    subtitle: string;
    card1Title: string;
    card1Desc: string;
    card2Title: string;
    card2Desc: string;
    card3Title: string;
    card3Desc: string;
    card4Title: string;
    card4Desc: string;
  };

  // 5-Step Process
  processSection: {
    badge: string;
    title: string;
    subtitle: string;
    step1Num: string;
    step1Title: string;
    step1Desc: string;
    step2Num: string;
    step2Title: string;
    step2Desc: string;
    step3Num: string;
    step3Title: string;
    step3Desc: string;
    step4Num: string;
    step4Title: string;
    step4Desc: string;
    step5Num: string;
    step5Title: string;
    step5Desc: string;
  };

  // Estimator Widget
  estimator: {
    badge: string;
    title: string;
    subtitle: string;
    serviceScopeLabel: string;
    scopeGps: string;
    scopeDrone: string;
    scopeGrid: string;
    scopeEarthwork: string;
    scaleLabel: string;
    unitMarla: string;
    unitKanal: string;
    unitAcre: string;
    unitMurabba: string;
    scalePlaceholder: string;
    estDeploymentLabel: string;
    estDaysLow: string;
    estDaysHigh: string;
    submitCta: string;
  };

  // Projects Showcase
  projectsSection: {
    badge: string;
    title: string;
    subtitle: string;
    viewAllCta: string;
    specsTitle: string;
  };

  // Testimonials
  testimonialsSection: {
    badge: string;
    title: string;
    subtitle: string;
  };

  // Bottom CTA Strip
  bottomCta: {
    title: string;
    subtitle: string;
    callBtn: string;
    quoteBtn: string;
  };

  // Quote Form / Modal
  quoteModal: {
    title: string;
    subtitle: string;
    fullName: string;
    fullNamePlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    company: string;
    companyPlaceholder: string;
    serviceRequired: string;
    locationCity: string;
    locationPlaceholder: string;
    projectType: string;
    typeCommercial: string;
    typeResidential: string;
    typeAgricultural: string;
    typeInfrastructure: string;
    estimatedScale: string;
    scalePlaceholder: string;
    timeline: string;
    timelineUrgent: string;
    timeline1Week: string;
    timeline1Month: string;
    preferredContact: string;
    contactWhatsapp: string;
    contactPhone: string;
    contactEmail: string;
    message: string;
    messagePlaceholder: string;
    submitButton: string;
    submittingButton: string;
    successHeading: string;
    successMessage: string;
    closeButton: string;
  };

  // Contact Page
  contactPage: {
    badge: string;
    title: string;
    subtitle: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    subjectLabel: string;
    messageLabel: string;
    sendBtn: string;
    headOfficeTitle: string;
    multanBranchTitle: string;
    khanewalBranchTitle: string;
    quickCallTitle: string;
    whatsappChatTitle: string;
  };

  // About Page
  aboutPage: {
    badge: string;
    heroTitle: string;
    heroSubtitle: string;
    missionTitle: string;
    visionTitle: string;
    valuesTitle: string;
    storyTitle: string;
    equipmentTitle: string;
    certificationsTitle: string;
  };

  // FAQs Page
  faqsPage: {
    badge: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    filterAll: string;
    askCustomQuestion: string;
  };

  // Floating WhatsApp & Footer
  footer: {
    companyTagline: string;
    bio: string;
    certifiedNotice: string;
    connectWithUs: string;
    facebookOfficial: string;
    quickLinks: string;
    servicesTitle: string;
    officesTitle: string;
    rightsReserved: string;
    isoProtocols: string;
    adminPortal: string;
  };

  whatsappWidget: {
    title: string;
    repliesFast: string;
    greeting: string;
    helpText: string;
    inputPlaceholder: string;
    buttonLabel: string;
  };
}

export const translations: Record<Language, TranslationDict> = {
  en: {
    topBar: {
      phoneTitle: "Direct Line:",
      officeHours: "Mon-Fri: 8AM-6PM | Sat: 9AM-3PM",
      whatsappDirect: "WhatsApp Direct",
      adminLogin: "Admin Login",
      adminDashboard: "Admin Dashboard",
    },
    nav: {
      home: "Home",
      about: "About Us",
      services: "Services",
      allServices: "All Services",
      projects: "Projects",
      faqs: "FAQs",
      contact: "Contact Us",
      requestQuote: "Get Price & Contact",
      quickQuote: "Get Price",
      viewAllServices: "View All Services Catalog",
      callNow: "Call Now",
    },
    common: {
      licensedFirm: "Licensed Land Surveying Firm",
      certifiedEngineers: "Certified Geodesy & GIS Engineers",
      legalDemarcation: "Legal Demarcation Guaranteed",
      accuracyGuaranteed: "Millimeter Accuracy Guaranteed",
      cadGisReady: "AutoCAD & GIS Ready",
      isoGeodesy: "ISO 17123 Geodetic Standards",
      yearsExp: "15+ Years Field Experience",
      viewDetails: "View Details",
      learnMore: "Learn More",
      callChiefSurveyor: "Call Chief Surveyor",
      whatsappUs: "WhatsApp Us",
      submit: "Submit Request",
      submitting: "Submitting...",
      cancel: "Cancel",
      close: "Close",
      searchPlaceholder: "Search services, projects, or questions...",
      allCategories: "All Categories",
      exploreCatalog: "Explore Complete Catalog",
      readMore: "Read Full Profile",
      getInTouch: "Get in Touch",
      headOffice: "Head Office",
      regionalBranches: "Regional Branches",
      location: "Location",
      phone: "Phone",
      email: "Email",
      workingHours: "Working Hours",
      status: "Status",
      success: "Success",
      error: "Error",
      language: "Language",
      english: "English",
      urdu: "اردو (Urdu)",
    },
    hero: {
      badge: "Certified Engineering & Geodesy Firm",
      title: "Millimeter-Precision Land Surveying & High-Density GIS Mapping",
      titleHighlight: "Engineered for Certainty.",
      subtitle:
        "Empowering civil contractors, government authorities, and landowners with certified GPS RTK measurements, drone photogrammetry, building layout gridlines, and legal demarcation.",
      primaryCta: "Get Free Price & Contact",
      secondaryCta: "Explore Surveying Services",
      baseStation: "Base Station Dunyapur:",
      rtkCorrection: "RTK Correction:",
      stationName: "Dunyapur Station",
      stationCoord: "29°48'14\"N 71°44'32\"E",
      fixedSatellites: "FIXED (14+ Satellites)",
      equipmentOverlayTitle: "Trimble GNSS RTK Station",
      equipmentOverlayAccuracy: "±1mm Accuracy",
      equipmentOverlayDesc:
        "Providing certified topographic contours, boundary pillar coordinates, and elevation profiles.",
      experienceBadgeYears: "15+",
      experienceBadgeLabel: "Years Established",
      experienceBadgeLoc: "South Punjab & Nationwide",
    },
    stats: {
      stat1Value: "15+",
      stat1Label: "Years of Field Experience",
      stat1Desc: "Serving Punjab, Sindh & Nationwide",
      stat2Value: "1,200+",
      stat2Label: "Completed Survey Projects",
      stat2Desc: "Roadways, Societies & Commercial",
      stat3Value: "50,000+",
      stat3Label: "Acres Accurately Mapped",
      stat3Desc: "Boundary Demarcation & Contours",
      stat4Value: "±1.5mm",
      stat4Label: "Laser Precision Tolerance",
      stat4Desc: "Trimble GPS & Leica Total Stations",
    },
    aboutPreview: {
      badge: "About Ahmad GeoMapping & Surveying",
      title: "Leading the Standard in Geodetic Accuracy & Digital Topography",
      paragraph1:
        "Ahmad GeoMapping & Surveying (Pvt Ltd) is one of the premier land surveying, geomatics, and GIS consulting firms in Pakistan. Headquartered in Dunyapur with regional offices in Multan and Khanewal, we deliver high-accuracy GPS RTK positioning, topographic surveys, road layout setouts, and drone photogrammetry.",
      paragraph2:
        "Our certified surveying engineers utilize state-of-the-art dual frequency satellite receivers and digital motorized total stations, ensuring legal reliability, municipal approval compliance, and millimeter precision.",
      feature1: "Trimble GNSS Dual-Frequency RTK Units",
      feature2: "Leica Total Stations with Laser Plummets",
      feature3: "High-Density DJI Photogrammetry Drones",
      feature4: "Certified Boundary Demarcation Reports",
      feature5: "Civil 3D Surface & Contour Models",
      feature6: "GIS Spatial Databases & Shapefiles",
      profileCta: "Read Full Company Profile",
      chiefSurveyorCta: "Call Chief Surveyor",
      experienceBoxYears: "15",
      experienceBoxTitle: "Years of Engineering Precision",
      experienceBoxDesc: "Licensed geodetic engineers & certified demarcation",
    },
    servicesSection: {
      badge: "Engineering Services",
      title: "Full-Spectrum Land & Geomatic Solutions",
      subtitle:
        "From individual plot demarcations to multi-thousand-acre government infrastructure corridors, our certified geomatics teams deliver verified, actionable spatial data.",
      catAll: "All Engineering Services",
      catBoundary: "Land & Boundary",
      catTopographic: "Topographic & Aerial",
      catConstruction: "Construction & Layout",
      catGis: "GIS & Mapping",
      cardDetails: "Service Details",
      cardQuickQuote: "Get Price / Contact",
      viewAllCta: "Explore Complete Services Catalog",
    },
    whyChoose: {
      badge: "Why Ahmad Surveying",
      title: "The Ahmad Precision Guarantee",
      subtitle:
        "Why civil engineers, government agencies, and housing developers trust us with their high-stakes infrastructure layouts.",
      card1Title: "Millimeter Accuracy",
      card1Desc:
        "Deploying dual-frequency Trimble GNSS receivers and Leica motorized total stations guaranteeing sub-centimeter tolerances.",
      card2Title: "Legal & Court-Admissible",
      card2Desc:
        "Our demarcation records and field sheets strictly align with revenue board cadastre norms and municipal master plans.",
      card3Title: "48-Hour Field Mobilization",
      card3Desc:
        "Rapid deployment teams stationed in Dunyapur, Multan, and Khanewal ready for immediate site mobilization.",
      card4Title: "Multi-Format CAD / GIS",
      card4Desc:
        "Receive ready-to-import AutoCAD DWG, Civil 3D surfaces, ArcGIS Shapefiles, GeoTIFF orthomosaics, and PDF reports.",
    },
    processSection: {
      badge: "Systematic Execution",
      title: "Our 5-Step Precision Field Workflow",
      subtitle:
        "From initial baseline benchmarking to certified AutoCAD deliverables, our standardized geodetic workflow eliminates spatial errors.",
      step1Num: "01",
      step1Title: "Scope & Geodetic Baseline",
      step1Desc:
        "Reviewing title deeds, revenue records, and establishing high-order control bench marks (TBMs).",
      step2Num: "02",
      step2Title: "Field GPS & RTK Capture",
      step2Desc:
        "Surveyors capture raw coordinate data, contours, physical structures, and boundary limits.",
      step3Num: "03",
      step3Title: "Point Cloud Processing",
      step3Desc:
        "Differential GPS post-processing (PPK), traverse balancing, and elevation surface modeling.",
      step4Num: "04",
      step4Title: "Rigorous QA/QC Audit",
      step4Desc:
        "Cross-checking closure errors, boundary overlaps, and municipal setback compliances.",
      step5Num: "05",
      step5Title: "Certified CAD Delivery",
      step5Desc:
        "Supplying complete AutoCAD DWG layouts, contour sheets, and stamped legal survey books.",
    },
    estimator: {
      badge: "Interactive Cost Estimator",
      title: "Get an Instant Quote Assessment",
      subtitle:
        "Estimate required field crew duration and equipment requirements based on your project parameters.",
      serviceScopeLabel: "Service Scope",
      scopeGps: "GPS RTK Boundary Demarcation",
      scopeDrone: "Drone Photogrammetry & Topography",
      scopeGrid: "Construction Building Grid Layout",
      scopeEarthwork: "Earthwork Cut & Fill Volumetric",
      scaleLabel: "Estimated Land Scale",
      unitMarla: "Marlas",
      unitKanal: "Kanals",
      unitAcre: "Acres",
      unitMurabba: "Murabbas",
      scalePlaceholder: "e.g. 10 Acres / 80 Kanals",
      estDeploymentLabel: "Estimated Field Deployment:",
      estDaysLow: "1 - 2 Field Days (1-2 RTK Crews)",
      estDaysHigh: "3 - 5 Field Days (2 RTK Crews + Drone)",
      submitCta: "Submit for Detailed Engineer Quotation",
    },
    projectsSection: {
      badge: "Proven Track Record",
      title: "Featured Survey & Mapping Projects",
      subtitle:
        "Take a look at some of our recent large-scale infrastructure, commercial layout, and agricultural zoning projects.",
      viewAllCta: "View All Projects",
      specsTitle: "View Project Specifications",
    },
    testimonialsSection: {
      badge: "Client Endorsements",
      title: "Trusted by Civil Contractors & Landowners",
      subtitle: "Verified feedback from developers, estate managers, and government contractors.",
    },
    bottomCta: {
      title: "Ready to Mobilize Surveying Crews to Your Site?",
      subtitle:
        "Call our Dunyapur Head Office or Multan branch for same-day technical consultation.",
      callBtn: "Call Now",
      quoteBtn: "Contact & Get Price",
    },
    quoteModal: {
      title: "Contact Us & Get Price",
      subtitle: "Free Pricing Estimate • Fast Mobile Dispatch",
      fullName: "Full Name",
      fullNamePlaceholder: "e.g. Muhammad Aslam / Engr. Tariq",
      phone: "Phone Number (WhatsApp Preferred)",
      phonePlaceholder: "e.g. 0307-5038592",
      email: "Email Address",
      emailPlaceholder: "name@company.com",
      company: "Company / Organization (Optional)",
      companyPlaceholder: "e.g. Developers Ltd / Private Estate",
      serviceRequired: "Service Required",
      locationCity: "Project Location / Tehsil / District",
      locationPlaceholder: "e.g. Dunyapur / Multan / Bahawalpur / Khanewal",
      projectType: "Project Category",
      typeCommercial: "Commercial & Industrial",
      typeResidential: "Housing Society / Residential",
      typeAgricultural: "Agricultural Land / Farm",
      typeInfrastructure: "Roadways / Infrastructure",
      estimatedScale: "Estimated Land Area / Scale",
      scalePlaceholder: "e.g. 15 Acres / 50 Kanals / 200 Marlas",
      timeline: "Required Mobilization Timeline",
      timelineUrgent: "Urgent (Within 48 Hours)",
      timeline1Week: "Within 1 Week",
      timeline1Month: "Within This Month",
      preferredContact: "Preferred Contact Method",
      contactWhatsapp: "WhatsApp Message",
      contactPhone: "Direct Phone Call",
      contactEmail: "Email Response",
      message: "Project Details / Specific Survey Instructions",
      messagePlaceholder:
        "Provide any specifics like boundary disputes, contour intervals, CAD drawing needs...",
      submitButton: "Send Contact & Price Request",
      submittingButton: "Sending Request...",
      successHeading: "Contact Request Received!",
      successMessage:
        "Thank you! Our Surveying Engineer will contact you on your Phone / WhatsApp shortly.",
      closeButton: "Close Window",
    },
    contactPage: {
      badge: "Get in Touch",
      title: "Contact Ahmad GeoMapping & Surveying",
      subtitle:
        "Reach out to our main headquarters in Dunyapur or our regional branches for immediate site deployment and consultations.",
      formTitle: "Send an Official Technical Inquiry",
      formSubtitle: "Fill in the details below and our team will respond promptly.",
      nameLabel: "Your Name",
      emailLabel: "Your Email",
      phoneLabel: "Phone Number",
      subjectLabel: "Subject / Survey Type",
      messageLabel: "Detailed Message / Site Coordinates",
      sendBtn: "Send Technical Inquiry",
      headOfficeTitle: "Head Office (Dunyapur)",
      multanBranchTitle: "Multan Regional Branch",
      khanewalBranchTitle: "Khanewal District Office",
      quickCallTitle: "24/7 Phone Consultation",
      whatsappChatTitle: "Live WhatsApp Support",
    },
    aboutPage: {
      badge: "About Our Firm",
      heroTitle: "15+ Years of Geodetic Leadership & Land Surveying Excellence",
      heroSubtitle:
        "Pioneering digital geospatial solutions, satellite GNSS positioning, and certified cadastral boundaries across Pakistan.",
      missionTitle: "Our Mission",
      visionTitle: "Our Vision",
      valuesTitle: "Core Operating Principles",
      storyTitle: "The Ahmad Surveying Story",
      equipmentTitle: "Modern Surveying Equipment Arsenal",
      certificationsTitle: "Engineering Standards & Accreditations",
    },
    faqsPage: {
      badge: "Frequently Asked Questions",
      title: "Expert Answers to Land Surveying Inquiries",
      subtitle:
        "Clear guidance on GPS RTK precision, revenue boundary demarcation, AutoCAD deliverables, and pricing.",
      searchPlaceholder: "Search answers by keyword (e.g. RTK, Demarcation, Acre, Drone)...",
      filterAll: "All Topics",
      askCustomQuestion: "Have a specific project question?",
    },
    footer: {
      companyTagline: "(Pvt Ltd) • Engineering & Geodesy",
      bio: "Delivering certified millimeter-accurate land surveying, GPS RTK measurements, high-density drone photogrammetry, building grid layouts, and enterprise GIS mapping across Pakistan for over 15 years.",
      certifiedNotice: "Certified Surveying Firm • Legal Demarcation Guaranteed",
      connectWithUs: "Connect With Us",
      facebookOfficial: "Facebook Official",
      quickLinks: "Quick Links",
      servicesTitle: "Survey Services",
      officesTitle: "Office Locations",
      rightsReserved: "Ahmad GeoMapping & Surveying (Pvt Ltd). All rights reserved.",
      isoProtocols: "ISO Compliant Protocols",
      adminPortal: "Admin Portal",
    },
    whatsappWidget: {
      title: "Ahmad GeoMapping & Surveying",
      repliesFast: "Typically replies within 15 minutes",
      greeting: "Assalam-o-Alaikum! Welcome to Ahmad Surveying & Mapping.",
      helpText:
        "How can we assist you with your land demarcation, GPS measurement, drone survey, or building layout project today?",
      inputPlaceholder: "Type your message in English or اردو...",
      buttonLabel: "Live WhatsApp",
    },
  },
  ur: {
    topBar: {
      phoneTitle: "براہِ راست رابطہ:",
      officeHours: "پیر تا جمعہ: صبح 8 تا شام 6 | ہفتہ: صبح 9 تا دوپہر 3",
      whatsappDirect: "واٹس ایپ پر رابطہ",
      adminLogin: "ایڈمن لاگ اِن",
      adminDashboard: "ایڈمن ڈیش بورڈ",
    },
    nav: {
      home: "صفحۂ اول",
      about: "ہمارے بارے میں",
      services: "ہماری خدمات",
      allServices: "تمام خدمات",
      projects: "منصوبہ جات",
      faqs: "عام سوالات (FAQs)",
      contact: "رابطہ کریں",
      requestQuote: "رابطہ کریں / ریٹ معلوم کریں",
      quickQuote: "ریٹ معلوم کریں",
      viewAllServices: "تمام خدمات کی مکمل فہرست",
      callNow: "ابھی کال کریں",
    },
    common: {
      licensedFirm: "رجسٹرڈ و مستند لینڈ سروے فرم",
      certifiedEngineers: "سرٹیفائیڈ جیوڈیسی و جی آئی ایس انجینئرز",
      legalDemarcation: "قانونی حد براری و نشان دہی کی ضمانت",
      accuracyGuaranteed: "ملی میٹر لیول کی قطعی درستگی",
      cadGisReady: "آٹوکیڈ (AutoCAD) اور جی آئی ایس نقشہ جات",
      isoGeodesy: "بین الاقوامی ISO جیوڈیسی معیار",
      yearsExp: "15 سال سے زائد فیلڈ کا تجربہ",
      viewDetails: "تفصیلات دیکھیں",
      learnMore: "مزید جانیے",
      callChiefSurveyor: "چیف سرویئر سے بات کریں",
      whatsappUs: "واٹس ایپ کریں",
      submit: "درخواست جمع کروائیں",
      submitting: "ارسال ہو رہا ہے...",
      cancel: "منسوخ",
      close: "بند کریں",
      searchPlaceholder: "خدمات، پروجیکٹس یا سوالات تلاش کریں...",
      allCategories: "تمام کیٹیگریز",
      exploreCatalog: "مکمل کیٹلاگ دیکھیں",
      readMore: "مکمل پروفائل پڑھیں",
      getInTouch: "ہم سے رابطہ قائم کریں",
      headOffice: "مین ہیڈ آفس",
      regionalBranches: "علاقائی برانچز",
      location: "مقام / پتہ",
      phone: "فون نمبر",
      email: "ای میل",
      workingHours: "اوقاتِ کار",
      status: "حیثیت",
      success: "کامیابی",
      error: "خرابی",
      language: "زبان (Language)",
      english: "English (انگریزی)",
      urdu: "اردو (Urdu)",
    },
    hero: {
      badge: "رجسٹرڈ انجینئرنگ و جیوڈیسی لینڈ سروے فرم",
      title: "ملی میٹر درستگی کے ساتھ جدید لینڈ سروے اور ہائی ڈینسٹی جی آئی ایس میپنگ",
      titleHighlight: "ہر پیمائش پر مکمل اعتماد۔",
      subtitle:
        "سیول کنٹریکٹرز، ہاؤسنگ سوسائٹیز، سرکاری اداروں اور زمینداروں کے لیے جدید GPS RTK پیمائش، ڈرون فوٹو گرامیٹری، بلڈنگ لے آؤٹ، مربع بندی اور قانونی حد براری کی مستند خدمات۔",
      primaryCta: "رابطہ کریں اور ریٹ معلوم کریں",
      secondaryCta: "سروے کی تمام خدمات دیکھیں",
      baseStation: "بیس اسٹیشن دنیا پور:",
      rtkCorrection: "آر ٹی کے سگنل تصدیق:",
      stationName: "دنیا پور بیس اسٹیشن",
      stationCoord: "29°48'14\"N 71°44'32\"E",
      fixedSatellites: "فکسڈ (14+ سیٹلائٹس کنکشن)",
      equipmentOverlayTitle: "ٹرمبل جی این ایس ایس آر ٹی کے اسٹیشن",
      equipmentOverlayAccuracy: "±1 ملی میٹر درستگی",
      equipmentOverlayDesc:
        "مستند ٹوپوگرافک کنٹورز، حد بندی کے ستونوں کے نقاط اور بلندی کے پروفائلز کی فراہمی۔",
      experienceBadgeYears: "15+",
      experienceBadgeLabel: "سال کا تجربہ",
      experienceBadgeLoc: "جنوبی پنجاب اور ملک بھر میں",
    },
    stats: {
      stat1Value: "15+",
      stat1Label: "سالہ پیشہ ورانہ فیلڈ تجربہ",
      stat1Desc: "پنجاب، سندھ اور ملک بھر میں خدمات",
      stat2Value: "1,200+",
      stat2Label: "مکمل شدہ سروے پروجیکٹس",
      stat2Desc: "سڑکیں، ہاؤسنگ سوسائٹیز اور کمرشل تعمیرات",
      stat3Value: "50,000+",
      stat3Label: "ایکڑ اراضی کی مکمل پیمائش",
      stat3Desc: "مربع بندی، حد براری اور ٹوپوگرافی",
      stat4Value: "±1.5mm",
      stat4Label: "لیزر درستگی کا معیار",
      stat4Desc: "ٹرمبل GPS اور لیکا ٹوٹل اسٹیشنز",
    },
    aboutPreview: {
      badge: "احمد جیو میپنگ اینڈ سروے لمیٹڈ",
      title: "جیوڈیٹک درستگی اور ڈیجیٹل ٹوپوگرافی میں ملک کا معتبر ادارہ",
      paragraph1:
        "احمد جیو میپنگ اینڈ سروے (پرائیویٹ لمیٹڈ) پاکستان میں لینڈ سروے، جیو میٹکس اور جی آئی ایس کنسلٹنگ کا ایک ممتاز ادارہ ہے۔ ہمارا ہیڈ آفس دنیا پور میں واقع ہے جبکہ ملتان اور خانیوال میں فعال علاقائی دفاتر کے ذریعے ہم ہائی ایکوریسی GPS RTK پوزیشننگ، ٹوپوگرافک سروے، سڑکوں کے لے آؤٹ، زرعی اراضی کی تقسیم و مربع بندی اور ڈرون سروے کی خدمات فراہم کرتے ہیں۔",
      paragraph2:
        "ہمارے سرٹیفائیڈ سروے انجینئرز جدید ترین ڈوئل فریکوئنسی سیٹلائٹ ریسیورز اور ڈیجیٹل ٹوٹل اسٹیشنز کے ذریعے کام کرتے ہیں، جس سے پٹواری و مال محکمے کے ریکارڈ اور سرکاری نقشہ جات کی سو فیصد تصدیق ہوتی ہے۔",
      feature1: "ٹرمبل ڈوئل فریکوئنسی GNSS RTK سیٹلائٹ رسیورز",
      feature2: "لیکا موٹرائزڈ ٹوٹل اسٹیشنز مع لیزر پلمٹ",
      feature3: "ہائی ڈینسٹی DJI ڈرون فوٹو گرامیٹری",
      feature4: "قانونی حد براری و نشاندہی کی تصدیق شدہ رپورٹ",
      feature5: "آٹوکیڈ Civil 3D ڈیجیٹل سرفیس و کنٹور ماڈلز",
      feature6: "جی آئی ایس اسپیشل ڈیٹابیس اور شیپ فائلز",
      profileCta: "کمپنی کا مکمل تعارف پڑھیں",
      chiefSurveyorCta: "چیف سرویئر سے فون پر رابطہ کریں",
      experienceBoxYears: "15",
      experienceBoxTitle: "سالہ انجینئرنگ مہارت",
      experienceBoxDesc: "لائسنس یافتہ جیوڈیٹک انجینئرز اور مستند حد بندی",
    },
    servicesSection: {
      badge: "انجینئرنگ سروسز",
      title: "زمین کی پیمائش اور نقشہ کشی کے جدید ترین حل",
      subtitle:
        "انفرادی پلاٹ کی نشاندہی سے لے کر ہزاروں ایکڑ پر مشتمل سرکاری و تجارتی پروجیکٹس تک، ہماری ٹیم مکمل تصدیق شدہ پیمائش فراہم کرتی ہے۔",
      catAll: "تمام انجینئرنگ خدمات",
      catBoundary: "اراضی و قانونی حد براری",
      catTopographic: "ٹوپوگرافک اور فضائی سروے",
      catConstruction: "تعمیراتی لے آؤٹ و گرڈ",
      catGis: "جی آئی ایس اور ڈیجیٹل میپنگ",
      cardDetails: "سروس کی تفصیلات",
      cardQuickQuote: "رابطہ / ریٹ معلوم کریں",
      viewAllCta: "ہماری تمام خدمات کی فہرست دیکھیں",
    },
    whyChoose: {
      badge: "احمد سروے ہی کیوں؟",
      title: "احمد سروے کی قطعی درستگی کی ضمانت",
      subtitle:
        "کیوں سیول انجینئرز، سرکاری ادارے اور ہاؤسنگ ڈویلپرز اپنے اہم ترین پروجیکٹس کے لیے ہم پر اعتماد کرتے ہیں۔",
      card1Title: "ملی میٹر درستگی",
      card1Desc:
        "جدید ٹرمبل GNSS ریسیورز اور لیکا ٹوٹل اسٹیشنز کے ذریعے ایک سینٹی میٹر سے بھی کم کی قطعی درستگی۔",
      card2Title: "قانونی و ریونیو ریکارڈ سے مطابقت",
      card2Desc:
        "ہماری حد بندی رپورٹس محکمہ مال (ریونیو ریکارڈ)، شجرہ، مساوی اور سرکاری ماسٹر پلان کے عین مطابق ہوتی ہیں۔",
      card3Title: "48 گھنٹوں میں فوری فیلڈ ٹیم کی روانگی",
      card3Desc:
        "دنیا پور، ملتان اور خانیوال میں موجود ماہر سروے ٹیمیں کسی بھی وقت سائٹ پر فوری روانگی کے لیے تیار۔",
      card4Title: "آٹوکیڈ (CAD) اور جی آئی ایس فارمیٹس",
      card4Desc:
        "AutoCAD DWG نقشے، Civil 3D سرفیسز، ArcGIS شیپ فائلز اور پرنٹ شدہ قانونی سروے رپورٹس کی فراہمی۔",
    },
    processSection: {
      badge: "منظم طریقہ کار",
      title: "ہماری 5 مرحلہ وار پروفیشنل فیلڈ ورک فلو",
      subtitle:
        "ابتدائی کنٹرول پوائنٹ لگانے سے لے کر مکمل تصدیق شدہ آٹوکیڈ ڈرائنگز کی فراہمی تک، ہمارا جیوڈیٹک نظام غلطی کا امکان ختم کرتا ہے۔",
      step1Num: "01",
      step1Title: "ریکارڈ جائزہ اور بیس لائن پوائنٹس",
      step1Desc:
        "ملکیتی دستاویزات، پٹواری ریکارڈ کا جائزہ اور سائٹ پر پکے بینچ مارکس (TBMs) کا قیام۔",
      step2Num: "02",
      step2Title: "فیلڈ GPS اور RTK پیمائش",
      step2Desc:
        "سرویئرز کی جانب سے تمام حدود، لیولز، عمارات اور قدرتی نقوش کا لائیو سیٹلائٹ ڈیٹا اکٹھا کرنا۔",
      step3Num: "03",
      step3Title: "ڈیجیٹل پوائنٹ کلاؤڈ پروسیسنگ",
      step3Desc:
        "ڈفرینشل GPS پوسٹ پروسیسنگ (PPK)، ٹریورس کیلکولیشن اور ایلیویشن سرفیس ماڈلنگ۔",
      step4Num: "04",
      step4Title: "کوالٹی چیک اور قانونی تصدیق",
      step4Desc:
        "رقبہ کے اوورلیپ، حدود کے تنازعات اور حکومتی قوانین کے مطابق مکمل آڈٹ اور تصدیق۔",
      step5Num: "05",
      step5Title: "سرٹیفائیڈ CAD نقشہ جات کی فراہمی",
      step5Desc:
        "مکمل آٹوکیڈ ڈرائنگز، کنٹور شیٹس، کوآرڈینیٹس بک اور مہر شدہ قانونی رپورٹ کی حوالگی۔",
    },
    estimator: {
      badge: "آن لائن فوری تخمینہ کیلکولیٹر",
      title: "اپنے پروجیکٹ کا فوری تخمینہ لگائیں",
      subtitle:
        "اپنے رقبے اور مطلوبہ سروس کے مطابق مطلوبہ فیلڈ ٹیم اور وقت کا تخمینہ حاصل کریں۔",
      serviceScopeLabel: "سروے کی قسم منتخب کریں",
      scopeGps: "GPS RTK زمین کی حد براری و نشان دہی",
      scopeDrone: "ڈرون فوٹو گرامیٹری و ٹوپوگرافک سروے",
      scopeGrid: "بلڈنگ و روڈ کنسٹرکشن لے آؤٹ گرڈ",
      scopeEarthwork: "مٹی کی کٹنگ و فلنگ والیم سروے",
      scaleLabel: "اراضی کا تخمینہ رقبہ",
      unitMarla: "مرلے",
      unitKanal: "کنال",
      unitAcre: "ایکڑ",
      unitMurabba: "مربع",
      scalePlaceholder: "مثلاً 10 ایکڑ / 80 کنال / 200 مرلے",
      estDeploymentLabel: "تخمینی فیلڈ وقت:",
      estDaysLow: "1 تا 2 فیلڈ دن (1-2 آر ٹی کے ٹیمیں)",
      estDaysHigh: "3 تا 5 فیلڈ دن (2 آر ٹی کے ٹیمیں + ڈرون)",
      submitCta: "انجینئر سے مکمل کوٹیشن کے لیے جمع کروائیں",
    },
    projectsSection: {
      badge: "ہمارے مکمل شدہ کام",
      title: "نمایاں سروے اور میپنگ کے پروجیکٹس",
      subtitle:
        "ہمارے حالیہ بڑے انفراسٹرکچر، ہاؤسنگ اسکیمز، سڑکوں اور زرعی تقسیم کے پروجیکٹس کا جائزہ لیں۔",
      viewAllCta: "تمام پروجیکٹس دیکھیں",
      specsTitle: "پروجیکٹ کی تکنیکی تفصیلات دیکھیں",
    },
    testimonialsSection: {
      badge: "گاہکوں کی آراء",
      title: "سیول کنٹریکٹرز اور معزز زمینداروں کا اعتماد",
      subtitle: "ڈویلپرز، رئیل اسٹیٹ مالکان اور سرکاری ٹھیکیداروں کے مصدقہ تاثرات۔",
    },
    bottomCta: {
      title: "کیا آپ اپنی زمین یا پروجیکٹ کے سروے کے لیے تیار ہیں؟",
      subtitle:
        "دنیا پور ہیڈ آفس یا ملتان برانچ سے فوری رابطہ کریں اور آج ہی تکنیکی مشاورت حاصل کریں۔",
      callBtn: "ابھی کال کریں",
      quoteBtn: "رابطہ کریں اور ریٹ معلوم کریں",
    },
    quoteModal: {
      title: "رابطہ کریں اور ریٹ معلوم کریں",
      subtitle: "مفت قیمت کا تخمینہ • بہترین معیار • فوری فیلڈ ٹیم",
      fullName: "آپ کا پورا نام",
      fullNamePlaceholder: "مثلاً محمد اسلم / انجینئر طارق",
      phone: "فون نمبر (واٹس ایپ ترجیح ہے)",
      phonePlaceholder: "مثلاً 0307-5038592",
      email: "ای میل ایڈریس",
      emailPlaceholder: "name@company.com",
      company: "کمپنی / ادارے کا نام (اختیاری)",
      companyPlaceholder: "مثلاً پرائیویٹ لمیٹڈ / ذاتی اراضی",
      serviceRequired: "مطلوبہ سروس منتخب کریں",
      locationCity: "سائٹ کا مقام / تحصیل / ضلع",
      locationPlaceholder: "مثلاً دنیا پور / ملتان / بہاولپور / خانیوال / لودھراں",
      projectType: "پروجیکٹ کی کیٹیگری",
      typeCommercial: "کمرشل و انڈسٹریل",
      typeResidential: "ہاؤسنگ سوسائٹی / رہائشی",
      typeAgricultural: "زرعی اراضی / فارم",
      typeInfrastructure: "سڑکیں / سرکاری انفراسٹرکچر",
      estimatedScale: "اراضی کا تخمینہ رقبہ",
      scalePlaceholder: "مثلاً 15 ایکڑ / 50 کنال / 100 مرلے",
      timeline: "کام شروع کرنے کا مطلوبہ وقت",
      timelineUrgent: "فوری (48 گھنٹوں کے اندر)",
      timeline1Week: "ایک ہفتے کے اندر",
      timeline1Month: "اس مہینے کے دوران",
      preferredContact: "رابطے کا پسندیدہ ذریعہ",
      contactWhatsapp: "واٹس ایپ میسج",
      contactPhone: "براہِ راست فون کال",
      contactEmail: "ای میل کے ذریعے",
      message: "پروجیکٹ کی تفصیلات یا خصوصی ہدایات",
      messagePlaceholder:
        "رقبے کا کوئی پرانا تنازعہ، نقشے کی ضرورت یا مخصوص ہدایات یہاں لکھیں...",
      submitButton: "رابطہ اور ریٹ کی درخواست بھیجیں",
      submittingButton: "میسج بھیجا جا رہا ہے...",
      successHeading: "درخواست کامیابی سے موصول ہو گئی ہے!",
      successMessage:
        "شکریہ! ہمارے چیف سروے انجینئر آپ کے کام کا جائزہ لے کر جلد ہی آپ کے فون یا واٹس ایپ پر رابطہ کریں گے۔",
      closeButton: "کھڑکی بند کریں",
    },
    contactPage: {
      badge: "ہم سے رابطہ کریں",
      title: "احمد جیو میپنگ اینڈ سروے سے رابطہ قائم کریں",
      subtitle:
        "دنیا پور ہیڈ آفس یا ہماری علاقائی برانچز سے فوری فیلڈ سروے اور مفت رہنمائی کے لیے رابطہ کریں۔",
      formTitle: "آن لائن تکنیکی انکوائری بھیجیں",
      formSubtitle: "درج ذیل فارم پر اپنی تفصیلات درج کریں، ہم فوری جواب دیں گے۔",
      nameLabel: "آپ کا نام",
      emailLabel: "آپ کا ای میل",
      phoneLabel: "فون نمبر",
      subjectLabel: "موضوع / سروے کی قسم",
      messageLabel: "تفصیلی پیغام / سائٹ کا پتہ",
      sendBtn: "انکوائری میسج بھیجیں",
      headOfficeTitle: "مین ہیڈ آفس (ڈکوٹا چوک دنیا پور)",
      multanBranchTitle: "ملتان ریجنل برانچ",
      khanewalBranchTitle: "خانیوال ڈسٹرکٹ آفس",
      quickCallTitle: "24/7 فون ہیلپ لائن",
      whatsappChatTitle: "لائیو واٹس ایپ سپورٹ",
    },
    aboutPage: {
      badge: "ہمارے ادارے کا تعارف",
      heroTitle: "15 سالہ جیوڈیٹک قیادت اور اراضی کی پیمائش میں شاندار ساکھ",
      heroSubtitle:
        "پاکستان بھر میں جدید ڈیجیٹل میپنگ، سیٹلائٹ GNSS پوزیشننگ اور قانونی حد براری میں اولین نام۔",
      missionTitle: "ہمارا مشن",
      visionTitle: "ہمارا وژن",
      valuesTitle: "ہمارے بنیادی اصول",
      storyTitle: "احمد سروے کے قیام کی کہانی",
      equipmentTitle: "ہمارے جدید ترین سروے آلات",
      certificationsTitle: "انجینئرنگ معیارات اور سرٹیفیکیشنز",
    },
    faqsPage: {
      badge: "اکثر پوچھے جانے والے سوالات",
      title: "زمین کی پیمائش اور سروے سے متعلق اہم معلومات",
      subtitle:
        "GPS RTK درستگی، قانونی حد براری، پٹواری ریکارڈ، آٹوکیڈ نقشہ جات اور اخراجات کے بارے میں رہنمائی۔",
      searchPlaceholder: "اپنا سوال یا لفظ تلاش کریں (مثلاً RTK، حد براری، ایکڑ، ڈرون)...",
      filterAll: "تمام موضوعات",
      askCustomQuestion: "کیا آپ کا کوئی مخصوص سوال ہے؟",
    },
    footer: {
      companyTagline: "(پرائیویٹ لمیٹڈ) • انجینئرنگ و جیوڈیسی",
      bio: "پاکستان بھر میں گزشتہ 15 سالوں سے ملی میٹر درستگی کے ساتھ لینڈ سروے، GPS RTK پیمائش، ڈرون فوٹو گرامیٹری، بلڈنگ گرڈ لے آؤٹ اور جی آئی ایس میپنگ کی مستند خدمات۔",
      certifiedNotice: "رجسٹرڈ سروے فرم • قانونی حد براری کی ضمانت",
      connectWithUs: "ہم سے جڑے رہیے",
      facebookOfficial: "فیس بک آفیشل پیج",
      quickLinks: "فوری لنکس",
      servicesTitle: "سروے کی خدمات",
      officesTitle: "دفتری مقامات",
      rightsReserved: "احمد جیو میپنگ اینڈ سروے (پرائیویٹ لمیٹڈ)۔ تمام جملہ حقوق محفوظ ہیں۔",
      isoProtocols: "ISO منظور شدہ پروٹوکولز",
      adminPortal: "ایڈمن پورٹل",
    },
    whatsappWidget: {
      title: "احمد جیو میپنگ اینڈ سروے",
      repliesFast: "عام طور پر 15 منٹ میں جواب دیا جاتا ہے",
      greeting: "السلام علیکم! احمد سروے اینڈ میپنگ میں خوش آمدید۔",
      helpText:
        "ہم آپ کی زمین کی حد براری، GPS پیمائش، ڈرون سروے یا نقشہ سازی میں کس طرح مدد کر سکتے ہیں؟",
      inputPlaceholder: "اپنا پیغام اردو یا انگریزی میں لکھیں...",
      buttonLabel: "لائیو واٹس ایپ",
    },
  },
};
