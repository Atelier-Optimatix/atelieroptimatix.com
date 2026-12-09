import alpinejs from "@astrojs/alpinejs";
import markdoc from "@astrojs/markdoc";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import keystatic from "@keystatic/astro";
import AstroPWA from "@vite-pwa/astro";
import icon from "astro-icon";
import { defineConfig } from "astro/config";
// import squoosh from "@astrojs/image/service/squoosh";
import { defaultLocale, locales, siteTitle, siteUrl } from "./site.config";

// Keystatic's admin UI only makes sense against `astro dev` (its "local"
// storage writes straight to files on disk), and its integration injects
// on-demand routes with no opt-out. `astro dev` serves those without an adapter;
// the build leaves Keystatic out entirely and stays plain static output for
// GitHub Pages (the /admin redirect is a harmless no-op there).
//
// NOTE: Astro's `defineConfig` does NOT support Vite's function form
// (`defineConfig((env) => ({...}))`) — passing a function silently drops the
// whole config. Detect the dev command from argv instead and keep the object form.
const isDev = process.argv.includes("dev");

// https://astro.build/config
export default defineConfig({
	site: siteUrl,
	output: "static",
	compressHTML: true,
	i18n: {
		defaultLocale: defaultLocale,
		locales: locales,
		routing: {
			prefixDefaultLocale: false,
		},
	},
	redirects: {
		"/admin": "/keystatic",
		// Fixed typo in the slug; keep old links working.
		"/payment-disclamer": "/payment-disclaimer",
		"/es/payment-disclamer": "/es/payment-disclaimer",
		"/ms/payment-disclamer": "/ms/payment-disclaimer",
	},
	vite: {
		build: {
			// Keep the browser floor the site had on Vite 5. Vite 8's default is
			// newer and its minifier emits CSS (such as `width >= 1024px` media queries) that
			// older Safari and Chrome ignore.
			cssTarget: ["chrome87", "edge88", "firefox78", "safari14"],
		},
		define: {
			__DATE__: `'${new Date().toISOString()}'`,
		},
	},
	integrations: [
		alpinejs(),
		sitemap(),
		icon(),
		react(),
		markdoc(),
		...(isDev ? [keystatic()] : []),
		AstroPWA({
			mode: import.meta.env.PROD ? "production" : "development",
			base: "/",
			scope: "/",
			includeAssets: ["favicon.svg"],
			registerType: "autoUpdate",
			injectRegister: false,
			manifest: {
				name: siteTitle,
				short_name: siteTitle,
				theme_color: "#ffffff",
			},
			pwaAssets: {
				config: true,
			},
			workbox: {
				navigateFallback: "/",
				globPatterns: ["**/*.{css,js,html,svg,png,ico,txt}"],
				globIgnores: ["**/_worker.js/**/*", "_worker.js"],
				// Deep links such as /docs/<page>/?role=admin come from the
				// attendance web app. Ignore query strings when matching the
				// precache, otherwise they miss it and fall back to the homepage.
				ignoreURLParametersMatching: [/.*/],
				navigateFallbackDenylist: [/^\/keystatic/, /^\/api/, /^\/docs/],
				skipWaiting: true,
				maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
			},
			devOptions: {
				enabled: false,
				navigateFallbackAllowlist: [/^\//],
			},
			experimental: {
				directoryAndTrailingSlashHandler: true,
			},
		}),
	],
});
