
import { useState } from 'react'
import { requisicaoApi } from '../../api.js'
import './cadastroCampanha.css'

export default function CadastroCampanha() {
  const [titulo, setTitulo] = useState('')
  const [meta, setMeta] = useState('')
  const [objetivo, setObjetivo] = useState('')
  const [carregando, setCarregando] = useState(false)
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState(false)

  async function cadastrarCampanha(e) {
    e.preventDefault()

    setMensagem('')
    setErro(false)

    if (!titulo.trim() || !meta || !objetivo.trim()) {
      setMensagem('Preencha todos os campos.')
      setErro(true)
      return
    }

    if (!Number.isFinite(Number(meta)) || Number(meta) <= 0) {
      setMensagem('Informe uma meta maior que zero.')
      setErro(true)
      return
    }

    try {
      setCarregando(true)

      await requisicaoApi('/campanhas', {
        method: 'POST',
        body: JSON.stringify({
          titulo: titulo.trim(),
          meta: Number(meta),
          objetivo: objetivo.trim()
        })
      })

      setMensagem('Campanha cadastrada com sucesso!')
      setTitulo('')
      setMeta('')
      setObjetivo('')
    } catch {
      setMensagem('Não foi possível cadastrar a campanha.')
      setErro(true)
    } finally {
      setCarregando(false)
    }
  }

  return (
    <section className="cadastro-campanha">
      <div className="cadastro-campanha-container">

        <span className="cadastro-campanha-subtitulo">
          AUXÍLIO ONG
        </span>

        <h2>Cadastrar campanha</h2>

        <p>
          Preencha as informações para divulgar uma nova campanha.
        </p>

        <form onSubmit={cadastrarCampanha}>

          <label htmlFor="titulo">Título da campanha</label>
          <input
            id="titulo"
            type="text"
            placeholder="Ex: Ajude os animais do abrigo"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
          />

          <label htmlFor="meta">Meta de arrecadação (R$)</label>
          <input
            id="meta"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="Ex: 5000"
            value={meta}
            onChange={(e) => setMeta(e.target.value)}
            required
          />

          <label htmlFor="objetivo">Objetivo da campanha</label>
          <textarea
            id="objetivo"
            placeholder="Explique para que será utilizada a arrecadação..."
            value={objetivo}
            onChange={(e) => setObjetivo(e.target.value)}
            required
          />

          {mensagem && (
            <p className={erro ? 'mensagem-erro' : 'mensagem-sucesso'}>
              {mensagem}
            </p>
          )}

          <button type="submit" disabled={carregando}>
            {carregando ? 'Cadastrando...' : 'Cadastrar campanha'}
          </button>

        </form>
      </div>
    </section>
  )
}
