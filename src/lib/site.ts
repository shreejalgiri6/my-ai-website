// Single source of truth for the canonical domain. www.shreejalgiri.com.np
// resolves directly (200); the bare apex 308-redirects to it, so canonical
// tags, sitemap entries, and structured data should all point at the www
// host directly rather than a redirecting URL.
export const SITE_URL = "https://www.shreejalgiri.com.np";
export const SITE_NAME = "Shreejal Giri";
export const SITE_EMAIL = "info@shreejalgiri.com.np";

export const SOCIAL_LINKS = {
  github: "https://github.com/shreejalgiri6",
  linkedin: "https://www.linkedin.com/in/shreejal-giri-309b02390/",
  x: "https://x.com/shreejal66",
  instagram: "https://www.instagram.com/shreejalgiri/",
};
