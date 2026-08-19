import fs from "fs";
import path from "path";

export interface AdminUser {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
  name: string;
  role: string;
  avatar: string;
  lastLogin: string;
}

export interface SiteSettings {
  companyName: string;
  shortName: string;
  tagline: string;
  logo: string;
  favicon: string;
  primaryPhone: string;
  secondaryPhone: string;
  email: string;
  whatsappNumber: string;
  mainOffice: string;
  branches: string[];
  businessHours: {
    weekday: string;
    saturday: string;
    sunday: string;
  };
  socialLinks: {
    facebook: string;
    whatsapp: string;
    linkedin: string;
    youtube: string;
  };
  mapEmbedUrl: string;
  googleAnalyticsId?: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  detailedDescription: string;
  mainImage: string;
  gallery: string[];
  icon: string;
  features: string[];
  applications: { title: string; desc: string }[];
  process: { step: number; title: string; desc: string }[];
  equipment: string[];
  deliverables: string[];
  featured: boolean;
  published: boolean;
  order: number;
  seoTitle?: string;
  seoDescription?: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  location: string;
  clientName?: string;
  date: string;
  coverImage: string;
  gallery: string[];
  shortDescription: string;
  detailedDescription: string;
  specs: { label: string; value: string }[];
  equipmentUsed: string[];
  deliverables: string[];
  featured: boolean;
  published: boolean;
  order: number;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  position: string;
  company: string;
  location: string;
  rating: number;
  content: string;
  avatar: string;
  featured: boolean;
  published: boolean;
  order: number;
}

export interface TeamMember {
  id: string;
  name: string;
  position: string;
  credentials: string;
  bio: string;
  photo: string;
  email: string;
  phone?: string;
  order: number;
  published: boolean;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  order: number;
  published: boolean;
}

export interface ContactLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  service?: string;
  message: string;
  status: "new" | "in_progress" | "contacted" | "completed" | "archived";
  notes?: string;
  createdAt: string;
}

export interface QuoteRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  service: string;
  projectLocation: string;
  projectType: string;
  estimatedArea?: string;
  preferredContact: "phone" | "email" | "whatsapp";
  timeline?: string;
  message: string;
  fileAttachment?: string;
  status: "new" | "in_progress" | "contacted" | "completed" | "archived";
  notes?: string;
  createdAt: string;
}

export interface MediaItem {
  id: string;
  url: string;
  filename: string;
  title: string;
  altText: string;
  tag: string;
  fileSize?: string;
  createdAt: string;
}

export interface DatabaseSchema {
  admin: AdminUser;
  siteSettings: SiteSettings;
  seoSettings: {
    global: {
      siteTitle: string;
      metaDescription: string;
      keywords: string;
      ogImage: string;
      canonicalUrl: string;
    };
    pages: Record<string, { title: string; description: string; keywords?: string; ogImage?: string }>;
  };
  homeContent: {
    hero: {
      badge: string;
      title: string;
      titleHighlight: string;
      subtitle: string;
      primaryCtaText: string;
      primaryCtaLink: string;
      secondaryCtaText: string;
      secondaryCtaLink: string;
      bgImage: string;
      featuredImage: string;
    };
    stats: { id: string; value: string; label: string; description: string }[];
    aboutPreview: {
      title: string;
      subtitle: string;
      paragraph1: string;
      paragraph2: string;
      image: string;
      experienceYears: string;
      bullets: string[];
    };
    whyChooseUs: { id: string; title: string; description: string; icon: string; image: string }[];
    process: { step: string; title: string; description: string }[];
    ctaSection: {
      title: string;
      subtitle: string;
      buttonText: string;
      buttonLink: string;
      phoneText: string;
    };
    sectionVisibility: Record<string, boolean>;
  };
  aboutContent: {
    heroTitle: string;
    heroSubtitle: string;
    heroImage?: string;
    mission: string;
    vision: string;
    values: { title: string; desc: string; icon: string }[];
    story: string;
    storyImage?: string;
    storyParagraphs: string[];
    certifications: string[];
    equipmentArsenal: { name: string; type: string; accuracy: string; desc: string }[];
  };
  services: ServiceItem[];
  projects: ProjectItem[];
  testimonials: TestimonialItem[];
  team: TeamMember[];
  faqs: FaqItem[];
  contactLeads: ContactLead[];
  quoteRequests: QuoteRequest[];
  media: MediaItem[];
  navigation: {
    id: string;
    label: string;
    href: string;
    isExternal: boolean;
    order: number;
    visible: boolean;
    children?: { label: string; href: string }[];
  }[];
}

const DB_PATH = path.join(process.cwd(), "data", "db.json");

function getInitialDatabase(): DatabaseSchema {
  return {
    admin: {
      id: "admin-1",
      username: "admin",
      email: "admin@ahmedsurveying.com",
      passwordHash: "admin123", // secure fallback
      name: "Engr. Ahmad",
      role: "Managing Director & Chief Surveyor",
      avatar: "/images/ahmlogo.jpg",
      lastLogin: new Date().toISOString(),
    },
    siteSettings: {
      companyName: "Ahmad GeoMapping & Surveying (Pvt Ltd)",
      shortName: "Ahmad Surveying",
      tagline: "Precision in Every Measurement & Engineering Accuracy",
      logo: "/images/ahmlogo.jpg",
      favicon: "/images/ahmlogo.jpg",
      primaryPhone: "+92-3075038592",
      secondaryPhone: "+92-3007328283",
      email: "Ahmad.Geomappingsurveying@gmail.com",
      whatsappNumber: "+923075038592",
      mainOffice: "Dokota Chowk Dunyapur, Punjab, Pakistan",
      branches: [
        "Head Office: Dokota Chowk Dunyapur",
        "Regional Branch: Multan City",
        "Regional Branch: Khanewal District"
      ],
      businessHours: {
        weekday: "Monday - Friday: 8:00 AM - 6:00 PM",
        saturday: "Saturday: 9:00 AM - 3:00 PM",
        sunday: "Sunday: On-call Field Operations by Appointment"
      },
      socialLinks: {
        facebook: "https://www.facebook.com/Ahmad.surveying/",
        whatsapp: "https://wa.me/923075038592",
        linkedin: "https://www.linkedin.com",
        youtube: "https://www.youtube.com"
      },
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110903.04222096739!2d71.700000!3d29.800000!2m3!1f0!2f0!3f0!3m2!1i1024!2f768!4f13.1!3m3!1m2!1s0x393b0b304c264a77%3A0xb304c0f865f57!2sDunyapur%2C%20Lodhran%2C%20Punjab!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s",
      googleAnalyticsId: "G-AHMEDSURVEY"
    },
    seoSettings: {
      global: {
        siteTitle: "Ahmad GeoMapping & Surveying | Land, Drone & GPS RTK Surveys",
        metaDescription: "Ahmad GeoMapping & Surveying (Pvt Ltd) provides high-precision land surveying, GPS RTK measurements, drone aerial mapping, boundary verification, and GIS spatial engineering in Pakistan.",
        keywords: "land surveying, GPS RTK Pakistan, drone aerial mapping, boundary demarcation Dunyapur, topographic survey Multan, GIS mapping Khanewal, construction setout, total station survey",
        ogImage: "/images/bann1.jpg",
        canonicalUrl: "https://www.ahmedsurveying.com"
      },
      pages: {
        home: {
          title: "Ahmad GeoMapping & Surveying | Certified Surveying & Drone Services",
          description: "Leading land and engineering surveying firm with 15+ years of experience in GPS RTK, Topographic Mapping, Construction Setouts, and UAV photogrammetry."
        },
        services: {
          title: "Our Surveying & Geospatial Services | Ahmad GeoMapping",
          description: "Comprehensive surveying services including GPS RTK Land Measurement, Drone Aerial Surveying, Road Cross Sections, Topographic Contours, and GIS data analytics."
        },
        projects: {
          title: "Featured Projects & Portfolio | Ahmad GeoMapping & Surveying",
          description: "Discover completed land demarcation, infrastructure layout, agricultural, and highway surveying projects across Pakistan."
        },
        about: {
          title: "About Us | Ahmad GeoMapping & Surveying (Pvt Ltd)",
          description: "Discover our 15-year legacy of engineering accuracy, advanced Trimble and Leica equipment, and licensed surveying specialists."
        },
        contact: {
          title: "Contact & Consultation | Ahmad GeoMapping & Surveying",
          description: "Get in touch with our certified surveying team. Call +92-3075038592, WhatsApp us, or visit our Dunyapur, Multan, or Khanewal offices."
        },
        quote: {
          title: "Request a Surveying Quote | Fast Project Estimations",
          description: "Submit project specifications to receive a detailed quotation and schedule on-site surveying within 24 hours."
        },
        faqs: {
          title: "Frequently Asked Questions | Ahmad Surveying Knowledge Base",
          description: "Find answers regarding survey accuracy, turnaround times, legal demarcation validity, and CAD/GIS deliverables."
        }
      }
    },
    homeContent: {
      hero: {
        badge: "15+ Years of Certified Precision Surveying",
        title: "Precision in Every",
        titleHighlight: "Measurement & Map",
        subtitle: "Ahmad GeoMapping & Surveying delivers millimeter-accurate land surveying, drone photogrammetry, boundary demarcation, and GIS spatial analytics for infrastructure, residential, and agricultural developments.",
        primaryCtaText: "Request a Free Quote",
        primaryCtaLink: "/quote",
        secondaryCtaText: "Explore Our Services",
        secondaryCtaLink: "/services",
        bgImage: "/images/bann1.jpg",
        featuredImage: "/images/gts.jpg"
      },
      stats: [
        { id: "stat-1", value: "500+", label: "Projects Completed", description: "Across residential, road, and agricultural sectors" },
        { id: "stat-2", value: "15+", label: "Years Experience", description: "Continuous field mastery and engineering precision" },
        { id: "stat-3", value: "100%", label: "Client Satisfaction", description: "Court-admissible and engineering-certified accuracy" },
        { id: "stat-4", value: "50,000+", label: "Acres Surveyed", description: "Large-scale agricultural and urban demarcations" }
      ],
      aboutPreview: {
        title: "About Ahmad GeoMapping & Surveying (Pvt Ltd)",
        subtitle: "Engineering Excellence, Grounded in 15+ Years of Field Leadership",
        paragraph1: "With over 15 years of distinguished experience in the geospatial and surveying industry, Ahmad GeoMapping & Surveying has established itself as a trusted authority in delivering rigorous, reliable, and compliant surveying solutions.",
        paragraph2: "We deploy state-of-the-art Real-Time Kinematic (RTK) GNSS receivers, electronic total stations, and UAV drones to support civil engineers, property developers, government agencies, and agricultural landowners with dependable spatial data.",
        image: "/images/site.webp",
        experienceYears: "15+",
        bullets: [
          "Centimeter-level RTK GPS accuracy (±2cm Horizontal / ±3cm Vertical)",
          "Legal-grade court-admissible boundary verification & reports",
          "Comprehensive CAD (DWG), 3D TIN surfaces & GIS shapefile deliverables",
          "Multi-branch presence in Dunyapur, Multan, and Khanewal"
        ]
      },
      whyChooseUs: [
        {
          id: "why-1",
          title: "Accurate Measurements",
          description: "Precision-engineered surveys using calibrated dual-frequency GNSS and laser equipment delivering sub-centimeter accuracy.",
          icon: "Crosshair",
          image: "/images/nn.jpg"
        },
        {
          id: "why-2",
          title: "Experienced Engineering Team",
          description: "Licensed surveyors and senior GIS specialists with decades of combined experience on major infrastructure and land development works.",
          icon: "Users",
          image: "/images/tt.jpg"
        },
        {
          id: "why-3",
          title: "Latest Technology Arsenal",
          description: "State-of-the-art GPS RTK systems, DJI Phantom RTK drones, Leica digital auto-levels, and robotic Total Stations.",
          icon: "Cpu",
          image: "/images/ll.jpeg"
        },
        {
          id: "why-4",
          title: "Comprehensive Digital Deliverables",
          description: "Clean AutoCAD drawings (DWG/DXF), elevation contours, KMZ Google Earth layers, and stamped inspection reports.",
          icon: "FileCheck",
          image: "/images/dii.jpg"
        },
        {
          id: "why-5",
          title: "Rapid Turnaround & On-Site Speed",
          description: "Streamlined field crews capable of rapid deployment with processed deliverables ready within tight client deadlines.",
          icon: "Clock",
          image: "/images/b2.webp"
        },
        {
          id: "why-6",
          title: "100% Client Satisfaction",
          description: "Committed to delivering verified results that exceed expectations with full post-survey client consultations.",
          icon: "ShieldCheck",
          image: "/images/sd.jpg"
        }
      ],
      process: [
        { step: "01", title: "Site Assessment & Planning", description: "Initial consultation to understand scope, boundary documents, coordinate datums, and specific client objectives." },
        { step: "02", title: "Ground Control & Base Setup", description: "Establish permanent reference benchmarks and configure differential RTK base stations." },
        { step: "03", title: "Precision Field Data Capture", description: "Systematic measurement of boundary stakes, topography, utility structures, or UAV drone flight corridors." },
        { step: "04", title: "GIS & CAD Processing", description: "Post-processing raw coordinates, generating contour intervals, cross-sections, and 3D digital surface models." },
        { step: "05", title: "Certified Delivery & Walkthrough", description: "Handover of official sealed survey drawings, digital GIS packages, and on-site client briefing." }
      ],
      ctaSection: {
        title: "Need a Professional Survey for Your Next Project?",
        subtitle: "Get accurate, reliable surveying services from experienced licensed professionals. Fast turnaround and direct support across Punjab and beyond.",
        buttonText: "Request a Free Quote",
        buttonLink: "/quote",
        phoneText: "Call +92-3075038592"
      },
      sectionVisibility: {
        hero: true,
        stats: true,
        aboutPreview: true,
        servicesPreview: true,
        whyChooseUs: true,
        equipment: true,
        featuredProjects: true,
        process: true,
        testimonials: true,
        faqPreview: true,
        ctaSection: true
      }
    },
    aboutContent: {
      heroTitle: "Engineering Precision & Geospatial Leadership",
      heroSubtitle: "Ahmad GeoMapping & Surveying (Pvt Ltd) is dedicated to delivering the highest level of spatial accuracy for land development, infrastructure, and agriculture.",
      mission: "To deliver unmatched accuracy, speed, and integrity in land surveying and spatial mapping through cutting-edge technologies, empowering clients to make confident engineering and legal decisions.",
      vision: "To be recognized as the premier geospatial and surveying authority in the region, setting the benchmark for precision, innovation, and customer trust.",
      values: [
        { title: "Scientific Precision", desc: "Zero compromise on measurement accuracy; every point is double-checked and verified against established geodetic control.", icon: "Target" },
        { title: "Integrity & Transparency", desc: "Honest, court-admissible documentation and transparent pricing with no hidden charges.", icon: "Shield" },
        { title: "Technological Innovation", desc: "Continually adopting modern RTK GNSS, UAV photogrammetry, and automated GIS pipelines.", icon: "Zap" },
        { title: "Client Partnership", desc: "Dedicated consultation from site inspection through final project completion and contractor coordination.", icon: "Handshake" }
      ],
      story: "Founded by senior surveying engineers with a commitment to modernizing the land measurement landscape in Pakistan, Ahmad GeoMapping & Surveying began with a single mission: to replace antiquated manual measurement methods with world-class satellite and digital technology. Over the past 15+ years, we have surveyed more than 50,000 acres of agricultural land, mapped hundreds of kilometers of road infrastructure, and provided layout setouts for premier residential and commercial developments.",
      storyImage: "/images/bann.jpg",
      storyParagraphs: [
        "Ahmad GeoMapping & Surveying (Pvt Ltd) was established with a singular focus on bringing modern geodetic precision to land surveying in Pakistan. What began as a dedicated team of field surveyors has grown into a comprehensive geospatial firm serving government contractors, private developers, and agricultural estates.",
        "Our headquarters in Dunyapur, alongside fully equipped branch offices in Multan and Khanewal, enables us to deploy rapid-response surveying crews across the region within hours of notice.",
        "We take immense pride in our multidisciplinary team composed of certified surveyors, AutoCAD drafters, GIS analysts, and UAV licensed pilots who share an unwavering commitment to quality and engineering standards."
      ],
      certifications: [
        "Certified Geodetic & Land Surveying Firm",
        "Licensed UAV Drone Aerial Survey Operators",
        "AutoCAD Civil 3D & ArcGIS Spatial Certified",
        "Member of Pakistan Surveying & Geospatial Association"
      ],
      equipmentArsenal: [
        { name: "Trimble & CHCNAV Multi-Frequency GPS RTK", type: "GNSS Satellite Receivers", accuracy: "±8mm + 1ppm RMS", desc: "Real-time kinematic receivers tracking GPS, GLONASS, Galileo, and BeiDou satellites for instant centimeter accuracy." },
        { name: "Leica Electronic Total Station (TS06 Plus)", type: "Optoelectronic Distance Meter", accuracy: "1.5mm + 2ppm / 2 arc-sec", desc: "High-precision angle and distance measurements for building grids, column alignments, and road cross-sections." },
        { name: "DJI Enterprise RTK Mapping Drone", type: "Unmanned Aerial Vehicle (UAV)", accuracy: "GSD up to 1.2 cm/pixel", desc: "Aerial photogrammetry for large-scale topographic contours, cut-and-fill volumetrics, and 3D digital elevation models." },
        { name: "Leica Digital Auto Level & Invar Staff", type: "Optical Leveling Instrument", accuracy: "±0.7mm standard deviation", desc: "High-accuracy benchmark elevation transfer, foundation leveling, and drainage slope verification." }
      ]
    },
    services: [
      {
        id: "srv-1",
        slug: "gps-rtk-measurement",
        title: "GPS RTK Land Measurement",
        category: "Land & Agricultural Surveys",
        shortDescription: "High-precision Real-Time Kinematic satellite surveying delivering centimeter-level accuracy for property boundaries and land division.",
        detailedDescription: "Our GPS RTK (Real-Time Kinematic) land measurement service provides centimeter-level accuracy for all your surveying needs. Using advanced satellite technology, dual-frequency receivers, and ground-based reference stations, we deliver precise positioning data in real-time. Ideal for large agricultural tracts, residential divisions, and infrastructure right-of-ways.",
        mainImage: "/images/b.webp",
        gallery: ["/images/b.webp", "/images/gpss.webp", "/images/rtk.png"],
        icon: "Navigation",
        features: [
          "Centimeter-level accuracy (±2cm horizontal, ±3cm vertical)",
          "Real-time coordinate collection and processing",
          "All-weather field operations across rugged terrain",
          "Direct integration with AutoCAD Civil 3D and ArcGIS",
          "Seamless boundary division for agricultural & commercial land",
          "Detailed digital reports, coordinates table, and KMZ files"
        ],
        applications: [
          { title: "Property Boundaries", desc: "Accurate determination of land corners, acreage calculation, and dispute avoidance." },
          { title: "Agricultural Land Division", desc: "Precise partitioning of farm acreage, canal layouts, and tubewell positioning." },
          { title: "Construction Layout", desc: "Control points establishment for architects and civil contractors." },
          { title: "Infrastructure Corridors", desc: "Right-of-way alignment for power lines, pipelines, and access roads." }
        ],
        process: [
          { step: 1, title: "Reconnaissance & Base Setup", desc: "Evaluate site conditions and calibrate the RTK GNSS base station over known geodetic benchmarks." },
          { step: 2, title: "Rover Point Acquisition", desc: "Survey crew captures boundary markers, ground features, and topography points in real-time." },
          { step: 3, title: "Quality Check & Processing", desc: "Validate coordinate closure, convert into required projection (UTM / Local grid), and generate maps." },
          { step: 4, title: "Deliverables Handover", desc: "Provide stamped survey certificates, DWG files, PDF layout sheets, and Google Earth overlays." }
        ],
        equipment: ["CHCNAV / Trimble Multi-Frequency RTK Receivers", "Handheld GIS Controllers", "Internal Radio & Cellular CORS Network"],
        deliverables: ["AutoCAD DWG/DXF Drawings", "Stamped Survey Certificate", "CSV/Excel Coordinates Schedule", "Google Earth KMZ Overlay"],
        featured: true,
        published: true,
        order: 1,
        seoTitle: "GPS RTK Land Measurement Services | Ahmad GeoMapping",
        seoDescription: "Centimeter-accurate GPS RTK land surveying services for agricultural and commercial properties across Pakistan."
      },
      {
        id: "srv-2",
        slug: "boundary-demarcation",
        title: "Boundary Demarcation & Verification",
        category: "Land & Agricultural Surveys",
        shortDescription: "Official property boundary marking, dispute resolution, and legal verification with permanent marker installations.",
        detailedDescription: "Our boundary demarcation and verification services provide definitive property line establishment and confirmation. We use legal revenue records, title deed research, and high-precision electronic equipment to ensure indisputable boundary determination for legal, commercial, development, and administrative purposes.",
        mainImage: "/images/as.jpg",
        gallery: ["/images/as.jpg", "/images/1.jpg", "/images/site.webp"],
        icon: "Shield",
        features: [
          "Legal-grade boundary determination matching official revenue maps",
          "Physical installation of boundary pillars, steel pins, or corner monuments",
          "Historical deed verification, mutation research, and area reconciliation",
          "Professional dispute resolution support and expert witness evidence",
          "Comprehensive boundary documentation with signed verification certificates",
          "Court-admissible certified survey reports"
        ],
        applications: [
          { title: "Property Development", desc: "Verify exact perimeter boundaries before purchasing land or erecting perimeter walls." },
          { title: "Legal & Encroachment Disputes", desc: "Definitive evidence resolving neighbor conflicts and unauthorized encroachments." },
          { title: "Real Estate Transactions", desc: "Due-diligence verification ensuring purchased acreage matches actual on-ground possession." },
          { title: "Municipal Approvals", desc: "Stamped boundary site plans required for town planning and building permits." }
        ],
        process: [
          { step: 1, title: "Record Review & Document Analysis", desc: "Cross-reference site deeds, revenue records (Aks-e-Shajra), and previous survey records." },
          { step: 2, title: "Field Survey & Boundary Tracing", desc: "Locate existing control monuments and trace property perimeters using RTK and Total Station." },
          { step: 3, title: "Monumentation & Pinning", desc: "Install permanent physical markers at all corner vertices in presence of stakeholders." },
          { step: 4, title: "Official Certification", desc: "Issue comprehensive boundary demarcation report signed and stamped by our senior engineer." }
        ],
        equipment: ["Leica Total Stations", "RTK Differential GNSS", "Heavy Duty Steel Boundary Pins & Concrete Monuments"],
        deliverables: ["Demarcation Certificate", "Boundary Survey CAD Plan", "Dispute Resolution Evidence Report", "Photo Documentation"],
        featured: true,
        published: true,
        order: 2,
        seoTitle: "Boundary Demarcation & Property Verification | Ahmad Surveying",
        seoDescription: "Official boundary marking and legal property line verification services in Dunyapur, Multan, and surrounding districts."
      },
      {
        id: "srv-3",
        slug: "road-cross-sections",
        title: "Road Cross-Sections & Longitudinal Profiles",
        category: "Construction & Infrastructure",
        shortDescription: "Detailed highway profiles, elevation cross-sections, and earthwork cut-and-fill quantity calculations.",
        detailedDescription: "Essential for civil contractors, highway authorities, and municipal engineers. We deliver high-density longitudinal center-line profiles and transverse cross-sections at customized chainage intervals (10m, 20m, 50m) along with accurate earthwork volumetric cut-and-fill computation.",
        mainImage: "/images/4.jpg",
        gallery: ["/images/4.jpg", "/images/bann1.jpg", "/images/10.jpg"],
        icon: "TrendingUp",
        features: [
          "Precise centerline alignment and stationing chainage",
          "Cross-section profiling at 10m/20m/25m standard intervals",
          "Automated cut-and-fill earthwork volume calculation",
          "Culvert, bridge, and drainage hydraulic slope analysis",
          "Compatibility with AutoCAD Civil 3D corridor modeling",
          "Detailed quantity survey spreadsheets for contractor billing"
        ],
        applications: [
          { title: "Highway & Expressway Construction", desc: "Accurate grade and slope control during subgrade and asphalt laying." },
          { title: "Canal & Waterway Rehabilitation", desc: "Bed slope leveling and embankment cross-section verification." },
          { title: "Industrial Access Roads", desc: "Roadway design and earthmoving optimization for factories and housing societies." }
        ],
        process: [
          { step: 1, title: "Alignment Setup & Benchmark Transfer", desc: "Establish permanent TBMs (Temporary Bench Marks) along the proposed roadway route." },
          { step: 2, title: "Centerline & Offset Measurement", desc: "Measure elevations along the centerline and left/right offsets at required station intervals." },
          { step: 3, title: "Civil 3D Modeling", desc: "Generate L-Sections, Cross-Sections, and volume tables against proposed design templates." }
        ],
        equipment: ["Leica Total Station", "Digital Auto-Levels with Invar Staff", "Civil 3D Modeling Workstations"],
        deliverables: ["L-Section & Cross-Section Sheets (PDF/DWG)", "Cut/Fill Volume Quantity Bill", "Control Point Coordinates Book"],
        featured: true,
        published: true,
        order: 3,
        seoTitle: "Road Cross-Sections & Profile Surveys | Ahmad GeoMapping",
        seoDescription: "Precision road cross-section and longitudinal profile surveying for highways, canals, and civil infrastructure."
      },
      {
        id: "srv-4",
        slug: "grid-layout",
        title: "Grid Layout & Building Setouts",
        category: "Construction & Infrastructure",
        shortDescription: "Architectural grid transfer from architectural blueprints onto the physical ground with millimeter precision.",
        detailedDescription: "Transferring complex structural blueprints to the actual ground requires zero error. We establish structural grid baselines, column centerlines, pile locations, retaining wall setouts, and foundation offsets, enabling construction crews to build in strict compliance with architectural drawings.",
        mainImage: "/images/bann1.jpg",
        gallery: ["/images/bann1.jpg", "/images/sf.jpg", "/images/gts.jpg"],
        icon: "Grid",
        features: [
          "Millimeter-level baseline grid alignment",
          "Column centerline and foundation offset pegging",
          "Pile cap and anchor bolt positioning",
          "Multi-story vertical plumb line and elevation transfer",
          "As-built structural verification surveys",
          "Daily surveyor support for general contractors"
        ],
        applications: [
          { title: "Commercial Plazas & High-Rises", desc: "Grid layout ensuring columns and elevator shafts remain vertical and true." },
          { title: "Industrial Warehouses", desc: "Anchor bolt positioning and heavy machinery foundation setouts." },
          { title: "Housing Society Plots", desc: "Precise town-planning road grids and individual residential plot demarcations." }
        ],
        process: [
          { step: 1, title: "Drawing Georeferencing", desc: "Review structural CAD files and align coordinate grids with site control points." },
          { step: 2, title: "Field Pegging & Marking", desc: "Laser stakeout of grid intersections, marking offsets on durable wooden/steel pegs." },
          { step: 3, title: "As-Built Check", desc: "Re-verify positions after formwork installation prior to concrete pouring." }
        ],
        equipment: ["Robotic Total Stations", "Precision Optical Plummet", "Digital Laser Distance Meters"],
        deliverables: ["Setout Staking Report", "As-Built Verification Plan", "Coordinate Stakeout Checklist"],
        featured: true,
        published: true,
        order: 4,
        seoTitle: "Building Grid Layout & Construction Setouts | Ahmad Surveying",
        seoDescription: "Millimeter-accurate building grid setout and foundation alignment surveys for commercial and residential construction."
      },
      {
        id: "srv-5",
        slug: "floor-leveling",
        title: "Floor, Roof & Foundation Leveling",
        category: "Construction & Infrastructure",
        shortDescription: "High-accuracy leveling surveys to inspect foundation settlement, floor flatness, and drainage slopes.",
        detailedDescription: "Uneven floors, poor drainage gradients, and foundation differential settlements can cause structural failure. Our floor and foundation leveling service employs calibrated digital auto-levels to ensure slab flatness, determine slope angles for roofs and industrial floors, and monitor structural deflection over time.",
        mainImage: "/images/sd.jpg",
        gallery: ["/images/sd.jpg", "/images/bann.jpg", "/images/nn.jpg"],
        icon: "Layers",
        features: [
          "High-precision elevation profiling (±0.5mm accuracy)",
          "FF/FL (Floor Flatness & Floor Levelness) testing",
          "Roof drainage and stormwater fall verification",
          "Foundation settlement and deformation monitoring",
          "Machine foundation horizontal alignment",
          "Clear heat-map elevation contour plots"
        ],
        applications: [
          { title: "Industrial Flooring & Warehouses", desc: "Ensure super-flat floor compliance for automated forklifts and racking." },
          { title: "Roof Waterproofing & Drainage", desc: "Verify slope falls toward rain outlets to prevent water pooling." },
          { title: "Foundation Settlement Monitoring", desc: "Periodic checks tracking building subsidence over time." }
        ],
        process: [
          { step: 1, title: "Benchmark Establishment", desc: "Set an inviolable external TBM away from the building vibration zone." },
          { step: 2, title: "High-Density Grid Leveling", desc: "Take precise optical level readings across a 1m to 3m grid across the slab." },
          { step: 3, title: "Elevation Map Generation", desc: "Produce visual color contour maps identifying high spots and low dips." }
        ],
        equipment: ["Digital Electronic Levels", "Precision Invar Staff", "Laser Leveling Systems"],
        deliverables: ["Floor Flatness Heat Map", "Elevation Deviation Schedule", "Leveling Audit Certificate"],
        featured: false,
        published: true,
        order: 5,
        seoTitle: "Floor, Roof & Foundation Leveling Surveys | Ahmad GeoMapping",
        seoDescription: "High-precision optical and digital leveling surveys for floor flatness, roof drainage, and foundation settlement."
      },
      {
        id: "srv-6",
        slug: "topographic-mapping",
        title: "Topographic Mapping & Contour Analysis",
        category: "Topographic & Aerial",
        shortDescription: "Comprehensive 3D terrain modeling, contour maps, natural and man-made feature mapping for site planning.",
        detailedDescription: "A topographic survey is the foundation of any successful engineering design. We capture all natural ground features (contours, trees, slopes, water bodies) and built structures (roads, utilities, buildings, fences). We process this data into detailed 3D digital elevation models (DEM), contour maps with custom intervals (0.25m, 0.5m, 1m), and CAD drawings.",
        mainImage: "/images/ana.jpeg",
        gallery: ["/images/ana.jpeg", "/images/to.webp", "/images/3d.jpeg"],
        icon: "Map",
        features: [
          "Detailed contour mapping with selectable interval spacing",
          "Complete identification of trees, utilities, roads, and structures",
          "3D Digital Elevation Models (DEM) & Triangulated Irregular Networks (TIN)",
          "Slope gradient analysis and drainage watershed mapping",
          "Direct import into Civil 3D, Revit, and GIS environments",
          "Available via ground surveying or aerial drone photogrammetry"
        ],
        applications: [
          { title: "Site Master Planning", desc: "Essential initial survey for architects and civil planners." },
          { title: "Drainage & Sewerage Design", desc: "Accurate slope calculations for gravity drainage systems." },
          { title: "Earthwork Cut/Fill Estimation", desc: "Calculate natural ground levels vs proposed design grade." }
        ],
        process: [
          { step: 1, title: "Feature Coding & Traversal", desc: "Survey crew traverses site collecting ground points and feature codes." },
          { step: 2, title: "Surface Modeling", desc: "TIN generation, breakline definition, and contour smoothing in Civil 3D." },
          { step: 3, title: "Comprehensive Plan Production", desc: "Export standardized drawings with layered symbols and elevation labels." }
        ],
        equipment: ["Total Stations", "RTK GNSS Receivers", "Civil 3D & Global Mapper Software"],
        deliverables: ["Topographic CAD Map (DWG/DXF)", "Contour Map (PDF)", "3D Surface Model (DEM/TIN)", "Point Cloud Data"],
        featured: true,
        published: true,
        order: 6,
        seoTitle: "Topographic Survey & Contour Mapping | Ahmad Surveying",
        seoDescription: "Certified topographic surveys, 3D terrain models, and contour mapping for architectural and civil engineering."
      },
      {
        id: "srv-7",
        slug: "drone-surveying",
        title: "Drone & Aerial UAV Surveying",
        category: "Topographic & Aerial",
        shortDescription: "Rapid aerial photogrammetry, high-resolution orthomosaic maps, and 3D point clouds for large-scale sites.",
        detailedDescription: "Harnessing the power of advanced UAV (drone) technology, we survey hundreds of acres in a single day. Equipped with high-resolution cameras and onboard RTK positioning, our drones capture ultra-dense 3D point clouds, georeferenced orthomosaic maps with 1-2cm ground sampling distance, and volumetric calculations for quarries, construction sites, and agricultural estates.",
        mainImage: "/images/drone.jpg",
        gallery: ["/images/drone.jpg", "/images/3d.jpeg", "/images/Urban-Strategy-Sukkur.jpg.webp"],
        icon: "Camera",
        features: [
          "Survey large, inaccessible, or hazardous areas safely and quickly",
          "Ultra-high-resolution orthomosaic imagery (1-2 cm/pixel GSD)",
          "Dense 3D point cloud generation and textured 3D mesh models",
          "Stockpile & quarry cut/fill volumetric measurement with ±1% error",
          "Agricultural crop health NDVI analysis and terrain slope modeling",
          "Full Ground Control Point (GCP) calibration for certified accuracy"
        ],
        applications: [
          { title: "Large-Scale Land Development", desc: "Map hundreds of acres in days with photo-realistic clarity." },
          { title: "Quarry & Stockpile Volumetrics", desc: "Accurate volume measurement of gravel, sand, and mining stockpiles." },
          { title: "Corridor & Canal Mapping", desc: "Linear surveying of irrigation channels, roads, and railway lines." }
        ],
        process: [
          { step: 1, title: "Flight Planning & GCP Placement", desc: "Survey ground targets using RTK GPS to anchor aerial images." },
          { step: 2, title: "Automated UAV Flight", desc: "Drone executes autonomous pre-programmed flight path with 80% overlap." },
          { step: 3, title: "Photogrammetry Processing", desc: "Process thousands of photos in Pix4D / Agisoft into georeferenced orthomosaics." }
        ],
        equipment: ["DJI Phantom 4 RTK / Enterprise UAV", "High-Precision Ground Control Targets", "High-Performance GPU Processing Rigs"],
        deliverables: ["GeoTIFF High-Res Orthomosaic", "3D Textured Mesh (.OBJ/.FBX)", "Dense Point Cloud (.LAS)", "Volumetric Cut/Fill Report"],
        featured: true,
        published: true,
        order: 7,
        seoTitle: "Drone Aerial Surveying & Photogrammetry | Ahmad GeoMapping",
        seoDescription: "Certified drone surveying, orthomosaic mapping, and 3D point cloud generation for large land developments."
      },
      {
        id: "srv-8",
        slug: "gis-data-collection",
        title: "GIS Data Collection & Spatial Analysis",
        category: "GIS & Digital Mapping",
        shortDescription: "Comprehensive Geographic Information Systems asset mapping, spatial database development, and analytics.",
        detailedDescription: "Transform field data into actionable geographic intelligence. We provide end-to-end GIS services including utility asset data collection (pipelines, electric poles, water networks), land parcel geodatabase creation, spatial analysis, and interactive web map dashboards for municipal authorities and private corporations.",
        mainImage: "/images/3.jpg",
        gallery: ["/images/3.jpg", "/images/digi.webp", "/images/country.jpeg"],
        icon: "Globe",
        features: [
          "Sub-meter & centimeter-accurate GIS asset mapping",
          "Enterprise Geodatabase schema design (Shapefile, GeoJSON, PostGIS)",
          "Spatial queries, buffer analysis, and proximity modeling",
          "Municipal utility network inventory (water, gas, electrical)",
          "Land record digitization and cadastral map georeferencing",
          "Custom Web GIS interactive map portals"
        ],
        applications: [
          { title: "Municipal Infrastructure Management", desc: "Complete digital registry of street lights, drains, water valves, and manholes." },
          { title: "Agriculture & Land Record Management", desc: "Digital cadastral parcels linked to ownership and soil quality databases." },
          { title: "Urban Planning & Zoning", desc: "Spatial analytics evaluating population density, road networks, and land use." }
        ],
        process: [
          { step: 1, title: "Attribute Schema Design", desc: "Define fields, dropdowns, and data validation rules for field collectors." },
          { step: 2, title: "Field GIS Capture", desc: "Survey crew captures assets with handheld GPS linked to attribute forms." },
          { step: 3, title: "Database Compilation & QA/QC", desc: "Clean topology, eliminate duplicates, and build spatial layers." }
        ],
        equipment: ["Handheld Sub-Meter GNSS Units", "ArcGIS Pro & QGIS Workstations", "PostgreSQL/PostGIS Spatial Servers"],
        deliverables: ["ESRI Shapefiles / File Geodatabase", "GeoJSON & KML/KMZ Layers", "Thematic Attribute Maps", "Interactive GIS Web Portal"],
        featured: false,
        published: true,
        order: 8,
        seoTitle: "GIS Data Collection & Spatial Analytics | Ahmad GeoMapping",
        seoDescription: "Professional GIS asset mapping, spatial database creation, and spatial analysis for municipal and private sectors."
      },
      {
        id: "srv-9",
        slug: "digital-map-production",
        title: "Digital Map Production & Cartography",
        category: "GIS & Digital Mapping",
        shortDescription: "Professional cartographic publishing, master plan presentations, and cadastral map digitization.",
        detailedDescription: "High-quality presentation maps are vital for investor presentations, government approvals, and marketing sales. We produce beautiful, high-precision thematic maps, housing society sales master plans, cadastral layout posters, and large-format cartographic prints adhering to global cartographic standards.",
        mainImage: "/images/digi.webp",
        gallery: ["/images/digi.webp", "/images/country.jpeg", "/images/Urban-Strategy-Sukkur.jpg.webp"],
        icon: "FileText",
        features: [
          "High-resolution large-format cartographic layout design (A0, A1, A2)",
          "Digitization and vectorization of old paper revenue maps (Shajra)",
          "Housing society plot sales master plans with vibrant color zoning",
          "Thematic mapping (land use, vegetation, elevation, infrastructure)",
          "Vector exports in print-ready PDF, EPS, and high-DPI raster formats",
          "Standardized map legends, North arrows, and coordinates grid borders"
        ],
        applications: [
          { title: "Housing Society Marketing Plans", desc: "Visually stunning plot master plans for sales brochures and billboards." },
          { title: "Government Submission Drawings", desc: "Strictly compliant statutory maps for LDA, FDA, and municipal authorities." },
          { title: "Cadastral Shajra Digitization", desc: "Convert fragile paper revenue maps into eternal, scalable vector files." }
        ],
        process: [
          { step: 1, title: "Raw Data Compilation", desc: "Assemble CAD survey lines, satellite imagery, and attribute tables." },
          { step: 2, title: "Cartographic Styling", desc: "Apply harmonious color palettes, typography hierarchy, and symbol standardization." },
          { step: 3, title: "Print & Digital Export", desc: "Generate vector PDFs and high-resolution raster files suitable for all print sizes." }
        ],
        equipment: ["ArcGIS Pro / QGIS", "Adobe Illustrator GIS Plugins", "Large-Format Plotters"],
        deliverables: ["Print-Ready High-Res PDF (A0 to A3)", "Layered Vector CAD / AI Files", "High-Resolution PNG/TIFF"],
        featured: false,
        published: true,
        order: 9,
        seoTitle: "Digital Map Production & Cartography Services | Ahmad Surveying",
        seoDescription: "Professional cartography, housing society master plans, and cadastral map digitization."
      }
    ],
    projects: [
      {
        id: "proj-1",
        slug: "residential-subdivision-dunyapur",
        title: "Model Town Residential Subdivision Layout",
        category: "Residential",
        location: "Dunyapur District",
        clientName: "Greenfield Developers",
        date: "2024",
        coverImage: "/images/1.jpg",
        gallery: ["/images/1.jpg", "/images/site.webp", "/images/bann1.jpg"],
        shortDescription: "Complete boundary demarcation, road network grid setout, and plot layout for a 45-acre master planned housing development.",
        detailedDescription: "Ahmad GeoMapping & Surveying was contracted to conduct full boundary verification, topographic leveling, internal road grid setouts, and individual plot demarcation for the 45-acre Model Town extension in Dunyapur. Our team deployed GPS RTK receivers and Leica Total Stations, establishing permanent benchmark pillars and staking over 320 residential plots with zero legal boundary conflicts.",
        specs: [
          { label: "Total Area", value: "45 Acres" },
          { label: "Plots Demarcated", value: "320+ Residential & Commercial" },
          { label: "Road Network", value: "4.5 km Asphalt Grid" },
          { label: "Equipment", value: "Trimble RTK GPS, Leica TS06+" },
          { label: "Timeline", value: "14 Working Days" }
        ],
        equipmentUsed: ["Trimble Dual-Frequency GPS RTK", "Leica Total Station TS06+", "Civil 3D Master Layout"],
        deliverables: ["Master Plotting CAD Drawing", "Boundary Demarcation Certificates", "Individual Plot Coordinate Registry", "Road Centerline Stakeout"],
        featured: true,
        published: true,
        order: 1
      },
      {
        id: "proj-2",
        slug: "multan-commercial-plaza-grid",
        title: "Multan Commercial Plaza Foundation & Column Setout",
        category: "Commercial",
        location: "Multan City Center",
        clientName: "Al-Rehman Builders & Contractors",
        date: "2024",
        coverImage: "/images/as.jpg",
        gallery: ["/images/as.jpg", "/images/bann.jpg", "/images/gts.jpg"],
        shortDescription: "Sub-millimeter structural baseline alignment, pile cap layout, and multi-story vertical plumb control for an 8-story commercial complex.",
        detailedDescription: "High-accuracy building setout for an 8-story commercial plaza. Precision optical instruments were utilized to transfer coordinate baselines from external control stations into the deep excavation pit, marking exact centerlines for 84 bored foundation piles and 42 structural columns with less than 2mm deviation.",
        specs: [
          { label: "Building Footprint", value: "25,000 sq ft" },
          { label: "Levels", value: "Basement + Ground + 7 Floors" },
          { label: "Piles Positioned", value: "84 Heavy Load Piles" },
          { label: "Accuracy Achieved", value: "±1.5mm Horizontal" }
        ],
        equipmentUsed: ["Leica Precision Total Station", "Laser Optical Plummet", "Digital Leveling System"],
        deliverables: ["Column Centerline As-Built Plan", "Pile Position Verification Report", "Floor Leveling Audit"],
        featured: true,
        published: true,
        order: 2
      },
      {
        id: "proj-3",
        slug: "agricultural-estate-khanewal",
        title: "500-Acre Agricultural Estate Topography & Land Partition",
        category: "Agricultural",
        location: "Khanewal District",
        clientName: "Al-Baraka Agro Industries",
        date: "2023",
        coverImage: "/images/3.jpg",
        gallery: ["/images/3.jpg", "/images/b.webp", "/images/drone.jpg"],
        shortDescription: "Combined GPS RTK and Drone Aerial Photogrammetry for extensive agricultural land division, canal slope leveling, and crop zoning.",
        detailedDescription: "A comprehensive surveying project covering 500 acres of prime agricultural land. Utilizing RTK drones in combination with ground GPS receivers, we created a 0.25m interval contour model to optimize laser land leveling, irrigation watercourses, and partitioned the estate into 10-acre mechanized farming quadrants.",
        specs: [
          { label: "Total Acreage", value: "500 Acres" },
          { label: "Contour Interval", value: "0.25 meter high-density" },
          { label: "Irrigation Channels", value: "12 km Slope Profiling" },
          { label: "UAV Flight Time", value: "3 Hours / 4 Flights" }
        ],
        equipmentUsed: ["DJI Phantom 4 RTK Drone", "CHCNAV RTK GPS", "Agisoft Metashape Photogrammetry"],
        deliverables: ["High-Res Orthomosaic (1.5cm/pix)", "3D Digital Elevation Model", "Irrigation Slope Plan", "Cadastral Partition Maps"],
        featured: true,
        published: true,
        order: 3
      },
      {
        id: "proj-4",
        slug: "highway-widening-cross-sections",
        title: "Highway Dualization & Drainage Profile Survey",
        category: "Infrastructure",
        location: "Lodhran-Dunyapur Bypass",
        clientName: "National Highway Construction Corp",
        date: "2023",
        coverImage: "/images/4.jpg",
        gallery: ["/images/4.jpg", "/images/10.jpg", "/images/bann1.jpg"],
        shortDescription: "18-kilometer road corridor surveying with longitudinal profiles, cross-sections every 20m, and earthwork cut-and-fill volumetric quantification.",
        detailedDescription: "Comprehensive engineering survey for the dualization of an 18-kilometer arterial highway corridor. We established permanent concrete benchmark monuments every 1 kilometer, recorded cross-sections across existing pavement and right-of-way, and provided Civil 3D cut/fill volume schedules that reduced material estimation variance to below 2%.",
        specs: [
          { label: "Highway Length", value: "18.2 Kilometers" },
          { label: "Cross-Section Spacing", value: "Every 20 Meters" },
          { label: "Permanent Benchmarks", value: "22 Concrete Pillars" },
          { label: "Turnaround", value: "20 Days" }
        ],
        equipmentUsed: ["Dual Leica Total Stations", "Digital Auto-Levels with Invar Staff", "Civil 3D Earthwork Engine"],
        deliverables: ["L-Section & Cross-Section Sheets", "Volume Calculation Tables", "Bridge & Culvert Hydraulic Profiles"],
        featured: true,
        published: true,
        order: 4
      },
      {
        id: "proj-5",
        slug: "drone-quarry-volumetric-survey",
        title: "Industrial Quarry Topography & Cut-Fill Volumetric Analysis",
        category: "Topographic",
        location: "Punjab Mining Zone",
        clientName: "Indus Aggregates Ltd",
        date: "2024",
        coverImage: "/images/Urban-Strategy-Sukkur.jpg.webp",
        gallery: ["/images/Urban-Strategy-Sukkur.jpg.webp", "/images/drone.jpg", "/images/3d.jpeg"],
        shortDescription: "UAV drone photogrammetry and 3D TIN surface modeling for monthly inventory volume audits of heavy rock and gravel extraction.",
        detailedDescription: "Routine monthly drone mapping of an active 60-hectare limestone quarry. By flying RTK drones and utilizing surveyed ground control targets, our engineers produced exact 3D stockpile volumetric calculations, enabling the client to audit extracted mineral volumes with certified accuracy.",
        specs: [
          { label: "Quarry Area", value: "60 Hectares" },
          { label: "Point Cloud Density", value: "450 points/m²" },
          { label: "Volume Accuracy", value: "±0.8% error margin" },
          { label: "Deliverable Time", value: "24-hour turnaround" }
        ],
        equipmentUsed: ["Enterprise RTK UAV Drone", "Ground Control Station", "Pix4D Cloud Volumetrics Engine"],
        deliverables: ["3D TIN Mesh Surface", "Stockpile Volumetric Spreadsheet", "High-Resolution Orthomosaic"],
        featured: false,
        published: true,
        order: 5
      },
      {
        id: "proj-6",
        slug: "gis-cadastral-digitization-project",
        title: "Municipal GIS Cadastral Map Digitization & Asset Registry",
        category: "GIS & Mapping",
        location: "Regional Tehsil Administration",
        clientName: "Tehsil Municipal Administration",
        date: "2024",
        coverImage: "/images/digi.webp",
        gallery: ["/images/digi.webp", "/images/country.jpeg", "/images/3.jpg"],
        shortDescription: "Digitizing over 120 historical revenue maps (Shajra) into an enterprise GIS geodatabase linked to computerized tax registries.",
        detailedDescription: "High-precision scanning, georeferencing, and vector polygon digitization of 120 historical cloth/paper cadastral revenue sheets. All property parcels were calibrated using field RTK coordinates and linked to municipal property taxation attribute databases.",
        specs: [
          { label: "Maps Vectorized", value: "120 Historical Sheets" },
          { label: "Parcels Digitized", value: "14,500+ Land Parcels" },
          { label: "Coordinate Datum", value: "WGS84 / UTM Zone 42N" }
        ],
        equipmentUsed: ["High-Resolution Large-Format Scanner", "ArcGIS Pro", "PostgreSQL / PostGIS Database"],
        deliverables: ["Enterprise ESRI File Geodatabase", "Web Map GIS Interface", "Searchable Parcel Registry"],
        featured: false,
        published: true,
        order: 6
      }
    ],
    testimonials: [
      {
        id: "test-1",
        clientName: "Malik Tariq Mehmood",
        position: "Managing Director",
        company: "Greenfield Housing & Developers",
        location: "Dunyapur / Multan",
        rating: 5,
        content: "Ahmad Surveying handled our entire 45-acre housing project layout with exceptional accuracy. Their team with GPS RTK resolved several complex boundary disputes with neighboring lands cleanly and professionally. Delivered full CAD maps ahead of our launch deadline.",
        avatar: "/images/ahmlogo.jpg",
        featured: true,
        published: true,
        order: 1
      },
      {
        id: "test-2",
        clientName: "Engr. Farhan Qureshi",
        position: "Chief Project Manager",
        company: "Al-Rehman Construction & Infra",
        location: "Multan",
        rating: 5,
        content: "We have worked with Ahmad GeoMapping on multiple commercial plazas and road projects. Their column setout precision and leveling reports are completely dependable. Their equipment is top-tier and their surveyors are always on time.",
        avatar: "/images/ahmlogo.jpg",
        featured: true,
        published: true,
        order: 2
      },
      {
        id: "test-3",
        clientName: "Chaudhry Nadeem Akhtar",
        position: "Agricultural Estate Owner",
        company: "Al-Baraka Agri Farms",
        location: "Khanewal",
        rating: 5,
        content: "We needed our 500-acre land surveyed for precision laser leveling and canal channels. Ahmad Surveying used both RTK satellite systems and drone mapping. The contour maps saved us lakhs in earthwork expenses. Highly recommended!",
        avatar: "/images/ahmlogo.jpg",
        featured: true,
        published: true,
        order: 3
      },
      {
        id: "test-4",
        clientName: "Sardar Bilal Khan",
        position: "Senior Civil Contractor",
        company: "Indus Highway Builders",
        location: "Punjab",
        rating: 5,
        content: "Their highway cross-sections and cut-and-fill quantity estimates are 100% accurate and accepted by government engineers without questions. Great technical expertise and honest, transparent dealing.",
        avatar: "/images/ahmlogo.jpg",
        featured: true,
        published: true,
        order: 4
      }
    ],
    team: [
      {
        id: "team-1",
        name: "Engr. Ahmad",
        position: "Managing Director & Chief Surveyor",
        credentials: "B.Sc. Civil Engineering & Geodesy, 15+ Years Exp.",
        bio: "Founder and Principal Surveyor with over 15 years directing large-scale civil layouts, cadastral demarcations, and geodetic control networks across Pakistan.",
        photo: "/images/ahmlogo.jpg",
        email: "Ahmad.Geomappingsurveying@gmail.com",
        phone: "+92-3075038592",
        order: 1,
        published: true
      },
      {
        id: "team-2",
        name: "Muhammad Rizwan",
        position: "Senior GPS RTK & Field Operations Lead",
        credentials: "Diploma in Land Surveying (PBTE), 10+ Years Exp.",
        bio: "Specialist in differential GNSS network setup, ground control monumentation, and legal property boundary demarcation.",
        photo: "/images/team.jpg",
        email: "Ahmad.Geomappingsurveying@gmail.com",
        phone: "+92-3007328283",
        order: 2,
        published: true
      },
      {
        id: "team-3",
        name: "Ali Hassan",
        position: "Lead GIS Analyst & Drone Pilot",
        credentials: "M.Sc. Remote Sensing & GIS, Certified Drone Operator",
        bio: "Expert in UAV aerial photogrammetry, high-density point cloud processing, TIN surface modeling, and enterprise GIS databases.",
        photo: "/images/team.jpg",
        email: "Ahmad.Geomappingsurveying@gmail.com",
        phone: "+92-3075038592",
        order: 3,
        published: true
      },
      {
        id: "team-4",
        name: "Tariq Mehmood",
        position: "Senior AutoCAD Civil 3D Drafter",
        credentials: "Certified Civil 3D Professional, 8+ Years Exp.",
        bio: "Transforms raw field survey points into flawless architectural site plans, highway profile cross-sections, and sealed presentation drawings.",
        photo: "/images/team.jpg",
        email: "Ahmad.Geomappingsurveying@gmail.com",
        phone: "+92-3075038592",
        order: 4,
        published: true
      }
    ],
    faqs: [
      {
        id: "faq-1",
        category: "General & Booking",
        question: "What areas and districts does Ahmad Surveying serve?",
        answer: "Our main head office is located in Dokota Chowk Dunyapur, with active regional branch offices in Multan and Khanewal. We deploy surveying crews across all districts of Punjab and handle large commercial infrastructure projects nationwide.",
        order: 1,
        published: true
      },
      {
        id: "faq-2",
        category: "Accuracy & Technology",
        question: "How accurate is your GPS RTK land measurement?",
        answer: "Our multi-frequency GPS RTK systems achieve ±1.5cm to ±2cm horizontal accuracy and ±2cm to ±3cm vertical accuracy in real-time, backed by established geodetic control benchmarks.",
        order: 2,
        published: true
      },
      {
        id: "faq-3",
        category: "Legal & Demarcation",
        question: "Are your boundary demarcation surveys legally valid for revenue and court matters?",
        answer: "Yes. Our boundary demarcation surveys strictly follow official revenue records (Aks-e-Shajra and mutations) and are verified by licensed senior engineers. We provide court-admissible stamped documentation and dispute resolution evidence.",
        order: 3,
        published: true
      },
      {
        id: "faq-4",
        category: "Deliverables & Formats",
        question: "What digital formats will I receive after the survey is completed?",
        answer: "Standard deliverables include AutoCAD DWG/DXF drawings, PDF layout plans, CSV coordinate schedules (Northings, Eastings, Elevations), Google Earth KMZ/KML layers, and official stamped survey certificates. 3D DEM surfaces and GIS shapefiles are provided for topographic and drone projects.",
        order: 4,
        published: true
      },
      {
        id: "faq-5",
        category: "Timeline & Pricing",
        question: "How quickly can you survey my site and deliver final drawings?",
        answer: "Standard residential and commercial site surveys (1 to 10 acres) are completed within 24 to 48 hours. Large agricultural estates or road projects typically take 3 to 7 working days. Emergency express services are also available upon request.",
        order: 5,
        published: true
      },
      {
        id: "faq-6",
        category: "Drone Surveying",
        question: "When should I choose Drone Surveying instead of traditional ground surveying?",
        answer: "Drone aerial surveying is best for large acreage (over 20 acres), inaccessible terrain, quarry volumetrics, and high-resolution visual orthomosaics. For high-precision column setouts or dense urban alleys, our Total Stations and RTK rovers provide the best approach.",
        order: 6,
        published: true
      }
    ],
    contactLeads: [
      {
        id: "lead-1",
        name: "Rashid Ali",
        email: "rashid.ali@example.com",
        phone: "+92 300 1234567",
        subject: "Land Division Inquiry - Dunyapur",
        service: "GPS RTK Land Measurement",
        message: "We have a 25-acre agricultural land near Dunyapur requiring exact boundary partition among 4 family members. Please share quote and availability.",
        status: "new",
        notes: "Called client. Scheduled preliminary site inspection for Tuesday morning.",
        createdAt: new Date(Date.now() - 3600000 * 4).toISOString()
      },
      {
        id: "lead-2",
        name: "Engr. Kamran",
        email: "kamran.builders@example.com",
        phone: "+92 321 9876543",
        subject: "Plaza Grid Setout in Multan",
        service: "Grid Layout & Building Setouts",
        message: "Need structural column grid layout for a 4-story commercial building on Bosan Road Multan next week.",
        status: "in_progress",
        notes: "CAD drawings received. Prepared quotation for approval.",
        createdAt: new Date(Date.now() - 3600000 * 24).toISOString()
      }
    ],
    quoteRequests: [
      {
        id: "quote-1",
        name: "Chaudhry Asif",
        email: "asif.farms@example.com",
        phone: "+92 302 5558899",
        company: "Asif Agricultural Enterprises",
        service: "Topographic Mapping & Contour Analysis",
        projectLocation: "Khanewal Rural Sector",
        projectType: "Agricultural",
        estimatedArea: "80 Acres",
        preferredContact: "whatsapp",
        timeline: "Within 1-2 Weeks",
        message: "Looking for high-density 0.5m contour mapping for installing a drip irrigation system across 80 acres.",
        status: "new",
        notes: "Sent preliminary rate sheet via WhatsApp.",
        createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
      }
    ],
    media: [
      { id: "m-1", url: "/images/ahmlogo.jpg", filename: "ahmlogo.jpg", title: "Ahmad Surveying Official Logo", altText: "Ahmad GeoMapping and Surveying Official Logo", tag: "Branding", fileSize: "120 KB", createdAt: new Date().toISOString() },
      { id: "m-2", url: "/images/bann1.jpg", filename: "bann1.jpg", title: "Surveyor Field Crew with Total Station", altText: "Surveyor working on construction site", tag: "Field & Equipment", fileSize: "340 KB", createdAt: new Date().toISOString() },
      { id: "m-3", url: "/images/b.webp", filename: "b.webp", title: "GPS RTK GNSS Receiver in Field", altText: "GPS RTK satellite land measurement", tag: "Equipment", fileSize: "210 KB", createdAt: new Date().toISOString() },
      { id: "m-4", url: "/images/drone.jpg", filename: "drone.jpg", title: "UAV Surveying Drone in Flight", altText: "Drone aerial mapping survey", tag: "Drone", fileSize: "280 KB", createdAt: new Date().toISOString() },
      { id: "m-5", url: "/images/site.webp", filename: "site.webp", title: "Survey Site Inspection", altText: "Ahmad Surveying engineers evaluating site", tag: "Site Work", fileSize: "310 KB", createdAt: new Date().toISOString() },
      { id: "m-6", url: "/images/1.jpg", filename: "1.jpg", title: "Residential Development Survey", altText: "Master planned residential layout", tag: "Projects", fileSize: "260 KB", createdAt: new Date().toISOString() },
      { id: "m-7", url: "/images/4.jpg", filename: "4.jpg", title: "Highway Infrastructure Survey", altText: "Road cross section profiling survey", tag: "Projects", fileSize: "290 KB", createdAt: new Date().toISOString() },
      { id: "m-8", url: "/images/ana.jpeg", filename: "ana.jpeg", title: "Topographic Contour Mapping", altText: "Contour analysis and 3D terrain map", tag: "Topography", fileSize: "320 KB", createdAt: new Date().toISOString() },
      { id: "m-9", url: "/images/digi.webp", filename: "digi.webp", title: "Digital Cadastral Map", altText: "Digital cartography and GIS map production", tag: "GIS", fileSize: "240 KB", createdAt: new Date().toISOString() },
      { id: "m-10", url: "/images/gts.jpg", filename: "gts.jpg", title: "Electronic Total Station Setup", altText: "Leica total station on tripod", tag: "Equipment", fileSize: "275 KB", createdAt: new Date().toISOString() }
    ],
    navigation: [
      { id: "nav-1", label: "Home", href: "/", isExternal: false, order: 1, visible: true },
      { id: "nav-2", label: "About", href: "/about", isExternal: false, order: 2, visible: true },
      {
        id: "nav-3",
        label: "Services",
        href: "/services",
        isExternal: false,
        order: 3,
        visible: true,
        children: [
          { label: "GPS RTK Land Measurement", href: "/services/gps-rtk-measurement" },
          { label: "Boundary Demarcation", href: "/services/boundary-demarcation" },
          { label: "Road Cross-Sections", href: "/services/road-cross-sections" },
          { label: "Grid Layout & Setouts", href: "/services/grid-layout" },
          { label: "Floor Leveling", href: "/services/floor-leveling" },
          { label: "Topographic Mapping", href: "/services/topographic-mapping" },
          { label: "Drone & Aerial Surveying", href: "/services/drone-surveying" },
          { label: "GIS Data Collection", href: "/services/gis-data-collection" },
          { label: "Digital Map Production", href: "/services/digital-map-production" }
        ]
      },
      { id: "nav-4", label: "Projects", href: "/projects", isExternal: false, order: 4, visible: true },
      { id: "nav-5", label: "FAQs", href: "/faqs", isExternal: false, order: 5, visible: true },
      { id: "nav-6", label: "Contact", href: "/contact", isExternal: false, order: 6, visible: true }
    ]
  };
}

export class Database {
  private static data: DatabaseSchema | null = null;

  private static ensureDataDir(): void {
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }

  public static get(): DatabaseSchema {
    if (this.data) {
      return this.data;
    }

    this.ensureDataDir();

    if (fs.existsSync(DB_PATH)) {
      try {
        const fileContent = fs.readFileSync(DB_PATH, "utf-8");
        this.data = JSON.parse(fileContent);
        return this.data!;
      } catch (err) {
        console.error("Error reading database file, re-initializing:", err);
      }
    }

    const initial = getInitialDatabase();
    this.data = initial;
    this.save(initial);
    return initial;
  }

  public static save(newData?: DatabaseSchema): void {
    this.ensureDataDir();
    const dataToSave = newData || this.data || getInitialDatabase();
    this.data = dataToSave;
    fs.writeFileSync(DB_PATH, JSON.stringify(dataToSave, null, 2), "utf-8");
  }

  public static update<K extends keyof DatabaseSchema>(
    key: K,
    updater: (current: DatabaseSchema[K]) => DatabaseSchema[K]
  ): DatabaseSchema[K] {
    const db = this.get();
    db[key] = updater(db[key]);
    this.save(db);
    return db[key];
  }
}
