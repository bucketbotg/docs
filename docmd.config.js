export default {
	// Base info
	title: "Buck",
	url: "https://docs.buck.onl",

	// Base setup
	src: "docs",
	out: "site",
	base: "/",

	// Branding
	"logo": {
	    "light": "assets/images/logo-dark.png",
	    "dark": "assets/images/logo-light.png",
	    "href": "/",
	    "alt": "Buck",
	    "height": "32px"
	},
	"favicon": "assets/favicon.ico",

	// Theme
	"theme": {
	    "name": "default",
	    "appearance": "system",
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
	        "themeSwitch": true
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

	// Plugins settings
	"plugins": {
		"ai": {
			"assistant": false
		}
	}
};
