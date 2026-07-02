import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

const API_URL = 'http://localhost:8080/api'

type TasteCategory = 'MOVIE' | 'SERIES' | 'GAME' | 'ANIME' | 'MUSIC'
type ChatMode = 'DIRECT' | 'BALANCED' | 'CREATIVE'

type Taste = {
  id: string
  title: string
  category: TasteCategory
  rating: number
}

type ChatMessage = {
  role: 'user' | 'vibi'
  text: string
}

const categories: Array<{ value: TasteCategory; label: string }> = [
  { value: 'MOVIE', label: 'Filme' },
  { value: 'SERIES', label: 'Serie' },
  { value: 'GAME', label: 'Jogo' },
  { value: 'ANIME', label: 'Anime' },
  { value: 'MUSIC', label: 'Musica' },
]

const modes: Array<{ value: ChatMode; label: string; hint: string }> = [
  { value: 'DIRECT', label: 'Direto', hint: 'respostas mais objetivas' },
  { value: 'BALANCED', label: 'Equilibrado', hint: 'mistura seguranca e novidade' },
  { value: 'CREATIVE', label: 'Criativo', hint: 'recomendacoes mais ousadas' },
]

function App() {
  const [tastes, setTastes] = useState<Taste[]>([])
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState<TasteCategory>('MOVIE')
  const [rating, setRating] = useState(5)
  const [mode, setMode] = useState<ChatMode>('BALANCED')
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'vibi',
      text: 'Oi, eu sou o VIBI. Cadastre alguns gostos e me peca uma recomendacao.',
    },
  ])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(`${API_URL}/tastes`)
      .then((response) => response.json())
      .then(setTastes)
      .catch(() => setError('Nao consegui conectar ao backend Java.'))
  }, [])

  const profileSummary = useMemo(() => {
    if (tastes.length === 0) {
      return 'Seu perfil ainda esta vazio.'
    }

    return `${tastes.length} gosto(s) cadastrado(s). Maior nota: ${Math.max(
      ...tastes.map((taste) => taste.rating),
    )}/5.`
  }, [tastes])

  async function handleCreateTaste(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    if (!title.trim()) {
      setError('Digite o nome de algo que voce gosta.')
      return
    }

    try {
      const response = await fetch(`${API_URL}/tastes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, category, rating }),
      })

      if (!response.ok) {
        throw new Error('Erro ao salvar gosto.')
      }

      const createdTaste = await response.json()
      setTastes((currentTastes) => [createdTaste, ...currentTastes])
      setTitle('')
      setRating(5)
    } catch {
      setError('Nao foi possivel salvar. Confira se o backend esta rodando.')
    }
  }

  async function handleSendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    if (!question.trim()) {
      setError('Digite uma pergunta para o VIBI.')
      return
    }

    const userMessage = question.trim()
    setMessages((currentMessages) => [
      ...currentMessages,
      { role: 'user', text: userMessage },
    ])
    setQuestion('')
    setIsLoading(true)

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, mode }),
      })

      if (!response.ok) {
        throw new Error('Erro ao conversar com o VIBI.')
      }

      const data = await response.json()
      setMessages((currentMessages) => [
        ...currentMessages,
        { role: 'vibi', text: data.answer },
      ])
    } catch {
      setError('Nao consegui enviar a mensagem. Confira se o backend esta rodando.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="app-shell">
      <section className="intro">
        <div>
          <span className="eyebrow">Projeto pessoal de IA</span>
          <h1>VIBI</h1>
          <p>
            Um assistente simples que aprende seus gostos e recomenda filmes,
            series, jogos, animes e musicas com base na sua vibe.
          </p>
        </div>
        <div className="status-panel">
          <span>Perfil</span>
          <strong>{profileSummary}</strong>
        </div>
      </section>

      {error && <p className="error">{error}</p>}

      <section className="workspace">
        <div className="panel">
          <div className="panel-header">
            <span>01</span>
            <h2>Meus gostos</h2>
          </div>

          <form className="taste-form" onSubmit={handleCreateTaste}>
            <label>
              Titulo
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Ex: Interestelar, Naruto, Minecraft"
              />
            </label>

            <div className="form-row">
              <label>
                Categoria
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value as TasteCategory)}
                >
                  {categories.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Nota
                <input
                  max="5"
                  min="1"
                  type="number"
                  value={rating}
                  onChange={(event) => setRating(Number(event.target.value))}
                />
              </label>
            </div>

            <button type="submit">Adicionar gosto</button>
          </form>

          <div className="taste-list">
            {tastes.length === 0 ? (
              <p className="empty">Cadastre alguns gostos para alimentar o VIBI.</p>
            ) : (
              tastes.map((taste) => (
                <article className="taste-card" key={taste.id}>
                  <div>
                    <strong>{taste.title}</strong>
                    <span>{categories.find((item) => item.value === taste.category)?.label}</span>
                  </div>
                  <span className="rating">{taste.rating}/5</span>
                </article>
              ))
            )}
          </div>
        </div>

        <div className="panel chat-panel">
          <div className="panel-header">
            <span>02</span>
            <h2>Chat do VIBI</h2>
          </div>

          <div className="mode-switcher" aria-label="Modo de resposta">
            {modes.map((item) => (
              <button
                className={mode === item.value ? 'active' : ''}
                key={item.value}
                onClick={() => setMode(item.value)}
                type="button"
                title={item.hint}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="messages">
            {messages.map((message, index) => (
              <article className={`message ${message.role}`} key={`${message.role}-${index}`}>
                <span>{message.role === 'vibi' ? 'VIBI' : 'Voce'}</span>
                <p>{message.text}</p>
              </article>
            ))}
            {isLoading && (
              <article className="message vibi">
                <span>VIBI</span>
                <p>Pensando em uma recomendacao...</p>
              </article>
            )}
          </div>

          <form className="chat-form" onSubmit={handleSendMessage}>
            <input
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Me recomenda algo baseado no meu perfil"
            />
            <button disabled={isLoading} type="submit">
              Enviar
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}

export default App
