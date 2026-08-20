import {
  SiteSettings,
  ServiceItem,
  ProjectItem,
  TestimonialItem,
  TeamMember,
  FaqItem,
  ContactLead,
  QuoteRequest,
  MediaItem,
  SEOSettings,
  HomeContent,
  AboutContent,
  NavigationItem,
  AdminUser,
} from "../types";

const API_BASE = "/api";

function getAuthHeader(): Record<string, string> {
  const token = localStorage.getItem("ahmad_admin_token") || localStorage.getItem("ahmed_admin_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const api = {
  // Auth
  async login(username: string, password: string): Promise<{ success: boolean; token?: string; user?: AdminUser; message?: string }> {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (data.success && data.token) {
      localStorage.setItem("ahmed_admin_token", data.token);
      localStorage.setItem("ahmed_admin_user", JSON.stringify(data.user));
    }
    return data;
  },

  async getMe(): Promise<{ success: boolean; user?: AdminUser }> {
    const res = await fetch(`${API_BASE}/auth/me`, {
      headers: getAuthHeader(),
    });
    return res.json();
  },

  async updateProfile(profile: Partial<AdminUser>): Promise<{ success: boolean; user?: AdminUser }> {
    const res = await fetch(`${API_BASE}/auth/profile`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify(profile),
    });
    return res.json();
  },

  async changePassword(currentPassword: string, newPassword: string): Promise<{ success: boolean; message?: string }> {
    const res = await fetch(`${API_BASE}/auth/change-password`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    return res.json();
  },

  logout(): void {
    localStorage.removeItem("ahmed_admin_token");
    localStorage.removeItem("ahmed_admin_user");
  },

  // Stats
  async getStatsOverview(): Promise<any> {
    const res = await fetch(`${API_BASE}/stats/overview`, {
      headers: getAuthHeader(),
    });
    return res.json();
  },

  // Settings
  async getSettings(): Promise<SiteSettings> {
    const res = await fetch(`${API_BASE}/settings`);
    return res.json();
  },

  async updateSettings(settings: Partial<SiteSettings>): Promise<{ success: boolean; settings: SiteSettings }> {
    const res = await fetch(`${API_BASE}/settings`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify(settings),
    });
    return res.json();
  },

  // SEO
  async getSEO(): Promise<SEOSettings> {
    const res = await fetch(`${API_BASE}/seo`);
    return res.json();
  },

  async updateSEO(seo: Partial<SEOSettings>): Promise<{ success: boolean; seo: SEOSettings }> {
    const res = await fetch(`${API_BASE}/seo`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify(seo),
    });
    return res.json();
  },

  // Home Page CMS
  async getHomeContent(): Promise<HomeContent> {
    const res = await fetch(`${API_BASE}/pages/home`);
    return res.json();
  },

  async updateHomeContent(content: Partial<HomeContent>): Promise<{ success: boolean; homeContent: HomeContent }> {
    const res = await fetch(`${API_BASE}/pages/home`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify(content),
    });
    return res.json();
  },

  // About Page CMS
  async getAboutContent(): Promise<AboutContent> {
    const res = await fetch(`${API_BASE}/pages/about`);
    return res.json();
  },

  async updateAboutContent(content: Partial<AboutContent>): Promise<{ success: boolean; aboutContent: AboutContent }> {
    const res = await fetch(`${API_BASE}/pages/about`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify(content),
    });
    return res.json();
  },

  // Services
  async getServices(options?: { all?: boolean; category?: string }): Promise<ServiceItem[]> {
    const params = new URLSearchParams();
    if (options?.all) params.set("all", "true");
    if (options?.category) params.set("category", options.category);
    const res = await fetch(`${API_BASE}/services?${params.toString()}`);
    return res.json();
  },

  async getServiceBySlug(slug: string): Promise<ServiceItem> {
    const res = await fetch(`${API_BASE}/services/${slug}`);
    if (!res.ok) throw new Error("Service not found");
    return res.json();
  },

  async createService(service: Partial<ServiceItem>): Promise<{ success: boolean; service: ServiceItem }> {
    const res = await fetch(`${API_BASE}/services`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify(service),
    });
    return res.json();
  },

  async updateService(id: string, service: Partial<ServiceItem>): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/services/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify(service),
    });
    return res.json();
  },

  async deleteService(id: string): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/services/${id}`, {
      method: "DELETE",
      headers: getAuthHeader(),
    });
    return res.json();
  },

  // Projects
  async getProjects(options?: { all?: boolean; category?: string; search?: string }): Promise<ProjectItem[]> {
    const params = new URLSearchParams();
    if (options?.all) params.set("all", "true");
    if (options?.category) params.set("category", options.category);
    if (options?.search) params.set("search", options.search);
    const res = await fetch(`${API_BASE}/projects?${params.toString()}`);
    return res.json();
  },

  async getProjectBySlug(slug: string): Promise<ProjectItem> {
    const res = await fetch(`${API_BASE}/projects/${slug}`);
    if (!res.ok) throw new Error("Project not found");
    return res.json();
  },

  async createProject(project: Partial<ProjectItem>): Promise<{ success: boolean; project: ProjectItem }> {
    const res = await fetch(`${API_BASE}/projects`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify(project),
    });
    return res.json();
  },

  async updateProject(id: string, project: Partial<ProjectItem>): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/projects/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify(project),
    });
    return res.json();
  },

  async deleteProject(id: string): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/projects/${id}`, {
      method: "DELETE",
      headers: getAuthHeader(),
    });
    return res.json();
  },

  // Testimonials
  async getTestimonials(all = false): Promise<TestimonialItem[]> {
    const res = await fetch(`${API_BASE}/testimonials${all ? "?all=true" : ""}`);
    return res.json();
  },

  async createTestimonial(testimonial: Partial<TestimonialItem>): Promise<{ success: boolean; testimonial: TestimonialItem }> {
    const res = await fetch(`${API_BASE}/testimonials`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify(testimonial),
    });
    return res.json();
  },

  async updateTestimonial(id: string, testimonial: Partial<TestimonialItem>): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/testimonials/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify(testimonial),
    });
    return res.json();
  },

  async deleteTestimonial(id: string): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/testimonials/${id}`, {
      method: "DELETE",
      headers: getAuthHeader(),
    });
    return res.json();
  },

  // Team
  async getTeam(): Promise<TeamMember[]> {
    const res = await fetch(`${API_BASE}/team`);
    return res.json();
  },

  async createTeamMember(member: Partial<TeamMember>): Promise<{ success: boolean; member: TeamMember }> {
    const res = await fetch(`${API_BASE}/team`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify(member),
    });
    return res.json();
  },

  async updateTeamMember(id: string, member: Partial<TeamMember>): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/team/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify(member),
    });
    return res.json();
  },

  async deleteTeamMember(id: string): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/team/${id}`, {
      method: "DELETE",
      headers: getAuthHeader(),
    });
    return res.json();
  },

  // FAQs
  async getFaqs(): Promise<FaqItem[]> {
    const res = await fetch(`${API_BASE}/faqs`);
    return res.json();
  },

  async createFaq(faq: Partial<FaqItem>): Promise<{ success: boolean; faq: FaqItem }> {
    const res = await fetch(`${API_BASE}/faqs`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify(faq),
    });
    return res.json();
  },

  async updateFaq(id: string, faq: Partial<FaqItem>): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/faqs/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify(faq),
    });
    return res.json();
  },

  async deleteFaq(id: string): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/faqs/${id}`, {
      method: "DELETE",
      headers: getAuthHeader(),
    });
    return res.json();
  },

  // Navigation
  async getNavigation(): Promise<NavigationItem[]> {
    const res = await fetch(`${API_BASE}/navigation`);
    return res.json();
  },

  async updateNavigation(items: NavigationItem[]): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/navigation`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify(items),
    });
    return res.json();
  },

  // Leads & CRM: Contacts
  async getContactLeads(): Promise<ContactLead[]> {
    const res = await fetch(`${API_BASE}/leads/contacts`, {
      headers: getAuthHeader(),
    });
    return res.json();
  },

  async submitContact(data: { name: string; email: string; phone: string; subject?: string; service?: string; message: string }): Promise<{ success: boolean; message: string; leadId?: string }> {
    const res = await fetch(`${API_BASE}/leads/contacts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async updateContactLead(id: string, data: Partial<ContactLead>): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/leads/contacts/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async deleteContactLead(id: string): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/leads/contacts/${id}`, {
      method: "DELETE",
      headers: getAuthHeader(),
    });
    return res.json();
  },

  // Leads & CRM: Quotes
  async getQuoteRequests(): Promise<QuoteRequest[]> {
    const res = await fetch(`${API_BASE}/leads/quotes`, {
      headers: getAuthHeader(),
    });
    return res.json();
  },

  async submitQuote(data: Partial<QuoteRequest>): Promise<{ success: boolean; message: string; quoteId?: string }> {
    const res = await fetch(`${API_BASE}/leads/quotes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async updateQuoteRequest(id: string, data: Partial<QuoteRequest>): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/leads/quotes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async deleteQuoteRequest(id: string): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/leads/quotes/${id}`, {
      method: "DELETE",
      headers: getAuthHeader(),
    });
    return res.json();
  },

  // Media Library & Image Uploads
  async getMedia(): Promise<MediaItem[]> {
    const res = await fetch(`${API_BASE}/media`);
    return res.json();
  },

  async getMediaList(): Promise<MediaItem[]> {
    return this.getMedia();
  },

  async uploadSingleImage(file: File): Promise<{ success: boolean; url: string; item?: MediaItem; message?: string }> {
    const formData = new FormData();
    formData.append("files", file);
    formData.append("file", file);

    const res = await fetch(`${API_BASE}/upload`, {
      method: "POST",
      headers: getAuthHeader(),
      body: formData,
    });
    const data = await res.json();
    return {
      success: data.success,
      url: data.url || (data.media && data.media[0]?.url) || "",
      item: data.item || (data.media && data.media[0]),
      message: data.message,
    };
  },

  async uploadMultipleImages(files: File[]): Promise<{ success: boolean; urls: string[]; media: MediaItem[]; message?: string }> {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append("files", file);
    });

    const res = await fetch(`${API_BASE}/upload`, {
      method: "POST",
      headers: getAuthHeader(),
      body: formData,
    });
    const data = await res.json();
    return {
      success: data.success,
      urls: data.urls || (data.media ? data.media.map((m: MediaItem) => m.url) : []),
      media: data.media || [],
      message: data.message,
    };
  },

  async uploadMedia(input: File | FormData): Promise<{ success: boolean; media: MediaItem[]; url?: string }> {
    let formData: FormData;
    if (input instanceof FormData) {
      formData = input;
    } else {
      formData = new FormData();
      formData.append("files", input);
      formData.append("file", input);
    }
    const res = await fetch(`${API_BASE}/media/upload`, {
      method: "POST",
      headers: getAuthHeader(),
      body: formData,
    });
    return res.json();
  },

  async addMediaUrl(data: { url: string; title: string; altText?: string; tag?: string }): Promise<{ success: boolean; media: MediaItem }> {
    const res = await fetch(`${API_BASE}/media`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async deleteMedia(id: string): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/media/${id}`, {
      method: "DELETE",
      headers: getAuthHeader(),
    });
    return res.json();
  },

  // Aliases for admin profile & SEO
  async updateAdminProfile(profile: Partial<AdminUser>): Promise<{ success: boolean; user?: AdminUser; message?: string }> {
    return this.updateProfile(profile);
  },

  async getSeo(): Promise<SEOSettings> {
    return this.getSEO();
  },

  async updateSeo(seo: Partial<SEOSettings>): Promise<{ success: boolean; seo: SEOSettings }> {
    return this.updateSEO(seo);
  },
};
