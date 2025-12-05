import { WebsitePreview } from './components/WebsitePreview'
import './App.css'

function App() {
  // Exemples de sites à afficher
  const websites = [
    {
      url: 'https://react.dev',
      title: 'react-official-docs.vercel.app',
      branch: 'main',
      commit: 'a3b2c1d',
      commitMessage: 'feat: update React documentation',
      createdAt: 'Nov 15',
      author: 'React Team',
      status: 'ready' as const,
    },
    {
      url: 'https://vitejs.dev',
      title: 'vite-official-site.vercel.app',
      branch: 'main',
      commit: 'f8e7d6c',
      commitMessage: 'docs: improve getting started guide',
      createdAt: 'Nov 10',
      author: 'Vite Team',
      status: 'ready' as const,
    },
    {
      url: 'https://tailwindcss.com',
      title: 'tailwind-docs-v3.vercel.app',
      branch: 'main',
      commit: '5b4a3c2',
      commitMessage: 'feat: add new utility classes',
      createdAt: 'Nov 8',
      author: 'Tailwind Labs',
      status: 'ready' as const,
    },
    {
      url: 'https://orinu-hub-online.vercel.app',
      title: 'orinu-hub-online.vercel.app',
      branch: 'main',
      commit: '5b4a3c2',
      commitMessage: 'feat: add new utility classes',
      createdAt: 'Nov 8',
      author: 'Mornex',
      status: 'ready' as const,
    },
    {
      url: 'https://short-hub.vercel.app',
      title: 'short-hub.vercel.app',
      branch: 'main',
      commit: '5b4a3c2',
      commitMessage: 'feat: add new utility classes',
      createdAt: 'Nov 8',
      author: 'Goddivor',
      status: 'ready' as const,
    },
    {
      url: 'https://solo-base-notes.vercel.app',
      title: 'solo-base-notes.vercel.app',
      branch: 'main',
      commit: '5b4a3c2',
      commitMessage: 'feat: add new utility classes',
      createdAt: 'Nov 8',
      author: 'Goddivor',
      status: 'ready' as const,
    },
    {
      url: 'https://africa-clean.vercel.app',
      title: 'africa-clean.vercel.app',
      branch: 'main',
      commit: '5b4a3c2',
      commitMessage: 'feat: add new utility classes',
      createdAt: 'Nov 8',
      author: 'Goddivor',
      status: 'ready' as const,
    },
    ]

  return (
    <div className="app">
      <header className="app-header">
        <h1>Mon Portfolio de Projets</h1>
        <p className="subtitle">
          Aperçus automatiques des sites web, sans captures d'écran manuelles
        </p>
      </header>

      <main className="projects-grid">
        {websites.map((website, index) => (
          <WebsitePreview key={index} {...website} />
        ))}
      </main>

      <footer className="app-footer">
        <p>
          Les aperçus sont générés automatiquement via l'API Microlink
        </p>
      </footer>
    </div>
  )
}

export default App
