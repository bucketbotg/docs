export default {
  // Base info
  title: "Tails",
  url: "https://tails.azrshdr.ch",

  // Base setup
  src: "docs",
  out: "site",
  base: "/",

  // Branding
  "logo": {
    "light": "assets/images/logo-wordmark.svg",
    "dark": "assets/images/logo-wordmark.svg",
    "href": "/",
    "alt": "Tails",
    "height": "32px"
  },
  "favicon": "assets/images/logo.svg",

  // Theme
  "theme": {
    "name": "default",
    "appearance": "dark",
    "customCss": ["/assets/css/buck.css"]
  },

  // Layout settings
  "layout": {
    "spa": true,
    "header": {
      "enabled": true
    },
    "sidebar": {
      "collapsible": true,
      "defaultCollapsed": false
    },
    "optionsMenu": {
      "position": "header",
      "components": {
        "search": true,
        "themeSwitch": false
      }
    },
    "focusMode": false,
    "print": false,
    "copyCode": false,
    "pageNavigation": true,
    "copyWidgets": {
      "enabled": false,
      "raw": false,
      "context": false
    }
  },
  "footer": {
    "style": "minimal",
    "content": "© {{ docmd.buildYear }} Tails · Неофициальный проект, не связан с SEGA",
    "branding": false
  },

  // Plugins settings
  "plugins": {
    "ai": {
      "assistant": false
    },
    "./theme-meta.cjs": {}
  }
};
