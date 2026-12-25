import { defineConfig } from "vitepress";

export default defineConfig({
  base: "/",
  title: "AuthCycle",
  description: "Two-factor authentication in your browser.",
  cleanUrls: true,
  head: [["link", { rel: "icon", href: "/assets/logo/logo.svg" }]],
  themeConfig: {
    logo: "/assets/logo/logo.svg",
    search: {
      provider: "local",
    },
    nav: [
      { text: "Docs", link: "/docs/overview" },
      { text: "Quickstart", link: "/docs/quickstart" },
      { text: "Developers", link: "/docs/dev-building" },
      {
        text: "Releases",
        link: "https://github.com/Shiva9168/Authenticator/releases",
      },
    ],
    sidebar: [
      {
        text: "Getting Started",
        items: [
          { text: "What is AuthCycle?", link: "/docs/overview" },
          { text: "Install & Update", link: "/docs/install-and-update" },
          { text: "Add Your First Account", link: "/docs/quickstart" },
          { text: "Export and Import Backups", link: "/docs/export-and-import" },
        ],
      },
      {
        text: "Everyday Help",
        items: [
          { text: "Account Types", link: "/docs/account-types" },
          { text: "Lost Codes & Recovery", link: "/docs/lost-codes" },
          { text: "Chrome Issues", link: "/docs/chrome-issues" },
          { text: "Firefox Issues", link: "/docs/firefox-issues" },
          { text: "Edge Issues", link: "/docs/edge-issues" },
          { text: "Getting Debug Info", link: "/docs/debug-info" },
        ],
      },
      {
        text: "Privacy",
        items: [
          { text: "Privacy Policy", link: "/docs/privacy-policy" },
          { text: "Google Drive Privacy", link: "/oauth/drive-privacy" },
          { text: "OneDrive Permissions", link: "/docs/onedrive-perms" },
        ],
      },
      {
        text: "Developers",
        items: [
          { text: "Build & Contribute", link: "/docs/dev-building" },
          { text: "Security & Encryption", link: "/docs/dev-security" },
          { text: "Standard Backup Format", link: "/docs/otp-backup" },
          { text: "Backup Format (Spec)", link: "/docs/otp-backup-developer" },
          { text: "Enterprise Policy Config", link: "/docs/policy-config" },
        ],
      },
    ],
    socialLinks: [
      { icon: "github", link: "https://github.com/Shiva9168/Authenticator" },
    ],
    footer: {
      message: "Maintained fork of Authenticator Extension.",
      copyright:
        '<a href="https://github.com/Shiva9168/Authenticator">Shiva9168/Authenticator</a> · MIT License',
    },
  },
});
