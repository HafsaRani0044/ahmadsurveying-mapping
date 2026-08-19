import express, { Request, Response } from "express";
import cors from "cors";
import path from "path";
import fs from "fs";
import multer from "multer";
import { createServer as createViteServer } from "vite";
import { Database, ContactLead, QuoteRequest, ServiceItem, ProjectItem, TestimonialItem, TeamMember, FaqItem, MediaItem } from "./server/db.ts";

const app = express();
const PORT = 3000;

// Ensure upload directory exists
const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Multer Storage Configuration
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = `survey-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 25 * 1024 * 1024 }, // 25MB max
  fileFilter: (_req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp|avif|svg|pdf|dwg|dxf|zip/;
    const ext = path.extname(file.originalname).toLowerCase().replace(".", "");
    if (allowed.test(ext) || allowed.test(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("File format not supported"));
    }
  },
});

app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// Static files for uploads
app.use("/uploads", express.static(UPLOADS_DIR));

// Simple auth middleware / helper
const AUTH_TOKEN = "ahmed-admin-session-token-xyz-123";

// --- API ROUTES ---

// 1. Health check
app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// 2. Auth Routes
app.post("/api/auth/login", (req: Request, res: Response) => {
  const { username, password } = req.body;
  const db = Database.get();
  
  if (
    (username === db.admin.username || username === db.admin.email) &&
    password === db.admin.passwordHash
  ) {
    Database.update("admin", (admin) => ({
      ...admin,
      lastLogin: new Date().toISOString(),
    }));

    res.json({
      success: true,
      token: AUTH_TOKEN,
      user: {
        id: db.admin.id,
        username: db.admin.username,
        email: db.admin.email,
        name: db.admin.name,
        role: db.admin.role,
        avatar: db.admin.avatar,
        lastLogin: db.admin.lastLogin,
      },
    });
  } else {
    res.status(401).json({ success: false, message: "Invalid username or password" });
  }
});

app.get("/api/auth/me", (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.includes(AUTH_TOKEN)) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }
  const db = Database.get();
  res.json({
    success: true,
    user: {
      id: db.admin.id,
      username: db.admin.username,
      email: db.admin.email,
      name: db.admin.name,
      role: db.admin.role,
      avatar: db.admin.avatar,
      lastLogin: db.admin.lastLogin,
    },
  });
});

app.put("/api/auth/profile", (req: Request, res: Response) => {
  const { name, email, avatar } = req.body;
  const updated = Database.update("admin", (admin) => ({
    ...admin,
    name: name || admin.name,
    email: email || admin.email,
    avatar: avatar || admin.avatar,
  }));
  res.json({ success: true, user: updated });
});

app.put("/api/auth/change-password", (req: Request, res: Response) => {
  const { currentPassword, newPassword } = req.body;
  const db = Database.get();
  
  if (db.admin.passwordHash !== currentPassword) {
    return res.status(400).json({ success: false, message: "Current password is incorrect" });
  }
  if (!newPassword || newPassword.length < 6) {
    return res.status(400).json({ success: false, message: "New password must be at least 6 characters" });
  }

  Database.update("admin", (admin) => ({
    ...admin,
    passwordHash: newPassword,
  }));
  res.json({ success: true, message: "Password updated successfully" });
});

// 3. Stats Overview
app.get("/api/stats/overview", (_req: Request, res: Response) => {
  const db = Database.get();
  const newContacts = db.contactLeads.filter((l) => l.status === "new").length;
  const newQuotes = db.quoteRequests.filter((q) => q.status === "new").length;

  res.json({
    totalServices: db.services.length,
    publishedServices: db.services.filter((s) => s.published).length,
    totalProjects: db.projects.length,
    publishedProjects: db.projects.filter((p) => p.published).length,
    totalTestimonials: db.testimonials.length,
    totalTeam: db.team.length,
    totalFaqs: db.faqs.length,
    totalMedia: db.media.length,
    totalContacts: db.contactLeads.length,
    newContacts,
    totalQuotes: db.quoteRequests.length,
    newQuotes,
    recentQuotes: db.quoteRequests.slice(0, 5),
    recentContacts: db.contactLeads.slice(0, 5),
  });
});

// 4. Site Settings
app.get("/api/settings", (_req: Request, res: Response) => {
  const db = Database.get();
  res.json(db.siteSettings);
});

app.put("/api/settings", (req: Request, res: Response) => {
  const updated = Database.update("siteSettings", (current) => ({
    ...current,
    ...req.body,
  }));
  res.json({ success: true, settings: updated });
});

// 5. SEO Settings
app.get("/api/seo", (_req: Request, res: Response) => {
  const db = Database.get();
  res.json(db.seoSettings);
});

app.put("/api/seo", (req: Request, res: Response) => {
  const updated = Database.update("seoSettings", (current) => ({
    ...current,
    ...req.body,
  }));
  res.json({ success: true, seo: updated });
});

// 6. Homepage Content
app.get("/api/pages/home", (_req: Request, res: Response) => {
  const db = Database.get();
  res.json(db.homeContent);
});

app.put("/api/pages/home", (req: Request, res: Response) => {
  const updated = Database.update("homeContent", (current) => ({
    ...current,
    ...req.body,
  }));
  res.json({ success: true, homeContent: updated });
});

// 7. About Page Content
app.get("/api/pages/about", (_req: Request, res: Response) => {
  const db = Database.get();
  res.json(db.aboutContent);
});

app.put("/api/pages/about", (req: Request, res: Response) => {
  const updated = Database.update("aboutContent", (current) => ({
    ...current,
    ...req.body,
  }));
  res.json({ success: true, aboutContent: updated });
});

// 8. Services CRUD
app.get("/api/services", (req: Request, res: Response) => {
  const db = Database.get();
  const all = req.query.all === "true";
  const category = req.query.category as string;
  
  let list = db.services;
  if (!all) {
    list = list.filter((s) => s.published);
  }
  if (category && category !== "all") {
    list = list.filter((s) => s.category.toLowerCase().includes(category.toLowerCase()));
  }
  list.sort((a, b) => a.order - b.order);
  res.json(list);
});

app.get("/api/services/:slug", (req: Request, res: Response) => {
  const { slug } = req.params;
  const db = Database.get();
  const service = db.services.find((s) => s.slug === slug || s.id === slug);
  if (!service) {
    return res.status(404).json({ message: "Service not found" });
  }
  res.json(service);
});

app.post("/api/services", (req: Request, res: Response) => {
  const newService: ServiceItem = {
    id: `srv-${Date.now()}`,
    slug: req.body.slug || req.body.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    title: req.body.title || "Untitled Service",
    category: req.body.category || "General Surveying",
    shortDescription: req.body.shortDescription || "",
    detailedDescription: req.body.detailedDescription || "",
    mainImage: req.body.mainImage || "/images/b.webp",
    gallery: req.body.gallery || [],
    icon: req.body.icon || "Crosshair",
    features: req.body.features || [],
    applications: req.body.applications || [],
    process: req.body.process || [],
    equipment: req.body.equipment || [],
    deliverables: req.body.deliverables || [],
    featured: Boolean(req.body.featured),
    published: req.body.published !== undefined ? Boolean(req.body.published) : true,
    order: req.body.order || 99,
    seoTitle: req.body.seoTitle || "",
    seoDescription: req.body.seoDescription || "",
  };

  Database.update("services", (services) => [...services, newService]);
  res.status(201).json({ success: true, service: newService });
});

app.put("/api/services/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  let found = false;
  Database.update("services", (services) =>
    services.map((s) => {
      if (s.id === id || s.slug === id) {
        found = true;
        return { ...s, ...req.body, id: s.id };
      }
      return s;
    })
  );
  if (!found) {
    return res.status(404).json({ message: "Service not found" });
  }
  res.json({ success: true, message: "Service updated" });
});

app.delete("/api/services/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  Database.update("services", (services) => services.filter((s) => s.id !== id && s.slug !== id));
  res.json({ success: true, message: "Service deleted" });
});

// 9. Projects CRUD
app.get("/api/projects", (req: Request, res: Response) => {
  const db = Database.get();
  const all = req.query.all === "true";
  const category = req.query.category as string;
  const search = req.query.search as string;

  let list = db.projects;
  if (!all) {
    list = list.filter((p) => p.published);
  }
  if (category && category !== "all") {
    list = list.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }
  if (search) {
    const q = search.toLowerCase();
    list = list.filter((p) => p.title.toLowerCase().includes(q) || p.location.toLowerCase().includes(q));
  }
  list.sort((a, b) => a.order - b.order);
  res.json(list);
});

app.get("/api/projects/:slug", (req: Request, res: Response) => {
  const { slug } = req.params;
  const db = Database.get();
  const project = db.projects.find((p) => p.slug === slug || p.id === slug);
  if (!project) {
    return res.status(404).json({ message: "Project not found" });
  }
  res.json(project);
});

app.post("/api/projects", (req: Request, res: Response) => {
  const newProject: ProjectItem = {
    id: `proj-${Date.now()}`,
    slug: req.body.slug || req.body.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    title: req.body.title || "Untitled Project",
    category: req.body.category || "Commercial",
    location: req.body.location || "Pakistan",
    clientName: req.body.clientName || "",
    date: req.body.date || "2024",
    coverImage: req.body.coverImage || "/images/1.jpg",
    gallery: req.body.gallery || [],
    shortDescription: req.body.shortDescription || "",
    detailedDescription: req.body.detailedDescription || "",
    specs: req.body.specs || [],
    equipmentUsed: req.body.equipmentUsed || [],
    deliverables: req.body.deliverables || [],
    featured: Boolean(req.body.featured),
    published: req.body.published !== undefined ? Boolean(req.body.published) : true,
    order: req.body.order || 99,
  };

  Database.update("projects", (projects) => [...projects, newProject]);
  res.status(201).json({ success: true, project: newProject });
});

app.put("/api/projects/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  let found = false;
  Database.update("projects", (projects) =>
    projects.map((p) => {
      if (p.id === id || p.slug === id) {
        found = true;
        return { ...p, ...req.body, id: p.id };
      }
      return p;
    })
  );
  if (!found) {
    return res.status(404).json({ message: "Project not found" });
  }
  res.json({ success: true, message: "Project updated" });
});

app.delete("/api/projects/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  Database.update("projects", (projects) => projects.filter((p) => p.id !== id && p.slug !== id));
  res.json({ success: true, message: "Project deleted" });
});

// 10. Testimonials CRUD
app.get("/api/testimonials", (req: Request, res: Response) => {
  const db = Database.get();
  const all = req.query.all === "true";
  let list = db.testimonials;
  if (!all) {
    list = list.filter((t) => t.published);
  }
  list.sort((a, b) => a.order - b.order);
  res.json(list);
});

app.post("/api/testimonials", (req: Request, res: Response) => {
  const item: TestimonialItem = {
    id: `test-${Date.now()}`,
    clientName: req.body.clientName || "Anonymous Client",
    position: req.body.position || "",
    company: req.body.company || "",
    location: req.body.location || "Punjab",
    rating: Number(req.body.rating) || 5,
    content: req.body.content || "",
    avatar: req.body.avatar || "/images/ahmlogo.jpg",
    featured: Boolean(req.body.featured),
    published: req.body.published !== undefined ? Boolean(req.body.published) : true,
    order: req.body.order || 99,
  };
  Database.update("testimonials", (list) => [...list, item]);
  res.status(201).json({ success: true, testimonial: item });
});

app.put("/api/testimonials/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  Database.update("testimonials", (list) =>
    list.map((t) => (t.id === id ? { ...t, ...req.body, id: t.id } : t))
  );
  res.json({ success: true, message: "Testimonial updated" });
});

app.delete("/api/testimonials/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  Database.update("testimonials", (list) => list.filter((t) => t.id !== id));
  res.json({ success: true, message: "Testimonial deleted" });
});

// 11. Team CRUD
app.get("/api/team", (_req: Request, res: Response) => {
  const db = Database.get();
  const list = [...db.team].sort((a, b) => a.order - b.order);
  res.json(list);
});

app.post("/api/team", (req: Request, res: Response) => {
  const member: TeamMember = {
    id: `team-${Date.now()}`,
    name: req.body.name || "New Member",
    position: req.body.position || "Surveyor",
    credentials: req.body.credentials || "",
    bio: req.body.bio || "",
    photo: req.body.photo || "/images/team.jpg",
    email: req.body.email || "Ahmad.Geomappingsurveying@gmail.com",
    phone: req.body.phone || "+92-3075038592",
    order: req.body.order || 99,
    published: req.body.published !== undefined ? Boolean(req.body.published) : true,
  };
  Database.update("team", (list) => [...list, member]);
  res.status(201).json({ success: true, member });
});

app.put("/api/team/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  Database.update("team", (list) =>
    list.map((m) => (m.id === id ? { ...m, ...req.body, id: m.id } : m))
  );
  res.json({ success: true, message: "Team member updated" });
});

app.delete("/api/team/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  Database.update("team", (list) => list.filter((m) => m.id !== id));
  res.json({ success: true, message: "Team member deleted" });
});

// 12. FAQs CRUD
app.get("/api/faqs", (_req: Request, res: Response) => {
  const db = Database.get();
  const list = [...db.faqs].sort((a, b) => a.order - b.order);
  res.json(list);
});

app.post("/api/faqs", (req: Request, res: Response) => {
  const item: FaqItem = {
    id: `faq-${Date.now()}`,
    category: req.body.category || "General",
    question: req.body.question || "Untitled Question",
    answer: req.body.answer || "",
    order: req.body.order || 99,
    published: req.body.published !== undefined ? Boolean(req.body.published) : true,
  };
  Database.update("faqs", (list) => [...list, item]);
  res.status(201).json({ success: true, faq: item });
});

app.put("/api/faqs/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  Database.update("faqs", (list) =>
    list.map((f) => (f.id === id ? { ...f, ...req.body, id: f.id } : f))
  );
  res.json({ success: true, message: "FAQ updated" });
});

app.delete("/api/faqs/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  Database.update("faqs", (list) => list.filter((f) => f.id !== id));
  res.json({ success: true, message: "FAQ deleted" });
});

// 13. Navigation Settings
app.get("/api/navigation", (_req: Request, res: Response) => {
  const db = Database.get();
  res.json(db.navigation);
});

app.put("/api/navigation", (req: Request, res: Response) => {
  Database.update("navigation", () => req.body);
  res.json({ success: true, message: "Navigation updated" });
});

// 14. Contact Leads CRM
app.get("/api/leads/contacts", (_req: Request, res: Response) => {
  const db = Database.get();
  res.json(db.contactLeads);
});

app.post("/api/leads/contacts", (req: Request, res: Response) => {
  const { name, email, phone, subject, service, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: "Please fill all required fields" });
  }

  const newLead: ContactLead = {
    id: `lead-${Date.now()}`,
    name,
    email,
    phone: phone || "",
    subject: subject || "Contact Inquiry",
    service: service || "",
    message,
    status: "new",
    notes: "",
    createdAt: new Date().toISOString(),
  };

  Database.update("contactLeads", (leads) => [newLead, ...leads]);
  res.status(201).json({ success: true, message: "Message submitted successfully", leadId: newLead.id });
});

app.put("/api/leads/contacts/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  Database.update("contactLeads", (leads) =>
    leads.map((l) => (l.id === id ? { ...l, ...req.body, id: l.id } : l))
  );
  res.json({ success: true, message: "Contact updated" });
});

app.delete("/api/leads/contacts/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  Database.update("contactLeads", (leads) => leads.filter((l) => l.id !== id));
  res.json({ success: true, message: "Contact lead deleted" });
});

// 15. Quote Requests CRM
app.get("/api/leads/quotes", (_req: Request, res: Response) => {
  const db = Database.get();
  res.json(db.quoteRequests);
});

app.post("/api/leads/quotes", (req: Request, res: Response) => {
  const {
    name,
    email,
    phone,
    company,
    service,
    projectLocation,
    projectType,
    estimatedArea,
    preferredContact,
    timeline,
    message,
    fileAttachment,
  } = req.body;

  if (!name || !email || !phone || !service) {
    return res.status(400).json({ success: false, message: "Please complete all required fields" });
  }

  const quote: QuoteRequest = {
    id: `quote-${Date.now()}`,
    name,
    email,
    phone,
    company: company || "",
    service,
    projectLocation: projectLocation || "Pakistan",
    projectType: projectType || "Commercial",
    estimatedArea: estimatedArea || "",
    preferredContact: preferredContact || "whatsapp",
    timeline: timeline || "Standard",
    message: message || "",
    fileAttachment: fileAttachment || "",
    status: "new",
    notes: "",
    createdAt: new Date().toISOString(),
  };

  Database.update("quoteRequests", (quotes) => [quote, ...quotes]);
  res.status(201).json({ success: true, message: "Quote request registered successfully", quoteId: quote.id });
});

app.put("/api/leads/quotes/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  Database.update("quoteRequests", (quotes) =>
    quotes.map((q) => (q.id === id ? { ...q, ...req.body, id: q.id } : q))
  );
  res.json({ success: true, message: "Quote updated" });
});

app.delete("/api/leads/quotes/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  Database.update("quoteRequests", (quotes) => quotes.filter((q) => q.id !== id));
  res.json({ success: true, message: "Quote request deleted" });
});

// 16. Media Manager & Universal Upload
app.get("/api/media", (_req: Request, res: Response) => {
  const db = Database.get();
  res.json(db.media);
});

// Universal upload handler supporting both single & multiple file uploads under any field name
const handleFileUpload = (req: Request, res: Response) => {
  const files = (req.files as Express.Multer.File[]) || (req.file ? [req.file] : []);
  if (files.length === 0) {
    return res.status(400).json({ success: false, message: "No files uploaded" });
  }

  const newMediaItems: MediaItem[] = files.map((file) => {
    const sizeKB = Math.round(file.size / 1024);
    return {
      id: `m-${Date.now()}-${Math.round(Math.random() * 1000)}`,
      url: `/uploads/${file.filename}`,
      filename: file.filename,
      title: file.originalname,
      altText: file.originalname.replace(/\.[^/.]+$/, ""),
      tag: "Uploaded",
      fileSize: `${sizeKB} KB`,
      createdAt: new Date().toISOString(),
    };
  });

  Database.update("media", (list) => [...newMediaItems, ...list]);

  const urls = newMediaItems.map((m) => m.url);
  res.status(201).json({
    success: true,
    url: urls[0],
    urls,
    media: newMediaItems,
    item: newMediaItems[0],
  });
};

app.post("/api/media/upload", upload.any(), handleFileUpload);
app.post("/api/upload", upload.any(), handleFileUpload);

app.post("/api/media", (req: Request, res: Response) => {
  const { url, title, altText, tag } = req.body;
  const item: MediaItem = {
    id: `m-${Date.now()}`,
    url,
    filename: path.basename(url || ""),
    title: title || "Media Item",
    altText: altText || title || "",
    tag: tag || "General",
    createdAt: new Date().toISOString(),
  };
  Database.update("media", (list) => [item, ...list]);
  res.status(201).json({ success: true, media: item });
});

app.delete("/api/media/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  Database.update("media", (list) => list.filter((m) => m.id !== id));
  res.json({ success: true, message: "Media deleted" });
});

// --- SERVER SETUP & VITE MIDDLEWARE ---
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true, host: "0.0.0.0", port: 3000 },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Ahmad Surveying Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
