import React from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

const CodeBlock = ({ language, code }) => (
  <SyntaxHighlighter language={language} style={atomDark} customStyle={{ borderRadius: '0.5rem' }}>
    {code.trim()}
  </SyntaxHighlighter>
);

const files = {
  "package.json": {
    language: 'json',
    code: `{
  "name": "youcan-kampfsport-frontend",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.15.0",
    "framer-motion": "^10.16.4",
    "lucide-react": "^0.263.1",
    "date-fns": "^2.30.0",
    "react-syntax-highlighter": "^15.5.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.0.3",
    "autoprefixer": "^10.4.14",
    "postcss": "^8.4.27",
    "tailwindcss": "^3.3.3",
    "vite": "^4.4.5"
  }
}`
  },
  "vite.config.js": {
    language: 'javascript',
    code: `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  }
})`
  },
  "tailwind.config.js": {
    language: 'javascript',
    code: `/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}`
  },
  "postcss.config.js": {
    language: 'javascript',
    code: `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}`
  },
  "index.html": {
    language: 'html',
    code: `<!DOCTYPE html>
<html lang="de">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>YOU Can Kampfsportschule</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>`
  },
  "src/main.jsx": {
    language: 'jsx',
    code: `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)`
  },
  "src/App.jsx": {
    language: 'jsx',
    code: `import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import Admin from "@/pages/Admin";
import Layout from "@/components/Layout";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;`
  },
  "src/index.css": {
    language: 'css',
    code: `@tailwind base;
@tailwind components;
@tailwind utilities;`
  },
  "src/components/Layout.jsx": {
    language: 'jsx',
    code: `import React from "react";

export default function Layout({ children }) {
  // Diese Layout-Komponente ist ein einfacher Wrapper.
  // In einer größeren App könnte hier die Navigation, der Header oder der Footer platziert werden.
  return <>{children}</>;
}`
  },
   "src/utils/index.js": {
    language: 'javascript',
    code: `export const createPageUrl = (pageName) => {
    if (pageName.toLowerCase() === 'home') return '/';
    return \`/\${pageName.toLowerCase()}\`;
};`
  }
};

export default function ExportPage() {
  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    alert('Code in die Zwischenablage kopiert!');
  };
  
  return (
    <div className="bg-gray-900 text-white min-h-screen p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">GitHub & Vercel Export-Helfer</h1>
          <p className="text-xl text-gray-400">Dein Code-Cockpit für den Wechsel zu deiner eigenen Infrastruktur.</p>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg mb-8 border border-yellow-500">
          <h2 className="text-2xl font-bold text-yellow-300 mb-3">Anleitung</h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-300">
            <li>Lade das Projekt als ZIP von base44 herunter und entpacke es.</li>
            <li>Erstelle ein **leeres** Repository auf GitHub und lade **alle entpackten Ordner (`pages`, `components`, etc.)** hoch.</li>
            <li>Öffne den GitHub Web-Editor (drücke `.` in deinem Repo).</li>
            <li>Erstelle die unten aufgelisteten Dateien an den angegebenen Orten.</li>
            <li>Kopiere den Code für jede Datei aus den Blöcken unten.</li>
            <li>Passe die `import`-Pfade in den hochgeladenen `pages` und `components` an, sodass sie auf `@/` verweisen (z.B. `import X from '@/components/X'`).</li>
            <li>"Commit & Push" auf GitHub.</li>
            <li>Verbinde dein GitHub Repo mit Vercel und klicke "Deploy".</li>
          </ol>
        </div>

        {Object.entries(files).map(([path, { language, code }]) => (
          <div key={path} className="mb-8">
            <div className="flex justify-between items-center mb-2">
                <h3 className="text-xl font-semibold text-gray-200 font-mono bg-gray-700 px-3 py-1 rounded">{path}</h3>
                <button 
                    onClick={() => handleCopy(code)}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition"
                >
                    Kopieren
                </button>
            </div>
            <CodeBlock language={language} code={code} />
          </div>
        ))}
        
        <div className="text-center mt-12 text-gray-500">
          <p>Powered by base44</p>
        </div>
      </div>
    </div>
  );
}