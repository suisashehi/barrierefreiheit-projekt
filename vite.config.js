import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Runes-Modus für unser Projekt, aber nicht für Pakete in node_modules.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// adapter-static baut jede Seite als fertige HTML-Datei.
			// Vercel und Netlify erkennen das automatisch, wir brauchen keinen Server.
			adapter: adapter()
		})
	]
});
