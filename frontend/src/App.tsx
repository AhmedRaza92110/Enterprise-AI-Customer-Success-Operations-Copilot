import { useEffect, useState } from 'react'
import './App.css'

type Health = {
  application: string
  status: string
  checks: {
    postgres: string
    redis: string
  }
}

function App() {

  const [health, setHealth] = useState<Health | null>(null)

  const [healthError, setHealthError] = useState('')

  const [prompt, setPrompt] = useState(
    'Explain how an AI copilot can improve customer support.'
  )

  const [aiResponse, setAiResponse] = useState('')

  const [loading, setLoading] = useState(false)

  const [aiError, setAiError] = useState('')


  async function checkBackend() {

    try {

      setHealthError('')

      const response = await fetch('/api/v1/health')

      const data = await response.json()

      if (!response.ok) {
        throw new Error('Backend health check failed')
      }

      setHealth(data)

    } catch (error) {

      setHealthError(
        error instanceof Error
          ? error.message
          : 'Unable to connect to backend'
      )

    }
  }


  async function testGemini() {

    setLoading(true)

    setAiResponse('')

    setAiError('')

    try {

      const response = await fetch('/api/v1/ai/smoke-test', {

        method: 'POST',

        headers: {
          'Content-Type': 'application/json',
        },

        body: JSON.stringify({
          prompt,
        }),

      })

      const data = await response.json()

      if (!response.ok) {

        throw new Error(
          data.detail || 'Gemini request failed'
        )

      }

      setAiResponse(data.response)

    } catch (error) {

      setAiError(
        error instanceof Error
          ? error.message
          : 'Something went wrong'
      )

    } finally {

      setLoading(false)

    }

  }


  useEffect(() => {

    checkBackend()

  }, [])


  return (

    <div className="app">

      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">AI</div>
          <div>
            <h2>Copilot</h2>
            <span>Enterprise Platform</span>
          </div>
        </div>

        <nav>
          <div className="nav-item active">Dashboard</div>
          <div className="nav-item">AI Assistant</div>
          <div className="nav-item">Customers</div>
          <div className="nav-item">Support Tickets</div>
          <div className="nav-item">Analytics</div>
          <div className="nav-item">Settings</div>
        </nav>

        <div className="sidebar-footer">
          Phase 1 · Foundation
        </div>

      </aside>


      <main className="main">

        <header className="topbar">

          <div>
            <h1>Dashboard</h1>
            <p>Enterprise AI Customer Success Copilot</p>
          </div>

          <div className="environment">
            LOCAL DEVELOPMENT
          </div>

        </header>


        <section className="welcome">

          <h2>Welcome to your AI Copilot</h2>

          <p>
            Your enterprise customer operations platform
            is being initialized.
          </p>

        </section>


        <section className="stats">

          <div className="stat-card">
            <span>Backend</span>
            <h2 className={health ? 'success' : 'pending'}>
              {health?.status === 'ok' ? 'Online' : 'Checking'}
            </h2>
            <small>FastAPI service</small>
          </div>

          <div className="stat-card">
            <span>PostgreSQL</span>
            <h2 className={
              health?.checks.postgres === 'ok'
                ? 'success'
                : 'pending'
            }>
              {health?.checks.postgres || 'Checking'}
            </h2>
            <small>Business database</small>
          </div>

          <div className="stat-card">
            <span>Redis</span>
            <h2 className={
              health?.checks.redis === 'ok'
                ? 'success'
                : 'pending'
            }>
              {health?.checks.redis || 'Checking'}
            </h2>
            <small>Cache service</small>
          </div>

          <div className="stat-card">
            <span>AI Provider</span>
            <h2 className="pending">Gemini</h2>
            <small>Google AI API</small>
          </div>

        </section>


        {healthError && (

          <div className="error-message">
            {healthError}
            <button onClick={checkBackend}>
              Retry
            </button>
          </div>

        )}


        <section className="ai-panel">

          <div className="panel-heading">

            <div>
              <span className="eyebrow">AI INTEGRATION</span>
              <h2>Gemini API Playground</h2>
              <p>Test your first external AI integration.</p>
            </div>

            <div className="ai-icon">✦</div>

          </div>


          <label htmlFor="prompt">
            Enter your prompt
          </label>

          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={4}
            maxLength={1000}
          />


          <button
            className="primary-button"
            onClick={testGemini}
            disabled={loading || !prompt.trim()}
          >
            {loading ? 'Generating...' : 'Test Gemini API'}
          </button>


          {aiError && (

            <div className="error-message">
              {aiError}
            </div>

          )}


          {aiResponse && (

            <div className="response-box">

              <h3>Gemini Response</h3>

              <p>{aiResponse}</p>

            </div>

          )}

        </section>


        <section className="next-phase">

          <div>
            <span className="eyebrow">UPCOMING DEVELOPMENT</span>
            <h2>Enterprise RAG with Pinecone</h2>
            <p>
              Next: Vector embeddings, Pinecone indexes,
              semantic search and document retrieval.
            </p>
          </div>

          <div className="phase-number">02</div>

        </section>


        <footer>
          Enterprise AI Copilot · Development Environment
        </footer>

      </main>

    </div>

  )

}

export default App
