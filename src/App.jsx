import './App.css'

const defaults = {
  appName: 'React Docker Experiment',
  apiBaseUrl: 'http://localhost:3000',
  appEnv: 'development',
}

const getRuntimeConfig = () => {
  const runtimeEnv = window.__ENV__ ?? {}

  return {
    appName: runtimeEnv.APP_NAME || import.meta.env.VITE_APP_NAME || defaults.appName,
    apiBaseUrl:
      runtimeEnv.API_BASE_URL ||
      import.meta.env.VITE_API_BASE_URL ||
      defaults.apiBaseUrl,
    appEnv: runtimeEnv.APP_ENV || import.meta.env.MODE || defaults.appEnv,
  }
}

function App() {
  const config = getRuntimeConfig()

  return (
    <main className="app-shell">
      <header className="hero">
        <p className="badge">Single Experiment</p>
        <h1>{config.appName}</h1>
        <p className="subtitle">
          React 18 + Docker multi-stage build + Nginx + GitHub Actions CI/CD
        </p>
      </header>

      <section className="cards" aria-label="deployment summary">
        <article className="card">
          <h2>Container Runtime</h2>
          <p>Served by Nginx on port 8080 with gzip compression enabled.</p>
        </article>
        <article className="card">
          <h2>API Base URL</h2>
          <p>{config.apiBaseUrl}</p>
        </article>
        <article className="card">
          <h2>Environment</h2>
          <p>{config.appEnv}</p>
        </article>
        <article className="card">
          <h2>Image Goal</h2>
          <p>Multi-stage production image target: under 100MB.</p>
        </article>
      </section>

      <section className="checklist" aria-label="delivery checklist">
        <h2>Implemented Pipeline</h2>
        <ul>
          <li>Automated tests on pull requests</li>
          <li>Docker image push to GitHub Container Registry</li>
          <li>Tags published as latest and commit SHA</li>
          <li>Slack notification on successful deployment</li>
        </ul>
      </section>
    </main>
  )
}

export default App
